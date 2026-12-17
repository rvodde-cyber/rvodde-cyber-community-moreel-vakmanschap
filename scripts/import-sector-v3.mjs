/**
 * Import v3-pakket (website-sets) + optionele opruiming oude kaarten.
 * Usage: node scripts/import-sector-v3.mjs <sector> [--skip-cleanup] [--cleanup-only]
 */
import fs from "fs";
import path from "path";
import { spawnSync } from "child_process";
import { fileURLToPath } from "url";
import { normalizeCard, wordCount } from "./gesprekskaarten-shared.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const cardsPath = path.join(root, "src/data/gesprekskaarten/cards.json");
const destImages = path.join(root, "public/images/gesprekskaarten");
const pubRoot = path.join(root, "public");

const PACK_CONFIG = {
  burgerschap: {
    packDir: "Cursor_Burgerschap",
    jsonFile: "cards_bg.json",
    categorie: "burgerschap",
    set: "burgerschap",
    metaPath: path.join(root, "src/data/gesprekskaarten/burgerschap-meta.json"),
    bron: "Burgerschap — v3 website (15 kaarten)",
    cleanupIds: (id) => /^GK_BG_\d+$/.test(id),
  },
  bestuurskunde: {
    packDir: "Cursor_Bestuurskunde",
    jsonFile: "cards_bk.json",
    categorie: "bestuurskunde",
    set: "bestuurskunde",
    metaPath: path.join(root, "src/data/gesprekskaarten/bestuurskunde-meta.json"),
    bron: "Bestuurskunde — v3 website (15 kaarten)",
    cleanupIds: () => false,
  },
  onderwijs: {
    packDir: "Cursor_Onderwijs",
    jsonFile: "cards_ow.json",
    categorie: "onderwijs",
    set: "onderwijs-v3",
    stap: 1,
    status: "getest",
    categorieEn: "EDUCATION",
    useTitleAlt: true,
    altSceneNl: "Onderwijssituatie",
    altSceneEn: "Education scene",
    metaPath: path.join(root, "src/data/gesprekskaarten/onderwijs-meta.json"),
    bron: "Onderwijs — v3 website (12 kaarten)",
    cleanupIds: (id) => /^GK_OW_\d{2}$/.test(id),
  },
  "hbo-docenten": {
    packDir: "Cursor_HBO_docenten",
    jsonFile: "cards_hbo.json",
    categorie: "hoger-onderwijs",
    set: "hoger-onderwijs-v3",
    stap: 1,
    status: "getest",
    categorieEn: "HIGHER EDUCATION",
    useTitleAlt: true,
    altSceneNl: "HBO-docentensituatie",
    altSceneEn: "Lecturer scene",
    metaPath: path.join(root, "src/data/gesprekskaarten/hbo-docenten-meta.json"),
    bron: "HBO-docenten — v3 website (10 kaarten)",
    cleanupIds: () => false,
  },
  neurodivergentie: {
    packDir: "Cursor_Neurodivergentie",
    jsonFile: "cards_nd.json",
    categorie: "neurodivergentie",
    set: "neurodivergentie-v3",
    stap: 1,
    status: "getest",
    categorieEn: "NEURODIVERGENCE",
    useTitleAlt: true,
    altSceneNl: "Situatie neurodivergentie",
    altSceneEn: "Neurodivergence scene",
    metaPath: path.join(root, "src/data/gesprekskaarten/neurodivergentie-meta.json"),
    bron: "Neurodivergentie — v3 website (15 kaarten)",
    cleanupIds: () => false,
  },
  "mensen-met-een-beperking": {
    packDir: "Cursor_Mensen_met_een_beperking",
    jsonFile: "cards_mb.json",
    categorie: "mensen-met-een-beperking",
    set: "mensen-met-een-beperking-v3",
    stap: 1,
    status: "getest",
    categorieEn: "PEOPLE WITH DISABILITIES",
    useTitleAlt: true,
    altSceneNl: "Situatie mensen met een beperking",
    altSceneEn: "People with disabilities scene",
    metaPath: path.join(root, "src/data/gesprekskaarten/mensen-met-een-beperking-meta.json"),
    bron: "Mensen met een beperking — v3 website (15 kaarten)",
    cleanupIds: () => false,
  },
  "toegepaste-psychologie": {
    packDir: "Cursor_Toegepaste_psychologie",
    jsonFile: "cards_tp.json",
    categorie: "toegepaste-psychologie",
    set: "toegepaste-psychologie-v3",
    stap: 1,
    status: "getest",
    categorieEn: "APPLIED PSYCHOLOGY",
    useTitleAlt: true,
    altSceneNl: "Psychologische praktijksituatie",
    altSceneEn: "Psychology practice scene",
    metaPath: path.join(root, "src/data/gesprekskaarten/toegepaste-psychologie-meta.json"),
    bron: "Toegepaste psychologie — v3 website (20 kaarten)",
    cleanupIds: () => false,
  },
  management: {
    packDir: "website import v3",
    jsonFile: "cards_management.json",
    categorie: "management",
    set: "management-v3",
    stap: 1,
    status: "getest",
    categorieEn: "MANAGEMENT",
    altMapPath: path.join(__dirname, "management-v3-alts.json"),
    metaPath: path.join(root, "src/data/gesprekskaarten/management-meta.json"),
    bron: "Management — v3 website (20 kaarten)",
    cleanupIds: () => false,
  },
  "gender-en-seksualiteit": {
    packDir: "Cursor_Gender_en_seksualiteit",
    jsonFile: "cards_gs.json",
    categorie: "gender-en-seksualiteit",
    set: "gender-en-seksualiteit-v3",
    stap: 1,
    status: "getest",
    categorieEn: "GENDER AND SEXUALITY",
    useTitleAlt: true,
    altSceneNl: "Situatie gender en seksualiteit",
    altSceneEn: "Gender and sexuality scene",
    metaPath: path.join(root, "src/data/gesprekskaarten/gender-en-seksualiteit-meta.json"),
    bron: "Gender en seksualiteit — v3 website (15 kaarten)",
    cleanupIds: () => false,
  },
  werk: {
    packDir: "Cursor_Werk",
    packRoot: "import",
    jsonFile: "cards_werk.json",
    categorie: "werk",
    set: "werk-v3",
    stap: 1,
    status: "getest",
    categorieEn: "WORK",
    useTitleAlt: true,
    altSceneNl: "Werksituatie",
    altSceneEn: "Workplace scene",
    metaPath: path.join(root, "src/data/gesprekskaarten/werk-meta.json"),
    bron: "Werk — v3 website (15 kaarten)",
    cleanupIds: (id) => id === "GK_MM_04" || id === "GK_MM_05" || id === "GK_MM_06",
  },
  "social-media": {
    packDir: "Cursor_Social_media",
    packRoot: "import",
    jsonFile: "cards_socialmedia.json",
    categorie: "social-media",
    set: "social-media-v3",
    stap: 1,
    status: "getest",
    categorieEn: "SOCIAL MEDIA",
    useTitleAlt: true,
    altSceneNl: "Social-media-situatie",
    altSceneEn: "Social media scene",
    metaPath: path.join(root, "src/data/gesprekskaarten/social-media-meta.json"),
    bron: "Social media — v3 website (15 kaarten)",
    cleanupIds: (id) => id === "GK_MM_13" || id === "GK_MM_14",
  },
  afkomst: {
    packDir: "Cursor_Afkomst",
    jsonFile: "cards_af.json",
    categorie: "afkomst",
    set: "afkomst-v3",
    stap: 1,
    status: "getest",
    categorieEn: "ORIGIN",
    useTitleAlt: true,
    altSceneNl: "Afkomstsituatie",
    altSceneEn: "Origin scene",
    metaPath: path.join(root, "src/data/gesprekskaarten/afkomst-meta.json"),
    bron: "Afkomst — v3 website (15 kaarten)",
    cleanupIds: () => false,
  },
  studentenleven: {
    packDir: "Cursor_Studentenleven",
    jsonFile: "cards_sl.json",
    categorie: "studentenleven",
    set: "studentenleven-v3",
    stap: 1,
    status: "getest",
    categorieEn: "STUDENT LIFE",
    useTitleAlt: true,
    altSceneNl: "Studentenleven-situatie",
    altSceneEn: "Student life scene",
    metaPath: path.join(root, "src/data/gesprekskaarten/studentenleven-meta.json"),
    bron: "Studentenleven — v3 website (15 kaarten)",
    cleanupIds: () => false,
  },
  "diversiteit-in-de-zorg": {
    packDir: "Cursor_Diversiteit in de zorg",
    jsonFile: "cards_dv.json",
    categorie: "diversiteit-in-de-zorg",
    set: "diversiteit-in-de-zorg-v3",
    stap: 1,
    status: "getest",
    categorieEn: "DIVERSITY IN HEALTHCARE",
    useTitleAlt: true,
    altSceneNl: "Zorgsituatie diversiteit",
    altSceneEn: "Healthcare diversity scene",
    metaPath: path.join(root, "src/data/gesprekskaarten/diversiteit-in-de-zorg-meta.json"),
    bron: "Diversiteit in de zorg — v3 website (15 kaarten)",
    cleanupIds: () => false,
  },
  "learning-lab": {
    packDir: "Cursor_learning lab jaarcongres",
    jsonFile: "cards_ll.json",
    categorie: "learning-lab",
    set: "learning-lab-v3",
    stap: 1,
    status: "getest",
    categorieEn: "LEARNING LAB",
    useTitleAlt: true,
    altSceneNl: "Learning Lab-situatie",
    altSceneEn: "Learning Lab scene",
    metaPath: path.join(root, "src/data/gesprekskaarten/learning-lab-meta.json"),
    bron: "Learning Lab jaarcongres — v3 website (20 kaarten)",
    cleanupIds: () => false,
  },
  lobbyisten: {
    packDir: "Cursor_lobbyisten en deelstaten",
    jsonFile: "cards_lb.json",
    categorie: "lobbyisten-en-deelstaten",
    set: "lobbyisten-en-deelstaten-v3",
    stap: 1,
    status: "getest",
    categorieEn: "LOBBYISTS AND MEMBER STATES",
    useTitleAlt: true,
    altSceneNl: "Lobbyisten-situatie",
    altSceneEn: "Lobbyists scene",
    metaPath: path.join(root, "src/data/gesprekskaarten/lobbyisten-en-deelstaten-meta.json"),
    bron: "Lobbyisten en deelstaten — v3 website (20 kaarten)",
    cleanupIds: () => false,
  },
  leiderschapsstijlen: {
    packDir: "Cursor_Leiderschapsstijlen",
    jsonFile: "cards_ls.json",
    categorie: "leiderschapsstijlen",
    set: "leiderschapsstijlen-v3",
    stap: 1,
    status: "getest",
    categorieEn: "LEADERSHIP STYLES",
    useTitleAlt: true,
    altSceneNl: "Leiderschapssituatie",
    altSceneEn: "Leadership scene",
    metaPath: path.join(root, "src/data/gesprekskaarten/leiderschapsstijlen-meta.json"),
    bron: "Leiderschapsstijlen — v3 website (20 kaarten)",
    cleanupIds: () => false,
  },
  "technologie-psychologie": {
    packDir: "Cursor_Technologie en psychologie",
    jsonFile: "cards_tn.json",
    categorie: "technologie-en-psychologie",
    set: "technologie-en-psychologie-v3",
    stap: 1,
    status: "getest",
    categorieEn: "TECHNOLOGY AND PSYCHOLOGY",
    useTitleAlt: true,
    altSceneNl: "Technologie en psychologie-situatie",
    altSceneEn: "Technology and psychology scene",
    metaPath: path.join(root, "src/data/gesprekskaarten/technologie-en-psychologie-meta.json"),
    bron: "Technologie en psychologie — v3 website (12 kaarten)",
    cleanupIds: () => false,
  },
};

