// [community] Reeks "Verhalen met een moraal" / "Tales with a moral" (21 verhalen).
//
// Bron NL: Publicatiepakket moreelvakmanschap (OneDrive, Verhalen met een moraal),
// stand 15-12-2026, letterlijk overgenomen in verhalenMetEenMoraal.nl.json.
// EN: conceptvertaling door Claude (15-12-2026), zie verhalenMetEenMoraal.en.js.
//
// Los van de werkbladenreeks MW154 e.v. van [werkvormen]: dit zijn leesverhalen,
// geen werkbladen.
//
// Velden per verhaal (afgeleid):
//   nr, slug {nl,en}, titel/regio/bron {nl,en}, alineas {nl,en},
//   beeld (pad in public/), pdfNl (pad in public/), vertalingStatus ('concept'|'nagekeken').
//
// Besluit Richard 15-12-2026: sober houden. Alleen verhaal, afbeelding en bronvermelding;
// geen modelstappen, thema's, gespreksvragen of andere educatieve toevoegingen.
// De Nederlandse teksten staan letterlijk zoals in het publicatiepakket.

import nl from "./verhalenMetEenMoraal.nl.json";
import en from "./verhalenMetEenMoraal.en.js";

export const REEKS = {
  titel: { nl: "Verhalen met een moraal", en: "Tales with a moral" },
  licentie: "CC BY-NC-SA 4.0",
};

/** Zet op 'nagekeken' zodra de Engelse tekst is gecontroleerd. */
const EN_VERTALING_STATUS = "concept";

function slugify(text) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const pad2 = (n) => String(n).padStart(2, "0");

export const verhalenMetEenMoraal = nl.map((v) => {
  const e = en.find((x) => x.nr === v.nr);
  if (!e) throw new Error(`Engelse versie ontbreekt voor verhaal ${v.nr}`);
  return {
    nr: v.nr,
    slug: { nl: v.slug, en: slugify(e.titel) },
    titel: { nl: v.titel, en: e.titel },
    regio: { nl: v.regio, en: e.regio },
    alineas: { nl: v.alineas, en: e.alineas },
    bron: { nl: v.bron, en: e.bron },
    beeld: `/verhalen/beelden/verhaal-${pad2(v.nr)}.webp`,
    pdfNl: `/downloads/verhaal/verhalen-met-een-moraal/${pad2(v.nr)}-${v.slug}.pdf`,
    vertalingStatus: { nl: "origineel", en: EN_VERTALING_STATUS },
  };
});

export function vindVerhaal(slug) {
  return verhalenMetEenMoraal.find((v) => v.slug.nl === slug || v.slug.en === slug) ?? null;
}
