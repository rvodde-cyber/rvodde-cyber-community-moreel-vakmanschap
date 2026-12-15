// Bepaalt aan de hand van het adres of een pagina Nederlands- of Engelstalig is.
// Gebruikt bij het eerste bezoek: wie een Engelse link opent (bv. /welcome),
// krijgt de Engelse site, ook als er nog geen taalvoorkeur is opgeslagen.

const NL_PREFIXEN = [
  "/welkom", "/over", "/aanbod", "/gesprekskaarten", "/werkbladen", "/verhalen",
  "/artikelen", "/veld", "/woordenboek", "/bibliotheek", "/zoeken", "/aanmelden",
];

const EN_PREFIXEN = [
  "/welcome", "/about", "/what-we-offer", "/conversation-cards", "/worksheets", "/stories",
  "/articles", "/field", "/dictionary", "/library", "/search", "/join",
];

function past(pathname, prefix) {
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}

/** @returns {"nl" | "en" | null} null = taalneutraal adres (/, /model, /apps) */
export function routeTaalVan(pathname = "/") {
  if (NL_PREFIXEN.some((p) => past(pathname, p))) return "nl";
  if (EN_PREFIXEN.some((p) => past(pathname, p))) return "en";
  return null;
}
