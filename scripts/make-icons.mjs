// Generates favicons / touch icons from the full logo (badge + "LAMPSON LAWN SERVICE" text).
// Run: npm run icons
import sharp from 'sharp';

const src = 'brand/original-logos/7.jpg'; // 1500x1500, badge on black
// Square crop tight around the badge (with a little breathing room).
const crop = { left: 205, top: 205, width: 1100, height: 1100 };

const sizes = [
  ['public/favicon-32.png', 32, true],
  ['public/favicon-48.png', 48, true],
  ['public/apple-touch-icon.png', 180, false], // iOS rounds the corners itself
  ['public/icon-192.png', 192, true],
  ['public/icon-512.png', 512, true],
];

const base = await sharp(src).extract(crop).toBuffer();

for (const [out, size, rounded] of sizes) {
  let img = sharp(base).resize(size, size);
  if (rounded) {
    const r = Math.round(size * 0.2);
    const mask = Buffer.from(
      `<svg width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${r}" ry="${r}"/></svg>`,
    );
    img = img.composite([{ input: mask, blend: 'dest-in' }]);
  }
  await img.png().toFile(out);
  console.log('wrote', out);
}
