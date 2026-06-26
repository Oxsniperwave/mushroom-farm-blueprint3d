/**
 * Material parameter generators for the 3D blueprint.
 * These return plain config objects so tests don't need Three.js.
 */

/**
 * Generates parameters for a semi-transparent MeshPhong material.
 */
export function bpMatParams(color, opacity = 0.25) {
  return {
    color,
    transparent: true,
    opacity,
    side: 'DoubleSide',
    depthWrite: false,
  };
}

/**
 * Generates parameters for a wireframe MeshBasic material.
 */
export function bpWireParams(color = 0x00d2ff, opacity = 0.8) {
  return {
    color,
    wireframe: true,
    transparent: true,
    opacity,
  };
}

/**
 * Generates CSS style string for a label element.
 */
export function labelStyle() {
  return "background:none;color:#00d2ff;font-size:11px;font-weight:600;font-family:consolas,'Courier New',monospace;white-space:nowrap;padding:1px 4px;border:1px solid rgba(0,210,255,0.3);border-radius:2px";
}

/**
 * Computes label scale from font size parameter.
 */
export function labelScale(size = 0.4) {
  return (1 / size) * 0.4;
}