const SECTOR_HELP =
  "burgerschap|bestuurskunde|onderwijs|hbo-docenten|werk|social-media|neurodivergentie|mensen-met-een-beperking|toegepaste-psychologie|management|gender-en-seksualiteit|afkomst|studentenleven|diversiteit-in-de-zorg|learning-lab|lobbyisten|leiderschapsstijlen|technologie-psychologie";

function splitReflection(text) {
  const t = (text || "").trim();
  const q1Match = t.match(/^(.+?\?)\s*(.+)$/);
  if (q1Match) {
    return { vraag1: q1Match[1].trim(), vraag2: q1Match[2].trim() };
  }
  return { vraag1: t, vraag2: null };
}

function altFromImagePath(imageRel) {
  const base = path.basename(imageRel, path.extname(imageRel));
  const slug = base
    .replace(/^(bg|bk|ow|hd|nd|mb|tp|mg|gs)-\d+-/i, "")
    .replace(/^(bg|bk|ow|hd|nd|mb|tp|mg|gs)-\d+$/i, "scene")
    .replace(/-/g, " ");
  const label = slug === "scene" ? base.replace(/-/g, " ") : slug;
  return {
    nl: `Anonieme situatie: ${label}`,
    en: `Anonymous scene: ${label}`,
  };
}

