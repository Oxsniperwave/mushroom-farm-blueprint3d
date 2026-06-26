import { describe, it, expect } from 'vitest';
import {
  rooms,
  roomCenter,
  roomBounds,
  roomTooltip,
  roomsByType,
  totalFloorArea,
  totalVolume,
} from '../src/rooms.js';

describe('rooms configuration', () => {
  it('contains exactly 5 rooms', () => {
    expect(rooms).toHaveLength(5);
  });

  it('every room has required fields', () => {
    for (const room of rooms) {
      expect(room).toHaveProperty('type');
      expect(room).toHaveProperty('id');
      expect(room).toHaveProperty('w');
      expect(room).toHaveProperty('d');
      expect(room).toHaveProperty('h');
      expect(room).toHaveProperty('color');
      expect(room).toHaveProperty('pos');
      expect(room.pos).toHaveProperty('x');
      expect(room.pos).toHaveProperty('y');
      expect(room.pos).toHaveProperty('z');
    }
  });

  it('all dimensions are positive', () => {
    for (const room of rooms) {
      expect(room.w).toBeGreaterThan(0);
      expect(room.d).toBeGreaterThan(0);
      expect(room.h).toBeGreaterThan(0);
    }
  });

  it('contains expected room types', () => {
    const types = rooms.map(r => r.type);
    expect(types).toContain('compost');
    expect(types).toContain('lab');
    expect(types).toContain('incubation');
    expect(types).toContain('fruiting');
  });

  it('each room has a unique id', () => {
    const ids = rooms.map(r => r.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('colors are valid hex numbers', () => {
    for (const room of rooms) {
      expect(typeof room.color).toBe('number');
      expect(room.color).toBeGreaterThanOrEqual(0);
      expect(room.color).toBeLessThanOrEqual(0xffffff);
    }
  });
});

describe('roomCenter', () => {
  it('returns center of Compost Hall (5x5 at origin)', () => {
    const center = roomCenter(rooms[0]);
    expect(center.x).toBe(2.5);
    expect(center.z).toBe(2.5);
  });

  it('returns center of Lab (4x4 at x=6)', () => {
    const center = roomCenter(rooms[1]);
    expect(center.x).toBe(8);
    expect(center.z).toBe(2);
  });

  it('returns center of Incubation (3x3 at z=6)', () => {
    const center = roomCenter(rooms[2]);
    expect(center.x).toBe(1.5);
    expect(center.z).toBe(7.5);
  });

  it('handles arbitrary rooms', () => {
    const room = { w: 10, d: 6, pos: { x: 5, z: 3 } };
    const center = roomCenter(room);
    expect(center.x).toBe(10);
    expect(center.z).toBe(6);
  });
});

describe('roomBounds', () => {
  it('returns correct bounds for Compost Hall', () => {
    const bounds = roomBounds(rooms[0]);
    expect(bounds.minX).toBe(0);
    expect(bounds.maxX).toBe(5);
    expect(bounds.minZ).toBe(0);
    expect(bounds.maxZ).toBe(5);
  });

  it('returns correct bounds for Fruiting Room B', () => {
    const bounds = roomBounds(rooms[4]);
    expect(bounds.minX).toBe(10);
    expect(bounds.maxX).toBe(13);
    expect(bounds.minZ).toBe(6);
    expect(bounds.maxZ).toBe(10);
  });

  it('bounds width matches room width', () => {
    for (const room of rooms) {
      const bounds = roomBounds(room);
      expect(bounds.maxX - bounds.minX).toBeCloseTo(room.w);
      expect(bounds.maxZ - bounds.minZ).toBeCloseTo(room.d);
    }
  });
});

describe('roomTooltip', () => {
  it('formats Compost Hall tooltip correctly', () => {
    const tip = roomTooltip(rooms[0]);
    expect(tip).toBe('Compost Hall\n5m x 5m x 3m\nType: compost');
  });

  it('formats Incubation tooltip correctly', () => {
    const tip = roomTooltip(rooms[2]);
    expect(tip).toBe('Incubation\n3m x 3m x 2.5m\nType: incubation');
  });

  it('includes the room id', () => {
    for (const room of rooms) {
      expect(roomTooltip(room)).toContain(room.id);
    }
  });

  it('includes the room type', () => {
    for (const room of rooms) {
      expect(roomTooltip(room)).toContain(room.type);
    }
  });
});

describe('roomsByType', () => {
  it('finds 2 fruiting rooms', () => {
    const fruiting = roomsByType('fruiting');
    expect(fruiting).toHaveLength(2);
    expect(fruiting[0].id).toBe('Fruiting Room A');
    expect(fruiting[1].id).toBe('Fruiting Room B');
  });

  it('finds 1 compost room', () => {
    expect(roomsByType('compost')).toHaveLength(1);
  });

  it('finds 1 lab', () => {
    expect(roomsByType('lab')).toHaveLength(1);
  });

  it('finds 1 incubation room', () => {
    expect(roomsByType('incubation')).toHaveLength(1);
  });

  it('returns empty array for unknown type', () => {
    expect(roomsByType('storage')).toHaveLength(0);
  });
});

describe('totalFloorArea', () => {
  it('computes correct total floor area', () => {
    // 5*5 + 4*4 + 3*3 + 3*4 + 3*4 = 25+16+9+12+12 = 74
    expect(totalFloorArea()).toBe(74);
  });
});

describe('totalVolume', () => {
  it('computes correct total volume', () => {
    // 5*5*3 + 4*4*3 + 3*3*2.5 + 3*4*2.5 + 3*4*2.5
    // = 75 + 48 + 22.5 + 30 + 30 = 205.5
    expect(totalVolume()).toBe(205.5);
  });
});
