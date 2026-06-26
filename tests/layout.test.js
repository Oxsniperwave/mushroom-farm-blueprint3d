import { describe, it, expect } from 'vitest';
import {
  trayLayout,
  trayPosition,
  traySections,
  trayDividers,
  shelfLayout,
  tableLayout,
  humidifierPosition,
  fanPosition,
  doorLayout,
  windowLayout,
  lightPosition,
  roomCorners,
  midpoint,
  dimensionLinePositions,
} from '../src/layout.js';
import { rooms } from '../src/rooms.js';

const compost = rooms[0]; // 5x5x3 at (0,0,0)
const lab = rooms[1];     // 4x4x3 at (6,0,0)
const incub = rooms[2];   // 3x3x2.5 at (0,0,6)

describe('trayLayout', () => {
  it('returns 5 trays per room', () => {
    const layout = trayLayout(compost);
    expect(layout.trayCount).toBe(5);
  });

  it('tray dimensions scale with room size', () => {
    const lCompost = trayLayout(compost);
    const lLab = trayLayout(lab);
    expect(lCompost.trayW).toBeGreaterThan(lLab.trayW);
    expect(lCompost.trayD).toBeGreaterThan(lLab.trayD);
  });

  it('tray height scales with room height', () => {
    const lCompost = trayLayout(compost);
    expect(lCompost.trayH).toBeCloseTo(3 * 0.18);
  });

  it('tray width is w*0.78/5', () => {
    const layout = trayLayout(compost);
    expect(layout.trayW).toBeCloseTo(5 * 0.78 / 5);
  });

  it('gap between trays is 0.05', () => {
    expect(trayLayout(compost).gap).toBe(0.05);
  });

  it('trays are centered horizontally in the room', () => {
    const layout = trayLayout(compost);
    const totalTraysWidth = layout.trayW * 5 + layout.gap * 4;
    const expectedStart = compost.pos.x + (compost.w - totalTraysWidth) / 2;
    expect(layout.startX).toBeCloseTo(expectedStart);
  });

  it('trays are centered depth-wise in the room', () => {
    const layout = trayLayout(compost);
    const expectedStartZ = compost.pos.z + (compost.d - layout.trayD) / 2;
    expect(layout.startZ).toBeCloseTo(expectedStartZ);
  });
});

describe('trayPosition', () => {
  it('returns center of each tray', () => {
    for (let i = 0; i < 5; i++) {
      const pos = trayPosition(compost, i);
      expect(pos.x).toBeDefined();
      expect(pos.y).toBeDefined();
      expect(pos.z).toBeDefined();
    }
  });

  it('trays are ordered left to right (increasing x)', () => {
    const positions = Array.from({ length: 5 }, (_, i) => trayPosition(compost, i));
    for (let i = 1; i < 5; i++) {
      expect(positions[i].x).toBeGreaterThan(positions[i - 1].x);
    }
  });

  it('all trays share the same y and z', () => {
    const positions = Array.from({ length: 5 }, (_, i) => trayPosition(compost, i));
    for (let i = 1; i < 5; i++) {
      expect(positions[i].y).toBeCloseTo(positions[0].y);
      expect(positions[i].z).toBeCloseTo(positions[0].z);
    }
  });

  it('y is half the tray height', () => {
    const layout = trayLayout(compost);
    const pos = trayPosition(compost, 0);
    expect(pos.y).toBeCloseTo(layout.trayH / 2);
  });
});

describe('traySections', () => {
  it('returns 3 sections per tray', () => {
    const sections = traySections(compost, 0);
    expect(sections).toHaveLength(3);
  });

  it('sections are ordered left to right', () => {
    const sections = traySections(compost, 0);
    for (let i = 1; i < 3; i++) {
      expect(sections[i].x).toBeGreaterThan(sections[i - 1].x);
    }
  });

  it('all sections share the same z', () => {
    const sections = traySections(compost, 2);
    expect(sections[0].z).toBeCloseTo(sections[1].z);
    expect(sections[1].z).toBeCloseTo(sections[2].z);
  });
});

