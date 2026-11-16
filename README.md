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
rewrites unknown paths to `index.html`. A Netlify rule is included at
`public/_redirects`. For other hosts, add the same SPA fallback.

## Where the copy lives

Most site copy is in the page components under `src/pages/`. Shared facts and
navigation are in `src/content/`:

- `src/content/site.js` — studio details, prices, turnaround, services, nav, socials
- `src/content/work.js` — work tiles, filters and case-study labels
- `src/content/faqs.js` — home and full FAQ answers
- `src/lib/router.jsx` — small history router used by the site

Per-page titles, descriptions, canonical URLs, Open Graph tags and JSON-LD are set
with `src/components/Seo.jsx`.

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