function altFromTitle(entry, config) {
  const nlPrefix = config.altSceneNl ?? "Onderwijssituatie";
  const enPrefix = config.altSceneEn ?? "Education scene";
  return {
    nl: `${nlPrefix}: ${entry.title.nl}`,
    en: `${enPrefix}: ${entry.title.en}`,
  };
}

function optimizeImage(srcFile, destFile) {
  const py = spawnSync(
    "python",
    [path.join(__dirname, "optimize-hrm-jpeg.py"), srcFile, destFile, "1400"],
    { encoding: "utf8" }
  );
  if (py.status !== 0) {
    console.error(py.stderr || py.stdout);
    throw new Error(`Optimalisatie mislukt: ${srcFile}`);
  }
}

function packBase(config) {
  const base = config.packRoot ?? "_import";
  return path.join(root, base, config.packDir);
}

function loadAltMap(config) {
  if (!config.altMapPath || !fs.existsSync(config.altMapPath)) return {};
  return JSON.parse(fs.readFileSync(config.altMapPath, "utf8"));
}

function toCommunityCard(entry, config, altMap = {}) {
  const verhaalNl = entry.story.nl.join("\n\n");
  const verhaalEn = entry.story.en.join("\n\n");
  const refNl = splitReflection(entry.reflection.nl);
  const refEn = splitReflection(entry.reflection.en);
  const imageName = path.basename(entry.image);
  const packDir = packBase(config);
  const srcFile = path.join(
    packDir,
    path.dirname(entry.image) === "." ? "" : path.dirname(entry.image),
    imageName
  );
  const srcFileAlt = path.join(packDir, "images", imageName);
  const resolvedSrc = fs.existsSync(srcFile) ? srcFile : srcFileAlt;
  const destFile = path.join(destImages, imageName);

  if (!fs.existsSync(resolvedSrc)) {
    throw new Error(`Afbeelding ontbreekt: ${resolvedSrc}`);
  }
  optimizeImage(resolvedSrc, destFile);

  const altOverride = altMap[entry.id];
  const alt = altOverride
    ? { nl: altOverride.nl, en: altOverride.en }
    : config.useTitleAlt
      ? altFromTitle(entry, config)
      : altFromImagePath(entry.image);

  return normalizeCard({
    id: entry.id,
    set: config.set,
    stap: config.stap ?? 3,
    categorie: config.categorie,
    complexiteit: entry.complexity.level,
    taalniveau: "B2",
    status: config.status ?? "aanbevolen",
    nl: {
      titel: entry.title.nl,
      verhaal: verhaalNl,
      vraag1: refNl.vraag1,
      vraag2: refNl.vraag2,
      complexiteitLabel: entry.complexity.label.nl,
      rechtvaardiging: entry.complexity.justification.nl,
    },
    en: {
      titel: entry.title.en,
      verhaal: verhaalEn,
      vraag1: refEn.vraag1,
      vraag2: refEn.vraag2,
      complexiteitLabel: entry.complexity.label.en,
      rechtvaardiging: entry.complexity.justification.en,
    },
    assets: {
      afbeelding: `/images/gesprekskaarten/${imageName}`,
      altNl: alt.nl,
      altEn: alt.en,
      fireflyPrompt: null,
      pdfNl: null,
      pdfEn: null,
    },
    meta: {
      woordenNl: wordCount(verhaalNl),
      woordenEn: wordCount(verhaalEn),
      bron: config.bron,
      kaartNummer: entry.number,
      sectorColor: entry.sector.sector_color,
      categorieEn: config.categorieEn ?? entry.sector.en,
      tekstVersie: "3.0",
      afbeeldingStatus: "v3",
      project: "Lectoraat Ethisch Werken",
    },
  });
}