describe('trayDividers', () => {
  it('returns 2 dividers per tray', () => {
    const divs = trayDividers(compost, 0);
    expect(divs).toHaveLength(2);
  });

  it('dividers are positioned within the tray width', () => {
    const layout = trayLayout(compost);
    const divs = trayDividers(compost, 0);
    const trayStart = layout.startX;
    const trayEnd = trayStart + layout.trayW;
    for (const div of divs) {
      expect(div.x).toBeGreaterThan(trayStart);
      expect(div.x).toBeLessThan(trayEnd);
    }
  });

  it('divider dimensions are smaller than tray dimensions', () => {
    const layout = trayLayout(compost);
    const divs = trayDividers(compost, 0);
    expect(divs[0].divH).toBeLessThan(layout.trayH);
    expect(divs[0].divD).toBeLessThan(layout.trayD);
  });

  it('divider width is fixed at 0.04', () => {
    const divs = trayDividers(compost, 0);
    expect(divs[0].divW).toBe(0.04);
    expect(divs[1].divW).toBe(0.04);
  });
});

describe('shelfLayout', () => {
  it('shelf width is 80% of room width', () => {
    const shelf = shelfLayout(compost);
    expect(shelf.w).toBeCloseTo(compost.w * 0.8);
  });

  it('shelf height is 85% of room height', () => {
    const shelf = shelfLayout(compost);
    expect(shelf.h).toBeCloseTo(compost.h * 0.85);
  });

  it('shelf depth is fixed at 0.4', () => {
    expect(shelfLayout(compost).d).toBe(0.4);
    expect(shelfLayout(lab).d).toBe(0.4);
  });

  it('shelf is centered along room width', () => {
    const shelf = shelfLayout(compost);
    expect(shelf.position.x).toBeCloseTo(compost.pos.x + compost.w / 2);
  });

  it('shelf position y is half the shelf height', () => {
    const shelf = shelfLayout(compost);
    expect(shelf.position.y).toBeCloseTo(shelf.h / 2);
  });

  it('label is above the shelf', () => {
    const shelf = shelfLayout(compost);
    expect(shelf.labelPosition.y).toBeGreaterThan(shelf.position.y);
  });
});

describe('tableLayout', () => {
  it('table has 4 legs', () => {
    const table = tableLayout(compost);
    expect(table.legs).toHaveLength(4);
  });

  it('table dimensions are fixed', () => {
    const table = tableLayout(compost);
    expect(table.w).toBe(1.2);
    expect(table.d).toBe(0.8);
    expect(table.h).toBe(0.75);
  });

  it('table top y equals table height', () => {
    const table = tableLayout(compost);
    expect(table.topPosition.y).toBe(0.75);
  });

  it('legs are positioned symmetrically', () => {
    const table = tableLayout(compost);
    const legs = table.legs;
    const centerX = (legs[0].x + legs[2].x) / 2;
    const centerZ = (legs[0].z + legs[1].z) / 2;
    expect(centerX).toBeCloseTo(table.topPosition.x);
    expect(centerZ).toBeCloseTo(table.topPosition.z);
  });

  it('label is above the table top', () => {
    const table = tableLayout(compost);
    expect(table.labelPosition.y).toBeGreaterThan(table.topPosition.y);
  });
});

describe('humidifierPosition', () => {
  it('is near the far corner of the room', () => {
    const pos = humidifierPosition(compost);
    expect(pos.x).toBe(compost.pos.x + compost.w - 0.8);
    expect(pos.z).toBe(compost.pos.z + compost.d - 0.8);
  });

  it('is inside the room bounds', () => {
    for (const room of rooms) {
      const pos = humidifierPosition(room);
      expect(pos.x).toBeGreaterThanOrEqual(room.pos.x);
      expect(pos.x).toBeLessThanOrEqual(room.pos.x + room.w);
      expect(pos.z).toBeGreaterThanOrEqual(room.pos.z);
      expect(pos.z).toBeLessThanOrEqual(room.pos.z + room.d);
    }
  });

  it('y is fixed at 0.25', () => {
    expect(humidifierPosition(compost).y).toBe(0.25);
  });
});

describe('fanPosition', () => {
  it('is centered horizontally in the room', () => {
    const pos = fanPosition(compost);
    expect(pos.x).toBeCloseTo(compost.pos.x + compost.w / 2);
    expect(pos.z).toBeCloseTo(compost.pos.z + compost.d / 2);
  });

  it('is near the ceiling', () => {
    const pos = fanPosition(compost);
    expect(pos.y).toBe(compost.h - 0.15);
  });
});

