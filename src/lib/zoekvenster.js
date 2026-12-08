import { FASE_SLUGS, NIVEAU_FILTER_KEYS } from "./werkvormenKiezer.js";
import { matchesThemas, normalizeZoek, THEMA_IDS, zoekTermen } from "./themas.js";
import { COMPLEXITY_KEYS } from "../data/gesprekskaarten/constants.js";

const VALID_TYPES = ["werkblad", "gesprekskaart", "app", "overig"];

const STOPWORDS_NL_EN = new Set([
  "de",
  "het",
  "een",
  "ik",
  "wil",
  "om",
  "te",
  "the",
  "a",
  "to",
  "i",
  "want",
]);

export const EMPTY_ZOEK_FILTERS = {
  zoek: "",
  types: [],
  themas: [],
  fasen: [],
  complexiteit: [],
  niveaus: [],
};

let indexCache = null;
let indexPromise = null;

export function zoekTermenZonderStopwoorden(q) {
  return zoekTermen(q).filter((term) => !STOPWORDS_NL_EN.has(term));
}

export function matchesZoekQuery(haystack, q) {
  const terms = zoekTermenZonderStopwoorden(q);
  if (!terms.length) return true;
  const norm = normalizeZoek(haystack);
  return terms.every((term) => norm.includes(term));
}

export async function laadZoekindex({ herladen = false } = {}) {
  if (herladen) {
    indexCache = null;
    indexPromise = null;
  }
  if (indexCache) {
    return { status: "ok", items: indexCache, index: indexCache };
  }
  if (indexPromise) return indexPromise;

  indexPromise = (async () => {
    try {
      const res = await fetch("/data/zoekindex.json", { cache: "no-store" });
      if (!res.ok) {
        return {
          status: "error",
          code: res.status,
          message: `HTTP ${res.status}`,
        };
      }
      const data = await res.json();
      const items = data.items ?? [];
      indexCache = items;
      return { status: "ok", items, meta: data };
    } catch (err) {
      return {
        status: "error",
        message: err?.message ?? String(err),
      };
    } finally {
      indexPromise = null;
    }
  })();

  return indexPromise;
}

function matchesListFilter(itemValues, selected) {
  if (!selected?.length) return true;
  const values = itemValues ?? [];
  return selected.some((v) => values.includes(v));
}

export function filterZoekItems(items, filters = EMPTY_ZOEK_FILTERS) {
  const f = { ...EMPTY_ZOEK_FILTERS, ...filters };

  return (items ?? []).filter((item) => {
    if (f.types?.length && !f.types.includes(item.type)) return false;
    if (!matchesThemas(item.thema_ids, f.themas)) return false;
    if (!matchesListFilter(item.fasen, f.fasen)) return false;
    if (f.complexiteit?.length) {
      if (!item.complexiteit || !f.complexiteit.includes(item.complexiteit)) return false;
    }
    if (f.niveaus?.length && !matchesListFilter(item.niveaus, f.niveaus)) return false;
    if (!matchesZoekQuery(item.zoektekst, f.zoek)) return false;
    return true;
  });
}

export function groepeerPerType(items, dataLang = "nl") {
  const lang = dataLang === "en" ? "en" : "nl";
  const locale = lang === "en" ? "en" : "nl";
  const groups = {
    werkblad: [],
    gesprekskaart: [],
    app: [],
    overig: [],
  };

  for (const item of items ?? []) {
    const bucket = groups[item.type];
    if (bucket) bucket.push(item);
  }

  for (const key of Object.keys(groups)) {
    groups[key].sort((a, b) =>
      (a.titel?.[lang] ?? "").localeCompare(b.titel?.[lang] ?? "", locale, {
        sensitivity: "base",
      }),
    );
  }

  return groups;
}

export function telPerType(items) {
  const counts = { werkblad: 0, gesprekskaart: 0, app: 0, overig: 0 };
  for (const item of items ?? []) {
    if (counts[item.type] !== undefined) counts[item.type] += 1;
  }
  return counts;
}

export function telFacetten(items) {
  const themas = {};
  const fasen = {};
  const complexiteit = {};
  const niveaus = {};
  const types = telPerType(items);

  for (const item of items ?? []) {
    for (const id of item.thema_ids ?? []) {
      themas[id] = (themas[id] ?? 0) + 1;
    }
    for (const f of item.fasen ?? []) {
      fasen[f] = (fasen[f] ?? 0) + 1;
    }
    if (item.complexiteit) {
      complexiteit[item.complexiteit] = (complexiteit[item.complexiteit] ?? 0) + 1;
    }
    for (const n of item.niveaus ?? []) {
      niveaus[n] = (niveaus[n] ?? 0) + 1;
    }
  }

  return { types, themas, fasen, complexiteit, niveaus };
}

function parseList(value, allowed) {
  if (!value) return [];
  const parts = value.split(",").map((s) => s.trim()).filter(Boolean);
  if (!allowed) return parts;
  return parts.filter((p) => allowed.includes(p));
}

export function filtersFromParams(searchParams) {
  const next = { ...EMPTY_ZOEK_FILTERS };
  next.zoek = searchParams.get("zoek") ?? "";
  next.types = parseList(searchParams.get("types"), VALID_TYPES);
  next.themas = parseList(searchParams.get("themas"), THEMA_IDS);
  next.fasen = parseList(searchParams.get("fasen"), FASE_SLUGS);
  next.complexiteit = parseList(searchParams.get("complexiteit"), COMPLEXITY_KEYS);
  next.niveaus = parseList(searchParams.get("niveaus"), NIVEAU_FILTER_KEYS);
  return next;
}

export function filtersToParams(filters) {
  const params = new URLSearchParams();
  const f = { ...EMPTY_ZOEK_FILTERS, ...filters };

  if (f.zoek?.trim()) params.set("zoek", f.zoek.trim());
  if (f.types?.length) params.set("types", f.types.join(","));
  if (f.themas?.length) params.set("themas", f.themas.join(","));
  if (f.fasen?.length) params.set("fasen", f.fasen.join(","));
  if (f.complexiteit?.length) params.set("complexiteit", f.complexiteit.join(","));
  if (f.niveaus?.length) params.set("niveaus", f.niveaus.join(","));

  return params;
}

/** @deprecated internal alias for tests */
export function matchesZoekInTextMetStopwoorden(haystack, q) {
  return matchesZoekQuery(haystack, q);
}

export { normalizeZoek, STOPWORDS_NL_EN, VALID_TYPES };