// Regenerates lib/image-dimensions.json from the images in public/images/work.
// Run with `node scripts/generate-image-dimensions.mjs` after adding or
// replacing case study images, so MDX <img> tags can carry explicit
// width/height and avoid layout shift.
import sharp from "sharp";
import { readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = "public/images/work";
const files = [];

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full);
    else files.push(full);
  }
}

walk(root);

const out = {};
for (const file of files) {
  const metadata = await sharp(file).metadata();
  const urlPath = "/" + file.replace(/^public\//, "");
  out[urlPath] = { width: metadata.width, height: metadata.height };
}

writeFileSync("lib/image-dimensions.json", JSON.stringify(out, null, 2) + "\n");
console.log(`Wrote ${Object.keys(out).length} entries to lib/image-dimensions.json`);
