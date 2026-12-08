/**
 * Build-time zoekindex voor het gedeelde zoekvenster.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { bouwZoekItems as bouwWerkbladen } from "../src/data/zoekAdapters/werkbladen.js";
import { bouwZoekItems as bouwKaarten } from "../src/data/zoekAdapters/gesprekskaarten.js";
import {
  assertUniekeIdsAcrossSources,
  validateZoekIndexItems,
} from "./lib/zoekindexValidatie.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const appsPath = path.join(root, "src/data/zoekAdapters/apps.json");
const outPath = path.join(root, "public/data/zoekindex.json");

function loadAppItems() {
  const raw = JSON.parse(fs.readFileSync(appsPath, "utf8"));
  const items = raw.items ?? [];
  return items.map((item) => {
    if (!item.zoektekst && item.titel) {
      return {
        ...item,
        zoektekst: [item.titel.nl, item.titel.en, item.tekst?.nl, item.tekst?.en]
          .filter(Boolean)
          .join(" ")
          .toLowerCase(),
      };
    }
    return item;
  });
}

function runAdapter(name, fn) {
  try {
  const items = fn();
    return items;
  } catch (err) {
    console.error(`Adapter ${name} mislukt:`, err);
    process.exit(1);
  }
}

const werkbladen = runAdapter("werkbladen", bouwWerkbladen);
const kaarten = runAdapter("gesprekskaarten", bouwKaarten);
const apps = loadAppItems();

assertUniekeIdsAcrossSources([
  { bron: "werkbladen", items: werkbladen },
  { bron: "gesprekskaarten", items: kaarten },
  { bron: "apps", items: apps },
]);

const items = [...werkbladen, ...kaarten, ...apps];
validateZoekIndexItems(items);

const payload = {
  versie: 1,
  gegenereerd: new Date().toISOString(),
  aantal: items.length,
  items,
};

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(payload, null, 2), "utf8");
console.log(`Zoekindex: ${items.length} items → ${outPath}`);