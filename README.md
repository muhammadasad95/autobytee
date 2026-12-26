# Autobytee site (the product, with the studio pages kept online)

Next.js (App Router) + TypeScript + Tailwind CSS v4, exported as static files to `out/` and hosted on Cloudflare Pages. One Cloudflare Pages Function handles the scope request form.

## Run it

```
npm install
npm run dev
```

Open http://localhost:3000. Production build: `npm run build` (output in `out/`).

The form's server side (`functions/api/scope.js`) only runs on Cloudflare. In `npm run dev` a submit shows the "could not send" message with the WhatsApp fallback, which is the expected behaviour without it.

## Product site

The home page, header and footer are about the Autobytee product (a SaaS for small businesses). The earlier studio pages (services, work, blog, tools, about, offers) stay live at their addresses, in the sitemap and indexable, but are not linked from the header or footer. The old studio home page now lives at `/studio`.

| What | Where |
| --- | --- |
| Prices, credits, trial length, features, steps, FAQ, waitlist options | `data/product.ts` (one file; change a price there and every page follows) |
| Founding-member offer | `pricing.foundingMember` in `data/product.ts`, switched off. Do not enable without the owner's yes |
| Home, `/pricing`, `/contact`, `/refund` | `app/page.tsx`, `app/pricing/page.tsx`, `app/contact/page.tsx`, `app/refund/page.tsx` (sections in `components/product/`) |
| Waitlist and contact forms | `functions/api/waitlist.js`, `functions/api/contact.js`, shared code in `functions/_shared/lead.js`. They email through Resend with the same variables as the scope form |
| Features marked "Coming soon" | `status: "soon"` in `data/product.ts`. Only describe what exists |

## Pages

| Address | File |
| --- | --- |
| `/` | `app/page.tsx` (the product home, section order) |
| `/studio` | `app/studio/page.tsx` (the former studio home page) |
| `/services` | `app/services/page.tsx`, the list of services |
| `/services/<slug>` | `app/services/[slug]/page.tsx`, one page per service in `data/servicePages.ts` |
| `/work/<slug>` | `app/work/[slug]/page.tsx`, one page per project in `data/projects.ts` |
| `/privacy`, `/terms` | `app/privacy/page.tsx`, `app/terms/page.tsx` |
| `/api/scope` | `functions/api/scope.js` (form handler) |
| `/sitemap.xml`, `/robots.txt` | `app/sitemap.ts`, `app/robots.ts` |

## Where things live

| File | What it holds |
| --- | --- |
| `data/site.ts` | Name, email, WhatsApp number, hero copy, IAM service, other services, process, results numbers, about, FAQ, form options, testimonials |
| `data/servicePages.ts` | Every service page: search title and description, heading, deliverables, who it is for, related case studies and FAQ (also feeds the footer, sitemap and structured data) |
| `data/projects.ts` | Every case study (the Work section and the `/work/<slug>` pages are generated from it) |
| `app/layout.tsx` | Fonts, SEO metadata, Organization and WebSite structured data, header and footer |
| `app/globals.css` | Theme colours, buttons, cards, form controls and the styles for every animated piece |
| `components/` | One file per section, plus shared pieces (`ui.tsx`, `Reveal.tsx`, `Tilt.tsx`, `Parallax.tsx`, `SmoothScroll.tsx`) |
| `public/work/<slug>/` | Case-study images and video |

## The scope request form

