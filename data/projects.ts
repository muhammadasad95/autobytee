/**
 * Case studies. Add, remove or reorder freely: the Work section and the
 * pages under /work/<slug> are generated from this file.
 *
 * Images and videos live in public/work/<slug>/. The first item in `media`
 * is the card's picture; the case-study page shows them all.
 */

export type Category =
  "Identity & Access" | "AI & Agents" | "SaaS & Products" | "Websites" | "Platforms";

export type Media =
  | { type: "image"; src: string; alt: string }
  | { type: "video"; src: string; poster: string; alt: string };

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  status?: { label: string; tone: "live" | "progress" };
  /** One line saying whose work this was, shown on the case-study page. */
  context?: string;
  categories: Category[];
  links: { live?: string; repo?: string };
  media?: Media[];
  problem: string;
  /** Ordered data-flow / build steps. */
  architecture: { step: string; detail: string }[];
  highlights: { title: string; body: string }[];
  facts: { value: string; label: string }[];
  stack: string[];
  note?: string;
};

export const projects: Project[] = [
  {
    slug: "enterprise-iam",
    title: "Enterprise IAM Platform",
    tagline:
      "A multi-tenant identity platform on Keycloak: one sign-in for millions of users across 15 applications, with more than a million logins a day.",
    status: { label: "In production", tone: "live" },
    context:
      "Designed and run by our team for an enterprise IT company that operates in 150 countries. The company is not named.",
    categories: ["Identity & Access", "Platforms"],
    links: {},
    media: [
      {
        type: "image",
        src: "/work/enterprise-iam/architecture.webp",
        alt: "Illustration: customer, partner and internal organisations sign in through one Keycloak identity platform to reach 15 applications and their APIs",
      },
      {
        type: "image",
        src: "/work/enterprise-iam/console.webp",
        alt: "Illustration of an organisation admin screen with a verified domain, a connected identity provider and role requests waiting for approval",
      },
      {
        type: "image",
        src: "/work/enterprise-iam/signin.webp",
        alt: "Illustration of a sign-in screen that sends a user to their own organisation's identity provider, beside the access token it results in",
      },
    ],
    problem:
      "Fifteen applications, used by millions of people at customer and partner organisations in 150 countries, need one sign-in, strict separation between organisations, and access that can be approved and reviewed. The platform does that in one place instead of fifteen.",
    architecture: [
      {
        step: "One identity layer",
        detail:
          "Keycloak is the single identity provider. Applications sign users in with OpenID Connect or SAML 2.0, so a person has one account across all of them.",
      },
      {
        step: "Organisations kept apart",
        detail:
          "The platform is multi-tenant. Each organisation's users, roles and settings are isolated from every other organisation's.",
      },
      {
        step: "Bring your own identity provider",
        detail:
          "An organisation verifies its domain, connects its own identity provider, and its people sign in with the accounts they already have.",
      },
      {
        step: "Roles and approvals",
        detail:
          "Access is role-based and managed through admin screens that show each admin only their own organisation. Requests for more access go through an approval workflow.",
      },
      {
        step: "Machine-to-machine access",
        detail:
          "Partner and internal systems call APIs with service accounts and the OAuth2 client-credentials flow, not with a person's login.",
      },
    ],
    highlights: [
      {
        title: "Fifteen applications, one account",
        body: "Single sign-on across every application, for customer organisations, partner organisations and internal staff.",
      },
      {
        title: "Federation without tickets",
        body: "Domain verification decides which organisation an email address belongs to, so connecting a new identity provider is configuration, not a custom project.",
      },
      {
        title: "Designed to stay up",
        body: "Sign-in is the front door to everything, so the platform was designed for high availability from the start.",
      },
    ],
    facts: [
      { value: "1M+", label: "logins a day" },
      { value: "15", label: "applications on one sign-in" },
      { value: "150", label: "countries the company operates in" },
      { value: "2", label: "protocols: OpenID Connect & SAML 2.0" },
    ],
    stack: [
      "Keycloak",
      "OpenID Connect",
      "SAML 2.0",
      "OAuth2 client credentials",
      "RBAC",
      "Multi-tenancy",
    ],
    note: "The pictures are illustrations, not screenshots. The platform is private to the organisation it was built for.",
  },
  {
    slug: "ai-chatbot",
    title: "AI Chatbot",
    tagline:
      "Sara, an AI front desk on WhatsApp and the website for clinics, schools and property agencies, with a dashboard for staff.",
    status: { label: "Live", tone: "live" },
    categories: ["AI & Agents", "SaaS & Products"],
    links: { live: "https://sara-frontdesk.pages.dev" },
    media: [
      {
        type: "image",
        src: "/work/ai-chatbot/chat.webp",
        alt: "Sara answering a patient's question about treatment fees for a sample dental clinic, with the front desk register beside the chat",
      },
      {
        type: "image",
        src: "/work/ai-chatbot/real-estate.webp",
        alt: "Sara greeting a buyer for a sample real estate agency",
      },
    ],
    problem:
      "Enquiries that arrive after hours or while staff are busy go unanswered, and some never come back. Sara answers on the business's own WhatsApp number and website, from facts the business approves, takes bookings and passes them to staff.",
    architecture: [
      {
        step: "Channels",
        detail:
          "Sara runs on the business's own WhatsApp number and on its website through a one-line widget.",
      },
      {
        step: "Answers",
        detail:
          "Replies come only from the business's own fact sheet, in the language the customer writes in. Anything it cannot answer goes to a person.",
      },
      {
        step: "Bookings",
        detail:
          "Sara collects the customer's details for an appointment or viewing, fills in the front desk register and alerts up to five staff numbers.",
      },
      {
        step: "Dashboard",
        detail:
          "Every chat and request in one place, with search and an Excel download. Staff change fees or timings themselves and Sara uses the change within a minute.",
      },
    ],
    highlights: [
      {
        title: "One product, many businesses",
        body: "Each business gets its own private login and dashboard, which opens only its own chats and requests.",
      },
      {
        title: "Answers it can stand behind",
        body: "Sara never guesses a fee. If a fact is missing, she says the office will confirm and hands the question over.",
      },
      {
        title: "Speaks the customer's language",
        body: "Sara is multilingual. She replies in whatever language the customer writes in, so nobody has to switch to English to get an answer.",
      },
      {
        title: "Runs entirely on Cloudflare",
        body: "Pages for the app, Workers AI for the replies, KV for chat memory and D1 for records, so there is no server to look after.",
      },
    ],
    facts: [
      { value: "24/7", label: "answers in the customer's own language" },
      { value: "5", label: "staff numbers alerted" },
    ],
    stack: [
      "Cloudflare Pages",
      "Workers AI",
      "Cloudflare KV",
      "Cloudflare D1",
      "WhatsApp webhooks",
    ],
    note: "The clinic, school and agency in the demo are sample businesses.",
  },
  {
    slug: "sara-ai-insurance-agent",
    title: "Sara · AI Insurance Agent",
    tagline:
      "A real-time, multilingual voice and video agent that answers coverage questions, prices quotes and checks claims, face to face in the browser.",
    status: { label: "Working demo", tone: "progress" },
    categories: ["AI & Agents"],
    links: {},
    media: [
      {
        type: "video",
        src: "/work/sara-ai-insurance-agent/demo.mp4",
        poster: "/work/sara-ai-insurance-agent/poster.webp",
        alt: "Demo video of Sara, a video AI insurance advisor, answering a coverage question with the policy clause shown beside her",
      },
    ],
    problem:
      "Insurance customers wait on hold for answers that are already in the policy wording. Sara talks to them in the browser, answers from the policy documents with the clause cited, and prices quotes from the rate table.",
    architecture: [
      {
        step: "Customer browser",
        detail:
          "A Next.js app: the customer's microphone in, Sara's video out, and a live panel showing the quote or claim.",
      },
      {
        step: "LiveKit Cloud",
        detail:
          "A WebRTC room carries audio and video both ways with low latency.",
      },
      {
        step: "Agent worker",
        detail:
          "Silero detects when the customer has finished, Deepgram turns speech into text, GPT-4.1 mini reasons and calls tools, Cartesia speaks the answer and Anam lip-syncs the video avatar.",
      },
      {
        step: "Typed tools",
        detail:
          "Coverage answers from the policy documents, quotes from the rate table and claim status by claim number. Every tool call is validated with Zod before it runs.",
      },
    ],
    highlights: [
      {
        title: "Every coverage answer cites its clause",
        body: "Coverage answers come only from the policy documents, and the clause is shown on screen.",
      },
      {
        title: "Prices come from the rate table",
        body: "Numbers are computed by tools, never generated by the model.",
      },
      {
        title: "Multilingual",
        body: "Customers speak to Sara in the language they are comfortable with, and she answers in it.",
      },
      {
        title: "Conversations stay private",
        body: "Customer conversations are never used to train the model.",
      },
    ],
    facts: [
      { value: "~1 s", label: "from question to answer" },
      { value: "3", label: "typed tools" },
    ],
    stack: [
      "Next.js",
      "LiveKit Agents",
      "Node.js",
      "TypeScript",
      "Deepgram",
      "GPT-4.1 mini",
      "Cartesia",
      "Anam",
      "Zod",
    ],
  },
  {
    slug: "school-management-system",
    title: "Smart School",
    tagline:
      "A complete school ecosystem that keeps one record of every child, from the first admission enquiry to the final report card.",
    status: { label: "Live demo", tone: "progress" },
    categories: ["Platforms", "AI & Agents", "SaaS & Products"],
    links: { live: "https://gsms-web.vercel.app" },
    media: [
      {
        type: "image",
        src: "/work/school-management-system/dashboard.webp",
        alt: "School admin home screen with students, fees and teaching shortcuts for a sample school",
      },
      {
        type: "image",
        src: "/work/school-management-system/ecosystem.webp",
        alt: "Illustration of the Smart School ecosystem: the admissions assistant, school management and parent updates running now, with online classroom, AI lesson preparation, mobile apps and HR and accounts joining in later phases",
      },
      {
        type: "image",
        src: "/work/school-management-system/fees.webp",
        alt: "Fees screen for issuing a month's invoices and applying late fines",
      },
      {
        type: "image",
        src: "/work/school-management-system/grading.webp",
        alt: "Grading scale editor showing grade bands from F to A1",
      },
    ],
    problem:
      "A school's record of a child is scattered across registers, spreadsheets, fee books and WhatsApp groups. Smart School keeps the whole journey in one place, across every campus, and shows each person only what their role allows.",
    architecture: [
      {
        step: "Admissions assistant",
        detail:
          "Sara, our AI assistant, answers parents on WhatsApp and the school website at any hour, in their own language, takes visit requests and hands anything else to staff.",
      },
      {
        step: "One database, many schools",
        detail:
          "PostgreSQL row-level security hides every other school's rows on every request, and a test fails if a new table ships without it.",
      },
      {
        step: "Access",
        detail:
          "Deny-by-default roles scoped to a campus or the whole school, two-step sign-in for privileged roles, and an audit log nobody can edit.",
      },
      {
        step: "School operations",
        detail:
          "Admissions, students and guardians, monthly billing, challans and payments matched to bank statements, attendance with QR check-in, timetable, exams, report cards and year-end promotion.",
      },
      {
        step: "Parents kept informed",
        detail:
          "Parents are told about homework, when their child is absent, and results as they come in. Fee vouchers are generated and sent to them. Portals for parents and students, an installable phone app, and attendance teachers can take with no connection.",
      },
      {
        step: "Next in the ecosystem",
        detail:
          "An online classroom for students, an AI tool that helps teachers prepare their lectures, mobile apps, and HR and accounts. Each joins the same system in phases, so nothing starts from zero.",
      },
    ],
    highlights: [
      {
        title: "Fees that reconcile",
        body: "Payments are append-only with reversals, receipts and three-copy challans print as PDFs, and bank statements are matched to bills with a review queue.",
      },
      {
        title: "English and Urdu",
        body: "Every screen works in both languages, with right-to-left layout for Urdu.",
      },
      {
        title: "Tested end to end",
        body: "Automated tests run against a real PostgreSQL database, plus browser journeys for the main admin flows.",
      },
    ],
    facts: [
      { value: "756", label: "automated tests" },
      { value: "2", label: "languages: English & Urdu" },
    ],
    stack: [
      "NestJS",
      "Fastify",
      "Next.js",
      "PostgreSQL",
      "Drizzle",
      "Zod",
      "Cloudflare R2",
      "Playwright",
    ],
    note: "The demo uses sample schools. The online classroom, AI lesson preparation, mobile apps, and HR and accounts are delivered in phases.",
  },
  {
    slug: "business-websites",
    title: "Websites for Schools, Dental Clinics & Real Estate",
    tagline:
      "Around 300 websites designed and built, for schools, dental clinics, real estate and other businesses.",
    status: { label: "300+ built", tone: "live" },
    categories: ["Websites"],
    links: {},
    media: [
      {
        type: "image",
        src: "/work/business-websites/school.webp",
        alt: "School website: a dark night-sky homepage with a glowing crescent moon, the motto Faith. Unity. Discipline. and an Apply via WhatsApp button",
      },
      {
        type: "image",
        src: "/work/business-websites/dental.webp",
        alt: "Dental clinic website: a light homepage with an illustrated tooth, a Book on WhatsApp button and a card for picking an appointment time",
      },
      {
        type: "image",
        src: "/work/business-websites/estate.webp",
        alt: "Real estate website: a dark homepage with a lit city skyline, a property search bar and three featured listings",
      },
    ],
    problem:
      "A website is the first thing a parent, a patient or a buyer sees, and many look years old. Each site is built around what visitors look for first, and a quick way to ask: admissions and fees for a school, treatments and a booking time for a clinic, verified listings and a viewing for real estate.",
    architecture: [
      {
        step: "Content",
        detail:
          "Built from the business's own information: programmes and fees, treatments and timings, or listings and prices.",
      },
      {
        step: "Design",
        detail:
          "A look of its own for each business, with illustrated artwork, Urdu and English, and an optional 3D mode.",
      },
      {
        step: "Enquiries",
        detail:
          "Admissions, appointments and viewings go straight to WhatsApp or to the Sara chat assistant.",
      },
      {
        step: "Hosting",
        detail: "Fast static sites served from Cloudflare Pages.",
      },
    ],
    highlights: [],
    facts: [{ value: "300+", label: "websites built" }],
    stack: ["Static sites", "Cloudflare Pages", "WhatsApp"],
    note: "Shown: a school redesign, a dental clinic and a real estate agency. Business names are blurred.",
  },
  {
    slug: "cyrren-psx",
    title: "Cyrren PSX",
    tagline:
      "Automated technical analysis for the Pakistan Stock Exchange, with every past call on a public ledger.",
    status: { label: "Live", tone: "live" },
    categories: ["SaaS & Products"],
    links: {
      live: "https://psx.cyrren.io",
    },
    media: [
      {
        type: "image",
        src: "/work/cyrren-psx/home.webp",
        alt: "Cyrren PSX home page: automated technical intelligence for the Pakistan Stock Exchange",
      },
      {
        type: "image",
        src: "/work/cyrren-psx/stocks.webp",
        alt: "All KSE-100 stocks, each with a score, confidence, trend and stop-loss, entry and target levels",
      },
      {
        type: "image",
        src: "/work/cyrren-psx/ledger.webp",
        alt: "Track record and trade ledger listing every published signal and how it turned out",
      },
    ],
    problem:
      "Retail traders get tips, not traceable math. Cyrren PSX recalculates entry, stop-loss and target levels for all 94 KSE-100 stocks after each market close, then keeps the record of how each call turned out, wins and misses alike.",
    architecture: [
      {
        step: "Ingest",
        detail:
          "End-of-day OHLCV for every KSE-100 constituent, plus Brent, the US dollar exchange rate and the index, lands in a five-year store. Corporate actions are adjusted forward.",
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
    stack: [
      "Cloudflare Workers",
      "Cloudflare D1",
      "JavaScript",
      "EOD market data",
      "Deterministic scoring",
    ],
    note: "Cyrren PSX is an analytical tool, not investment advice.",
  },
];
