/**
 * Layout calculation functions for room furniture, equipment, and dimensions.
 * All functions are pure and return plain position/size objects.
 */

/**
 * Calculates tray dimensions based on room size.
 * Each room has 5 trays arranged in a row.
 * @returns {{ trayW, trayD, trayH, startX, startZ }}
 */
export function trayLayout(room) {
  const { w, d, h, pos } = room;
  const trayCount = 5;
  const gap = 0.05;
  const trayW = (w * 0.78) / trayCount;
  const trayD = d * 0.78;
  const trayH = h * 0.18;
  const startX = pos.x + (w - trayW * trayCount - gap * (trayCount - 1)) / 2;
  const startZ = pos.z + (d - trayD) / 2;
  return { trayW, trayD, trayH, startX, startZ, trayCount, gap };
}

/**
 * Returns the center position { x, y, z } of the i-th tray (0-indexed).
 */
export function trayPosition(room, index) {
  const { trayW, trayD, trayH, startX, startZ, gap } = trayLayout(room);
  const tx = startX + index * (trayW + gap);
  return {
    x: tx + trayW / 2,
    y: trayH / 2,
    z: startZ + trayD / 2,
  };
}

/**
 * Returns sub-section positions within a tray (3 sections per tray).
 */
export function traySections(room, trayIndex) {
  const { trayW, trayD, trayH, startX, startZ, gap } = trayLayout(room);
  const tx = startX + trayIndex * (trayW + gap);
  const sz = startZ + trayD / 2;
  return [0, 1, 2].map(s => ({
    x: tx + trayW / 6 + s * (trayW / 3),
    y: trayH + 0.03,
    z: sz,
  }));
}

/**
 * Returns divider positions within a tray (2 dividers per tray).
 */
export function trayDividers(room, trayIndex) {
  const { trayW, trayD, trayH, startX, startZ, gap } = trayLayout(room);
  const tx = startX + trayIndex * (trayW + gap);
  const divW = 0.04;
  return [1, 2].map(s => ({
    x: tx + (trayW / 3) * s,
    y: trayH / 2 + 0.01,
    z: startZ + trayD / 2,
    divW,
    divH: trayH * 0.9,
    divD: trayD * 0.9,
  }));
}

/**
 * Returns shelf dimensions and position for a room.
 */
export function shelfLayout(room) {
  const { w, d, h, pos } = room;
  const cx = pos.x + w / 2;
  const shelfW = w * 0.8;
  const shelfD = 0.4;
  const shelfH = h * 0.85;
  const shelfZ = pos.z + d * 0.1;
  return {
    w: shelfW,
    d: shelfD,
    h: shelfH,
    position: { x: cx, y: shelfH / 2, z: shelfZ },
    labelPosition: { x: cx, y: shelfH + 0.1, z: shelfZ },
  };
}

/**
 * Returns table dimensions and position for a room.
 */
export function tableLayout(room) {
  const { w, d, pos } = room;
  const cx = pos.x + w / 2;
  const cz = pos.z + d / 2;
  const tableW = 1.2;
  const tableD = 0.8;
  const tableH = 0.75;
  const tableX = pos.x + 1.2;
  const tableZ = cz;

  const legs = [[-1, -1], [-1, 1], [1, -1], [1, 1]].map(([sx, sz]) => ({
    x: tableX + sx * (tableW / 2 - 0.1),
    y: (tableH - 0.05) / 2,
    z: tableZ + sz * (tableD / 2 - 0.1),
  }));

  return {
    w: tableW,
    d: tableD,
    h: tableH,
    topPosition: { x: tableX, y: tableH, z: tableZ },
    legs,
    labelPosition: { x: tableX, y: tableH + 0.15, z: tableZ },
  };
}

/**
 * Returns the humidifier position for a room.
 */
export function humidifierPosition(room) {
  const { w, d, pos } = room;
  return {
    x: pos.x + w - 0.8,
    y: 0.25,
    z: pos.z + d - 0.8,
  };
}

/**
 * Returns the ceiling fan position for a room.
 */
export function fanPosition(room) {
  const { w, d, h, pos } = room;
  return {
    x: pos.x + w / 2,
    y: h - 0.15,
    z: pos.z + d / 2,
  };
}

/**
 * Returns door dimensions and position for a room.
 */
export function doorLayout(room) {
  const doorW = 1.0;
  const doorH = 2.0;
  const doorD = 0.08;
  const doorX = room.pos.x + 0.1 + doorW / 2;
  const doorZ = room.pos.z;
  return {
    w: doorW,
    h: doorH,
    d: doorD,
    position: { x: doorX, y: doorH / 2, z: doorZ },
    labelPosition: { x: doorX, y: doorH + 0.1, z: doorZ - 0.3 },
  };
}

/**
 * Returns window dimensions and position for a room.
 */
export function windowLayout(room) {
  const { w, d, pos } = room;
  const cx = pos.x + w / 2;
  const winW = 1.4;
  const winH = 1.2;
  const winD = 0.08;
  const winZ = pos.z + d;
  return {
    w: winW,
    h: winH,
    d: winD,
    position: { x: cx, y: winH / 2 + 0.3, z: winZ },
  };
}

/**
 * Returns the light fixture position for a room.
 */
export function lightPosition(room) {
  const { w, d, h, pos } = room;
  return {
    x: pos.x + w / 2,
    y: h - 0.05,
    z: pos.z + d / 2,
  };
}

/**
 * Calculates room corner positions (on the floor plane).
 */
export function roomCorners(room) {
  const { w, d, pos } = room;
  return [
    { x: pos.x,     y: 0.04, z: pos.z },
    { x: pos.x + w, y: 0.04, z: pos.z },
    { x: pos.x + w, y: 0.04, z: pos.z + d },
    { x: pos.x,     y: 0.04, z: pos.z + d },
  ];
}

/**
 * Computes the midpoint between two 3D points.
 */
export function midpoint(a, b) {
  return {
    x: (a.x + b.x) / 2,
    y: (a.y + b.y) / 2,
    z: (a.z + b.z) / 2,
  };
}

/**
 * Returns dimension line label positions for a room.
 */
export function dimensionLinePositions(room) {
  const { w, d, h, pos } = room;
  return {
    widthLine: {
      start: { x: pos.x, y: h + 0.5, z: pos.z + d + 0.3 },
      end: { x: pos.x + w, y: h + 0.5, z: pos.z + d + 0.3 },
      label: w + 'm',
    },
    depthLine: {
      start: { x: pos.x - 0.3, y: h + 0.5, z: pos.z },
      end: { x: pos.x - 0.3, y: h + 0.5, z: pos.z + d },
      label: d + 'm',
    },
    heightLabel: {
      position: { x: pos.x + w + 0.3, y: h / 2, z: pos.z },
      label: h + 'm',
    },
  };
}
