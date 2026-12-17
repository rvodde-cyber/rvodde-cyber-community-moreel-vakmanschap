/**
 * Faalt als rasterbestanden in public/ of src/assets/ groter zijn dan 500 KB.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const MAX = 500 * 1024;
const RASTER = /\.(jpe?g|png|webp|gif)$/i;

const roots = [
  path.join(ROOT, "public"),
  path.join(ROOT, "src", "assets"),
  path.join(ROOT, "tillywood", "src", "assets"),
];

const tooLarge = [];

function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.name === "node_modules" || ent.name === ".git") continue;
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p);
    else if (RASTER.test(ent.name)) {
      const size = fs.statSync(p).size;
      if (size > MAX) {
        tooLarge.push({ rel: path.relative(ROOT, p), size });
      }
    }
  }
}

for (const r of roots) walk(r);

if (tooLarge.length) {
  console.error("❌ check:groottes — bestanden groter dan 500 KB:\n");
  for (const f of tooLarge.sort((a, b) => b.size - a.size)) {
    console.error(`  ${(f.size / 1024).toFixed(0)} KB  ${f.rel.replace(/\\/g, "/")}`);
  }
  process.exit(1);
}

console.log("✅ check:groottes geslaagd (geen raster > 500 KB in public/ of src/assets/)");