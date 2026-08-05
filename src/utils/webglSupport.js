/**
 * Detects WebGL support in the current browser.
 * Used to decide whether to render the 3D viewer or fall back to image gallery.
 * @returns {boolean}
 */
export function hasWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

/**
 * Checks if the device is likely low-powered (mobile with limited GPU).
 * Useful for deciding whether to enable auto-rotate and shadows.
 * @returns {boolean}
 */
export function isLowPowerDevice() {
  return (
    typeof navigator !== 'undefined' &&
    /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) &&
    window.devicePixelRatio < 2
  );
}
