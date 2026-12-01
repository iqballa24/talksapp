export const FALLBACK_IMAGE = '/fallback-image.svg';

/**
 * Replaces any <img> that fails to load with a placeholder.
 * "error" events do not bubble, so the listener uses the capture phase.
 */
export const installImageFallback = () => {
  document.addEventListener(
    'error',
    (event) => {
      const img = event.target;
      if (!(img instanceof HTMLImageElement)) return;
      if (img.src.endsWith(FALLBACK_IMAGE)) return; // avoid an endless loop

      img.src = FALLBACK_IMAGE;
    },
    true
  );
};
