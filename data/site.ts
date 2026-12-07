/**
 * Site-wide config and copy. Swap every "[PLACEHOLDER_…]" token for the real
 * value. A link that still holds a placeholder is never rendered (see `isSet`).
 */

export const site = {
  name: "Autobytee",
  founder: "Muhammad Asad",
  email: "contact@autobytee.com",
  url: "https://autobytee.com",
  links: {
    linkedin: "[PLACEHOLDER_LINKEDIN_URL]",
    instagram: "[PLACEHOLDER_INSTAGRAM_URL]",
    github: "[PLACEHOLDER_GITHUB_URL]",
    /** Calendly / Cal.com link. Until it is set, the main button opens an email instead. */
    booking: "[PLACEHOLDER_BOOKING_URL]",
  },
  copyrightYear: 2026,
  availability: "Now taking on new projects",
};

export const isSet = (value?: string): value is string => !!value && !value.startsWith("[PLACEHOLDER");

/* ---------- Main call to action ----------
 * One button, used everywhere. With a booking link it books a call; without
 * one it opens an email that already asks the three things we need to quote.
 */

const enquiry = [
  "Hi Autobytee,",
  "",
  "What we need built:",
  "",
  "When we need it:",
  "",
  "Anything else you should know:",
  "",
].join("\n");

export const cta = isSet(site.links.booking)
  ? { label: "Book a discovery call", short: "Book a call", href: site.links.booking }
  : {
      label: "Request a scope & quote",
      short: "Get a quote",
      href: `mailto:${site.email}?subject=${encodeURIComponent("Scope and quote request")}&body=${encodeURIComponent(enquiry)}`,
    };

/** The commercial terms, in three short lines. Each is spelled out under "How we work" and in the FAQ. */
export const assurances = [
  "Fixed scope, billed by milestone",
  "You own the code and accounts",
  "Remote, quoted in USD or PKR",
];

/** Same order as the sections on the page, so the active link moves left to right. */
export const nav = [
  { label: "Services", href: "#services" },
  { label: "How we work", href: "#process" },
  { label: "Work", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
];

export type IconName =
  | "automation"
  | "app"
  | "platform"
  | "web"
  | "chat"
  | "ship"
  | "spark"
  | "chart"
  | "key"
  | "price"
  | "milestone"
  | "globe";

/* ---------- Hero ---------- */

export const hero = {
  /** `accent` is the closing phrase, set in the accent colour. */
  headline: "Software and AI agents that",
  accent: "take real work off your team.",
  sub: "Autobytee is a software and AI studio. We automate manual operations, put AI agents on your customer channels, and ship MVPs, portals and websites, so you get working software without hiring a full team.",
};

/** The three problems we are hired for. `problem` is the buyer's situation, `title` what they get. */
export const fixes: { icon: IconName; problem: string; title: string; body: string }[] = [
  {
    icon: "automation",
    problem: "Manual operations",
    title: "Work that runs without someone pushing it",
    body: "Custom AI tools and automations, connected to the systems you already use, take repetitive tasks off your team.",
  },
  {
    icon: "chat",
    problem: "Slow customer response",
    title: "Customers answered day and night",
    body: "Chat and voice agents answer enquiries, qualify leads and book appointments on your website, WhatsApp and phone, with a clean handover to a person when it matters.",
  },
  {
    icon: "platform",
    problem: "No product team",
    title: "MVPs and portals, shipped by milestone",
    body: "We scope, design, build and launch SaaS products, portals and apps for a fixed price. You get a live product without recruiting a department.",
  },
];

/** Sectors behind the work in data/projects.ts. Add one only when a project backs it. */
export const sectors = ["Education", "Insurance", "Dental clinics", "Real estate", "Market data"];

/* ---------- Services ---------- */

export const services: {
  title: string;
  icon: IconName;
  /** The business result, in one line. */
  outcome: string;
  body: string;
  includes: string[];
}[] = [
  {
    title: "Custom AI Agents & Automation",
    icon: "automation",
    outcome: "Take repetitive work and first-line conversations off your team.",
    body: "AI tools wired into the systems you already use, chatbots for your website and WhatsApp, and voice agents that answer calls, qualify leads and book appointments. Trained on your business, with a clean handover to a person when it matters.",
    includes: ["Workflow automation", "Website & WhatsApp chatbots", "Voice call agents", "LLM integrations"],
  },
  {
    title: "Web & Mobile Applications",
    icon: "app",
    outcome: "Give customers and staff an app built around what they need to do.",
    body: "iOS, Android and web applications designed around real tasks. They share one backend with your website or SaaS product, so nothing is built twice.",
    includes: ["iOS & Android", "Web applications", "App UI/UX", "API & backend"],
  },
  {
    title: "SaaS & B2B Platforms",
    icon: "platform",
    outcome: "Launch a product, or move a manual process into a portal.",
    body: "We take SaaS ideas from zero to live with sign-in, payments and dashboards, and build management systems and B2B portals shaped around how your organisation works. We run our own products, so we know what launch really takes.",
    includes: ["MVP to launch", "Auth & payments", "Dashboards", "B2B portals & admin panels"],
  },
  {
    title: "High-Converting Websites",
    icon: "web",
    outcome: "Turn visitors into enquiries.",
    body: "Fast, modern business websites and landing pages, built SEO-ready. We have designed sites for schools, dental clinics and real estate businesses.",
    includes: ["Business websites", "Landing pages", "SEO-ready builds"],
  },
];

/* ---------- How we work ---------- */

export const process = [
  {
    title: "Discovery & Scoping",
    body: "Your requirements become modules, milestones and a fixed price before any code is written. One recent proposal broke a B2B portal into 12 modules across 5 milestones.",
  },
  {
    title: "Design & Prototype",
    body: "We build the riskiest part first, whether that is the AI conversation, the payment flow or the core screen. You see something real early, not a slide deck.",
  },
  {
    title: "Build, Test & Launch",
    body: "Security and access rules go in before launch, not after. Everything is tested against real data and deployed so the live product is the tested product.",
  },
  {
    title: "Support & Improve",
    body: "After launch we watch how the product is used and keep improving it. You are never left alone with a system you cannot change.",
  },
];

/** The terms every project runs on. */
export const terms: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "price",
    title: "Fixed price, agreed first",
    body: "You know the total before work begins. Scope, milestones and price are written down before any code.",
  },
  {
    icon: "milestone",
    title: "Billed by milestone",
    body: "You pay as working pieces are delivered, so every payment is tied to something you can use.",
  },
  {
    icon: "key",
    title: "You own everything",
    body: "The code lives in your repository and the product runs on your accounts. You are never locked in to us.",
  },
  {
    icon: "globe",
    title: "Remote, USD or PKR",
    body: "We work with clients worldwide and quote in US dollars or Pakistani rupees.",
  },
];

