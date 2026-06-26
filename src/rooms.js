/**
 * Room configuration data for the mushroom farm blueprint.
 */

export const rooms = [
  { type: 'compost',    id: 'Compost Hall',    w: 5, d: 5, h: 3,   color: 0x4caf50, pos: { x: 0, y: 0, z: 0 } },
  { type: 'lab',        id: 'Lab',             w: 4, d: 4, h: 3,   color: 0xffeb3b, pos: { x: 6, y: 0, z: 0 } },
  { type: 'incubation', id: 'Incubation',      w: 3, d: 3, h: 2.5, color: 0x42a5f5, pos: { x: 0, y: 0, z: 6 } },
  { type: 'fruiting',   id: 'Fruiting Room A', w: 3, d: 4, h: 2.5, color: 0xe53935, pos: { x: 6, y: 0, z: 6 } },
  { type: 'fruiting',   id: 'Fruiting Room B', w: 3, d: 4, h: 2.5, color: 0xe53935, pos: { x: 10, y: 0, z: 6 } },
];

/**
 * Returns the center coordinates of a room.
 */
export function roomCenter(room) {
  return {
    x: room.pos.x + room.w / 2,
    z: room.pos.z + room.d / 2,
  };
}

/**
 * Returns the bounding box of a room as { minX, maxX, minZ, maxZ }.
 */
export function roomBounds(room) {
  return {
    minX: room.pos.x,
    maxX: room.pos.x + room.w,
    minZ: room.pos.z,
    maxZ: room.pos.z + room.d,
  };
}

/**
 * Returns a tooltip string for a room.
 */
export function roomTooltip(room) {
  return room.id + '\n' + room.w + 'm x ' + room.d + 'm x ' + room.h + 'm\nType: ' + room.type;
}

/**
 * Filters rooms by type.
 */
export function roomsByType(type) {
  return rooms.filter(r => r.type === type);
}

/**
 * Returns the total floor area of all rooms in square metres.
 */
export function totalFloorArea() {
  return rooms.reduce((sum, r) => sum + r.w * r.d, 0);
}

/**
 * Returns the total volume of all rooms in cubic metres.
 */
export function totalVolume() {
  return rooms.reduce((sum, r) => sum + r.w * r.d * r.h, 0);
}
