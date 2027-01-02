import { confirmRemoval, openFormModal } from '/static/gravewright_table/form-modal.js';
import { button, floorState, geometryPreview, polygonFields, rectangleBounds, showFormError } from './scene-floor-shapes.js';
import { bounds, containsShape, coversMap, mapGrid, mergeShapes, rectangle } from './map-shapes.js';

const MAX_OPENINGS = 16;
const tooMany = 'A floor has at most 16 openings.';
const outside = 'The opening must stay inside the surface.';

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
/** Which way tokens go through the openings. */
const passages = [['down', 'Down only'], ['both', 'Both directions'], ['none', 'View only']];
const passageOptions = t => passages.map(([value, label]) => ({ value, label: t(label) }));
const height = map => map.floor?.bottom ?? 0;
/** The thin floor of a whole map, which is what the openings tool creates, at any height. */
const plain = (map, row) => row.kind === 'floor' && row.bottom === row.top && coversMap(map, row.polygon);
/** Openings may reach the border of the map, so its floor goes a little beyond it. */
function wholeFloor(map, outline = []) {
  const margin = mapGrid(map).cell;
  return rectangle(bounds([...outline, [-margin, -margin], [map.width + margin, map.height + margin]]));
}

/**
 * Draws the openings of a floor straight on its map. Everything else a surface needs comes
 * from the floor itself. Answers whether the GM asked for the full editor instead.
 */
export async function drawOpenings(map, { below, command, refresh, mark, signal, t }) {
  const state = await floorState(map, signal, t), at = height(map);
  // A surface that blocks anywhere on the way keeps the opening closed, so each one gets the openings it contains.
  const floors = (state.surfaces || []).filter(row => row.enabled && row.kind === 'floor' && (plain(map, row) || row.bottom <= at && at <= row.top));
  const whole = floors.find(row => coversMap(map, row.polygon)), saved = mergeShapes(floors.flatMap(row =>
    row !== whole && row.channels.vision === 'pass' ? [row.polygon] : row.openings));
  let full = false, passage = (floors.find(row => row.passage && row.openings.length) || whole)?.passage || 'down';
  async function save(openings) {
    if (same(openings, saved) && floors.every(row => !row.openings.length || (row.passage || 'down') === passage)) return;
    const write = (action, data) => command('objects', { mapId: map.id, area: 'surfaces', action, data });
    try {
      for (const row of floors) {
        if (row !== whole && row.channels.vision === 'pass') continue;
        const own = row === whole ? openings : openings.filter(shape => containsShape(row.polygon, shape));
        if (same(own, row.openings) && (!own.length || (row.passage || 'down') === passage)) continue;
        await write('update', { id: row.id, expectedVersion: row.version, openings: own, passage,
          ...(row === whole && rectangleBounds(row.polygon) ? { polygon: wholeFloor(map, row.polygon) } : {}),
          ...(plain(map, row) ? { bottom: at, top: at } : {}) });
      }
      if (!whole) await write('create', { name: t('Floor'), kind: 'floor', polygon: wholeFloor(map), bottom: at, top: at, openings, passage, enabled: true });
    } finally { await refresh(); }
  }
  await mark([], [{ map, title: 'Draw the openings', note: below.visibility === 'gm' ? `${below.name}: ${t('GM only')}` : '', kinds: ['rect', 'polygon'], multiple: true,
    choice: { label: 'Token passage', options: passageOptions(t), value: passage, change: value => { passage = value; } },
    marked: saved, removal: 'Remove opening', save, more: () => { full = true; },
    check: (_, others) => others.length >= MAX_OPENINGS ? tooMany : '' }]);
  return full;
}

/** Keeps the floor of a map, and so its openings, at the height the map was given. */
export async function followHeight(map, at, { command, signal, t }) {
  if (map.levelId) return;
  for (const row of (await floorState(map, signal, t)).surfaces || []) if (plain(map, row) && row.bottom !== at) {
    await command('objects', { mapId: map.id, area: 'surfaces', action: 'update', data: { id: row.id, expectedVersion: row.version, bottom: at, top: at } });
  }
}

