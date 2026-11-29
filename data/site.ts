/**
 * Site-wide config. Swap every "[PLACEHOLDER_…]" token for the real value.
 * Any link still holding a placeholder is hidden in the UI (see `isSet`),
 * so the site runs cleanly before you fill them in.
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
    /** Calendly / Cal.com link. Falls back to a mailto: until set. */
    booking: "[PLACEHOLDER_BOOKING_URL]",
  },
  copyrightYear: 2026,
  availability: "Now taking on new projects",
};

export const isSet = (value?: string): value is string =>
  !!value && !value.startsWith("[PLACEHOLDER");

/** Where the "Request a Proposal" buttons go. */
export const bookingHref = isSet(site.links.booking)
  ? site.links.booking
  : `mailto:${site.email}?subject=${encodeURIComponent("Project enquiry")}`;

export const nav = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#projects" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
];

/* ---------- Hero ---------- */

export const hero = {
  headline: "AI agents, websites and apps that get real work done.",
  sub: "Autobytee is a software studio. We design and ship chatbots, voice call agents, AI video, websites, mobile apps and SaaS products, from the first idea to a live product.",
};

/* ---------- Services ---------- */

export const services: {
  title: string;
  body: string;
  deliverables: string[];
}[] = [
  {
    title: "AI Tools & Automation",
    body: "Custom AI tools that take repetitive work off your team. We connect them to the systems you already use, so they do real work instead of sitting in a demo.",
    deliverables: ["Workflow automation", "Internal AI tools", "LLM integrations"],
  },
  {
    title: "AI Chatbots",
    body: "Chatbots that answer customers on your website and inside WhatsApp, day and night. Trained on your business, with a clean handover to a human when it matters.",
    deliverables: ["Website chat", "WhatsApp chatbots", "Lead capture"],
  },
  {
    title: "AI Voice Call Agents",
    body: "Voice agents that pick up the phone, talk naturally and get the job done. They answer enquiries, qualify leads and book appointments without putting anyone on hold.",
    deliverables: ["Inbound & outbound calls", "Appointment booking", "Call summaries"],
  },
  {
    title: "AI Video",
    body: "AI-generated video for ads, explainers and social content. You get a finished, on-brand video without a film crew or a studio day.",
    deliverables: ["Promo & ad videos", "Explainers", "Social clips"],
  },
  {
    title: "Websites",
    body: "Fast, modern websites that turn visitors into enquiries. We have designed sites for schools, dental clinics and real estate businesses.",
    deliverables: ["Business websites", "Landing pages", "SEO-ready builds"],
  },
  {
    title: "Mobile Apps",
    body: "iOS and Android apps designed around what your users actually need to do. Built to share one backend with your website or SaaS product.",
    deliverables: ["iOS & Android", "App UI/UX", "API & backend"],
  },
  {
    title: "SaaS Products",
    body: "We take SaaS ideas from zero to live: sign-in, payments, dashboards and the engine underneath. We run our own products, so we know what launch really takes.",
    deliverables: ["MVP to launch", "Auth & payments", "Dashboards"],
  },
  {
    title: "Custom Platforms",
    body: "Management systems and portals shaped around how your organisation works. School management and B2B booking portals are two we have worked on.",
    deliverables: ["Management systems", "B2B portals", "Admin panels"],
  },
];

/* ---------- Process ---------- */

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

/* ---------- About ---------- */

export const about = {
  statement:
    "We are builders first. The people who plan your project have designed, shipped and still run their own live products.",
  detail:
    "Autobytee was founded by Muhammad Asad, a full-stack engineer with a background in Node.js, NestJS, React and Azure DevOps. Our own products include the Cyrren PSX analytics platform and the FileHush file tools, and we build for businesses anywhere in the world.",
  principles: [
    { title: "Ship real things", body: "A working product in your hands beats a perfect plan in a document." },
    { title: "AI where it helps", body: "AI where conversation and speed are the product. Plain, reliable code where a result has to be explained." },
    { title: "No fake numbers", body: "We do not pad results or show sample data where real data belongs." },
    { title: "You own it", body: "Your code, your accounts, your data. You are never locked in to us." },
  ],
};

/* ---------- FAQ ---------- */

export const faqs = [
  {
    q: "What does Autobytee build?",
    a: "AI tools, AI chatbots for websites and WhatsApp, AI voice call agents, AI video, websites, mobile apps, SaaS products and custom platforms such as management systems and portals.",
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
    q: "Do you work with clients outside Pakistan?",
    a: "Yes. We work remotely with clients worldwide and quote in US dollars.",
  },
  {
    q: "What technology do you use?",
    a: "Node.js, NestJS, React and TypeScript for most builds, Cloudflare for hosting and edge services, and Stripe for payments. For AI work we pick the model and voice stack that fits the job.",
  },
];
