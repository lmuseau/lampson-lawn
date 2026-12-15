# Lampson Lawn Service — website

Static marketing site built with [Astro](https://astro.build). Every page has a "Request a Quote" button linking to the Jobber request form.

## Run locally
```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs static site to dist/
```

## Where to edit
| What | File |
|---|---|
| Phone, email, region, towns served, hours, social links, reviews, **Jobber quote URL** | `src/config/site.ts` |
| Service names, descriptions, what's included, FAQs | `src/data/services.ts` |
| Colors and fonts | `src/styles/global.css` (`:root` tokens) |
| Job photos | Put originals in `brand/original-photos/`, add them to `scripts/prepare-photos.mjs` (with blur boxes for any house numbers), run `node scripts/prepare-photos.mjs` |
| Logo | `src/assets/logo/badge.png` (originals in `brand/original-logos/`); favicons: `npm run icons` |

Empty fields in `site.ts` are hidden automatically (e.g. no phone → no Call buttons).

## Before launch checklist
- [x] Phone, region, towns served, hours, Facebook, Google reviews (`src/config/site.ts`)
- [x] Real job photos (`src/assets/work/`, house numbers blurred)
- [ ] Confirm which days the 8am – 5pm hours apply to (`hours` in `site.ts`)
- [ ] Replace the placeholder About story in `src/pages/about.astro` (waiting on Jake)
- [ ] Set the real domain in `astro.config.mjs` (`site`) and `public/robots.txt`
- [ ] Optional: analytics (Plausible or GA4). Quote clicks are already tagged with `data-quote-cta`

## Deploy (Cloudflare Pages)
1. Push this folder to a GitHub repo.
2. Cloudflare dashboard → Workers & Pages → Create → Pages → connect the repo.
   Framework preset **Astro**, build command `npm run build`, output `dist`.
3. Review on the `*.pages.dev` preview URL.
4. Pages → Custom domains → add the domain, then update DNS at the registrar as instructed (or move nameservers to Cloudflare).
5. Submit `https://<domain>/sitemap-index.xml` in Google Search Console.

Any static host works too: upload the contents of `dist/`.