/** Surfaces and their holes stay ordinary scene objects, including authored polygons. */
export function openFloorOpenings(map, { command, refresh, mark, signal, t }) {
  const modal = openFormModal(t('Floor openings'), [], async () => {}, { key: 'floor-openings' });
  const lifetime = new AbortController(); let editor;
  modal.querySelector('[type=submit]').hidden = true;
  modal.querySelector('[data-cancel]').textContent = t('Close');
  modal.addEventListener('close', () => { lifetime.abort(); editor?.close(true); signal.removeEventListener('abort', close); }, { once: true });
  const close = () => modal.close(true); signal.addEventListener('abort', close, { once: true });
  const fields = modal.querySelector('[data-fields]'), list = document.createElement('div'); list.className = 'floor-object-list';
  fields.append(button('Create floor surface', () => edit(), t), list);
  async function load() {
    const state = await floorState(map, lifetime.signal, t); list.replaceChildren();
    if (!state.surfaces?.length) { const empty = document.createElement('p'); empty.textContent = t('No floor surfaces.'); list.append(empty); }
    for (const surface of state.surfaces || []) {
      const row = document.createElement('div'); row.className = 'floor-object-row'; row.dataset.surfaceId = surface.id;
      const name = document.createElement('strong'); name.textContent = surface.name || t('Floor surface'); name.translate = false;
      const count = document.createElement('span'); count.textContent = `${t('Openings')}: ${surface.openings.length} · ${t(surface.enabled ? 'Enabled' : 'Disabled')}`;
      row.append(name, count, button('Edit', () => edit(surface), t), button('Remove floor surface', () => confirmRemoval({
        title: 'Remove floor surface', name: surface.name, owner: modal,
        action: async () => { await mutate('delete', { id: surface.id, expectedVersion: surface.version }); },
      }), t)); list.append(row);
    }
  }
  async function mutate(action, data) {
    try { await command('objects', { mapId: map.id, area: 'surfaces', action, data }); }
    catch (error) {
      try { await refresh(); await load(); } catch { /* Keep the original write failure visible. */ }
      throw Error(t(error.message));
    }
    try { await refresh(); await load(); }
    catch (error) { if (!lifetime.signal.aborted) showFormError(modal, error, t); }
  }
  function edit(surface) {
    let outline = structuredClone(surface?.polygon || rectangle({ x: 0, y: 0, width: map.width, height: map.height }));
    let holes = structuredClone(surface?.openings || []);
    editor = openFormModal(t(surface ? 'Edit floor surface' : 'Create floor surface'), [
      { name: 'name', label: t('Name'), value: surface?.name || '', required: true },
      { name: 'kind', label: t('Surface'), value: surface?.kind || 'floor', options: [{ value: 'floor', label: t('Floor') }, { value: 'ceiling', label: t('Ceiling') }] },
      { name: 'bottom', label: t('Lower elevation'), type: 'number', value: surface?.bottom ?? map.floor?.bottom ?? 0, required: true },
      { name: 'top', label: t('Upper elevation'), type: 'number', value: surface?.top ?? map.floor?.bottom ?? 0, required: true },
      { name: 'passage', label: t('Token passage'), value: surface?.passage || 'down', options: passageOptions(t) },
      { name: 'enabled', label: t('Enabled'), type: 'checkbox', value: surface?.enabled !== false },
      ...[['vision', 'Vision'], ['light', 'Light'], ['sound', 'Sound'], ['movement', 'Movement']].map(([key, caption]) => ({
        name: key, label: t(caption), value: surface?.channels?.[key] || 'block', options: [{ value: 'block', label: t('Block') }, { value: 'pass', label: t('Pass') }],
      })),
    ], async form => {
      const data = { name: form.elements.name.value.trim(), kind: form.elements.kind.value,
        bottom: Number(form.elements.bottom.value), top: Number(form.elements.top.value), passage: form.elements.passage.value, enabled: form.elements.enabled.checked,
        polygon: outline, openings: holes, channels: Object.fromEntries(['vision', 'light', 'sound', 'movement'].map(key => [key, form.elements[key].value])) };
      if (surface) Object.assign(data, { id: surface.id, expectedVersion: surface.version });
      await mutate(surface ? 'update' : 'create', data);
    }, { key: 'floor-surface-editor', nested: true, owner: modal });
    const body = editor.querySelector('[data-fields]');
    const preview = geometryPreview(map, t), holeFields = document.createElement('div'); holeFields.className = 'floor-opening-list';
    const redraw = () => preview.draw(outline, holes);
    const windows = [modal, editor], kinds = ['rect', 'polygon'];
    // The same rules the server applies, answered while the shape is still on the map.
    const openingProblem = (shape, others) => !containsShape(outline, shape) ? outside
      : others.length >= MAX_OPENINGS ? tooMany : '';
    const markOpening = (points, kind, index) => markOne({ title: 'Opening', kind, marked: [points], context: [outline, ...holes.filter((_, other) => other !== index)],
      check: shape => openingProblem(shape, holes.filter((_, other) => other !== index)) });
    async function markOne(step) { return (await mark(windows, [{ map, kinds, ...step }]))?.[0][0]; }
    body.append(preview.element, polygonFields({ points: outline, name: 'surface', caption: 'Boundary', maximum: 64,
      changed: value => { outline = value; redraw(); }, t, owner: editor,
      mark: (points, kind) => markOne({ title: 'Boundary', kind, convex: true, marked: [points], context: holes,
        check: shape => holes.every(hole => containsShape(shape, hole)) ? '' : outside }) }), holeFields);
    const add = button('Add opening', () => {
      const x = outline.reduce((sum, p) => sum + p[0], 0) / outline.length, y = outline.reduce((sum, p) => sum + p[1], 0) / outline.length;
      const size = Math.max(1, Math.min(map.width, map.height) / 10);
      holes.push(rectangle({ x: x - size / 2, y: y - size / 2, width: size, height: size })); renderHoles(); redraw();
    }, t);
    const draw = button('Mark openings on map', async () => {
      const marked = await mark(windows, [{ map, title: 'Openings', kinds, marked: holes, context: [outline], multiple: true, check: openingProblem }]);
      if (marked) { holes = marked[0]; renderHoles(); redraw(); }
    }, t);
    const actions = document.createElement('div'); actions.className = 'floor-shape-actions';
    actions.append(draw, add); body.append(actions);
    function renderHoles() {
      holeFields.replaceChildren(); add.disabled = holes.length >= MAX_OPENINGS;
      holes.forEach((points, index) => {
        const field = polygonFields({ points, name: `opening${index}`, caption: 'Opening', maximum: 64, changed: value => { holes[index] = value; redraw(); }, t, owner: editor,
          mark: (points, kind) => markOpening(points, kind, index) });
        field.dataset.openingIndex = index;
        field.append(button('Remove opening', () => confirmRemoval({ title: 'Remove opening', owner: editor,
          action: () => { holes.splice(index, 1); renderHoles(); redraw(); } }), t)); holeFields.append(field);
      });
    }
    for (const input of editor.querySelectorAll('input[type=number]')) input.step = 'any';
    editor.querySelector('[name=name]').maxLength = 200; renderHoles(); redraw();
  }
  void load().catch(error => { if (!lifetime.signal.aborted) showFormError(modal, error, t); });
  return modal;
}
