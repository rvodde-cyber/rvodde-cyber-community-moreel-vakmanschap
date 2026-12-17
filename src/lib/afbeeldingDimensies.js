import dimensies from "../data/afbeelding-dimensies.json";

/**
 * @param {string} src Publiek pad, bijv. /images/werkbladen/foo.webp
 * @returns {{ width?: number, height?: number }}
 */
export function afbeeldingDimensies(src) {
  if (!src) return {};
  return dimensies[src] ?? {};
}