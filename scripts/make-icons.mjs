// Generates favicons / touch icons from the transparent logo badge.
// Run: npm run icons
import sharp from 'sharp';

const src = 'src/assets/logo/badge.png';
const sizes = [
  ['public/favicon-32.png', 32],
  ['public/apple-touch-icon.png', 180],
  ['public/icon-192.png', 192],
  ['public/icon-512.png', 512],
];

for (const [out, size] of sizes) {
  const pad = Math.round(size * 0.06);
  const inner = size - pad * 2;
  const badge = await sharp(src).resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer();
  // Touch icons get a white background (iOS fills transparency with black).
  const bg = out.includes('apple') ? { r: 255, g: 255, b: 255, alpha: 1 } : { r: 0, g: 0, b: 0, alpha: 0 };
  await sharp({ create: { width: size, height: size, channels: 4, background: bg } })
    .composite([{ input: badge, top: pad, left: pad }])
    .png()
    .toFile(out);
  console.log('wrote', out);
}
