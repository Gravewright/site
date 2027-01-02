import { confirmRemoval } from '/static/gravewright_table/form-modal.js';
import { registerEscapeClose } from '/static/gravewright_web/escape.js';
import { crossesItself, insideShape, mapGrid, mergeShapes, convexPolygon, simplePolygon, dragRectangle, placeToken, rectangle, snapPoint } from './map-shapes.js';

const crossing = 'The lines cannot cross each other.';
const SVG = 'http://www.w3.org/2000/svg';
const node = (tag, attributes = {}) => {
  const element = document.createElementNS(SVG, tag);
  for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
  return element;
};
// Areas follow the grid and freehand outlines do not, unless the GM says otherwise.
const snaps = { rect: true, polygon: false, token: true };
let cancelOpen;

/**
 * Lets the GM mark shapes over the open map. Answers a list of shapes, or null when the
 * marking was cancelled or the map left the screen.
 *
 * `kind` is rect, polygon or token; `kinds` offers a choice among them. `marked`
 * starts the list, `context` shows other shapes, and `check(shape, others)` answers what
 * is wrong with a shape. Without `multiple`, a new shape replaces the previous one; with
 * it, shapes that meet become one outline. Polygons take any shape, or only `convex` ones.
 *
 * `existing` shows what is already saved, as { points, label, name, remove }. Clicking one
 * that has `remove`, or one of several shapes, offers to remove it. `choice` adds a select,
 * `note` a short status and `more` a way to the full editor. With `save`, the marks stay on
 * the map until it succeeds.
 */
