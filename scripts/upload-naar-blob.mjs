/**
 * Upload grote downloads (≥ 3 MB) naar Vercel Blob.
 * Vereist: BLOB_READ_WRITE_TOKEN in de omgeving (nooit in git).
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { put } from "@vercel/blob";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const MIN_BYTES = 3 * 1024 * 1024;
const MANIFEST = path.join(ROOT, "src/data/externe-downloads.json");

const CANDIDATES = [
  "public/downloads/gesprekskaarten/GK_MM_Teaser_NL.docx",
  "public/downloads/gesprekskaarten/GK_MM_Teaser_EN.pdf",
  "public/downloads/werkbladen/MV_106/ARK_Printset_Docent_v5.4.pdf",
];

const token = process.env.BLOB_READ_WRITE_TOKEN;
if (!token) {
  console.error("Geen BLOB_READ_WRITE_TOKEN gezet. Upload overgeslagen.");
  console.error("Zet het token in Vercel → Storage → Blob, lokaal alleen in de shell:");
  console.error("  $env:BLOB_READ_WRITE_TOKEN=\"...\"; npm run upload:blob");
  process.exit(1);
}

let manifest = {};
if (fs.existsSync(MANIFEST)) {
  manifest = JSON.parse(fs.readFileSync(MANIFEST, "utf8"));
}

for (const rel of CANDIDATES) {
  const abs = path.join(ROOT, rel);
  if (!fs.existsSync(abs)) {
    console.log(`Overgeslagen (niet gevonden): ${rel}`);
    continue;
  }
  const size = fs.statSync(abs).size;
  if (size < MIN_BYTES) {
    console.log(`Overgeslagen (< 3 MB): ${rel}`);
    continue;
  }
  const sitePath = `/${rel.replace(/^public\//, "")}`;
  const blobPath = sitePath.replace(/^\//, "");
  console.log(`Uploaden ${rel} (${(size / 1024 / 1024).toFixed(2)} MB)…`);
  const data = fs.readFileSync(abs);
  const result = await put(blobPath, data, {
    access: "public",
    token,
    addRandomSuffix: false,
  });
  manifest[sitePath] = result.url;
  fs.unlinkSync(abs);
  console.log(`  → ${result.url}`);
}

fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + "\n", "utf8");
console.log(`Manifest bijgewerkt: ${path.relative(ROOT, MANIFEST)}`);