`components/ScopeForm.tsx` posts to `/api/scope`. The function checks the request and emails it through [Resend](https://resend.com).

Set these in Cloudflare (Pages project → Settings → Variables and Secrets), then redeploy:

| Name | Needed | Value |
| --- | --- | --- |
| `RESEND_API_KEY` | Yes (add as a secret) | API key from resend.com |
| `LEADS_TO` | No | Where requests are sent. Default `contact@autobytee.com` |
| `LEADS_FROM` | No | Sender. Default `Autobytee website <onboarding@resend.dev>` |

With the default sender, Resend only delivers to the email address the Resend account was created with. To send to any address, verify `autobytee.com` in Resend and set `LEADS_FROM` to an address on it, for example `Autobytee website <forms@autobytee.com>`.

Until the key is set the form cannot send; visitors see a message with a button that sends the same details on WhatsApp.

Spam protection: a hidden field people never fill, a minimum time on the form, a same-site check and length limits. The option lists (needs, budgets, timelines) exist in both `data/site.ts` and `functions/api/scope.js`; change them in both.

## Testimonials

`testimonials` in `data/site.ts` is empty, so the row is hidden. Add real quotes, with the person's permission, and the first three appear as cards in the Results section, under the numbers:

```ts
{ quote: "…", name: "Full name", role: "Job title", company: "Company" }
```

## Case studies

Add or edit an entry in `data/projects.ts`. The first project is the wide card at the top of the Work section, the first one with a video is the second wide card, and the rest follow in a grid. The pictures for the Enterprise IAM Platform are illustrations (the platform is private); their source is not in this repo.

## Type

| Role | Font | Where |
| --- | --- | --- |
| Headings | Plus Jakarta Sans 700, tracking -0.035em | `.display` |
| Accent words in headings | Newsreader Italic 500, coral | an `<em>` inside `.display` |
| Body and UI | Inter | default |
| System details (role names, hostnames) | JetBrains Mono | `.font-mono` |

All fonts are self-hosted through `next/font/local`. Newsreader is a 13 KB cut made for headings; see `app/fonts/README.md`.

## Theme

Every colour comes from the variables at the top of `app/globals.css`:

| Variable | Value | Use |
| --- | --- | --- |
| `--ink` / `--graphite` / `--slate` / `--raised` | #07080A / #0D0F13 / #14171C / #1B1F26 | page, bands, cards, raised pieces |
| `--paper` / `--fog` / `--faint` | #F6F4F0 / #B7BCC5 / #8A909B | text |
| `--ember` | #FF6A3D | buttons and actions |
| `--coral` | #FF9B7A | italic accent words, icons, links |
| `--mint` | #5FDDB0 | "allowed", "live" and WhatsApp only |
| `--rose` | #FF8494 | form errors |

`app/icon.svg`, `public/logo.png`, `public/og.jpg` and `themeColor` in `app/layout.tsx` hold their own copies.

Contrast (WCAG AA needs 4.5 for text, 3 for control outlines): every text pair on the site measures 5.3 or better. Button text is dark (#190A04) on ember at 6.8; white on ember would fail, so do not switch it.

## Motion

- **Hero field** (`components/FingerprintField.tsx`): about 24,000 particles arranged as a fingerprint, drawn with plain WebGL. It rides a wave, two bands of light sweep across it, rings of light travel out from the core, and points near the cursor lift and light up. It starts when the browser is idle and stops when off screen or in a background tab.
- **Hero cards** (`components/HeroStage.tsx`): three cards in real 3D over an ember bloom. They float, lean toward the cursor, and on scroll the nearer cards travel further than the far ones. The fade-in sits on the card, not its wrapper, because an opacity animation on the wrapper would flatten the 3D and break the depth order.
- **Smooth scrolling** (`components/SmoothScroll.tsx`): Lenis, for mouse and trackpad only; touch screens keep native scrolling. GSAP ScrollTrigger drives the hero cards, the process progress bar, the Results numbers that count up (`components/CountUp.tsx`), the About statement that fills in word by word, and the parallax on featured work. These libraries load after the page is idle, so they are not in the first download.
- **Tilt and lift** (`components/Tilt.tsx`, `.lift` in `globals.css`): cards lean toward the cursor with a highlight and an ember rim, and rise with a deeper shadow on hover.
- **Reveals** (`components/Reveal.tsx`): once per element, and they cannot leave content hidden (a 4-second failsafe shows everything if scripts fail).
- **Reduced motion**: with the system setting on, the field is a still picture, nothing floats, tilts or slides, and neither GSAP nor Lenis is loaded.

## SEO

- Page titles, descriptions, canonical addresses and share images come from `metadata` in each page file.
- Structured data: Organization and WebSite in `app/layout.tsx`, FAQPage in `app/page.tsx` (built from `faqs`).
- `app/sitemap.ts` lists the home page, every case study and the legal pages.

## Placeholders to fill

Search for `[PLACEHOLDER` (social links in `data/site.ts`). Links that still hold a placeholder are not shown.

The Privacy Policy and Terms are plain-language drafts. Have a lawyer review them.

## Deploy

Cloudflare Pages builds this repo with `npm run build`, serves the `out` directory and picks up `functions/` automatically.
