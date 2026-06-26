import { describe, it, expect } from 'vitest';
import {
  perspectiveCameraConfig,
  orthographicCameraConfig,
  isometricCameraConfig,
  topViewPosition,
  walkViewPosition,
  orthoResizeBounds,
  mouseToNDC,
} from '../src/camera.js';

describe('perspectiveCameraConfig', () => {
  it('returns perspective type', () => {
    const cfg = perspectiveCameraConfig(16 / 9);
    expect(cfg.type).toBe('perspective');
  });

  it('uses correct fov', () => {
    expect(perspectiveCameraConfig(1).fov).toBe(45);
  });

  it('passes through aspect ratio', () => {
    expect(perspectiveCameraConfig(2.5).aspect).toBe(2.5);
  });

  it('near < far', () => {
    const cfg = perspectiveCameraConfig(1);
    expect(cfg.near).toBeLessThan(cfg.far);
  });

  it('position is at (14, 14, 14)', () => {
    const cfg = perspectiveCameraConfig(1);
    expect(cfg.position).toEqual({ x: 14, y: 14, z: 14 });
  });
});

describe('orthographicCameraConfig', () => {
  it('returns orthographic type', () => {
    expect(orthographicCameraConfig().type).toBe('orthographic');
  });

  it('frustum is symmetric', () => {
    const cfg = orthographicCameraConfig();
    expect(cfg.left).toBe(-cfg.right);
    expect(cfg.bottom).toBe(-cfg.top);
  });

  it('size is 20', () => {
    const cfg = orthographicCameraConfig();
    expect(cfg.right).toBe(20);
    expect(cfg.top).toBe(20);
  });

  it('position is top-down', () => {
    const cfg = orthographicCameraConfig();
    expect(cfg.position.x).toBe(0);
    expect(cfg.position.y).toBe(30);
    expect(cfg.position.z).toBe(0);
  });
});

describe('isometricCameraConfig', () => {
  it('returns perspective type with narrower fov', () => {
    const cfg = isometricCameraConfig(1);
    expect(cfg.type).toBe('perspective');
    expect(cfg.fov).toBe(35);
  });

  it('position is at (18, 14, 18)', () => {
    const cfg = isometricCameraConfig(1);
    expect(cfg.position).toEqual({ x: 18, y: 14, z: 18 });
  });

  it('fov is narrower than perspective camera', () => {
    expect(isometricCameraConfig(1).fov).toBeLessThan(perspectiveCameraConfig(1).fov);
  });
});

describe('topViewPosition', () => {
  it('looks straight down', () => {
    const pos = topViewPosition();
    expect(pos.x).toBe(0);
    expect(pos.z).toBe(0);
    expect(pos.y).toBe(35);
  });
});

describe('walkViewPosition', () => {
  it('is at human eye height', () => {
    const pos = walkViewPosition();
    expect(pos.y).toBe(3);
  });

  it('is positioned away from center', () => {
    const pos = walkViewPosition();
    expect(pos.z).toBe(12);
  });
});

describe('orthoResizeBounds', () => {
  it('returns symmetric bounds with default size', () => {
    const bounds = orthoResizeBounds();
    expect(bounds.left).toBe(-20);
    expect(bounds.right).toBe(20);
    expect(bounds.top).toBe(20);
    expect(bounds.bottom).toBe(-20);
  });

  it('accepts custom size', () => {
    const bounds = orthoResizeBounds(10);
    expect(bounds.left).toBe(-10);
    expect(bounds.right).toBe(10);
  });

  it('bounds are always symmetric', () => {
    const bounds = orthoResizeBounds(15);
    expect(bounds.left + bounds.right).toBe(0);
    expect(bounds.top + bounds.bottom).toBe(0);
  });
});

describe('mouseToNDC', () => {
  it('center of screen maps to (0, 0)', () => {
    const ndc = mouseToNDC(500, 400, 1000, 800);
    expect(ndc.x).toBeCloseTo(0);
    expect(ndc.y).toBeCloseTo(0);
  });

  it('top-left maps to (-1, 1)', () => {
    const ndc = mouseToNDC(0, 0, 1000, 800);
    expect(ndc.x).toBeCloseTo(-1);
    expect(ndc.y).toBeCloseTo(1);
  });

  it('bottom-right maps to (1, -1)', () => {
    const ndc = mouseToNDC(1000, 800, 1000, 800);
    expect(ndc.x).toBeCloseTo(1);
    expect(ndc.y).toBeCloseTo(-1);
  });

  it('quarter point maps correctly', () => {
    const ndc = mouseToNDC(250, 200, 1000, 800);
    expect(ndc.x).toBeCloseTo(-0.5);
    expect(ndc.y).toBeCloseTo(0.5);
  });

  it('three-quarter point maps correctly', () => {
    const ndc = mouseToNDC(750, 600, 1000, 800);
    expect(ndc.x).toBeCloseTo(0.5);
    expect(ndc.y).toBeCloseTo(-0.5);
  });

  it('handles non-standard viewport sizes', () => {
    const ndc = mouseToNDC(1920, 1080, 1920, 1080);
    expect(ndc.x).toBeCloseTo(1);
    expect(ndc.y).toBeCloseTo(-1);
  });
});
