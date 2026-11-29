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
| `data/site.ts` | Name, email, links, hero copy, services, process, about, FAQ |
| `data/projects.ts` | Every case study (cards, filters and drawer are generated from it) |
| `app/page.tsx` | Section order |
| `app/layout.tsx` | Fonts and SEO metadata |
| `app/globals.css` | Theme colors, buttons, hero, drawer and FAQ styles |
| `components/` | One file per section, plus `ui.tsx` for shared pieces and `Covers.tsx` for project artwork |

## Placeholders to fill

Search the project for `[PLACEHOLDER` to find them all. Links that still hold a placeholder are hidden, and "Request a proposal" falls back to a mailto link until `booking` is set.

Projects marked `draft: true` in `data/projects.ts` show a card only. Fill in `problem`, `architecture`, `highlights`, `facts`, `stack` and `status`, then delete the `draft` line to turn on the case-study drawer.

## Deploy

Cloudflare builds this repo with `npm run build` and serves the `out` directory.
