import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const themasPath = path.join(__dirname, "../../src/data/themas.json");

const VALID_TYPES = new Set(["werkblad", "gesprekskaart", "app", "overig"]);

let cachedThemaIds = null;

export function getThemaIdsFromFile() {
  if (cachedThemaIds) return cachedThemaIds;
  const data = JSON.parse(fs.readFileSync(themasPath, "utf8"));
  cachedThemaIds = new Set((data.themas ?? []).map((t) => t.id));
  return cachedThemaIds;
}

export function validateZoekIndexItems(items, { themaIds = getThemaIdsFromFile() } = {}) {
  const errors = [];
  const seen = new Map();

  for (const item of items) {
    const id = item?.id;
    if (!id) {
      errors.push("Item zonder id.");
      continue;
    }
    if (seen.has(id)) {
      errors.push(
        `Dubbele id "${id}" (eerder in ${seen.get(id)}, opnieuw in huidige adapter-batch).`,
      );
      continue;
    }
    seen.set(id, item._bron ?? "onbekend");

    if (!VALID_TYPES.has(item.type)) {
      errors.push(`Ongeldig type voor ${id}: ${item.type}`);
    }

    if (!item.titel?.nl?.trim() || !item.titel?.en?.trim()) {
      errors.push(`Lege titel voor ${id}`);
    }

    if (!item.link?.nl?.startsWith("/") || !item.link?.en?.startsWith("/")) {
      errors.push(`link.nl/en moet met / beginnen voor ${id}`);
    }

    if (!item.zoektekst?.trim()) {
      errors.push(`Lege zoektekst voor ${id}`);
    }

    for (const tid of item.thema_ids ?? []) {
      if (!themaIds.has(tid)) {
        errors.push(`Ongeldige thema_id "${tid}" bij ${id}`);
      }
    }
  }

  if (errors.length) {
    const err = new Error(`Zoekindex-validatie mislukt:\n${errors.join("\n")}`);
    err.details = errors;
    throw err;
  }

  return true;
}

export function assertUniekeIdsAcrossSources(labeledBatches) {
  const errors = [];
  const seen = new Map();

  for (const { bron, items } of labeledBatches) {
    for (const item of items) {
      const id = item.id;
      if (seen.has(id)) {
        errors.push(`Dubbele id "${id}" in bronnen: ${seen.get(id)} en ${bron}.`);
      } else {
        seen.set(id, bron);
      }
    }
  }

  if (errors.length) {
    throw new Error(`Zoekindex: dubbele ids:\n${errors.join("\n")}`);
  }
}