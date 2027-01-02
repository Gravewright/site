import { HEX_RADIUS, hexAt, hexCenter, isHex } from './hex-grid.js';

/**
 * Shapes a GM marks on a map, as lists of [x, y] in map pixels: the corner of a token is
 * one, a rectangle four and a polygon three or more. Nothing here touches the page.
 */
const EPSILON = 1e-7;

/** The grid of a map in its own displayed pixels. */
export function mapGrid(map) {
  const scale = map.imageScale ?? 1;
  return { type: map.gridType || 'square', cell: (map.gridSize || 70) * scale, x: (map.gridOffsetX || 0) * scale, y: (map.gridOffsetY || 0) * scale };
}
const clamp = (value, maximum) => Math.max(0, Math.min(maximum, value));
const inMap = (map, [x, y]) => [clamp(x, map.width), clamp(y, map.height)];

export const rectangle = ({ x, y, width, height }) => [[x, y], [x + width, y], [x + width, y + height], [x, y + height]];
export function bounds(points) {
  const xs = points.map(p => p[0]), ys = points.map(p => p[1]), x = Math.min(...xs), y = Math.min(...ys);
  return { x, y, width: Math.max(...xs) - x, height: Math.max(...ys) - y };
}

/** The box around the grid cell that contains a point. */
function cellBox(map, [x, y]) {
  const grid = mapGrid(map), column = (x - grid.x) / grid.cell, row = (y - grid.y) / grid.cell;
  let left = Math.floor(column), top = Math.floor(row), width = 1, height = 1;
  if (isHex(grid.type)) {
    const center = hexCenter(grid.type, hexAt(grid.type, { x: column, y: row }));
    if (grid.type === 'hex-horizontal') width = 2 * HEX_RADIUS; else height = 2 * HEX_RADIUS;
    left = center.x - width / 2; top = center.y - height / 2;
  }
  return { x: grid.x + left * grid.cell, y: grid.y + top * grid.cell, width: width * grid.cell, height: height * grid.cell };
}

/** A drag as a rectangle inside the map; on the grid it takes every cell it touches at its ends. */
export function dragRectangle(map, from, to, snap) {
  const corners = snap ? [from, to].flatMap(point => rectangle(cellBox(map, inMap(map, point)))) : [from, to];
  const box = bounds(corners.map(point => inMap(map, point)));
  return box.width > EPSILON && box.height > EPSILON ? rectangle(box) : null;
}

/** The corner of the grid closest to a point: the center of a hexagon when there are hexagons. */
export function snapPoint(map, point, snap) {
  const at = inMap(map, point), grid = mapGrid(map);
  if (!snap) return at;
  if (isHex(grid.type)) { const box = cellBox(map, at); return inMap(map, [box.x + box.width / 2, box.y + box.height / 2]); }
  return inMap(map, [grid.x + Math.round((at[0] - grid.x) / grid.cell) * grid.cell, grid.y + Math.round((at[1] - grid.y) / grid.cell) * grid.cell]);
}

/** Top left corner of a token of this many cells centered on a point, kept inside the map. */
export function placeToken(map, point, size, snap) {
  const grid = mapGrid(map), half = size * grid.cell / 2;
  let [x, y] = inMap(map, point);
  if (snap && isHex(grid.type)) { const box = cellBox(map, [x, y]); x = box.x + box.width / 2; y = box.y + box.height / 2; }
  x -= half; y -= half;
  if (snap && !isHex(grid.type)) { x = grid.x + Math.round((x - grid.x) / grid.cell) * grid.cell; y = grid.y + Math.round((y - grid.y) / grid.cell) * grid.cell; }
  return [Math.max(grid.x, Math.min(map.width - half * 2, x)), Math.max(grid.y, Math.min(map.height - half * 2, y))];
}

