# Twelve Frame Studio

Marketing site for Twelve Frame Studio, an AI video production studio in Pune, India.
Built with React, Vite and Tailwind CSS 4.

## Run it

```bash
npm install
npm run dev      # local development
npm run build    # production build in dist/
npm run preview  # preview the production build
npm run lint
```

## Surfaces

The frosted-glass utilities live in `src/main.css`: `glass-section` for full-width
page bands, `glass` and `glass-soft` for cards and controls. Page headers and the
home hero keep their own image/video treatments.

## UI testing

Playwright end-to-end tests run in Chromium at a phone viewport (iPhone 13). They
check that every page renders without horizontal overflow, that the mobile text
scale is applied, that form controls are large enough to avoid iOS zoom, and that
the mobile menu navigates.

```bash
npx playwright install chromium   # once, before the first run
npm run test:e2e
```

Playwright starts the Vite dev server itself on port 5174 and saves traces and
screenshots for failures in `test-results/`. The suite blocks external requests
and video downloads so it stays fast and works offline. Tests live in
`tests/mobile.spec.js`; `playwright.config.js` holds the browser and server setup.

## Pages

| URL | Page |
| --- | --- |
| `/` | Home |
| `/services/` | Services overview |
| `/services/ai-video-ads/` | AI video ads |
| `/services/product-videos/` | Product videos |
| `/services/social-reels/` | Social reels |
| `/services/explainer-videos/` | Explainer videos |
| `/for-agencies/` | White-label work for agencies |
| `/work/` | Work index with filters |
| `/work/dinosaur-film/` | Case study |
| `/work/race-film/` | Client case study (client name withheld) |
| `/about/` | About the studio |
| `/pricing/` | Pricing |
| `/faq/` | FAQ |
| `/contact/` | Contact |
| `/privacy/` | Privacy policy |
| `/terms/` | Terms of business |

The site is a client-side app with clean URLs. When deploying, make sure the host
rewrites unknown paths to `index.html`. `vercel.json` does this for Vercel (and
keeps the trailing-slash URLs used by the sitemap and canonical tags); a Netlify
rule is included at `public/_redirects`. For other hosts, add the same SPA fallback.

## Deploy to Vercel

The included `vercel.json` sets the build command (`npm run build`), output
directory (`dist`), the SPA fallback and trailing-slash handling. To deploy:

1. Push this repo to GitHub/GitLab/Bitbucket and import it at
   <https://vercel.com/new>.
2. Leave the framework preset, build command and output directory at their
   detected values, then deploy.
3. Add the production domain (e.g. `twelveframestudio.com`) under
   **Settings → Domains**.

Or deploy from the CLI:

```bash
npx vercel          # preview deployment
npx vercel --prod   # production deployment
```

## Where the copy lives

Most site copy is in the page components under `src/pages/`. Shared facts and
navigation are in `src/content/`:

- `src/content/site.js` — studio details, prices, turnaround, services, nav, socials
- `src/content/work.js` — work tiles, filters and case-study labels
- `src/content/faqs.js` — home and full FAQ answers
- `src/lib/router.jsx` — small history router used by the site

Per-page titles, descriptions, canonical URLs, Open Graph tags and JSON-LD are set
with `src/components/Seo.jsx`.

## Typography

All font sizes come from one scale in `src/lib/typography.js`: `xs`, `sm`, `md`,
`lg`, `base`, `xl`, `2xl`, `3xl`, `4xl`, `5xl`. Import `fontSize` and use a named token
in `className`. Variant utilities are listed explicitly as keys such as
`'sm:lg'` because Tailwind only generates classes it can see as literal strings —
do not build them at runtime with ``sm:${fontSize.lg}``. The scale's pixel values
(and line heights) are defined in `src/main.css` so text renders at the same size
in every browser and OS, regardless of the system's default root font size. The
small steps (`xs`–`lg`) are bumped in a mobile media query in the same file for
readability on phones; `sm:` utilities still take over from 640px upwards.

```jsx
import { fontSize } from '../lib/typography'

<h1 className={`font-display ${fontSize['4xl']}`}>…</h1>
<p className={`${fontSize.sm} ${fontSize['sm:lg']}`}>…</p>
```

## Fill before launch

The brief left these as placeholders. They are centralised where possible:

- Prices: `[STARTING PRICE]`, `[PRICE]`, `[MONTHLY PRICE]` in `src/content/site.js`
- Turnaround: `[TURNAROUND]`, `[X]` script days, `[X]` rush fee in `src/content/site.js`
- WhatsApp number: `[WHATSAPP NUMBER]` in `src/content/site.js`
- GSTIN: `[NUMBER, if registered]` in `src/content/site.js`
- Partner name: currently `Radha`; confirm and update `site.partner`
- Email: currently `hello@twelveframestudio.com`; confirm the inbox
- Reel count: `[NUMBER]` in `site.facts.reelsCount`
- Solar client, town, agency, quote, result and timings on `/work/dinosaur-film/`
- Race film client name, brief, timings, result and quote on `/work/race-film/`
- Social links in `site.socials`

Also replace the looped stock media in `public/media/` with the real films and
posters. The same files are used as the desktop page-header backgrounds, so
replace them with the final stills or frames. Files currently used as stand-ins
are recorded in `public/media/CREDITS.md`. The team photos on `/about/` still
need to be added.

## Assumptions made from the brief

- Based in Pune, India
- Partner credited as Radha
- The studio does not run paid campaigns; it makes the videos and the client or
  agency runs them (the FAQ answer reflects this)
- Tools listed as Runway, Kling, Veo, ElevenLabs and Adobe Premiere
- The race film is published as a client case study with the client name withheld as
  `[CLIENT]`, and with no F1 marks, team liveries or driver likenesses
- The dinosaur film is not used as a named agency case study until that agency agrees
