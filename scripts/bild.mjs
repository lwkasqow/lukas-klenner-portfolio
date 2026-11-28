// Wandelt einen Screenshot (PNG, JPG, …) in die zwei WebP-Dateien um, die die Seite erwartet.
//
//   npm run bild -- <eingabedatei> <projekt>/<name>
//   npm run bild -- C:\Screenshots\startseite.png wohnhaus-niederrhein/cover
//
// Ergebnis: public/projekte/wohnhaus-niederrhein/cover.webp (1440 × 900)
//           public/projekte/wohnhaus-niederrhein/cover-960.webp (960 × 600)
//
// Alle Projektbilder haben das Format 16:10. Abweichende Bilder werden oben ausgerichtet zugeschnitten,
// weil bei Screenshots von Websites oben meist das Wichtigste steht.

import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const [input, target] = process.argv.slice(2);
if (!input || !target || !/^[a-z0-9-]+\/[a-z0-9-]+$/.test(target)) {
  console.error("Aufruf: npm run bild -- <eingabedatei> <projekt>/<name>  (nur a–z, 0–9 und -)");
  process.exit(1);
}

const outDir = path.join("public", "projekte", path.dirname(target));
fs.mkdirSync(outDir, { recursive: true });

for (const [width, suffix] of [
  [1440, ""],
  [960, "-960"],
]) {
  const out = path.join(outDir, `${path.basename(target)}${suffix}.webp`);
  const info = await sharp(input)
    .resize(width, (width * 10) / 16, { fit: "cover", position: "top" })
    .webp({ quality: 82 })
    .toFile(out);
  console.log(`${out}  ${info.width} × ${info.height}  ${Math.round(info.size / 1024)} KB`);
}

console.log(`\nIm Markdown verwenden: /projekte/${target}.webp`);
