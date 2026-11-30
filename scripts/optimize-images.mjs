// Resizes the original photos in public/photos into small WebP files in public/img.
// Run: npm run images
import sharp from 'sharp';
import { mkdirSync, statSync } from 'node:fs';

mkdirSync('public/img', { recursive: true });

// [source, output name, max width, quality]
const jobs = [
  ['public/photos/profile-photo.jpg', 'hero-tam', 720, 72], // hero: must stay under ~200KB
  ['public/photos/micron-1.jpeg', 'micron-1', 900, 70],
  ['public/photos/micron-2.jpeg', 'micron-2', 900, 70],
  ['public/photos/micron-3.jpeg', 'micron-3', 900, 70],
  ['public/photos/honors-1.jpeg', 'honors-1', 1000, 70],
  ['public/photos/vsp-1.jpeg', 'vsp-1', 900, 70],
  ['public/photos/elevance-1.jpeg', 'elevance-1', 900, 70],
  ['public/photos/rainier-1.jpeg', 'rainier-1', 900, 70],
  ['public/photos/grandteton.jpeg', 'grandteton', 900, 70],
  ['public/photos/devfest-photo-1.jpg', 'devfest-1', 1000, 70],
  ['public/photos/dish-1.jpeg', 'dish-1', 800, 70],
  ['public/photos/dish-2.jpeg', 'dish-2', 800, 70],
  ['public/photos/dish-3.jpeg', 'dish-3', 800, 70],
  ['public/photos/dish-4.jpeg', 'dish-4', 800, 70],
  ['public/photos/dish-5.jpeg', 'dish-5', 800, 70],
  ['public/photos/profile-photo.jpg', 'og-tam', 1200, 72],
];

for (const [src, name, w, q] of jobs) {
  const out = `public/img/${name}.webp`;
  const info = await sharp(src).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: q }).toFile(out);
  console.log(`${out}  ${info.width}x${info.height}  ${Math.round(statSync(out).size / 1024)}KB`);
}

// Quiescent mark: drop the green background (never green on this site), keep the navy mark.
const { data, info } = await sharp('public/photos/quiescent-1.jpeg').ensureAlpha().raw().toBuffer({ resolveWithObject: true });
for (let i = 0; i < data.length; i += 4) {
  const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
  if (g > 150 && g - b > 15) data[i + 3] = 0; // light green pixels become transparent
}
await sharp(data, { raw: info }).resize(400).png().toFile('public/img/quiescent-mark.png');
console.log('public/img/quiescent-mark.png');
