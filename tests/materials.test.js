import { describe, it, expect } from 'vitest';
import {
  bpMatParams,
  bpWireParams,
  labelStyle,
  labelScale,
} from '../src/materials.js';

describe('bpMatParams', () => {
  it('returns correct defaults', () => {
    const params = bpMatParams(0xff0000);
    expect(params.color).toBe(0xff0000);
    expect(params.transparent).toBe(true);
    expect(params.opacity).toBe(0.25);
    expect(params.side).toBe('DoubleSide');
    expect(params.depthWrite).toBe(false);
  });

  it('accepts custom opacity', () => {
    const params = bpMatParams(0x00ff00, 0.5);
    expect(params.opacity).toBe(0.5);
    expect(params.color).toBe(0x00ff00);
  });

  it('accepts zero opacity', () => {
    const params = bpMatParams(0x000000, 0);
    expect(params.opacity).toBe(0);
  });

  it('accepts full opacity', () => {
    const params = bpMatParams(0xffffff, 1.0);
    expect(params.opacity).toBe(1.0);
  });

  it('always sets depthWrite to false', () => {
    expect(bpMatParams(0x123456, 0.9).depthWrite).toBe(false);
  });
});

describe('bpWireParams', () => {
  it('returns correct defaults', () => {
    const params = bpWireParams();
    expect(params.color).toBe(0x00d2ff);
    expect(params.wireframe).toBe(true);
    expect(params.transparent).toBe(true);
    expect(params.opacity).toBe(0.8);
  });

  it('accepts custom color and opacity', () => {
    const params = bpWireParams(0xff0000, 0.3);
    expect(params.color).toBe(0xff0000);
    expect(params.opacity).toBe(0.3);
  });

  it('always sets wireframe to true', () => {
    expect(bpWireParams(0x000000, 0.1).wireframe).toBe(true);
  });
});

describe('labelStyle', () => {
  it('returns a non-empty string', () => {
    const style = labelStyle();
    expect(typeof style).toBe('string');
    expect(style.length).toBeGreaterThan(0);
  });

  it('includes cyan color', () => {
    expect(labelStyle()).toContain('#00d2ff');
  });

  it('includes monospace font family', () => {
    expect(labelStyle()).toContain('monospace');
  });

  it('includes consolas font', () => {
    expect(labelStyle()).toContain('consolas');
  });

  it('sets background to none', () => {
    expect(labelStyle()).toContain('background:none');
  });
});

describe('labelScale', () => {
  it('returns 1 for default size 0.4', () => {
    expect(labelScale()).toBeCloseTo(1);
  });

  it('returns 2 for size 0.2', () => {
    expect(labelScale(0.2)).toBeCloseTo(2);
  });

  it('returns 0.5 for size 0.8', () => {
    expect(labelScale(0.8)).toBeCloseTo(0.5);
  });

  it('scales inversely with size', () => {
    const s1 = labelScale(0.1);
    const s2 = labelScale(0.4);
    expect(s1).toBeGreaterThan(s2);
  });
});
