/** Vaste metadata — UI-labels komen uit vertalingen.js (NL/EN) en i18n.js (DE/SV/CS) */

/** Volgorde in filter dropdown (Reeks / set) */
export const CARD_SET_ORDER = [
  "morele-moed-teaser",
  "burgerschap",
  "bestuurskunde",
  "dl-compleet-a5",
  "onderwijs-v3",
  "hoger-onderwijs-v3",
  "werk-v3",
  "social-media-v3",
  "neurodivergentie-v3",
  "mensen-met-een-beperking-v3",
  "toegepaste-psychologie-v3",
  "management-v3",
  "gender-en-seksualiteit-v3",
  "afkomst-v3",
  "studentenleven-v3",
  "diversiteit-in-de-zorg-v3",
  "learning-lab-v3",
  "lobbyisten-en-deelstaten-v3",
  "leiderschapsstijlen-v3",
  "technologie-en-psychologie-v3",
  "passende-zorg",
  "nucleaire-geneeskunde",
  "onderzoeksintegriteit",
  "praktijkschok-hrm",
];

/** Oude ?set=…-waarden blijven werken in URL en filters. */
export const CARD_SET_ALIASES = {
  "hbo-docenten-v3": "hoger-onderwijs-v3",
  "etz-passende-zorg": "passende-zorg",
};

export function resolveCardSetId(setId) {
  if (!setId) return setId;
  return CARD_SET_ALIASES[setId] ?? setId;
}

/** Oude categorie-slugs in links/filters. */
export const CATEGORIE_ALIASES = {
  "hbo-docenten": "hoger-onderwijs",
  "etz-passende-zorg": "passende-zorg",
  "nucleaire-geneeskunde": "passende-zorg",
};

export function resolveCategorieSlug(slug) {
  if (!slug) return slug;
  return CATEGORIE_ALIASES[slug] ?? slug;
}

export function sortCardSets(sets) {
  const rank = new Map(CARD_SET_ORDER.map((id, i) => [id, i]));
  return [...sets].sort((a, b) => (rank.get(a) ?? 99) - (rank.get(b) ?? 99) || a.localeCompare(b));
}

export const CATEGORIE_SLUGS = [
  "dagelijks-leven",
  "werk",
  "duurzaamheid",
  "diversiteit-inclusie",
  "social-media",
  "studentenleven",
  "zorg",
  "passende-zorg",
  "onderzoeksintegriteit",
  "onderwijs",
  "hoger-onderwijs",
  "neurodivergentie",
  "mensen-met-een-beperking",
  "toegepaste-psychologie",
  "management",
  "gender-en-seksualiteit",
  "afkomst",
  "diversiteit-in-de-zorg",
  "learning-lab",
  "lobbyisten-en-deelstaten",
  "leiderschapsstijlen",
  "technologie-en-psychologie",
  "overheid",
  "hrm",
  "burgerschap",
  "bestuurskunde",
];

export const MOEILIJKHEID_MIN = 1;
export const MOEILIJKHEID_MAX = 3;

/** 1 = micro, 2 = meso, 3 = macro */
export const COMPLEXITY_KEYS = ["micro", "meso", "macro"];

export const MOEILIJKHEID_TO_COMPLEXITY = {
  1: "micro",
  2: "meso",
  3: "macro",
};

export const COMPLEXITY_COLOR = "#993556";
export const ATTRIBUTION_COLOR = "#5f5e5a";

/** Categoriekleuren (v3.0 Conversation Card Generator) */
export const CATEGORIE_KLEUREN = {
  onderwijs: "#1a9080",
  "hoger-onderwijs": "#6C5B7B",
  neurodivergentie: "#2E86AB",
  "mensen-met-een-beperking": "#5B5F97",
  "toegepaste-psychologie": "#7A5195",
  management: "#3D5A73",
  "gender-en-seksualiteit": "#D6457A",
  afkomst: "#6D3B5E",
  werk: "#e05a1a",
  "dagelijks-leven": "#e0a01a",
  duurzaamheid: "#c0392b",
  "diversiteit-inclusie": "#27ae60",
  "diversiteit-in-de-zorg": "#27ae60",
  "social-media": "#e8820a",
  studentenleven: "#8e44ad",
  zorg: "#0f6e56",
  "passende-zorg": "#005F73",
  onderzoeksintegriteit: "#6E5773",
  overheid: "#185fa5",
  hrm: "#3949AB",
  burgerschap: "#B5651D",
  bestuurskunde: "#1F3F66",
  "learning-lab": "#A84448",
  "lobbyisten-en-deelstaten": "#00838F",
  leiderschapsstijlen: "#2D6A4F",
  "technologie-en-psychologie": "#1D4E89",
};

export function getCategorieKleur(slug) {
  return CATEGORIE_KLEUREN[slug] ?? "#5f5e5a";
}

