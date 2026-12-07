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
| `components/` | One file per section, plus `ui.tsx` (shared pieces, icons), `Reveal.tsx` (scroll entrance) and `Covers.tsx` (project artwork) |

## The main button

Every call-to-action button comes from `cta` in `data/site.ts`. While `links.booking` is a placeholder it reads "Request a scope & quote" and opens a pre-filled email. Put a Calendly or Cal.com link in `links.booking` and it becomes "Book a discovery call" everywhere.

## Work section

Where a project appears is decided in `data/projects.ts`:

| Setting | Appears under |
| --- | --- |
| `status.tone: "live"` | Live products |
| `lab: true` | In the lab |
| `draft: true` | More we have built (name and one line only) |
| none of the above | Client work |

To promote a draft to a full card, fill in `problem`, `architecture`, `highlights`, `facts`, `stack` and `status`, then delete the `draft` line.

## Theme

Every colour comes from nine variables at the top of `app/globals.css`:

```
--bg-primary   --bg-surface   --bg-elevated
--text-primary --text-secondary --text-muted
--accent-primary --accent-secondary --border-subtle
```

There are two sets. `:root` is the light page. `.tone-dark` re-points the same names for the dark panels (hero panel, project covers, closing band, footer). Two things live outside those blocks: `app/icon.svg` and `themeColor` in `app/layout.tsx`.

Contrast (WCAG AA needs 4.5 for text, 3 for control outlines):

| Pair | Light | Dark |
| --- | --- | --- |
| Primary text on the three backgrounds | 14.5 to 17.6 | 13.1 to 15.9 |
| Secondary text | 7.1 to 8.7 | 8.6 to 10.5 |
| Muted text | 4.9 to 6.0 | 5.8 to 7.1 |
| Accent as text | 5.6 to 6.8 | 7.0 to 8.5 |
| Button text on the accent | 6.8 | 8.5 |
| Outline of ghost and round buttons | 3.7 or better | 3.8 or better |

## Motion

- Scroll reveals happen once per element and cannot leave content hidden: the hidden starting state exists only while the page's script is known to be running.
- Cards lift on hover; buttons and links change colour. Nothing loops or pins.
- With the system's reduced-motion setting on, nothing slides or lifts.

## Placeholders to fill

Search the project for `[PLACEHOLDER` to find them all. Links that still hold a placeholder are hidden, and "Request a proposal" falls back to a mailto link until `booking` is set.

Projects marked `draft: true` in `data/projects.ts` show a card only. Fill in `problem`, `architecture`, `highlights`, `facts`, `stack` and `status`, then delete the `draft` line to turn on the case-study drawer.

## Deploy

Cloudflare builds this repo with `npm run build` and serves the `out` directory.