export function markMap({ surface, board, map }, { title, kind = 'rect', kinds = [kind], marked = [], context = [], size = 1,
  multiple = false, convex = false, existing = [], removal = 'Remove', choice, note = '', more, save, minimum = multiple ? 0 : 1, submitLabel = 'Done', check, signal, t }) {
  cancelOpen?.();
  const cover = document.createElement('div'), svg = node('svg', { 'aria-hidden': 'true' });
  cover.className = 'map-marker'; cover.tabIndex = 0; cover.append(svg);
  cover.setAttribute('role', 'application'); cover.setAttribute('aria-modal', 'true'); cover.setAttribute('aria-label', `${t(title)}: ${map.name}`);
  const panel = document.createElement('section'), id = 'map-marker-' + crypto.randomUUID();
  panel.className = 'gw-module-window map-marker-window'; panel.tabIndex = -1;
  panel.dataset.movable = ''; panel.dataset.windowKey = 'map-marker'; panel.dataset.windowSizing = 'content'; panel.dataset.windowTopBoundary = '.game-menubar';
  panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-labelledby', id);
  panel.innerHTML = '<header data-move-handle><strong></strong><button type="button" data-close>×</button></header><div class="gw-module-window__body"><b translate="no"></b><span data-note></span><label data-choice><span></span><select></select></label><label data-kinds><span></span><select></select></label><div data-options><label data-snap><input type="checkbox"><span></span></label><button type="button" data-more></button></div><p role="alert" hidden></p><footer><button type="button" data-remove></button><button type="button" data-undo></button><button type="button" data-cancel></button><button type="button" data-done></button></footer></div>';
  const find = selector => panel.querySelector(selector);
  find('strong').id = id; find('strong').textContent = t(title); find('b').textContent = map.name;
  find('[data-close]').setAttribute('aria-label', t('Close'));
  find('[data-kinds] span').textContent = t('Shape'); find('[data-snap] span').textContent = t('Snap to grid');
  find('[data-note]').textContent = note; find('[data-note]').hidden = !note;
  for (const [selector, label] of [['[data-more]', 'More options'], ['[data-remove]', 'Remove'], ['[data-undo]', 'Undo'], ['[data-cancel]', 'Cancel'], ['[data-done]', submitLabel]]) find(selector).textContent = t(label);
  find('[data-more]').hidden = !more; find('[data-choice]').hidden = !choice;
  if (choice) {
    const select = find('[data-choice] select'); find('[data-choice] span').textContent = t(choice.label);
    for (const option of choice.options) select.add(new Option(option.label, option.value));
    select.value = choice.value; select.translate = false; select.onchange = () => choice.change(select.value);
  }
  const shapeChoice = find('[data-kinds] select'), snapping = find('[data-snap] input'), alert = find('[role=alert]');
  for (const value of kinds) shapeChoice.add(new Option(t(value === 'polygon' ? 'Polygon' : 'Rectangle'), value));
  shapeChoice.value = kind; find('[data-kinds]').hidden = kinds.length < 2;

  let shapes = marked.map(shape => structuredClone(shape)), draft = [], cursor, pressed, problem = '', items = [...existing], selected, busy = false, slip = '';
  // Every change comes back with Undo.
  const history = [];
  const active = () => shapeChoice.value;
  const cell = mapGrid(map).cell;

  return new Promise(resolve => {
    const listeners = new AbortController(), view = surface.ownerDocument.defaultView;
    const finish = value => {
      if (listeners.signal.aborted) return;
      listeners.abort(); stopEscape(); cancelOpen = undefined;
      cover.remove(); panel.dispatchEvent(new Event('close')); panel.remove();
      resolve(value);
    };
    const cancel = cancelOpen = () => { if (!busy) finish(null); };
    // Escape gives up the polygon being drawn before the whole marking.
    const stopEscape = registerEscapeClose(cover, () => { if (draft.length) { draft = []; slip = ''; problem = wrong(); draw(); } else cancel(); });
    const wrong = () => {
      if (convex && draft.length > 2 && !convexPolygon(draft)) return 'The polygon must be convex.';
      for (const [index, shape] of shapes.entries()) { const error = check?.(shape, shapes.filter((_, other) => other !== index)); if (error) return error; }
      return '';
    };
    const ready = () => !problem && !draft.length && shapes.length >= minimum;

    function draw() {
      const camera = board.viewport();
      if (!camera) return;
      const group = node('g', { transform: `translate(${camera.x} ${camera.y}) scale(${camera.scale})` });
      const add = (points, type, closed = true) => group.append(node(closed ? 'polygon' : 'polyline', {
        points: points.map(point => point.join(',')).join(' '), class: `map-marker__${type}`, 'vector-effect': 'non-scaling-stroke' }));
      const show = (points, type) => {
        if (active() === 'token') add(rectangle({ x: points[0][0], y: points[0][1], width: size * cell, height: size * cell }), type);
        else add(points, type);
      };
      for (const shape of context) add(shape, 'context');
      for (const item of items) {
        add(item.points, item === selected ? 'selected' : 'existing');
        const [x, y] = item.points[0], text = node('text', { x: x + 6 / camera.scale, y: y + 16 / camera.scale, 'font-size': 12 / camera.scale });
        text.textContent = item.label; group.append(text);
      }
      for (const shape of shapes) show(shape, shape === selected ? 'selected' : 'shape');
      const preview = pending();
      if (preview) show(preview, 'preview');
      if (draft.length) {
        const outline = cursor ? [...draft, snapPoint(map, cursor, snap())] : draft;
        add(outline, 'draft', outline.length > 2);
        for (const [x, y] of draft) group.append(node('circle', { cx: x, cy: y, r: 4 / camera.scale, class: 'map-marker__corner', 'vector-effect': 'non-scaling-stroke' }));
      }
      svg.replaceChildren(group);
      const message = slip || problem; alert.textContent = message ? t(message) : ''; alert.hidden = !message;
      snapping.checked = snap();
      find('[data-remove]').hidden = !selected;
      find('[data-undo]').disabled = busy || !draft.length && !history.length;
      find('[data-done]').disabled = busy || !ready() && !closable();
      for (const name of ['remove', 'cancel', 'close', 'more']) find(`[data-${name}]`).disabled = busy;
    }
    /** What pressing or releasing here would mark. */
    function pending() {
      if (!cursor) return null;
      if (active() === 'rect') return dragRectangle(map, pressed?.from ?? cursor, cursor, snap());
      return active() === 'token' ? [placeToken(map, cursor, size, snap())] : null;
    }
    const snap = () => snaps[active()];
    const closable = () => draft.length > 2 && (convex ? convexPolygon : simplePolygon)(draft);
    /** Adds a corner, unless the new side would cross the others. */
    function corner(point) {
      if (draft.length >= 64 || draft.some(row => row.every((value, axis) => value === point[axis]))) return;
      if (!convex && draft.length > 1 && crossesItself([...draft, point])) { slip = crossing; return; }
      draft.push(point); problem = wrong();
    }
    function change(next) { history.push(shapes); shapes = next; selected = undefined; problem = wrong(); }
    function keep(shape) {
      if (!shape) return;
      const next = multiple ? [...shapes, shape] : [shape];
      change(multiple ? mergeShapes(next) : next);
    }
    /** What a click, rather than a drag, would select. */
    function hit(point) {
      if (active() === 'token' || draft.length || Math.hypot(point[0] - pressed.from[0], point[1] - pressed.from[1]) * board.viewport().scale > 4) return undefined;
      return items.find(item => item.remove && insideShape(item.points, point)) || multiple && shapes.find(shape => insideShape(shape, point)) || undefined;
    }
    function removeSelected() {
      const target = selected, item = items.includes(target) ? target : undefined;
      if (!target || busy) return;
      confirmRemoval({ title: removal, name: item?.name, submitLabel: 'Remove', action: async () => {
        if (item) { await item.remove(); items = items.filter(row => row !== item); selected = undefined; }
        else change(shapes.filter(shape => shape !== target));
        if (!listeners.signal.aborted) draw();
      } })?.addEventListener('close', () => { if (cover.isConnected) cover.focus({ preventScroll: true }); }, { once: true });
    }
    function closePolygon() {
      const shape = closable();
      if (!shape) { if (draft.length > 2 && !convex) { slip = crossing; draw(); } return false; }
      draft = []; keep(shape); draw();
      return true;
    }
    function undo() {
      slip = '';
      if (draft.length) draft.pop();
      else if (history.length) shapes = history.pop();
      selected = undefined; problem = wrong(); draw();
    }
    async function done() {
      if (busy || draft.length && !closePolygon() || !ready()) return;
      if (!save) { finish(shapes); return; }
      busy = true; draw();
      let failure;
      try { await save(shapes); } catch (error) { failure = error.message; }
      busy = false;
      if (failure === undefined) finish(shapes);
      else if (!listeners.signal.aborted) { draw(); alert.textContent = t(failure); alert.hidden = false; }
    }
    const world = event => { const point = board.worldAt({ x: event.clientX, y: event.clientY }); return [point.x, point.y]; };
    const inside = ([x, y]) => x >= 0 && y >= 0 && x <= map.width && y <= map.height;
    // The tools of the map take pointers on their way down to the surface, so the marks read them on the window first.
    const pointer = {
      pointerdown(event) {
        if (event.button !== 0 || pressed) return;
        event.stopPropagation(); event.preventDefault(); if (busy) return; cover.focus({ preventScroll: true });
        const from = world(event);
        if (!inside(from)) return;
        slip = '';
        pressed = { id: event.pointerId, from }; cursor = from; cover.setPointerCapture(event.pointerId); draw();
      },
      pointermove(event) {
        if (pressed && pressed.id !== event.pointerId) return;
        const point = world(event); cursor = pressed || inside(point) ? point : undefined;
        if (pressed) event.stopPropagation();
        draw();
      },
      pointerup(event) {
        if (pressed?.id !== event.pointerId) return;
        event.stopPropagation(); cursor = world(event);
        const target = hit(cursor);
        if (target) selected = target;
        else if (active() === 'polygon') {
          const point = snapPoint(map, cursor, snap()), first = draft[0], near = 10 / board.viewport().scale; selected = undefined;
          if (draft.length > 2 && (Math.hypot(cursor[0] - first[0], cursor[1] - first[1]) < near || point.every((value, axis) => value === first[axis]))) closePolygon();
          else corner(point);
        } else keep(pending());
        pressed = undefined;
        if (event.pointerType === 'touch') cursor = undefined;
        draw();
      },
      pointercancel(event) { if (pressed?.id === event.pointerId) { pressed = cursor = undefined; draw(); } },
      click(event) { event.stopPropagation(); },
      dblclick(event) {
        event.stopPropagation();
        // The second press of a double click may have left one more corner beside the last.
        const last = draft.at(-1), before = draft.at(-2);
        if (before && Math.hypot(last[0] - before[0], last[1] - before[1]) * board.viewport().scale < 5) draft.pop();
        if (draft.length > 2) closePolygon();
      },
      contextmenu(event) { event.stopPropagation(); event.preventDefault(); },
    };
    const options = { signal: listeners.signal, capture: true };
    for (const type of Object.keys(pointer)) view.addEventListener(type, event => { if (cover.contains(event.target)) pointer[type](event); }, options);
    cover.addEventListener('pointerleave', () => { if (!pressed) { cursor = undefined; draw(); } }, { signal: listeners.signal });
    cover.addEventListener('keydown', event => {
      // Enter closes an open polygon first; a held key does not go on to finish the marking.
      if (event.key === 'Enter') { if (!event.repeat) { if (draft.length) closePolygon(); else done(); } }
      else if (event.key === 'Delete' && selected) removeSelected();
      else if (busy) return;
      else if (event.key === 'Backspace' || (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'z') undo();
      else return;
      event.preventDefault(); event.stopPropagation();
    }, { signal: listeners.signal });
    shapeChoice.onchange = () => { draft = []; slip = ''; selected = undefined; problem = wrong(); draw(); };
    snapping.onchange = () => { snaps[active()] = snapping.checked; draw(); };
    find('[data-undo]').onclick = undo; find('[data-done]').onclick = done;
    find('[data-remove]').onclick = removeSelected; find('[data-more]').onclick = () => { cancel(); more(); };
    find('[data-cancel]').onclick = find('[data-close]').onclick = cancel;
    const left = () => { if (!cover.isConnected) finish(null); };
    window.addEventListener('gravewright:map-viewport', draw, { signal: listeners.signal });
    window.addEventListener('gravewright:module-scene', left, { signal: listeners.signal });
    signal?.addEventListener('abort', () => finish(null), { once: true, signal: listeners.signal });
    surface.append(cover); document.body.append(panel);
    problem = wrong(); draw(); cover.focus({ preventScroll: true });
    if (signal?.aborted) cancel();
  });
}