function removeOrphanImages(removedCards, remainingCards) {
  const stillUsed = new Set(
    remainingCards.map((c) => c.assets?.afbeelding).filter(Boolean)
  );
  for (const card of removedCards) {
    const img = card.assets?.afbeelding;
    if (!img || stillUsed.has(img)) continue;
    const filePath = path.join(pubRoot, img.replace(/^\//, ""));
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      console.log(`  verwijderd beeld: ${path.basename(filePath)}`);
    }
  }
}

function runCleanup(cards, config) {
  const removed = [];
  if (!config.cleanupIds) return { cards, removed };
  const keep = [];
  for (const card of cards) {
    if (config.cleanupIds(card.id)) {
      removed.push(card);
    } else {
      keep.push(card);
    }
  }
  removeOrphanImages(removed, keep);
  console.log(`Opruiming: ${removed.length} oude kaarten verwijderd`);
  for (const r of removed) {
    console.log(`  - ${r.id}: ${r.nl?.titel}`);
  }
  return { cards: keep, removed };
}

function main() {
  const args = process.argv.slice(2);
  const skipCleanup = args.includes("--skip-cleanup");
  const cleanupOnly = args.includes("--cleanup-only");
  const sector = args.find((a) => !a.startsWith("--"));
  const config = PACK_CONFIG[sector];
  if (!config) {
    console.error(
      `Gebruik: node scripts/import-sector-v3.mjs ${SECTOR_HELP} [--skip-cleanup] [--cleanup-only]`
    );
    process.exit(1);
  }

  const sourceJson = path.join(packBase(config), config.jsonFile);
  if (!fs.existsSync(sourceJson)) {
    console.error(`Bron niet gevonden: ${sourceJson}`);
    process.exit(1);
  }

  const pack = JSON.parse(fs.readFileSync(sourceJson, "utf8"));
  let cards = JSON.parse(fs.readFileSync(cardsPath, "utf8"));

  let addedCount = 0;
  if (cleanupOnly) {
    const result = runCleanup(cards, config);
    cards = result.cards;
  } else {
    const existingIds = new Set(cards.map((c) => c.id));

    for (const entry of pack.cards) {
      if (existingIds.has(entry.id)) {
        console.error(`Id bestaat al: ${entry.id}`);
        process.exit(1);
      }
    }

    const altMap = loadAltMap(config);
    const newCards = pack.cards.map((e) => toCommunityCard(e, config, altMap));
    addedCount = newCards.length;
    cards = [...cards, ...newCards];

    if (!skipCleanup && config.cleanupIds) {
      const result = runCleanup(cards, config);
      cards = result.cards;
    }
  }

  fs.writeFileSync(cardsPath, JSON.stringify(cards, null, 2) + "\n", "utf8");

  if (!cleanupOnly) {
    const meta = {
      complexityNote: pack.meta.complexity_note,
      setDescription: pack.meta.set_description,
    };
    if (pack.meta.sources?.length) {
      meta.sources = pack.meta.sources;
    }
    fs.writeFileSync(config.metaPath, JSON.stringify(meta, null, 2) + "\n", "utf8");
  }

  const spread = cards
    .filter((c) => c.categorie === config.categorie)
    .reduce((acc, c) => {
      acc[c.complexiteit] = (acc[c.complexiteit] || 0) + 1;
      return acc;
    }, {});

  if (!cleanupOnly) {
    console.log(`Sector ${sector}: +${addedCount} kaarten`);
  }
  console.log(`Totaal cards.json: ${cards.length}`);
  console.log(`${config.categorie} spreiding:`, spread);
}

main();