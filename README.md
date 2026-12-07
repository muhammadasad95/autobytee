# Autobytee company site

Next.js (App Router) + TypeScript + Tailwind CSS v4. Single landing page, exported as static files to `out/` for Cloudflare.

## Run it

```
npm install
npm run dev
```

Open http://localhost:3000. Production build: `npm run build` (output in `out/`).

## Where things live

| File | What it holds |
| --- | --- |
| `data/site.ts` | Name, email, links, hero copy, tech strip, services, results, process, about, FAQ |
| `data/projects.ts` | Every case study (cards, filters and drawer are generated from it) |
| `app/page.tsx` | Section order |
| `app/layout.tsx` | Fonts, SEO metadata and the small script that switches motion on |
| `app/globals.css` | Theme colours, buttons, and the styles for every animated piece |
| `components/` | One file per section, plus the shared pieces below |

Shared pieces in `components/`:

| File | What it does |
| --- | --- |
| `ui.tsx` | Section, container, headings, icons, logo |
| `Reveal.tsx` | Fade-and-slide entrance the first time something scrolls into view |
| `CountUp.tsx` | Numbers that count up once when they come into view |
| `usePinProgress.ts` | Scroll position inside a pinned section (services coverflow, process stack) |
| `ambient.tsx` | Pause / play switch for background motion |
| `Covers.tsx` | Project artwork |

## Theme

Every colour on the site comes from nine variables at the top of `app/globals.css`:

```
--bg-primary   --bg-surface   --bg-elevated
--text-primary --text-secondary --text-muted
--accent-primary --accent-secondary --border-subtle
```

Change them there and the pages, buttons, project covers, glows and the 3D hero follow. Two things live outside that block: `app/icon.svg` (the browser tab icon has its own colours) and `themeColor` in `app/layout.tsx`.

Contrast of the current palette (WCAG AA needs 4.5 for text, 3 for large text and control outlines):

| Pair | Ratio |
| --- | --- |
| Primary text on the three backgrounds | 15.2 to 17.6 |
| Secondary text on the three backgrounds | 9.0 to 10.4 |
| Muted text on the three backgrounds | 6.2 to 7.2 |
| Accent text on the three backgrounds | 13.2 to 15.3 |
| Button text on the accent | 14.7 |
| White text on the closing band | 5.9 or better |
| Outline of ghost buttons and round buttons | 3.5 |

If you pick a new palette, re-check these pairs. `--on-accent` (text on the accent colour) is the one most likely to need changing with it.

## Motion

- **Scroll reveals** happen once per element and can never leave content hidden: the hidden starting state only exists while the page's script is known to be running.
- **Services** pin and turn into a 3D coverflow on screens at least 768px wide and 640px tall. Phones get a swipeable row, everything else a grid.
- **Process** pins into a card stack on screens at least 1024px wide and 700px tall. Elsewhere it is a list.
- **Background motion** (hero terrain, tech strip, floating covers) has a pause button in the hero.
- **Reduced motion**: with the system setting on, nothing pins, slides or loops. The page is fully usable and nothing is missing.

The two pinned sections each have a media condition in `globals.css` and the same condition as `PIN_QUERY` in their component. Change them together.

## Placeholders to fill

Search the project for `[PLACEHOLDER` to find them all. Links that still hold a placeholder are hidden, and "Request a proposal" falls back to a mailto link until `booking` is set.

Projects marked `draft: true` in `data/projects.ts` show a card only. Fill in `problem`, `architecture`, `highlights`, `facts`, `stack` and `status`, then delete the `draft` line to turn on the case-study drawer.

The numbers in the hero and in the Results section are real: the hero counts come straight from the data files, and each Results card repeats a figure from a case study. Keep it that way when you edit them.

## Deploy

Cloudflare builds this repo with `npm run build` and serves the `out` directory.
