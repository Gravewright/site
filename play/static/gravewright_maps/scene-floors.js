import { confirmRemoval, openFormModal } from '/static/gravewright_table/form-modal.js';
import { canContain, layerPath, alignedPosition, MAX_LAYERS } from './map-layers.js';
import { mapGrid } from './map-shapes.js';
import { markMap } from './map-marker.js';
import { button, floorState } from './scene-floor-shapes.js';
import { drawOpenings, followHeight, openFloorOpenings } from './scene-floor-openings.js';
import { drawStairs, openStairs } from './scene-stairs.js';

/** Floor relationships belong to the same maps that the scene directory edits. */
export function createFloorActions({ maps, current, players, command, createMap, refresh, navigate, stage, signal, t }) {
  let modal;
  /** The open board of a map, going to that map first when another one is on the screen. */
  async function open(map) {
    if (!map) throw Error(t('Scene not found or access denied.'));
    if (!stage(map.id)) await navigate(map);
    for (let wait = 0; !stage(map.id); wait++) {
      if (signal.aborted || current()?.id !== map.id || wait > 100) throw Error(t('Could not load scene.'));
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    return stage(map.id);
  }
  /**
   * Sets the windows aside while the GM marks each step on its map, then goes back to the
   * first map. A step may depend on the shapes of the previous ones. Answers the shapes of
   * every step, or null when one of them was cancelled. Without windows, a failure is thrown.
   */
  async function mark(windows, steps) {
    const origin = current(), owner = windows.at(-1), focused = document.activeElement;
    const aside = windows.filter(row => row.suspend()), results = [];
    // The scene list, where these actions start, would cover part of the map.
    const list = document.getElementById('maps-panel'), covering = list && !list.hasAttribute('data-gw-aside');
    if (covering) list.setAttribute('data-gw-aside', '');
    let failure;
    try {
      for (const step of steps) {
        const { map, ...options } = typeof step === 'function' ? await step(results) : step;
        const shapes = await markMap(await open(map), { ...options, signal, t });
        if (!shapes) return null;
        results.push(shapes);
      }
      return results;
    } catch (error) { if (!owner) throw error; failure = error; return null; }
    finally {
      if (origin && !signal.aborted && current()?.id !== origin.id) await navigate(origin);
      if (covering) list.removeAttribute('data-gw-aside');
      for (const row of aside) row.resume();
      if (focused?.isConnected) focused.focus();
      if (failure && owner?.isConnected) { const alert = owner.querySelector('[role=alert]'); alert.textContent = t(failure.message); alert.hidden = false; }
    }
  }
  const hasFloor = map => Boolean(map?.floor && Number.isFinite(map.floor.bottom));
  const root = map => hasFloor(map) ? maps().find(row => row.id === map.parentId) : map;
  const children = base => maps().filter(row => row.parentId === base?.id && hasFloor(row));
  const level = map => map.floor?.bottom ?? 0;
  const FLOOR_HEIGHT = 3;
  /** The floor right below a map in its building. */
  const below = map => [root(map), ...children(root(map))].filter(row => row && level(row) < level(map)).sort((a, b) => level(b) - level(a))[0];
  const above = map => [root(map), ...children(root(map))].filter(row => row && level(row) > level(map)).sort((a, b) => level(a) - level(b))[0];
  /**
   * Where a map can go in a building: where it already is, above every other floor or below
   * them. Each place is told by the floor next to it, with the heights it stands for.
   */
  function places(base, map) {
    const others = children(base).filter(row => row.id !== map?.id), sorted = [base, ...others].sort((a, b) => level(a) - level(b));
    const top = Math.max(FLOOR_HEIGHT, ...others.map(row => row.floor.top)), low = Math.min(0, ...others.map(row => row.floor.bottom));
    const label = (side, row) => t(side === 'above' ? 'Above {map}' : 'Below {map}').replace('{map}', row.name);
    const result = [
      { value: 'above', label: label('above', sorted.at(-1)), bottom: top, top: top + FLOOR_HEIGHT },
      { value: 'below', label: label('below', sorted[0]), bottom: low - FLOOR_HEIGHT, top: low },
    ];
    if (!hasFloor(map) || map.parentId !== base.id) return result;
    const { bottom, top: height } = map.floor, under = sorted.filter(row => level(row) < bottom).at(-1);
    const here = { value: 'keep', label: under ? label('above', under) : label('below', sorted[0]), bottom, top: height };
    return [here, ...result.filter(row => row.label !== here.label)];
  }
  function track(editor) {
    modal?.close(); modal = editor;
    editor.addEventListener('close', () => { if (modal === editor) modal = undefined; }, { once: true });
    return editor;
  }
  /** Floors share the top left corner of their base map, so only their place in the building is asked. */
  const position = () => [
    { name: 'position', label: t('Position'), options: [], required: true },
    { name: 'bottom', label: t('Lower elevation'), type: 'number', required: true },
    { name: 'top', label: t('Upper elevation'), type: 'number', required: true },
  ];
  /** Fills the heights from the chosen place; they wait, with any other technical field, in a closed section. */
  function positioned(editor, base, map, technical = []) {
    const find = name => editor.querySelector(`[name=${name}]`), select = find('position'), details = document.createElement('details');
    const summary = document.createElement('summary'); summary.textContent = t('More options'); details.className = 'scene-floor-more';
    details.append(summary, ...[...technical, 'bottom', 'top'].map(name => find(name).closest('label')));
    editor.querySelector('[data-fields]').append(details);
    details.addEventListener('invalid', () => { details.open = true; }, true);
    let rows = [];
    const fill = () => { const row = rows.find(row => row.value === select.value); if (row) for (const name of ['bottom', 'top']) find(name).value = row[name]; };
    const update = () => {
      const parent = base(); rows = parent ? places(parent, map) : [];
      select.replaceChildren(...rows.map(row => new Option(row.label, row.value))); fill();
    };
    select.onchange = fill; update();
    return update;
  }
  function value(form) {
    const result = Object.fromEntries(['bottom', 'top'].map(key => [key, Number(form.elements[key].value)]));
    if (!Object.values(result).every(Number.isFinite) || result.bottom >= result.top) throw Error(t('The upper elevation must be greater than the lower elevation.'));
    return result;
  }
  function form(title, fields, save, submitLabel = t('Save')) {
    const editor = track(openFormModal(t(title), fields, async form => {
      try { await save(form); await refresh(); }
      catch (error) { await refresh(); throw Error(t(error.message)); }
    }, { key: 'scene-floor', submitLabel }));
    for (const input of editor.querySelectorAll('input[type=number]')) input.step = 'any';
    return editor;
  }
  const bases = map => maps().filter(row => !hasFloor(row) && canContain(maps(), row.id, map.id));
  function configure(map, base = root(map)) {
    const parents = bases(map);
    const selected = parents.find(row => row.id === base?.id) || parents.find(row => row.id === map.parentId) || parents[0];
    const versions = new Map(parents.map(row => [row.id, row.version]));
    const editor = form(hasFloor(map) ? 'Floor settings' : 'Configure as floor', [
      { name: 'parent', label: t('Base map'), options: parents.map(row => ({ value: row.id, label: row.name })), value: selected?.id, required: true },
      ...position(),
    ], async form => {
      const floor = value(form);
      await command('floor', { mapId: map.id, parentId: form.elements.parent.value,
        expectedVersion: map.version, expectedParentVersion: versions.get(form.elements.parent.value), floor });
      await followHeight(map, floor.bottom, { command, signal, t });
    });
    const parent = editor.querySelector('[name=parent]');
    parent.onchange = positioned(editor, () => parents.find(row => row.id === parent.value), map, hasFloor(map) ? ['parent'] : []);
    editor.querySelector('[type=submit]').disabled = !parents.length;
    return editor;
  }
  function add(map) {
    const base = root(map);
    const eligible = maps().filter(row => row.id !== base.id && !hasFloor(row) && canContain(maps(), base.id, row.id));
    const editor = form('Add floor', [
      { name: 'map', label: t('Map'), options: [{ value: '', label: t('Create map') }, ...eligible.map(row => ({ value: row.id, label: row.name }))] },
      ...position(),
    ], async form => {
      const floor = value(form);
      const selected = eligible.find(row => row.id === form.elements.map.value);
      if (!selected) { editor.close(); createMap(base, floor); return; }
      await command('floor', { mapId: selected.id, parentId: base.id,
        expectedVersion: selected.version, expectedParentVersion: base.version, floor });
      await followHeight(selected, floor.bottom, { command, signal, t });
    });
    positioned(editor, () => base);
    return editor;
  }
  function unlink(map) {
    return track(confirmRemoval({ title: 'Remove floor relationship', name: map.name,
      text: 'Keep this map and its contents as an ordinary submap?', submitLabel: 'Remove relationship',
      action: async () => {
        try { await command('floor', { mapId: map.id, parentId: map.parentId, expectedVersion: map.version, floor: null }); }
        catch (error) { throw Error(t(error.message)); }
        finally { await refresh(); }
      } }));
  }
  async function transfer(destination) {
    const source = current(), base = root(source);
    if (!source || source.id === destination.id || base?.id !== root(destination)?.id) return;
    const response = await fetch(`/api/containers/${source.containerId}/maps/${source.id}/tokens`, { cache: 'no-store', signal });
    if (!response.ok) throw Error(t('Could not load scene.'));
    const state = await response.json(); signal.throwIfAborted();
    if (current()?.id !== source.id || (current()?.levelId ?? null) !== (state.levelId ?? null)) throw Error(t('The scene level changed. Open the action again.'));
    const tokens = state.tokens.filter(row => !row.crossLevel && !row.locked);
    if (!tokens.length) throw Error(t('No tokens available on this level.'));
    const picked = window.gravewrightTokenSelection || [], anchor = tokens.find(row => picked.includes(row.id)) || tokens[0];
    const position = alignedPosition(source, destination, base, anchor);
    const editor = form('Transfer tokens', [
      { name: 'gridX', label: t('Grid X'), type: 'number', value: position.x, required: true },
      { name: 'gridY', label: t('Grid Y'), type: 'number', value: position.y, required: true },
    ], async form => {
      if (current()?.id !== source.id || (current()?.levelId ?? null) !== (source.levelId ?? null)) throw Error(t('The scene level changed. Open the action again.'));
      const ids = [...form.querySelectorAll('[name=tokens]:checked')].map(input => input.value);
      if (!ids.length) throw Error(t('Select one or more objects.'));
      await window.gravewright.tokens.transfer({ mapId: source.id, destinationSceneId: destination.id, destinationLevelId: null,
        tokens: tokens.filter(row => ids.includes(row.id)).map(row => ({ id: row.id, expectedVersion: row.version })),
        gridX: Number(form.elements.gridX.value), gridY: Number(form.elements.gridY.value), formation: 'preserve',
        followUsers: [...form.querySelectorAll('[name=followers]:checked')].map(input => input.value) });
    }, t('Transfer tokens'));
    const heading = document.createElement('strong'); heading.textContent = destination.name; heading.translate = false;
    editor.querySelector('[data-fields]').prepend(heading);
    checklist(editor, 'Tokens', 'tokens', tokens.map(row => ({ id: row.id, name: row.name || row.id })), picked);
    if (destination.visibility === 'players') checklist(editor, 'Players following the transfer', 'followers', players());
    let edited = false;
    const first = () => tokens.find(row => editor.querySelector(`[name=tokens][value="${CSS.escape(row.id)}"]`)?.checked) || anchor;
    const grid = mapGrid(destination), size = () => first().cells || 1;
    editor.querySelector('[name=gridX]').closest('label').before(button('Mark on map', async () => {
      const at = ['gridX', 'gridY'].map(name => Number(editor.querySelector(`[name=${name}]`).value));
      const marked = await mark([editor], [{ map: destination, title: 'Transfer tokens', kind: 'token', size: size(),
        marked: [[[grid.x + at[0] * grid.cell, grid.y + at[1] * grid.cell]]] }]);
      if (!marked) return;
      const [[[x, y]]] = marked[0]; edited = true;
      editor.querySelector('[name=gridX]').value = Number(((x - grid.x) / grid.cell).toFixed(6));
      editor.querySelector('[name=gridY]').value = Number(((y - grid.y) / grid.cell).toFixed(6));
    }, t));
    for (const name of ['gridX', 'gridY']) editor.querySelector(`[name=${name}]`).oninput = () => { edited = true; };
    editor.addEventListener('change', event => {
      if (edited || event.target.name !== 'tokens') return;
      const ids = [...editor.querySelectorAll('[name=tokens]:checked')].map(input => input.value), first = tokens.find(row => ids.includes(row.id));
      if (!first) return;
      const at = alignedPosition(source, destination, base, first);
      editor.querySelector('[name=gridX]').value = at.x; editor.querySelector('[name=gridY]').value = at.y;
    });
  }
  function checklist(editor, label, name, rows, selected = []) {
    const fieldset = document.createElement('fieldset'); fieldset.className = 'scene-floor-choices';
    const legend = document.createElement('legend'); legend.textContent = t(label); fieldset.append(legend);
    for (const row of rows) {
      const line = document.createElement('label'), input = document.createElement('input'), text = document.createElement('span');
      input.type = 'checkbox'; input.name = name; input.value = row.id; input.checked = selected.includes(row.id);
      text.textContent = row.name; text.translate = false; line.append(input, text); fieldset.append(line);
    }
    editor.querySelector('[data-fields]').append(fieldset);
  }
  function legacy(map) {
    return form('View existing floor', [{ name: 'level', label: t('Scene floor'), value: map.levelId || '', options: [
      { value: '', label: t('Base level') }, ...(map.sceneLevels || []).map(row => ({ value: row.id, label: row.name })),
    ] }], async form => {
      await window.gravewright.levels.select({ sceneId: map.id, levelId: form.elements.level.value || null });
      await refresh(); await navigate(maps().find(row => row.id === map.id));
    }, t('View scene'));
  }
  function convert(map) {
    return track(confirmRemoval({ title: 'Convert existing levels to maps', name: `${map.name} (${map.sceneLevels?.length || 0})`,
      text: 'Each existing level becomes a map inside this scene. Objects, tokens, cards and environment settings are preserved. The old level entries are removed.',
      submitLabel: 'Convert', action: async () => {
        try { await command('convert-levels', { mapId: map.id, expectedVersion: map.version }); }
        catch (error) { throw Error(t(error.message)); }
        finally { await refresh(); }
      } }));
  }
  signal.addEventListener('abort', () => modal?.close(true), { once: true });
  return { add, configure, unlink, transfer, legacy, convert,
    /** Both tools start on the map; the lists and numeric editors stay behind More options. */
    async openings(map) {
      // An opening belongs to the upper of two floors, so the lowest one shows those over it.
      if (!below(map)) map = above(map) || map;
      const under = below(map), tools = { command, refresh, mark, signal, t };
      modal?.close();
      if (!under && !(await floorState(map, signal, t)).surfaces?.length) throw Error(t('There is no floor below this map.'));
      if (!under || await drawOpenings(map, { below: under, ...tools })) track(openFloorOpenings(map, tools));
    },
    async stairs(map) {
      const tools = { maps, command, refresh, mark, signal, t };
      modal?.close();
      if (await drawStairs(map, tools)) track(openStairs(map, tools));
    },
    /** Openings and stairs need another floor in the building. */
    connected: map => Boolean(children(root(map)).length),
    canAdd: map => Boolean(root(map)) && layerPath(maps(), root(map).id).length < MAX_LAYERS,
    canConfigure: map => bases(map).length > 0,
    canTransfer: map => current() && current().id !== map.id && root(current())?.id === root(map)?.id };
}
