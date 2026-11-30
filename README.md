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
  data/site.ts            all page copy (nav, services, cases, FAQs, …)
  data/services.ts        the service taxonomy behind the header's mega menus
  styles/global.css       base tokens + shared atoms (.btn, .eyebrow, .panel)
  styles/motion.css       reveal, marquee and float utilities
  lib/url.ts              builds internal URLs that survive a sub-path
  layouts/BaseLayout.astro  the only layout: head, theme class, motion scripts
  components/
    Icon.astro            inline SVG icon set, strokes inherit currentColor
    SiteHeader.astro      promo strip + language/utility bar + sticky mega-menu header
    SmoothScroll.astro    eased wheel scrolling + gliding in-page links
  pages/index.astro       the whole homepage, markup and styles together
public/images/            photography and cut-out artwork
```

`src/pages/index.astro` holds the hero and every section with their styles;
the three-tier header lives in `SiteHeader.astro`, fed by `services.ts`.

Honest limits of the header, by design: the language switcher records a
preference and translates nothing (real localisation needs translated
content); there is no "get the app" button because there is no app, and no
account icon because there are no accounts. The thirty practice areas are
each meant to get a detail page — until then their menu links land on the
matching homepage section, set per group by `leafHref` in `services.ts`, and
the social links point at the platform homepages until real profiles exist.

**Eleven components are left over from an earlier green design and nothing
imports them** — `About`, `Cases`, `Consultation`, `Contact`, `Faq`, `Footer`,
`Header`, `Hero`, `Process`, `Services`, `Testimonials`. They do not ship in a
build. Delete them when you are sure none will be reused; git history keeps
them either way.

## Design identity

White-first and minimal, with pink and purple gradient highlights. Light grey
and soft lavender alternate the sections; dark charcoal carries the type.
Plus Jakarta Sans for headings and UI, Inter for running text.

Tokens live on `body.theme-light`, in an `is:global` block inside
`src/pages/index.astro`. `BaseLayout` puts that class on `<body>`.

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

All five languages currently cover all 123 translatable nodes.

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