/* ---------- About ---------- */

export const about = {
  heading: "We are builders first.",
  statement: "The people who plan your project have designed, shipped and still run their own live products.",
  detail:
    "Autobytee was founded by Muhammad Asad, a full-stack engineer with a background in Node.js, NestJS, React and Azure DevOps. Our work includes the Cyrren PSX analytics platform, the Sara AI agents and a multi-campus school management system, and we build for businesses anywhere in the world.",
  /** The two projects shown beside the text (slugs from data/projects.ts). */
  showcase: ["ai-chatbot", "sara-ai-insurance-agent"],
  principles: [
    { icon: "ship", title: "Ship real things", body: "A working product in your hands beats a perfect plan in a document." },
    { icon: "spark", title: "AI where it helps", body: "AI where conversation and speed are the product. Plain, reliable code where a result has to be explained." },
    { icon: "chart", title: "No fake numbers", body: "We do not pad results or show sample data where real data belongs." },
    { icon: "key", title: "You own it", body: "Your code, your accounts, your data. You are never locked in to us." },
  ] satisfies { icon: IconName; title: string; body: string }[],
};

/* ---------- FAQ ---------- */

export const faqs = [
  {
    q: "How do we start?",
    a: "Send a short description of what you need built. We reply with a clear plan, a timeline and a fixed price.",
  },
  {
    q: "How do you price a project?",
    a: "Fixed price, paid by milestone. You know the total before work begins and you pay as working pieces are delivered.",
  },
  {
    q: "How fast can you deliver?",
    a: "It depends on scope, so we scope first. As a reference point, a 12-module B2B booking portal with card and wallet payments was planned as 5 milestones over roughly 16 weeks. Websites and chatbots are much shorter, and you get a dated plan before we start.",
  },
  {
    q: "Who owns the product when it is done?",
    a: "You do. The code lives in your repository and the product runs on your accounts.",
  },
  {
    q: "What does Autobytee build?",
    a: "Custom AI agents and automation, web and mobile applications, SaaS products and B2B platforms such as management systems and portals, and business websites.",
  },
  {
    q: "Do you work with clients outside Pakistan?",
    a: "Yes. We work remotely with clients worldwide and quote in US dollars or Pakistani rupees.",
  },
  {
    q: "What technology do you use?",
    a: "Node.js, NestJS, React and TypeScript for most builds, Cloudflare for hosting and edge services, and Stripe for payments. For AI work we pick the model and voice stack that fits the job.",
  },
];
