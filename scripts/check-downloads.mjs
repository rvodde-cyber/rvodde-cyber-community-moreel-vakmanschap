/**
 * Veiligheidscontrole op alles wat bezoekers kunnen downloaden (map public/).
 *
 * Draait bij elke build. Vindt de controle iets onveiligs, dan stopt de build
 * en blijft de vorige, veilige versie van de site staan.
 *
 * Dit is geen virusscanner: het script weigert bestanden die iets kunnen
 * uitvoeren. De virusscan zelf staat in .github/workflows/virusscan.yml.
 *
 * Gebruik: node scripts/check-downloads.mjs [map]
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import JSZip from "jszip";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const MAP = path.resolve(process.argv[2] || path.join(ROOT, "public"));

// Alleen deze typen horen in public/. Al het andere wordt geweigerd.
const DOCUMENTEN = new Set([".docx", ".pptx", ".xlsx"]);
const KENMERK = {
  ".docx": ["504b0304"],
  ".pptx": ["504b0304"],
  ".xlsx": ["504b0304"],
  ".pdf": ["25504446"],
  ".png": ["89504e47"],
  ".jpg": ["ffd8ff"],
  ".jpeg": ["ffd8ff"],
  ".webp": ["52494646"],
  ".gif": ["47494638"],
  ".woff2": ["774f4632"],
};
const TEKST = new Set([".json", ".html", ".svg", ".txt", ".xml", ".webmanifest"]);
const OVERIG = new Set([".ico", ".mp3", ".mp4", ".webm", ".ogg", ".wav"]);
const NEGEREN = new Set([".gitkeep", ".DS_Store"]);

const ACTIEF_IN_DOCUMENT =
  /vbaproject|vbadata|macrosheets|activex|\/embeddings\/|oleobject|\.(exe|dll|js|vbs|bat|cmd|scr|ps1|lnk|hta|jar|msi)$/i;
const ACTIEF_IN_PDF = /\/(JavaScript|Launch|EmbeddedFiles?|RichMedia|SubmitForm|ImportData)(?![A-Za-z0-9])/;

async function controleerDocument(buffer) {
  const problemen = [];
  const zip = await JSZip.loadAsync(buffer);
  for (const [naam, onderdeel] of Object.entries(zip.files)) {
    if (ACTIEF_IN_DOCUMENT.test(naam)) problemen.push(`bevat een macro of ingesloten object (${naam})`);
    if (naam === "[Content_Types].xml" && /macroEnabled/i.test(await onderdeel.async("string"))) {
      problemen.push("is een document met macro's");
    }
    if (naam.endsWith(".rels")) {
      for (const [relatie] of (await onderdeel.async("string")).matchAll(/<Relationship\s[^>]*>/g)) {
        const extern = /TargetMode\s*=\s*["']External["']/i.test(relatie);
        const gewoneLink = /Type\s*=\s*["'][^"']*\/hyperlink["']/i.test(relatie);
        if (extern && !gewoneLink) problemen.push(`laadt bij openen iets van internet (${naam})`);
        if (extern && gewoneLink && !/Target\s*=\s*["'](https?:|mailto:|#)/i.test(relatie)) {
          problemen.push(`bevat een verdachte link (${naam})`);
        }
      }
    }
    if (/^word\/.*\.xml$/.test(naam)) {
      const xml = await onderdeel.async("string");
      if (/<w:instrText[^>]*>\s*DDE(AUTO)?\s/i.test(xml)) problemen.push(`start een ander programma (${naam})`);
    }
  }
  return problemen;
}

async function controleer(bestand) {
  const ext = path.extname(bestand).toLowerCase();
  const buffer = fs.readFileSync(bestand);

  if (KENMERK[ext]) {
    const begin = buffer.subarray(0, 8).toString("hex");
    if (!KENMERK[ext].some((k) => begin.startsWith(k))) return [`is geen echt ${ext}-bestand`];
  } else if (!TEKST.has(ext) && !OVERIG.has(ext)) {
    return [`bestandstype "${ext || "zonder extensie"}" is niet toegestaan`];
  }

  if (DOCUMENTEN.has(ext)) {
    try {
      return await controleerDocument(buffer);
    } catch {
      return ["kan niet worden geopend (beschadigd of versleuteld)"];
    }
  }
  if (ext === ".pdf") {
    const treffer = buffer.toString("latin1").match(ACTIEF_IN_PDF);
    return treffer ? [`bevat actieve inhoud (${treffer[0]})`] : [];
  }
  if (ext === ".svg" && /<script|\son\w+\s*=|javascript:/i.test(buffer.toString("utf8"))) {
    return ["bevat een script"];
  }
  return [];
}

function* bestandenIn(map) {
  for (const item of fs.readdirSync(map, { withFileTypes: true })) {
    const vol = path.join(map, item.name);
    // Het Kaartenatelier is eigen, gebouwde code en geen download.
    if (item.isDirectory() && vol === path.join(ROOT, "public/workshop/kaartenatelier")) continue;
    if (item.isDirectory()) yield* bestandenIn(vol);
    else if (!NEGEREN.has(item.name)) yield vol;
  }
}

let aantal = 0;
let fouten = 0;
for (const bestand of bestandenIn(MAP)) {
  aantal += 1;
  for (const probleem of await controleer(bestand)) {
    fouten += 1;
    console.error(`✗ ${path.relative(MAP, bestand)}: ${probleem}`);
  }
}

if (fouten > 0) {
  console.error(`\nVeiligheidscontrole: ${fouten} probleem/problemen. De site wordt niet gepubliceerd.`);
  process.exit(1);
}
console.log(`Veiligheidscontrole: ${aantal} bestanden in orde.`);
