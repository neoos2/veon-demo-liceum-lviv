// Converts the client's real photos (content/client-images) into WebP sizes for srcset in public/img.
// Run: node scripts/images.mjs  (sources: photos taken in the lyceum premises + the founder's photo with pupils)
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const src = path.resolve("..", "content", "client-images");
const out = path.resolve("public", "img");
fs.mkdirSync(out, { recursive: true });

const photos = [
  { file: "tild6163-DSCF8219.jpg", name: "litsei-hrupa", widths: [640, 1024, 1680] },
  { file: "tild3933-DSCF8346.jpg", name: "litsei-proiekt", widths: [480, 800, 1200] },
  { file: "tild3430-DSCF8515.jpg", name: "litsei-laboratoriia", widths: [480, 800, 1200] },
  { file: "tild6165-DSCF8300.jpg", name: "tabir-konstruktor", widths: [480, 800, 1200] },
  { file: "tild3233-photo_2024-07-19_13-.jpg", name: "zasnovnytsia-z-uchniamy", widths: [480, 800] },
];

for (const p of photos) {
  const input = path.join(src, p.file);
  for (const w of p.widths) {
    const info = await sharp(input).resize({ width: w, withoutEnlargement: true }).webp({ quality: 78 }).toFile(path.join(out, `${p.name}-${w}.webp`));
    console.log(`${p.name}-${w}.webp ${info.width}x${info.height} ${Math.round(info.size / 1024)}KB`);
  }
}
