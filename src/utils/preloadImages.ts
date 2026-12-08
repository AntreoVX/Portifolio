/**
 * Preloads and decodes a list of image URLs so they display without first-paint lag.
 * @param {string[]} urls - Image source URLs to preload.
 * @param {number} [timeoutMs=8000] - Maximum wait time in milliseconds before resolving.
 * @returns {Promise<void>} Resolves once assets finish loading/decoding or time out.
 */
export function preloadImageUrls(urls: string[], timeoutMs = 8000): Promise<void> {
  const uniqueUrls = Array.from(new Set(urls.filter(Boolean)));
  if (uniqueUrls.length === 0) return Promise.resolve();

  const loadAll = Promise.all(
    uniqueUrls.map(async (src) => {
      try {
        const img = new Image();
        img.decoding = 'sync';
        img.src = src;

        if (typeof img.decode === 'function') {
          await img.decode();
          return;
        }

        await new Promise<void>((resolve) => {
          img.onload = () => resolve();
          img.onerror = () => resolve();
        });
      } catch {
        // Ignore decode/load failures so a single asset does not block rendering.
      }
    })
  );

  const timeout = new Promise<void>((resolve) => {
    window.setTimeout(resolve, timeoutMs);
  });

  return Promise.race([loadAll, timeout]).then(() => undefined);
}