export function getCategorieKleurLicht(hex) {
  const h = hex.replace("#", "");
  const r = parseInt(h.substring(0, 2), 16);
  const g = parseInt(h.substring(2, 4), 16);
  const b = parseInt(h.substring(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, 0.12)`;
}

export function getComplexityKey(moeilijkheid) {
  return MOEILIJKHEID_TO_COMPLEXITY[Number(moeilijkheid)] ?? "micro";
}

export const TAALNIVEAUS = ["A2", "B1", "B2", "C1"];

export const CARD_STATUSSEN = ["concept", "getest", "aanbevolen"];

export const CATEGORY_FROM_LEGACY = {
  "Dagelijks leven": "dagelijks-leven",
  "Daily life": "dagelijks-leven",
  Werk: "werk",
  Work: "werk",
  Duurzaamheid: "duurzaamheid",
  Sustainability: "duurzaamheid",
  "Diversiteit & Inclusie": "diversiteit-inclusie",
  "Diversity & Inclusion": "diversiteit-inclusie",
  "Social Media": "social-media",
  Studentenleven: "studentenleven",
  "Student life": "studentenleven",
  "Nuclear medicine": "passende-zorg",
  "Nucleaire geneeskunde": "passende-zorg",
  "Appropriate care": "passende-zorg",
  "Passende zorg": "passende-zorg",
  "Research integrity": "onderzoeksintegriteit",
  Onderzoeksintegriteit: "onderzoeksintegriteit",
  Onderwijs: "onderwijs",
  EDUCATION: "onderwijs",
  "Hoger Onderwijs": "hoger-onderwijs",
  "Higher Education": "hoger-onderwijs",
  "HBO-docenten": "hoger-onderwijs",
  "Lecturers in universities of applied sciences": "hoger-onderwijs",
  "HBO LECTURERS": "hoger-onderwijs",
  Management: "management",
  MANAGEMENT: "management",
  "ETZ Passende Zorg": "passende-zorg",
  "ETZ Appropriate Care": "passende-zorg",
  HRM: "hrm",
  HR: "hrm",
  Burgerschap: "burgerschap",
  Citizenship: "burgerschap",
  Bestuurskunde: "bestuurskunde",
  "Public administration": "bestuurskunde",
  Neurodivergentie: "neurodivergentie",
  Neurodivergence: "neurodivergentie",
  "Mensen met een beperking": "mensen-met-een-beperking",
  "People with disabilities": "mensen-met-een-beperking",
  "Toegepaste psychologie": "toegepaste-psychologie",
  "Applied psychology": "toegepaste-psychologie",
  "APPLIED PSYCHOLOGY": "toegepaste-psychologie",
  Management: "management",
  MANAGEMENT: "management",
  "Gender en seksualiteit": "gender-en-seksualiteit",
  "Gender and sexuality": "gender-en-seksualiteit",
  "GENDER AND SEXUALITY": "gender-en-seksualiteit",
  Afkomst: "afkomst",
  Origin: "afkomst",
  ORIGIN: "afkomst",
  "Diversiteit in de zorg": "diversiteit-in-de-zorg",
  "Diversity in healthcare": "diversiteit-in-de-zorg",
  "DIVERSITY IN HEALTHCARE": "diversiteit-in-de-zorg",
  "Learning Lab": "learning-lab",
  "LEARNING LAB": "learning-lab",
  "Lobbyisten en deelstaten": "lobbyisten-en-deelstaten",
  "Lobbyists and member states": "lobbyisten-en-deelstaten",
  "LOBBYISTS AND MEMBER STATES": "lobbyisten-en-deelstaten",
  Leiderschapsstijlen: "leiderschapsstijlen",
  "Leadership styles": "leiderschapsstijlen",
  "LEADERSHIP STYLES": "leiderschapsstijlen",
  "Technologie en psychologie": "technologie-en-psychologie",
  "Technology and psychology": "technologie-en-psychologie",
  "TECHNOLOGY AND PSYCHOLOGY": "technologie-en-psychologie",
};

export const TEASER_SET = {
  id: "morele-moed-teaser",
  stap: 4,
  downloads: {
    nl: {
      href: "/downloads/gesprekskaarten/GK_MM_Teaser_NL.docx",
      filename: "GK_MM_Teaser_NL.docx",
    },
    en: {
      href: "/downloads/gesprekskaarten/GK_MM_Teaser_EN.pdf",
      filename: "GK_MM_Teaser_EN.pdf",
    },
  },
};

export const WORK_FORMS_DOWNLOADS = {
  nl: {
    href: "/downloads/gesprekskaarten/MV_20_VierWerkvormen_NL.docx",
    filename: "MV_20_VierWerkvormen_NL.docx",
  },
  en: {
    href: "/downloads/gesprekskaarten/MV_20_FourWorkForms_EN.docx",
    filename: "MV_20_FourWorkForms_EN.docx",
  },
};

export const STANDARD_VRAGEN = {
  nl: {
    vraag1: "Wat zou jij doen en waarom?",
    vraag2: "Welke waarden zijn hier in het spel?",
  },
  en: {
    vraag1: "What would you do, and why?",
    vraag2: "What values are at stake here?",
  },
};

/** Rough complexity for teaser import — review when editing cards */
/** Sync met kaarten in set morele-moed-teaser (GK_MM_07–09, _11 na #82+#83) */
export const TEASER_MOEILIJKHEID = [1, 1, 1, 1];

export const TEASER_TAALNIVEAU = "B2";
