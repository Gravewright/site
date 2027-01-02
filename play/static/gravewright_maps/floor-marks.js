import { coversMap } from './map-shapes.js';

const SVG = 'http://www.w3.org/2000/svg';
const node = (tag, attributes = {}) => {
  const element = document.createElementNS(SVG, tag);
  for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
  return element;
};

/** Surfaces, openings and stairs of a floor, kept faint in sight of the GM. */
export function floorMarks(surface, board, map, { scenes, t }) {
  const svg = node('svg', { class: 'floor-marks', 'aria-hidden': 'true' });
  surface.append(svg);
  let state = {}, drawn;
  const label = (group, text, [x, y], scale, centered = false) => {
    const line = node('text', centered ? { x, y, 'font-size': 12 / scale, 'text-anchor': 'middle' } : { x: x + 6 / scale, y: y + 16 / scale, 'font-size': 12 / scale });
    line.textContent = text; group.append(line);
  };
  function build(scale) {
    const group = node('g');
    const area = (points, type, enabled) => group.append(node('polygon', { points: points.map(point => point.join(',')).join(' '),
      class: `floor-marks__${type}`, 'data-enabled': enabled, 'vector-effect': 'non-scaling-stroke' }));
    for (const row of state.surfaces || []) {
      // The floor of the whole map has nothing to tell apart; only its openings do.
      const whole = row.kind === 'floor' && coversMap(map, row.polygon);
      if (!whole) area(row.polygon, 'surface', row.enabled);
      for (const hole of row.openings) { area(hole, 'opening', row.enabled); label(group, t('Opening'), [0, 1].map(axis => hole.reduce((sum, point) => sum + point[axis], 0) / hole.length), scale, true); }
      if (!whole) label(group, row.name || t('Floor surface'), row.polygon[0], scale);
    }
    for (const row of state.zones || []) {
      const transition = row.region?.transition, { shape, x, y, width, height } = row.geometry || {};
      if (shape !== 'rect' || !row.region || !transition && row.blueprint) continue;
      area([[x, y], [x + width, y], [x + width, y + height], [x, y + height]], 'stairs', row.enabled);
      const target = transition && scenes().find(scene => scene.id === transition.destinationSceneId);
      label(group, target ? `${row.region.name} → ${target.name}` : row.region.name, [x, y], scale);
    }
    return group;
  }
  function paint() {
    const camera = board.viewport();
    if (!camera) return;
    // Names keep their size on the screen, so only zooming rebuilds them.
    if (drawn?.state !== state || drawn.scale !== camera.scale) { drawn = { state, scale: camera.scale, group: build(camera.scale) }; svg.replaceChildren(drawn.group); }
    drawn.group.setAttribute('transform', `translate(${camera.x} ${camera.y}) scale(${camera.scale})`);
  }
  window.addEventListener('gravewright:map-viewport', paint);
  return {
    update(next) { state = next; paint(); },
    destroy() { window.removeEventListener('gravewright:map-viewport', paint); svg.remove(); },
  };
}
