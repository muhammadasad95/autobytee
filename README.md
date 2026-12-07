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
| `data/site.ts` | Name, email, links, the main button, hero copy, services, process, terms, about, FAQ |
| `data/projects.ts` | Every project (the Work section and case-study drawer are generated from it) |
| `app/page.tsx` | Section order |
| `app/layout.tsx` | Fonts, SEO metadata and the small script that switches reveals on |
| `app/globals.css` | Theme colours, buttons, and the styles for every animated piece |
| `components/` | One file per section, plus `ui.tsx` (shared pieces, icons), `Reveal.tsx` (scroll entrance), `Tilt.tsx` (3D cards), `HeroScene.tsx` / `HeroVisual.tsx` (hero 3D) and `ProjectVisual.tsx` (project images and video) |

## The main button

Every call-to-action button comes from `cta` in `data/site.ts`. While `links.booking` is a placeholder it reads "Request a scope & quote" and opens a pre-filled email. Put a Calendly or Cal.com link in `links.booking` and it becomes "Book a discovery call" everywhere.

## Work section

Every card and case-study drawer is generated from `data/projects.ts`. The first project with a video becomes the large featured card; the rest follow in a two-column grid. Images and videos live in `public/work/<slug>/`. A project shows a green "live" dot when `status.tone` is `"live"`, a blue one otherwise.

## Type

| Role | Font | Where |
| --- | --- | --- |
| Headings | Plus Jakarta Sans, weight 650, tracking -0.028em | `.font-display` |
| Body and UI | Inter | default |
| Tags, metrics, step numbers | JetBrains Mono | `.font-mono`, `.tag`, `.eyebrow` |

All three are self-hosted from `@fontsource-variable` through `next/font/local` in `app/layout.tsx`, so nothing is fetched from Google at runtime. JetBrains Mono is not preloaded because it is only used for small labels.

## Theme

Every colour comes from the variables at the top of `app/globals.css`:

| Variable | Value | Use |
| --- | --- | --- |
| `--bg-primary` / `--bg-surface` / `--bg-elevated` | #0a0c10 / #0f1218 / #151a22 | page, bands, cards |
| `--text-primary` / `--text-secondary` / `--text-muted` | #f4f1ea / #bcc2cc / #8f97a4 | warm-white type |
| `--accent-primary` | #d8b46a gold | buttons, marks, highlights |
| `--accent-secondary` | #7d9cff cobalt | 3D scene, "in progress" status |
| `--success` | #5cc79d emerald | "live" status only |

`app/icon.svg` and `themeColor` in `app/layout.tsx` hold their own copies.

Contrast (WCAG AA needs 4.5 for text, 3 for control outlines), measured on all three backgrounds:

| Pair | Ratio |
| --- | --- |
| Primary text | 15.5 to 17.4 |
| Secondary text | 9.8 to 10.9 |
| Muted text | 5.9 to 6.6 |
| Gold as text | 8.9 to 9.9 |
| Cobalt as text | 6.7 to 7.5 |
| Button text on gold | 9.3 |
| Outline of ghost and round buttons | 3.7 to 3.8 |

## Motion

- **Hero scene** (`components/HeroScene.tsx`): about 80 connected nodes drawn on a canvas with a small 3D projection, no 3D library. It turns slowly, follows the cursor and tilts as you scroll. It starts when the browser is idle, pauses when off screen or in a background tab, and caps the pixel ratio at 2.
- **Hero chips** (`components/HeroVisual.tsx`): four glass labels at different depths that shift with the cursor. Hidden on small phones.
- **Tilt cards** (`components/Tilt.tsx`): service, process, work and about cards lean toward the cursor (at most 6 degrees) with a soft highlight and a gold rim that follows the pointer. Touch screens keep the cards still.
- **Scroll**: reveals happen once per element and cannot leave content hidden (the hidden state exists only while the page script is known to be running; a 4-second failsafe shows everything). The hero visual drifts up as you scroll in browsers that support scroll-driven animations.
- Every transition uses `cubic-bezier(0.22, 1, 0.36, 1)`.
- With the system's reduced-motion setting on, the scene draws one still frame, cards stay flat and nothing slides.

## Placeholders to fill

Search the project for `[PLACEHOLDER` to find them all. Links that still hold a placeholder are hidden, and the main button falls back to a mailto link until `links.booking` is set.

## Deploy

Cloudflare builds this repo with `npm run build` and serves the `out` directory.