describe('doorLayout', () => {
  it('door dimensions are fixed', () => {
    const door = doorLayout(compost);
    expect(door.w).toBe(1.0);
    expect(door.h).toBe(2.0);
    expect(door.d).toBe(0.08);
  });

  it('door is on the front wall (z = pos.z)', () => {
    const door = doorLayout(compost);
    expect(door.position.z).toBe(compost.pos.z);
  });

  it('door is near the left side of the room', () => {
    const door = doorLayout(compost);
    expect(door.position.x).toBeCloseTo(compost.pos.x + 0.1 + 0.5);
  });

  it('door center y is half the door height', () => {
    const door = doorLayout(compost);
    expect(door.position.y).toBe(1.0);
  });

  it('label is above the door', () => {
    const door = doorLayout(compost);
    expect(door.labelPosition.y).toBeGreaterThan(door.position.y + door.h / 2);
  });
});

describe('windowLayout', () => {
  it('window is on the back wall (z = pos.z + d)', () => {
    const win = windowLayout(compost);
    expect(win.position.z).toBe(compost.pos.z + compost.d);
  });

  it('window is centered along width', () => {
    const win = windowLayout(compost);
    expect(win.position.x).toBeCloseTo(compost.pos.x + compost.w / 2);
  });

  it('window dimensions are fixed', () => {
    const win = windowLayout(compost);
    expect(win.w).toBe(1.4);
    expect(win.h).toBe(1.2);
    expect(win.d).toBe(0.08);
  });
});

describe('lightPosition', () => {
  it('is centered in the room', () => {
    const pos = lightPosition(compost);
    expect(pos.x).toBeCloseTo(compost.pos.x + compost.w / 2);
    expect(pos.z).toBeCloseTo(compost.pos.z + compost.d / 2);
  });

  it('is just below the ceiling', () => {
    const pos = lightPosition(compost);
    expect(pos.y).toBe(compost.h - 0.05);
  });
});

describe('roomCorners', () => {
  it('returns 4 corners', () => {
    expect(roomCorners(compost)).toHaveLength(4);
  });

  it('corners form a rectangle matching room footprint', () => {
    const corners = roomCorners(compost);
    const xs = corners.map(c => c.x);
    const zs = corners.map(c => c.z);
    expect(Math.max(...xs) - Math.min(...xs)).toBeCloseTo(compost.w);
    expect(Math.max(...zs) - Math.min(...zs)).toBeCloseTo(compost.d);
  });

  it('all corners are at y = 0.04', () => {
    for (const corner of roomCorners(compost)) {
      expect(corner.y).toBe(0.04);
    }
  });
});

describe('midpoint', () => {
  it('computes midpoint of two points', () => {
    const m = midpoint({ x: 0, y: 0, z: 0 }, { x: 10, y: 4, z: 6 });
    expect(m.x).toBe(5);
    expect(m.y).toBe(2);
    expect(m.z).toBe(3);
  });

  it('returns the same point when both inputs are equal', () => {
    const p = { x: 3, y: 7, z: -2 };
    const m = midpoint(p, p);
    expect(m.x).toBe(3);
    expect(m.y).toBe(7);
    expect(m.z).toBe(-2);
  });

  it('handles negative coordinates', () => {
    const m = midpoint({ x: -4, y: -6, z: -8 }, { x: 4, y: 6, z: 8 });
    expect(m.x).toBe(0);
    expect(m.y).toBe(0);
    expect(m.z).toBe(0);
  });
});

describe('dimensionLinePositions', () => {
  it('width line spans room width', () => {
    const dims = dimensionLinePositions(compost);
    const span = dims.widthLine.end.x - dims.widthLine.start.x;
    expect(span).toBeCloseTo(compost.w);
  });

  it('depth line spans room depth', () => {
    const dims = dimensionLinePositions(compost);
    const span = dims.depthLine.end.z - dims.depthLine.start.z;
    expect(span).toBeCloseTo(compost.d);
  });

  it('width label shows correct measurement', () => {
    const dims = dimensionLinePositions(compost);
    expect(dims.widthLine.label).toBe('5m');
  });

  it('depth label shows correct measurement', () => {
    const dims = dimensionLinePositions(compost);
    expect(dims.depthLine.label).toBe('5m');
  });

  it('height label shows correct measurement', () => {
    const dims = dimensionLinePositions(compost);
    expect(dims.heightLabel.label).toBe('3m');
  });

  it('dimension lines are above the room', () => {
    const dims = dimensionLinePositions(compost);
    expect(dims.widthLine.start.y).toBeGreaterThan(compost.h);
    expect(dims.depthLine.start.y).toBeGreaterThan(compost.h);
  });

  it('height label is at mid-height', () => {
    const dims = dimensionLinePositions(compost);
    expect(dims.heightLabel.position.y).toBeCloseTo(compost.h / 2);
  });
});
