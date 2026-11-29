/**
 * Case studies. Add, remove or reorder freely — the grid, filters and
 * drawer are all driven by this file.
 */

export type Category = "AI & Agents" | "SaaS & Products" | "Websites" | "Platforms";

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  /** Omit until you know what to show (e.g. { label: "Live", tone: "live" }). */
  status?: { label: string; tone: "live" | "progress" };
  /**
   * true = details not written yet. The card shows title, tagline and stack
   * only, with no case-study drawer. Fill in the fields and delete this flag.
   */
  draft?: boolean;
  /** Gets a double-width card in the "All" view. */
  wide?: boolean;
  categories: Category[];
  links: { live?: string; repo?: string };
  problem: string;
  /** Ordered data-flow / build steps shown in the drawer. */
  architecture: { step: string; detail: string }[];
  highlights: { title: string; body: string }[];
  facts: { value: string; label: string }[];
  stack: string[];
  note?: string;
};

export const categories: Category[] = ["AI & Agents", "SaaS & Products", "Websites", "Platforms"];

export const projects: Project[] = [
  {
    slug: "cyrren-psx",
    wide: true,
    title: "Cyrren PSX",
    tagline:
      "Automated technical analysis for the Pakistan Stock Exchange, with every past call on a public ledger.",
    status: { label: "Live", tone: "live" },
    categories: ["SaaS & Products"],
    links: {
      live: "https://psx.cyrren.io",
    },
    problem:
      "Retail traders get tips, not traceable math. Cyrren PSX recalculates entry, stop-loss and target levels for all 94 KSE-100 stocks after each market close, then keeps the record of how each call turned out, wins and misses alike.",
    architecture: [
      {
        step: "Ingest",
        detail:
          "End-of-day OHLCV for every KSE-100 constituent, plus Brent, USD/PKR and the index, lands in a five-year store. Corporate actions are adjusted forward.",
      },
      {
        step: "Score",
        detail:
          "Six components (trend, momentum, structure, volume, volatility, timeframe agreement) combine into a 0–10 composite, adjusted by a macro-regime overlay.",
      },
      {
        step: "Gate",
        detail:
          "A setup is featured only if it is rated Buy and offers at least 1:2 reward to risk. On many days nothing qualifies, and the product says so.",
      },
      {
        step: "Publish",
        detail:
          "Levels are frozen at 17:00 PKT, before the next open. Each row carries two buy limits, a hard stop, two targets and an ATR-based time-to-target.",
      },
      {
        step: "Audit",
        detail:
          "Frozen calls are resolved against real bars and written to the public ledger, net of brokerage and tax. Simulated replay rows are labelled SIM.",
      },
    ],
    highlights: [
      {
        title: "Deterministic scoring path",
        body: "No language models in the loop and no manual overrides. The same inputs always produce the same levels, which is what makes the ledger meaningful.",
      },
      {
        title: "Bounded self-calibration",
        body: "Component weights adjust on 30-day win rates inside fixed limits, and every adjustment is logged.",
      },
      {
        title: "Strict fill logic",
        body: "A target counts only after an entry fill, and a stop touched in the fill session counts as a loss. The rules are deliberately the pessimistic ones.",
      },
      {
        title: "Risk-first position sizer",
        body: "Equal-risk allocation across qualifying setups with sector caps and stated worst, typical and best-case outcomes.",
      },
    ],
    facts: [
      { value: "94", label: "symbols per run" },
      { value: "6", label: "score components" },
      { value: "17:00", label: "PKT daily publish" },
    ],
    stack: ["Cloudflare Workers", "Cloudflare D1", "JavaScript", "EOD market data", "Deterministic scoring"],
    note: "Cyrren PSX is an analytical tool, not investment advice.",
  },
  {
    slug: "sara-ai-insurance-agent",
    title: "Sara · AI Insurance Agent",
    tagline: "An AI agent that handles insurance conversations.",
    draft: true,
    categories: ["AI & Agents"],
    links: {}, // live: "[PLACEHOLDER_SARA_URL]"
    problem: "[PLACEHOLDER_SARA_PROBLEM]",
    architecture: [],
    highlights: [],
    facts: [],
    stack: [], // e.g. ["Node.js", "LLM", "Voice"]
  },
  {
    slug: "whatsapp-chatbot",
    title: "WhatsApp Chatbot",
    tagline: "A chatbot that answers customers inside WhatsApp.",
    draft: true,
    categories: ["AI & Agents"],
    links: {},
    problem: "[PLACEHOLDER_WHATSAPP_PROBLEM]",
    architecture: [],
    highlights: [],
    facts: [],
    stack: ["WhatsApp"],
  },
  {
    slug: "school-management-system",
    title: "School Management System",
    tagline: "One system for running a school's day-to-day operations.",
    draft: true,
    categories: ["Platforms"],
    links: {},
    problem: "[PLACEHOLDER_SCHOOL_PROBLEM]",
    architecture: [],
    highlights: [],
    facts: [],
    stack: [],
  },
  {
    slug: "cyrren-identity",
    title: "Cyrren Identity",
    tagline:
      "Edge-native sign-in and access control: one account for every Cyrren instrument.",
    status: { label: "Live", tone: "live" },
    categories: ["SaaS & Products"],
    links: { live: "https://psx.cyrren.io" },
    problem:
      "Cyrren is a suite, with PSX live and FX in development, so one account has to unlock every instrument. And the terminal must never open for a visitor who has not signed in.",
    architecture: [
      {
        step: "Single auth surface",
        detail:
          "Sign-in lives only on the product domain. The company site at cyrren.io is brand-only and carries no auth, which keeps the attack surface in one place.",
      },
      {
        step: "OAuth at the edge",
        detail:
          "Google sign-in is handled by Cloudflare Workers, with account data in Cloudflare D1.",
      },
      {
        step: "Gated terminal",
        detail:
          "Terminal routes are checked before anything renders. Signed-out visitors get the landing page, not a half-loaded product.",
      },
      {
        step: "Account menu",
        detail:
          "The signed-in name button opens Profile and Portfolio as separate pages rather than sections bolted onto one account screen.",
      },
    ],
    highlights: [
      {
        title: "Workers + D1 over a hosted auth service",
        body: "We built the auth layer directly on Cloudflare instead of adopting Supabase, so the whole product runs on one platform with no extra vendor in the sign-in path.",
      },
      {
        title: "Identity provider as source of truth",
        body: "Name, email and photo come from Google and are read-only in the app. There is no second copy to drift or to attack.",
      },
      {
        title: "Providers behind a switch",
        body: "Facebook sign-in is built and held off until the Meta app clears review, so a new provider is a configuration change, not a release.",
      },
    ],
    facts: [
      { value: "1", label: "account, all instruments" },
      { value: "0", label: "auth on the brand site" },
    ],
    stack: ["Cloudflare Workers", "Cloudflare D1", "Google OAuth", "Edge route gating"],
  },
  {
    slug: "filehush",
    title: "FileHush",
    tagline:
      "Convert and compress PDFs and images without uploading them. Free, no sign-up.",
    status: { label: "Live", tone: "live" },
    categories: ["SaaS & Products"],
    links: { live: "https://filehush.org" },
    problem:
      "Most online converters send your documents to a server for processing. For a contract, an ID scan or a payslip that is the wrong trade. FileHush does the work inside the browser tab, so files never leave the device.",
    architecture: [
      {
        step: "Select",
        detail: "Files are read locally by the browser. Nothing is uploaded or stored by FileHush.",
      },
      {
        step: "Process",
        detail:
          "Conversion and compression run on the visitor's own machine, in the page.",
      },
      {
        step: "Download",
        detail:
          "The result is handed straight back as a download. No account stands between the user and the output.",
      },
    ],
    highlights: [
      {
        title: "Ten tools, three families",
        body: "PDF to JPG, PNG or WebP; JPG, PNG or WebP to PDF; and compression for PDF, JPG, PNG and WebP.",
      },
      {
        title: "Two PDF compression modes",
        body: "Keep the document's structure, or flatten it when the smallest possible file matters more.",
      },
      {
        title: "Format-aware quality",
        body: "PNG is optimised losslessly with transparency intact, while JPG and WebP expose a quality control.",
      },
      {
        title: "Privacy as the architecture",
        body: "The privacy claim is not a policy promise. With processing on the device, there is no upload to secure in the first place.",
      },
    ],
    facts: [
      { value: "10", label: "tools" },
      { value: "0", label: "uploads" },
      { value: "0", label: "sign-ups required" },
    ],
    stack: ["Client-side JavaScript", "Browser file APIs", "PDF rendering", "Image codecs"],
  },
  {
    slug: "business-websites",
    wide: true,
    title: "Websites for Schools, Dental Clinics & Real Estate",
    tagline: "Website design and builds for schools, dental practices and real estate businesses.",
    draft: true,
    categories: ["Websites"],
    // Tip: split this into one entry per site once you add live URLs.
    links: {}, // live: "[PLACEHOLDER_WEBSITE_URL]"
    problem: "[PLACEHOLDER_WEBSITES_PROBLEM]",
    architecture: [],
    highlights: [],
    facts: [],
    stack: ["Schools", "Dental", "Real estate"],
  },
  {
    slug: "b2b-hotel-portal",
    wide: true,
    title: "B2B Hotel & Transport Portal",
    tagline:
      "Agent-facing booking portal for a travel company serving Umrah pilgrims, with card and wallet payments.",
    status: { label: "Client build · Scoped", tone: "progress" },
    categories: ["Platforms"],
    links: {},
    problem:
      "The client buys hotel inventory directly from owners and resells it to travel agents, a process run by phone. The portal lets agents sign in and buy from that inventory themselves, with transport sold alongside.",
    architecture: [
      {
        step: "Inventory",
        detail:
          "Company-owned hotel inventory is loaded by staff and sold to signed-in agents. Single-tenant by design, built for this client's requirements.",
      },
      {
        step: "Transport",
        detail:
          "Third-party transport is sold both per seat and per vehicle across routes such as Jeddah–Makkah, Makkah–Madinah and Ziyarat.",
      },
      {
        step: "Payments",
        detail:
          "Agents pay in USD by card through Stripe or from a prepaid wallet balance.",
      },
      {
        step: "Delivery plan",
        detail:
          "Scoped as 12 modules across 5 milestones over roughly 16 weeks, fixed price and paid by milestone.",
      },
    ],
    highlights: [
      {
        title: "Two ways to pay, one ledger",
        body: "Card payments and prepaid wallet spend have to reconcile to the same booking record, so the wallet is modelled as a ledger rather than a balance field.",
      },
      {
        title: "Seat and vehicle pricing",
        body: "The same route can be sold as a single seat or a whole vehicle, which shapes the inventory model from day one.",
      },
      {
        title: "Scope before code",
        body: "The full module and milestone breakdown was agreed up front so the client knows the total and the order of delivery.",
      },
    ],
    facts: [
      { value: "12", label: "modules" },
      { value: "5", label: "milestones" },
      { value: "~16", label: "weeks planned" },
    ],
    stack: ["Stripe", "Prepaid wallet ledger", "Agent accounts", "Inventory management"],
    note: "Proposal stage. Client details withheld.",
  },
  {
    slug: "ai-pr-reviewer",
    title: "AI Pull Request Reviewer",
    tagline:
      "An AI reviewer that plugs into Azure DevOps repositories and CI/CD pipelines.",
    status: { label: "In design", tone: "progress" },
    categories: ["AI & Agents"],
    links: {},
    problem:
      "Review queues slow teams down, and the first pass on most pull requests is mechanical. This build puts an AI reviewer inside the Azure DevOps flow a team already uses, instead of asking them to adopt another tool.",
    architecture: [
      {
        step: "Integrate",
        detail:
          "Hooks into existing Azure DevOps repositories and pipelines, so a review is part of the pull request rather than a separate step.",
      },
      {
        step: "Review",
        detail:
          "A Node.js and TypeScript service reads the change and returns review feedback on the pull request.",
      },
      {
        step: "Harden",
        detail:
          "Starts as an MVP and evolves toward a production-grade service.",
      },
    ],
    highlights: [
      {
        title: "Meets the team where it works",
        body: "Built around Azure DevOps because that is the environment our team knows from day-to-day engineering.",
      },
      {
        title: "MVP first",
        body: "The first version proves the review loop end to end before any investment in scale.",
      },
    ],
    facts: [],
    stack: ["Node.js", "TypeScript", "Azure DevOps", "LLM review"],
    note: "In design. Not yet shipped.",
  },
];
