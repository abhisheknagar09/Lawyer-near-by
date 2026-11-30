# Lawyer Near By

Marketing homepage for a legal practice, built with [Astro](https://astro.build).
Static output, no runtime framework, no backend.

## Commands

| Command           | Does                                  |
| ----------------- | ------------------------------------- |
| `npm install`     | Install dependencies                  |
| `npm run dev`     | Dev server at `http://localhost:4400` |
| `npm run build`   | Static build into `dist/`             |
| `npm run preview` | Serve the built output locally        |

## Structure

```
src/
  data/site.ts            page copy: stats, practice cards, cases, process, FAQs
  data/services.ts        the four service groups: menus AND detail pages, one source
  data/i18n.ts            page copy in Hindi, Marathi, Gujarati, Tamil, Bengali
  styles/global.css       design tokens, reset, .shell
  styles/ui.css           shared page furniture: .sec, .kick, .h2, .cta, .chip, .tag
  styles/motion.css       reveal, marquee and float utilities
  lib/url.ts              builds internal URLs that survive a sub-path
  layouts/BaseLayout.astro
  components/
    Icon.astro            inline SVG icon set
    SiteHeader.astro      promo strip + language bar + sticky mega-menu header
    FinalCta.astro        the pastel call-or-email band every page ends on
    SiteFooter.astro
    SmoothScroll.astro
  pages/
    index.astro           the homepage
    services/[slug].astro one template, four pages
public/images/
```

Eleven components from an earlier green design still sit in `src/components/`
and nothing imports them (`About`, `Cases`, `Consultation`, `Contact`, `Faq`,
`Footer`, `Header`, `Hero`, `Process`, `Services`, `Testimonials`). Delete them
when you are sure none will be reused.

## Service pages

Each of the four groups in the header has its own page:

| Route                        | Group           |
| ---------------------------- | --------------- |
| `/services/consultation/`    | Consultation    |
| `/services/documentation/`   | Documentation   |
| `/services/startup/`         | Startup         |
| `/services/business-growth/` | Business growth |

`src/pages/services/[slug].astro` is one template; `getStaticPaths` builds a
page per entry in `menus` from `src/data/services.ts`. That file is the single
source for both the mega menus and the pages: every item carries a `note` the
menus omit and the pages show, and every item has an `id` so a menu link lands
on its own card (`/services/consultation/#cheque-bounce-matters`).

A page runs: breadcrumb, hero with a sticky "on this page" card, one section
per column of items, the three steps of the group as gradient cards, its
feature card, the other three groups, the final CTA and the footer.

The item notes say what a service covers, not what it will achieve.

## Design identity

White-first and minimal, with pink and purple gradient highlights. Light grey
and soft lavender alternate the sections; dark charcoal carries the type.
Plus Jakarta Sans for headings and UI, Inter for running text.

Tokens live in `src/styles/global.css` on `:root` (and again on
`body.theme-light`), so every page gets them. `src/styles/ui.css` carries the
furniture built from them and is imported by each page.

| Token      | Value     | Used for                          |
| ---------- | --------- | --------------------------------- |
| `--bg`     | `#ffffff` | primary canvas                    |
| `--bg-2`   | `#f8f9fc` | alternating sections              |
| `--lav`    | `#f5f1ff` | hero wash, trust band, final CTA  |
| `--ink`    | `#252538` | headings and body                 |
| `--ink-2`  | `#73758a` | secondary text                    |
| `--line`   | `#ececf2` | borders                           |
| `--pink`   | `#e64b87` | accent                            |
| `--purple` | `#8753e9` | accent                            |
| `--blue`   | `#5798f5` | accent                            |
| `--green`  | `#16b68a` | accent                            |
| `--orange` | `#f29a32` | accent                            |

Four gradients (`--grad-1` to `--grad-4`) are used selectively: highlighted
heading words, primary CTAs, service icon chips and the process cards. The
five practice cards, the four call-use cards and the five recent matters each
cycle through the accent set via `is-pink`, `is-purple`, `is-blue`, `is-green`
and `is-orange`.

## The consultation offer

The **₹50 for 30 minutes** offer sits in `src/pages/index.astro`: the price,
a ruler marking the half hour, what the time is spent on, and what is included.

**It is presentation only, by design.** No plan, price or subscription
identifiers, no checkout or booking flow, no payment gateway and no API calls.
The CTA is an in-page anchor. Keep it that way unless a real booking flow is
deliberately added.

Editing it: `halfHour` and `included` are arrays at the top of the page; the
amount and duration are literals in the price block.

## Images

`public/images/` holds the artwork. The statue files were supplied as JPEGs
with a transparency checkerboard baked into the pixels; the backgrounds were
keyed out, so they are PNGs with real alpha and sit on any colour.

| File                 | Used by                    |
| -------------------- | -------------------------- |
| `chambers.jpg`       | the hero portrait          |
| `advocate.jpg`       | unused                     |
| `consultation.jpg`   | unused                     |
| `justice-mono.webp`  | unused                     |
| `justice-bronze.png` | unused                     |
| `justice-stone.png`  | unused                     |
| `justice-steel.png`  | unused                     |

Six of the seven are unused since the homepage became the Chambers design.
They still ship in `public/` and deploy with the site — delete the ones you do
not want.

## Motion

`src/styles/motion.css` holds the reveal, marquee and float utilities, and
`BaseLayout` runs the observers that drive them.

Rules the motion layer keeps to:

- Nothing is required to read the page. With JavaScript off every animated
  element renders visible; `has-motion` is only added by an inline head script,
  so there is no flash of hidden content before the first paint.
- `prefers-reduced-motion: reduce` disables every transition, the marquee and
  the float, and counters jump to their final value.
- Items inside a horizontal scroller are never revealed on viewport
  intersection — they would never intersect, and would stay invisible.

Verified in headless Chrome at 360, 390, 768, 1280 and 1440: no horizontal
overflow, nothing left stuck invisible after a full scroll, no console errors,
and all content visible with JavaScript disabled.

## Smooth scrolling

`src/components/SmoothScroll.astro` runs through `BaseLayout`.
It uses [Lenis](https://github.com/darkroomengineering/lenis), pinned in
`package.json`. Touch screens keep native momentum, `prefers-reduced-motion`
turns it off, and without JavaScript the page scrolls normally. `lerp` sets how
long the page glides: lower is longer.

## Languages

`src/data/i18n.ts` holds the page copy in Hindi, Marathi, Gujarati, Tamil and
Bengali. Every translatable element carries a `data-t` key; the language bar
in `SiteHeader.astro` swaps the text of all of them and sets
`document.documentElement.lang`.

English is what ships in the HTML, so the page reads correctly before the
script runs, with JavaScript off, and for a crawler. The English strings are
captured on load, so switching back is lossless. A key missing from a
dictionary keeps its English text, which makes a partial translation degrade
to a mixed page rather than a broken one. The choice is remembered per viewer
in `localStorage`, wrapped in try/catch like all storage here.

All five languages cover every translatable node on the homepage. On the
service pages only the shared chrome is translated (header, breadcrumb, CTAs,
footer, "ask about this"); the item titles and notes, the page headings and
the steps are English in every language. Translating those is the next step
if the pages are to read fully in Hindi and the rest.

**The translations have not been reviewed by a native speaker.** Legal wording
carries real consequences — have each language checked before launch. This is
also client-side text replacement, not real localisation: there is one URL and
one set of indexed content, so search engines only ever see the English.
Proper i18n would need a route per language.

## Deploying

`.github/workflows/deploy.yml` builds the site and publishes it to GitHub
Pages on every push to `main`.

**One setting is needed before the first run:** in the repository, go to
Settings -> Pages and set **Source** to **GitHub Actions**. Without it the
workflow builds and then fails at the deploy step.

The site then serves from `https://<owner>.github.io/<repo>/`.

Because a project site lives under a sub-path, `astro.config.mjs` reads two
variables that the workflow supplies from `actions/configure-pages`:

| Variable           | Local / Netlify / Vercel | GitHub Pages     |
| ------------------ | ------------------------ | ---------------- |
| `PUBLIC_SITE_URL`  | unset                    | the Pages origin |
| `PUBLIC_BASE_PATH` | unset, so `/`            | `/<repo>`        |

Astro does not rewrite hand-written absolute URLs, so **every internal link
and asset path must go through `url()` from `src/lib/url.ts`** rather than
starting with a plain `/`. With no base set it returns the path unchanged, so
the same code works at a domain root and under a sub-path.

To reproduce a Pages build locally:

```sh
PUBLIC_BASE_PATH=/Lawyer-near-by npm run build
```

## Before launch

- **The hero portrait** (`chambers.jpg`) is presented as a member of the firm.
  If it is stock or generated imagery rather than a real advocate, replace it —
  showing it as your team would mislead clients.
- **Content in `src/data/site.ts`** — phone, email, address, Bar Council
  registration number, testimonials and the case list — is sample copy.
- Six unused images ship in `public/` and will deploy; delete the ones you do
  not plan to use.
- Eleven unused components from the earlier green design still sit in
  `src/components/`; delete them once you are sure none will be reused.
- Pinned to Astro 5.x, which is what this was built and verified against.
  Astro 7 is available; `npx @astrojs/upgrade` if you want it, then re-test.
