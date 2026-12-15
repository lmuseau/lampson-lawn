// Turns the owner's original job photos (brand/original-photos) into named,
// web-ready copies in src/assets/work, blurring customer house numbers.
// Astro resizes/converts them further at build time.
// Run: node scripts/prepare-photos.mjs
import sharp from 'sharp';

const SRC = 'brand/original-photos';
const OUT = 'src/assets/work';

/** blur: [left, top, width, height] boxes in original-image pixels */
const photos = [
  { src: '8.jpg', out: 'cleanup-trailer-load.jpg' },
  { src: '9.jpg', out: 'mowing-backyard-shed-trees.jpg' },
  { src: '10.jpg', out: 'mowing-backyard-deck.jpg' },
  { src: '11.jpg', out: 'mowing-front-lawn-street.jpg' },
  { src: '12.jpg', out: 'landscaping-mulch-bed-hydrangea.jpg' },
  { src: '13.jpg', out: 'mowing-truck-decal.jpg', blur: [[278, 555, 44, 112]] },
  { src: '14.jpg', out: 'landscaping-mulch-bed-brick.jpg' },
  { src: '15.jpg', out: 'equipment-truck-trailer.jpg' },
  { src: '16.jpg', out: 'snow-plow-truck.jpg' },
  { src: '17.jpg', out: 'mowing-side-yard-fence.jpg' },
  { src: '18.jpg', out: 'mowing-street-view-truck.jpg' },
  { src: '19.jpg', out: 'landscaping-new-beds.jpg', blur: [[1966, 770, 34, 90]] },
  { src: '20.jpg', out: 'mowing-edged-front-lawn.jpg', blur: [[606, 968, 36, 28]] },
  { src: '21.jpg', out: 'mowing-backyard-patio.jpg' },
  { src: '22.jpg', out: 'snow-plow-night-lot.jpg' },
  { src: '23.jpg', out: 'mowing-large-lot.jpg' },
  { src: '24.jpg', out: 'mowing-backyard-red-shed.jpg' },
  { src: '25.jpg', out: 'mowing-front-yard-stripes.jpg', blur: [[372, 830, 36, 82]] },
  { src: '26.jpg', out: 'equipment-mowers.jpg' },
  { src: '27.jpg', out: 'shrub-trimming.jpg' },
];

for (const p of photos) {
  let img = sharp(`${SRC}/${p.src}`).rotate();
  if (p.blur?.length) {
    const base = await img.toBuffer();
    const overlays = await Promise.all(
      p.blur.map(async ([left, top, width, height]) => ({
        input: await sharp(base).extract({ left, top, width, height }).blur(18).toBuffer(),
        left,
        top,
      })),
    );
    // Composite runs after resize in a sharp pipeline, so flatten it first.
    img = sharp(await sharp(base).composite(overlays).toBuffer());
  }
  await img
    .resize({ width: 1800, height: 1800, fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(`${OUT}/${p.out}`);
  console.log('wrote', p.out);
}
