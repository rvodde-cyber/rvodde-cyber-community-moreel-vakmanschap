import { usesEnglishRoutes } from "../data/vertalingen.js";

/** Hoofdroute werkbladenkiezer + gepubliceerde MW-werkbladen */
export function werkbladenBasePath(taal) {
  return usesEnglishRoutes(taal) ? "/worksheets" : "/werkbladen";
}

export function werkbladHashHref(werkbladId, taal) {
  return `${werkbladenBasePath(taal)}#${werkbladId}`;
}

/** Landingspagina categorie Verhalen */
export function verhalenBasePath(taal) {
  return usesEnglishRoutes(taal) ? "/stories" : "/verhalen";
}

/** Stap in de bibliotheek (materiaallijst per verhaal) */
export function verhalenBibliotheekPath(taal) {
  const slug = usesEnglishRoutes(taal) ? "stories" : "verhalen";
  return usesEnglishRoutes(taal) ? `/library/${slug}` : `/bibliotheek/${slug}`;
}
/** Leespagina van één verhaal (reeks Verhalen met een moraal) */
export function verhaalPath(taal, verhaal) {
  const en = usesEnglishRoutes(taal);
  return `${verhalenBasePath(taal)}/${en ? verhaal.slug.en : verhaal.slug.nl}`;
}