/** Turns of a polygon at each corner: all positive or all negative when it is convex. */
const turn = (a, b, c) => (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]);
const turns = points => points.map((b, index) => turn(points.at(index - 1), b, points[(index + 1) % points.length]));
const edges = points => points.map((a, index) => [a, points[(index + 1) % points.length]]);
const area = points => edges(points).reduce((sum, [a, b]) => sum + a[0] * b[1] - a[1] * b[0], 0) / 2;
const near = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) <= 1e-6;
/** The corners that matter: neither repeated nor in the middle of a straight side. */
function corners(points) {
  const result = points.filter((point, index) => index === 0 || !near(point, points[index - 1]));
  if (result.length > 1 && near(result[0], result.at(-1))) result.pop();
  const straight = turns(result);
  return result.filter((_, index) => Math.abs(straight[index]) > EPSILON);
}
/** The outline of a surface must be convex on the server. */
export function convexPolygon(points) {
  const result = corners(points);
  if (result.length < 3) return null;
  const signs = turns(result), side = Math.sign(signs[0]);
  if (!side || !signs.every(turn => turn * side > EPSILON)) return null;
  // A star turns to the same side too, but goes around more than once.
  const around = result.reduce((sum, b, index) => {
    const a = result.at(index - 1), c = result[(index + 1) % result.length];
    const angle = Math.atan2(c[1] - b[1], c[0] - b[0]) - Math.atan2(b[1] - a[1], b[0] - a[0]);
    return sum + Math.atan2(Math.sin(angle), Math.cos(angle));
  }, 0);
  return Math.abs(Math.abs(around) - 2 * Math.PI) < .01 ? result : null;
}

const onEdge = (p, [a, b]) => {
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]), along = ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / length;
  return along >= -1e-6 && along <= length + 1e-6 && Math.abs(turn(a, b, p)) / length <= 1e-6;
};
/** The points two edges share: a crossing, or the ends of one that lie on the other. */
function meeting([a, b], [c, d]) {
  const ends = [...[c, d].filter(p => onEdge(p, [a, b])), ...[a, b].filter(p => onEdge(p, [c, d]))];
  if (ends.length) return ends;
  const dx = b[0] - a[0], dy = b[1] - a[1], ex = d[0] - c[0], ey = d[1] - c[1], scale = dx * ey - dy * ex;
  if (Math.abs(scale) <= EPSILON) return [];
  const t = ((c[0] - a[0]) * ey - (c[1] - a[1]) * ex) / scale, u = ((c[0] - a[0]) * dy - (c[1] - a[1]) * dx) / scale;
  return t > 0 && t < 1 && u > 0 && u < 1 ? [[a[0] + t * dx, a[1] + t * dy]] : [];
}
/** Whether a line through these points crosses or touches itself. */
export function crossesItself(points, closed = false) {
  const sides = closed ? edges(points) : edges(points).slice(0, -1);
  return sides.some((side, index) => sides.slice(index + 1).some((other, offset) => {
    const next = offset === 0, last = closed && index === 0 && offset === sides.length - 2;
    const shared = next ? side[1] : last ? side[0] : null;
    return meeting(side, other).some(point => !shared || !near(point, shared));
  }));
}
/** An opening may have any shape whose sides do not cross. */
export function simplePolygon(points) {
  const result = corners(points);
  return result.length > 2 && Math.abs(area(result)) > EPSILON && !crossesItself(result, true) ? result : null;
}
/** Where a point is: 1 inside a polygon of any shape, 0 on its border, -1 outside. */
function place(points, p) {
  let inside = false;
  for (const [a, b] of edges(points)) {
    if (onEdge(p, [a, b])) return 0;
    if (a[1] > p[1] !== b[1] > p[1] && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) inside = !inside;
  }
  return inside ? 1 : -1;
}
export const insideShape = (points, p) => place(points, p) > 0;

