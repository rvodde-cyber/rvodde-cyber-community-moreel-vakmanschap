import { buildThemaHaystack, normalizeZoek } from "../../lib/themas.js";
import { extractMwFromWerkbladCode } from "../../lib/werkvormenKiezer.js";

export const ZOEK_TEKST_MAX = 300;

export function pickBilingual(field) {
  const nlRaw = field?.nl;
  const enRaw = field?.en;
  const nl =
    (typeof nlRaw === "string" && nlRaw.trim()) ||
    (typeof enRaw === "string" && enRaw.trim()) ||
    "";
  const en =
    (typeof enRaw === "string" && enRaw.trim()) ||
    (typeof nlRaw === "string" && nlRaw.trim()) ||
    "";
  return { nl, en };
}

export function truncateOpWoordgrens(text, max = ZOEK_TEKST_MAX) {
  if (!text) return "";
  const flat = String(text).replace(/\s+/g, " ").trim();
  if (flat.length <= max) return flat;
  const slice = flat.slice(0, max);
  const lastSpace = slice.lastIndexOf(" ");
  const cut = lastSpace > max * 0.55 ? slice.slice(0, lastSpace) : slice;
  return `${cut}…`;
}

export function parseDuurMinuten(duurStr, werkvormDuur) {
  if (werkvormDuur?.min != null || werkvormDuur?.max != null) {
    return {
      min: werkvormDuur.min ?? werkvormDuur.max ?? null,
      max: werkvormDuur.max ?? werkvormDuur.min ?? null,
    };
  }
  if (!duurStr || typeof duurStr !== "string") return null;
  const range = duurStr.match(/(\d+)\s*[-–]\s*(\d+)/);
  if (range) return { min: Number(range[1]), max: Number(range[2]) };
  const single = duurStr.match(/(\d+)/);
  if (single) {
    const n = Number(single[1]);
    return { min: n, max: n };
  }
  return null;
}

export function parseGroepRange(groepStr, werkvormGroep) {
  if (werkvormGroep?.min != null || werkvormGroep?.max != null) {
    return {
      min: werkvormGroep.min ?? werkvormGroep.max ?? null,
      max: werkvormGroep.max ?? werkvormGroep.min ?? null,
    };
  }
  if (!groepStr || typeof groepStr !== "string") return null;
  const range = groepStr.match(/(\d+)\s*[-–]\s*(\d+)/);
  if (range) return { min: Number(range[1]), max: Number(range[2]) };
  const single = groepStr.match(/(\d+)/);
  if (single) {
    const n = Number(single[1]);
    return { min: n, max: n };
  }
  return null;
}

export function parseNiveaus(opleidingsniveau) {
  if (!opleidingsniveau || typeof opleidingsniveau !== "string") return [];
  return opleidingsniveau
    .split(",")
    .map((s) => s.trim())
    .filter((p) => p === "MBO" || p === "HBO" || p === "WO");
}

export function landUitHerkomstTekst(herkomst) {
  if (!herkomst || typeof herkomst !== "string") return null;
  const before = herkomst.split("(")[0].trim();
  return before || null;
}

export function bouwWerkvormLookup(werkvormenData) {
  const map = new Map();
  for (const wv of werkvormenData?.werkvormen ?? []) {
    map.set(wv.id, wv);
  }
  return map;
}

export function herkomstVoorWerkblad(werkblad, werkvormById) {
  const mw = extractMwFromWerkbladCode(werkblad.werkblad_code);
  if (!mw) return null;
  const wv = werkvormById.get(mw);
  if (!wv?.regio || wv.regio === "algemeen") return null;
  return {
    regio: wv.regio,
    land: landUitHerkomstTekst(wv.herkomst),
    bron: wv.bron_kort ?? null,
  };
}

export function assembleZoektekst(parts) {
  return normalizeZoek(parts.filter(Boolean).join(" "));
}

export function zoektekstMetThemas(baseParts, themaIds, extra = []) {
  return assembleZoektekst([
    ...baseParts,
    buildThemaHaystack(themaIds),
    ...extra,
  ]);
}