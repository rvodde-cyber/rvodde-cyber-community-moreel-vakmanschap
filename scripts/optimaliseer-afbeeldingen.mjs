/**
 * Zet jpg/png in public/-afbeeldingsmappen om naar WebP (sharp).
 * Verwijdert originelen na succes; werkt verwijzingen in src/ bij.
 */
import fs from "fs";
import path from "path";
import sharp from "sharp";
import { fileURLToPath } from "url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const TARGET_BYTES = 300 * 1024;
const RASTER = new Set([".jpg", ".jpeg", ".png"]);

/** @type {{ abs: string, rel: string }[]} */
const SCAN = [
  ["public/images", "public/images"],
  ["public/verhalen/beelden", "public/verhalen/beelden"],
  ["teamkompas/public/images", "teamkompas/public/images"],
  ["ark/public/images", "ark/public/images"],
];

function maxWidthFor(relPosix) {
  if (
    relPosix.includes("/gesprekskaarten/") ||
    relPosix.includes("/verhalen/beelden/")
  ) {
    return 1200;
  }
  return 1600;
}

function walkRasterFiles(dir, baseRel, out) {
  if (!fs.existsSync(dir)) return;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const abs = path.join(dir, ent.name);
    const rel = `${baseRel}/${ent.name}`.replace(/\\/g, "/");
    if (ent.isDirectory()) walkRasterFiles(abs, rel, out);
    else if (RASTER.has(path.extname(ent.name).toLowerCase())) out.push({ abs, rel });
  }
}

async function encodeToTarget(input, outPath, maxW) {
  const meta = await sharp(input).metadata();
  let quality = 80;
  let buffer;
  for (let attempt = 0; attempt < 8; attempt++) {
    buffer = await sharp(input)
      .rotate()
      .resize({
        width: meta.width > maxW ? maxW : undefined,
        withoutEnlargement: true,
      })
      .webp({ quality, effort: 4 })
      .toBuffer();
    if (buffer.length <= TARGET_BYTES || quality <= 52) break;
    quality -= 4;
  }
  fs.writeFileSync(outPath, buffer);
  const outMeta = await sharp(buffer).metadata();
  return {
    bytes: buffer.length,
    width: outMeta.width,
    height: outMeta.height,
  };
}

function sitePathForRel(rel) {
  const webpRel = rel.replace(/\.(jpe?g|png)$/i, ".webp");
  if (webpRel.startsWith("public/")) return `/${webpRel.slice("public/".length)}`;
  if (webpRel.startsWith("teamkompas/public/")) {
    return `/wisselwerking/${webpRel.slice("teamkompas/public/".length)}`;
  }
  if (webpRel.startsWith("ark/public/")) {
    return `/ark/${webpRel.slice("ark/public/".length)}`;
  }
  return `/${webpRel}`;
}

function patchReferences(replacements) {
  const stems = new Map();
  for (const r of replacements) {
    const base = path.basename(r.oldAbs);
    const stem = base.replace(/\.(jpe?g|png)$/i, "");
    stems.set(stem.toLowerCase(), path.basename(r.webpAbs));
  }

  function patchFile(filePath) {
    if (!/\.(json|jsx|js|ts|tsx)$/.test(filePath)) return;
    let text = fs.readFileSync(filePath, "utf8");
    let changed = false;
    const re = /\.(jpe?g|png)(?=["'`/\\s]|$)/gi;
    if (re.test(text)) {
      text = text.replace(
        /(\/images\/[^"'`\s]+)\.(jpe?g|png)/gi,
        "$1.webp",
      );
      text = text.replace(
        /"([^"/\\]+\.(jpe?g|png))"/gi,
        (_, name) => `"${name.replace(/\.(jpe?g|png)$/i, ".webp")}"`,
      );
      changed = true;
    }
    if (changed) fs.writeFileSync(filePath, text, "utf8");
  }

  function walkRef(dir) {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      if (ent.name === "node_modules") continue;
      const p = path.join(dir, ent.name);
      if (ent.isDirectory()) walkRef(p);
      else patchFile(p);
    }
  }
  walkRef(path.join(ROOT, "src"));
  walkRef(path.join(ROOT, "ark", "src"));
}

const files = [];
for (const [dirRel] of SCAN) {
  walkRasterFiles(path.join(ROOT, dirRel), dirRel, files);
}

console.log(`Te optimaliseren: ${files.length} rasterbestanden`);

const replacements = [];
const dimensies = {};
let saved = 0;
let overTarget = 0;

for (const { abs, rel } of files) {
  const webpAbs = abs.replace(/\.(jpe?g|png)$/i, ".webp");
  const maxW = maxWidthFor(rel);
  const before = fs.statSync(abs).size;
  const { bytes, width, height } = await encodeToTarget(abs, webpAbs, maxW);
  fs.unlinkSync(abs);
  saved += before - bytes;
  if (bytes > TARGET_BYTES) overTarget++;
  replacements.push({ oldAbs: abs, webpAbs, rel });
  dimensies[sitePathForRel(rel)] = { width, height };
}

const dimPath = path.join(ROOT, "src/data/afbeelding-dimensies.json");
fs.writeFileSync(dimPath, JSON.stringify(dimensies, null, 2) + "\n", "utf8");
patchReferences(replacements);

console.log(`\nKlaar. Besparing: ~${(saved / 1024 / 1024).toFixed(1)} MiB`);
if (overTarget) console.log(`Waarschuwing: ${overTarget} webp(s) nog > 300 KB na kwaliteitsstap`);
console.log(`Dimensies → ${path.relative(ROOT, dimPath)}`);