/** Whether every corner is inside a convex outline, without touching it. */
export function containsShape(outline, points) {
  const side = Math.sign(turns(outline)[0]);
  return points.every(([x, y]) => outline.every((a, index) => {
    const b = outline[(index + 1) % outline.length];
    return ((b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0])) * side > EPSILON;
  }));
}
/** Whether a convex outline takes the whole map, its borders included. */
export function coversMap(map, outline) {
  const side = Math.sign(turns(outline)[0]);
  return rectangle({ x: 0, y: 0, width: map.width, height: map.height }).every(([x, y]) => outline.every((a, index) => {
    const b = outline[(index + 1) % outline.length];
    return ((b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0])) * side >= -EPSILON;
  }));
}
/** The single outline around two shapes, or null when they stay apart, touch at a corner or close a ring. */
function joined(first, second) {
  const shapes = [first, second].map(shape => area(shape) > 0 ? shape : shape.toReversed()), sides = shapes.map(edges);
  const stops = sides.map(list => list.map(side => [...side]));
  sides[0].forEach((side, a) => sides[1].forEach((other, b) => {
    for (const point of meeting(side, other)) { stops[0][a].push(point); stops[1][b].push(point); }
  }));
  const next = new Map(), key = point => point.map(value => Math.round(value * 1e4)).join();
  for (const [index, list] of sides.entries()) for (const [row, [a, b]] of list.entries()) {
    const along = p => (p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1]);
    const points = stops[index][row].sort((p, q) => along(p) - along(q)).filter((p, at, all) => !at || !near(p, all[at - 1]));
    for (let at = 1; at < points.length; at++) {
      const from = points[at - 1], to = points[at], middle = [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2], where = place(shapes[1 - index], middle);
      // A side they share stays once when both are on the same side of it, and disappears between them.
      const same = where === 0 && sides[1 - index].some(([c, d]) => onEdge(middle, [c, d]) && (to[0] - from[0]) * (d[0] - c[0]) + (to[1] - from[1]) * (d[1] - c[1]) > 0);
      if (where > 0 || where === 0 && (index || !same)) continue;
      if (next.has(key(from))) return null;
      next.set(key(from), to);
    }
  }
  const [start] = next.keys(), result = []; let at = start;
  while (next.has(at)) { const to = next.get(at); next.delete(at); result.push(to); at = key(to); }
  const outline = next.size || at !== start ? null : simplePolygon(result);
  return outline && outline.length <= 64 ? outline : null;
}
/** The same shapes with those that meet joined into one outline. */
export function mergeShapes(shapes) {
  const result = [];
  for (let shape of shapes) {
    for (let index = 0; index < result.length;) {
      const both = joined(result[index], shape);
      if (both) { shape = both; result.splice(index, 1); index = 0; } else index++;
    }
    result.push(shape);
  }
  return result;
}

/** One grid cell at the middle of the map. */
export const middleCell = map => dragRectangle(map, [map.width / 2, map.height / 2], [map.width / 2, map.height / 2], true);

const units = (map, base) => (map.measureValue ?? 1) / mapGrid(map).cell * (base.gridSize ?? 70) / (base.measureValue ?? 1);
/** The same physical place on another floor of the building, in the pixels of that map. */
export function alignedPoint(source, target, base, point) {
  return ['offsetX', 'offsetY'].map((offset, axis) =>
    (point[axis] * units(source, base) + (source.floor?.[offset] ?? 0) - (target.floor?.[offset] ?? 0)) / units(target, base));
}
/** The same area on another floor, on its grid; null when it falls outside that map. */
export function alignedRectangle(source, target, base, points) {
  const box = bounds(points.map(point => alignedPoint(source, target, base, point)));
  if (box.x + box.width <= 0 || box.y + box.height <= 0 || box.x >= target.width || box.y >= target.height) return null;
  // The far corner belongs to the cell before it, unless the area ends past that line.
  const inset = Math.min(box.width, box.height) * .01;
  return dragRectangle(target, [box.x + inset, box.y + inset], [box.x + box.width - inset, box.y + box.height - inset], true);
}
