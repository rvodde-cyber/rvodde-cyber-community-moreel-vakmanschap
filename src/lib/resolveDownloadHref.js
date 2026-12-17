import externeDownloads from "../data/externe-downloads.json";

/**
 * @param {string | undefined | null} href Site-pad (/downloads/...) of volledige URL
 * @returns {string | undefined}
 */
export function resolveDownloadHref(href) {
  if (!href) return href;
  if (href.startsWith("http://") || href.startsWith("https://")) return href;
  const mapped = externeDownloads[href];
  return mapped ?? href;
}