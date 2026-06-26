/**
 * Camera configuration utilities for the 3D blueprint viewer.
 * Pure functions that return camera parameter objects.
 */

/**
 * Default perspective camera configuration.
 */
export function perspectiveCameraConfig(aspect) {
  return {
    type: 'perspective',
    fov: 45,
    aspect,
    near: 0.1,
    far: 500,
    position: { x: 14, y: 14, z: 14 },
  };
}

/**
 * Default orthographic camera configuration.
 */
export function orthographicCameraConfig() {
  const size = 20;
  return {
    type: 'orthographic',
    left: -size,
    right: size,
    top: size,
    bottom: -size,
    near: 0.1,
    far: 500,
    position: { x: 0, y: 30, z: 0 },
  };
}

/**
 * Isometric camera configuration.
 */
export function isometricCameraConfig(aspect) {
  return {
    type: 'perspective',
    fov: 35,
    aspect,
    near: 0.1,
    far: 500,
    position: { x: 18, y: 14, z: 18 },
  };
}

/**
 * Returns the camera position for "Top View" mode.
 */
export function topViewPosition() {
  return { x: 0, y: 35, z: 0 };
}

/**
 * Returns the camera position for "Walk View" mode.
 */
export function walkViewPosition() {
  return { x: 0, y: 3, z: 12 };
}

/**
 * Computes updated orthographic bounds after a resize.
 * @param {number} size - Half-extent of the ortho frustum.
 * @returns {{ left, right, top, bottom }}
 */
export function orthoResizeBounds(size = 20) {
  return { left: -size, right: size, top: size, bottom: -size };
}

/**
 * Converts a mouse event position to normalized device coordinates (-1..1).
 */
export function mouseToNDC(clientX, clientY, innerWidth, innerHeight) {
  return {
    x: (clientX / innerWidth) * 2 - 1,
    y: -(clientY / innerHeight) * 2 + 1,
  };
}
