/** Maps inside maps, as the scene list shows them (gravewright/maps/layers.py). */

import { alignedPoint, mapGrid } from './map-shapes.js';

/** As in gravewright/maps/layers.py. */
export const MAX_LAYERS = 8;

/** The maps from the largest one to this one. */
export function layerPath(maps, id) {
  const byId = new Map(maps.map(map => [map.id, map])), path = [];
  for (let map = byId.get(id); map && !path.includes(map); map = byId.get(map.parentId)) path.unshift(map);
  return path;
}

/** Every map below this one. */
export function layersBelow(maps, id) {
  const found = [], pending = [id];
  while (pending.length) {
    const parent = pending.pop();
    for (const map of maps) if (map.parentId === parent && map.id !== id && !found.includes(map)) { found.push(map); pending.push(map.id); }
  }
  return found;
}

/** Whether a map may go inside another one: never inside itself, nor beyond the deepest level. */
export function canContain(maps, parentId, id) {
  const below = layersBelow(maps, id), path = layerPath(maps, parentId);
  if (!path.length || parentId === id || below.some(map => map.id === parentId)) return false;
  const top = layerPath(maps, id).length;
  return path.length + Math.max(top, ...below.map(map => layerPath(maps, map.id).length)) - top + 1 <= MAX_LAYERS;
}

/** Maps in list order, each one followed by the maps inside it, with their depth. */
export function layerOrder(maps) {
  const known = new Set(maps.map(map => map.id)), rows = [];
  const add = (map, depth) => { rows.push({ map, depth }); for (const child of maps) if (child.parentId === map.id) add(child, depth + 1); };
  for (const map of maps) if (!known.has(map.parentId)) add(map, 0);
  return rows;
}

/** Map a cell position through the building's physical frame without moving artwork. */
export function alignedPosition(source, target, base, token) {
  const from = mapGrid(source), to = mapGrid(target);
  const [x, y] = alignedPoint(source, target, base, [from.x + token.gridX * from.cell, from.y + token.gridY * from.cell]);
  return { x: (x - to.x) / to.cell, y: (y - to.y) / to.cell };
}
