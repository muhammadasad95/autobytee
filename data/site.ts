/**
 * Site-wide config and copy. Swap every "[PLACEHOLDER_…]" token for the real
 * value. A link that still holds a placeholder is never rendered (see `isSet`).
 */

export const site = {
  name: "Autobytee",
  email: "contact@autobytee.com",
  url: "https://autobytee.com",
  country: "Pakistan",
  links: {
    linkedin: "https://www.linkedin.com/company/autobytee",
    instagram: "https://www.instagram.com/autobytee.ai/",
    facebook: "https://www.facebook.com/profile.php?id=61597662725345",
    github: "https://github.com/autobytee",
  },
  copyrightYear: 2026,
  availability: "Taking on new projects",
};

export const isSet = (value?: string): value is string => !!value && !value.startsWith("[PLACEHOLDER");

/** The second button everywhere: a 30-minute call booked on Calendly. */
export const booking = {
  url: "https://calendly.com/autobytee/30min",
  label: "Book a discovery call",
  short: "Book a call",
};

/** The main button, used everywhere. It always leads to the scope request form. */
export const cta = { label: "Request a scope & quote", short: "Get a quote", href: "/studio#contact" };

/** The commercial terms, in three short lines. */
export const assurances = [
  "Fixed scope, billed by milestone",
  "You own the code and accounts",
  "Remote team, working worldwide",
];

/**
 * The header menu (the product site). The old studio pages stay online at their
 * addresses but are not linked from here; see README, "Product site".
 */
export const nav = [
  { label: "Features", href: "/#features" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ", href: "/#faq" },
];

/**
 * The start button, used on every page. Sign-up is open: it leads to the app's
 * sign-up page. The small sign-in link is for people who already have a business.
 */
export const startCta = { label: "Start your free trial", short: "Start free", href: "https://admin.autobytee.com/signup" };
/**
 * Pages for one kind of business open sign-up with that kind already chosen.
 * The values are the sign-up page's own keys; it ignores one it does not know.
 * Retail shops has none on purpose (the app has several shop kinds).
 */
const signupKindByPath: Record<string, string> = {
  "/clothing": "clothing",
  "/real-estate": "real_estate",
  "/restaurants": "restaurant",
  "/clinics": "clinic",
  "/salons-and-services": "salon",
  "/schools": "school",
};
/** The sign-up address for a page: `path` is the page's address, such as "/clinics". */
export function startHref(path?: string | null) {
  const kind = signupKindByPath[(path || "").replace(/\/$/, "")];
  return kind ? `${startCta.href}?kind=${kind}` : startCta.href;
}
export const signInLink = { label: "Sign in", href: "https://admin.autobytee.com/login" };

export type IconName =
  | "automation"
  | "app"
  | "platform"
  | "web"
  | "chat"
  | "enterprise"
  | "shield"
  | "ship"
  | "spark"
  | "chart"
  | "key"
  | "price"
  | "milestone"
  | "globe";

/* ---------- Hero ---------- */

export const hero = {
  /** Each entry is one line of the headline. `accent` is the italic closing line. */
  lines: ["AI agents that answer,", "book and automate,"],
  accent: "built secure.",
  sub: "Autobytee is an AI-first software studio. We build AI agents, voice agents and workflow automation, plus the apps, portals and SaaS around them, with secure sign-in (Keycloak, SSO) built in. Fixed scope, and you own the code.",
};

/* ---------- Marquee ----------
 * Technologies we build with, and sectors we have built for. These are tools
 * and markets, not partners or clients. Add an entry only when work backs it.
 */
export const stack = [
  "Keycloak",
  "OpenID Connect",
  "SAML 2.0",
  "OAuth2",
  "Microsoft Entra ID",
  "Okta",
  "Auth0",
  "Node.js",
  "NestJS",
  "TypeScript",
  "React",
  "Next.js",
  "PostgreSQL",
  "Cloudflare Workers",
  "LiveKit",
  "Stripe",
];

export const sectors = ["Enterprise IT", "Insurance", "Education", "Dental clinics", "Real estate", "Market data"];

/* ---------- Services ---------- */

/** The lead service. */
export const iam = {
  label: "Identity & Access Management",
  /** `accent` is the italic close of the headline. */
  headline: "Secure sign-in and access control, built by engineers who have",
  accent: "run identity in production.",
  intro:
    "We design, build and integrate identity platforms for SaaS products and enterprises, covering single sign-on, multi-tenant isolation and fine-grained permissions.",
  delivers: [
    {
      title: "Single sign-on and federation",
      body: "OAuth2, OpenID Connect (including PKCE), SAML 2.0 and social logins (Google, Microsoft, GitHub).",
    },
    {
      title: "Multi-tenant SaaS identity",
      body: "Tenant isolation, self-service organisation onboarding, domain verification, bring-your-own identity provider and secure cross-tenant access.",
    },
    {
      title: "Authorization",
      body: "Role-based (RBAC), attribute-based (ABAC), relationship-based (ReBAC) and policy-based access, with approval workflows.",
    },
    {
      title: "Keycloak engineering",
      body: "Custom authentication flows and SPIs, branded login themes, token customisation, Admin API automation, upgrades, backups and disaster recovery.",
    },
    {
      title: "Enterprise directory integration",
      body: "Microsoft Entra ID, Okta, Auth0, LDAP and Active Directory federation, plus SCIM provisioning and deprovisioning.",
    },
    {
      title: "Strong authentication",
      body: "MFA and OTP, passkeys (WebAuthn) and conditional access.",
    },
    {
      title: "Machine-to-machine identity",
      body: "Client-credentials access for partner and internal systems calling your APIs.",
    },
    {
      title: "Governance and audit",
      body: "Access reviews, segregation of duties, audit logging and just-in-time admin access.",
    },
    {
      title: "Auth security",
      body: "Rate limiting, abuse and account-takeover protection, threat modelling and security design reviews.",
    },
  ],
  proof: {
    figure: "1M+",
    figureLabel: "logins a day on one identity platform",
    line: "Our team designed and runs an enterprise multi-tenant IAM platform with millions of users and more than a million logins a day, for a company that operates in 150 countries.",
    slug: "enterprise-iam",
  },
  cta: "Book an IAM review",
  /** Ticked in the scope form when someone arrives from the IAM button. */
  need: "Identity & access",
};

export const services: {
  title: string;
  /** Its page at /services/<slug> (data/servicePages.ts). */
  slug: string;
  icon: IconName;
  /** The business result, in one line. */
  outcome: string;
  body: string;
  includes: string[];
}[] = [
  {
    title: "Custom AI Agents",
    slug: "ai-agents",
    icon: "chat",
    outcome: "Customers answered day and night, on the channels they already use.",
    body: "Multilingual chat and voice agents for WhatsApp, your website and the phone. They answer from facts you approve, in your customer's language, qualify leads, take bookings and hand over to a person when it matters.",
    includes: ["WhatsApp agents", "Website chat", "Voice agents", "Multilingual"],
  },
  {
    title: "Workflow Automation & Internal Tools",
    slug: "workflow-automation",
    icon: "automation",
    outcome: "Work that runs without someone pushing it.",
    body: "Automations and internal tools wired into the systems you already use, so repetitive tasks, approvals and reports stop depending on one person's inbox.",
    includes: ["Workflow automation", "Admin panels", "LLM integrations", "Reporting"],
  },
  {
    title: "Web & Mobile Applications",
    slug: "web-mobile-apps",
    icon: "app",
    outcome: "An app built around what your customers and staff need to do.",
    body: "iOS, Android and web applications designed around real tasks. They share one backend with your website or SaaS product, so nothing is built twice.",
    includes: ["iOS & Android", "Web applications", "App UI/UX", "API & backend"],
  },
  {
    title: "SaaS Products & B2B Portals",
    slug: "saas-b2b-portals",
    icon: "platform",
    outcome: "Launch a product, or move a manual process into a portal.",
    body: "We take SaaS ideas from zero to live with sign-in, payments and dashboards, and build B2B portals shaped around how your organisation works. We run our own products, so we know what launch takes.",
    includes: ["MVP to launch", "Sign-in & payments", "Dashboards", "B2B portals"],
  },
  {
    title: "High-Converting Websites",
    slug: "business-websites",
    icon: "web",
    outcome: "Turn visitors into enquiries.",
    body: "Fast, modern business websites, landing pages and online stores, built SEO-ready, with enquiries routed to a form or an AI assistant.",
    includes: ["Business websites", "E-commerce stores", "Landing pages", "SEO + GEO"],
  },
  {
    title: "Enterprise Systems & Custom Platforms",
    slug: "enterprise-systems",
    icon: "enterprise",
    outcome: "Complex systems, planned in modules and delivered in milestones.",
    body: "Multi-tenant platforms, management systems and integrations for organisations with many roles, sites and rules. Access control and audit are designed in from the first milestone.",
    includes: ["Multi-tenant platforms", "Management systems", "Integrations", "Role-based access"],
  },
];

/* ---------- Access check demo (beside the IAM service) ----------
 * A small, made-up example of role-based access. It shows the idea; it is not
 * a picture of any client's system.
 */
export const accessDemo = {
  resources: ["View invoices", "Approve invoices", "Export payroll", "Manage users", "Read audit log"],
  roles: [
    { name: "Finance admin", allow: [0, 1, 2] },
    { name: "Support agent", allow: [0] },
    { name: "Partner user", allow: [0] },
    { name: "Org owner", allow: [0, 1, 2, 3, 4] },
  ],
};

/* ---------- How we work ---------- */

export const process = [
  {
    title: "Discovery & Scoping",
    body: "Your requirements become modules, milestones and a fixed price before any code is written. One recent proposal broke a B2B portal into 12 modules across 5 milestones.",
    ledger: "Scope, milestones and price are written down and agreed.",
  },
  {
    title: "Design & Prototype",
    body: "We build the riskiest part first, whether that is the sign-in flow, the AI conversation or the core screen. You see something real early, not a slide deck.",
    ledger: "First milestone delivered. You pay for it once you have it.",
  },
  {
    title: "Build, Test & Launch",
    body: "Security and access rules go in before launch, not after. Everything is tested against real data and deployed so the live product is the tested product.",
    ledger: "Each milestone is billed only when its working piece is delivered.",
  },
  {
    title: "Support & Improve",
    body: "After launch we watch how the product is used and keep improving it. You are never left alone with a system you cannot change.",
    ledger: "Handed over: the code is in your repository, the product on your accounts.",
  },
];

/** Names of the milestones in the ledger beside the process steps. */
export const milestones = ["Scope & plan", "Prototype", "Build & launch", "Handover & support"];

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
    title: "Remote, worldwide",
    body: "We work with clients in any time zone and quote in US dollars.",
  },
];

/* ---------- Proof ---------- */

/**
 * Headline numbers for the Results section. Each one is backed by something on
 * this site (`href`). A fourth, the number of live builds, is counted from
 * data/projects.ts.
 */
export const results = [
  { value: 1, suffix: "M+", label: "logins a day on an identity platform we run", source: "Enterprise IAM Platform", href: "/work/enterprise-iam" },
  { value: 100, suffix: "%", label: "of the code and accounts belong to the client", source: "How we work", href: "/studio#process" },
  { value: 756, suffix: "", label: "automated tests behind one school platform", source: "Smart School", href: "/work/school-management-system" },
];

export const ownership = {
  title: "You own the code and the accounts.",
  body: "Nothing we build is held hostage. If you ever want another team to take over, they can.",
  points: [
    "The code lives in your repository",
    "The product runs on your cloud, domain and app accounts",
    "No licence fee to us and no lock-in",
  ],
};

/**
 * Client testimonials. Add real quotes only, with the person's permission:
 *   { quote: "…", name: "Full name", role: "Job title", company: "Company" }
 * The row shows the first three and stays hidden while this list is empty.
 */
export const testimonials: { quote: string; name: string; role: string; company?: string }[] = [];

/* ---------- About ---------- */

export const about = {
  statement:
    "The people who plan your project have designed, shipped and still run their own live products. We scope like owners, because on our own products we are.",
  detail:
    "Autobytee is three partners. Between us we run an identity platform with millions of users and more than a million logins a day, have built around 300 websites, and ship our own products: the Cyrren PSX analytics platform, the Sara AI agents and Smart School, a multi-campus school ecosystem.",
  detail2:
    "That identity background shapes everything we build. Who can sign in, what each role can see and do, and how every change is recorded are decided at the start of a project, whether it is an AI agent on WhatsApp, a client portal or a platform for many organisations. It is why Smart School keeps every school's data apart, denies access by default and has an audit log nobody can edit.",
  /** Short facts shown under the paragraph. */
  glance: [
    { label: "Identity at scale", value: "1M+ logins a day, millions of users, a company in 150 countries" },
    { label: "Websites", value: "Around 300 built, for schools, clinics, real estate and more" },
    { label: "Own products", value: "AI agents, a multi-campus school platform, a market analytics product" },
    { label: "Terms", value: "Fixed scope, billed by milestone, and you own the code" },
  ],
  principles: [
    { icon: "shield", title: "Access is designed in", body: "Who can see and do what is decided at the start of a build, not patched on before launch." },
    { icon: "ship", title: "Ship real things", body: "A working product in your hands beats a perfect plan in a document." },
    { icon: "spark", title: "AI where it helps", body: "AI where conversation and speed are the product. Plain, reliable code where a result has to be explained." },
    { icon: "chart", title: "No fake numbers", body: "We do not pad results or show sample data where real data belongs." },
  ] satisfies { icon: IconName; title: string; body: string }[],
};

/* ---------- FAQ ----------
 * Ordered by what buyers ask first: ownership, money and timing.
 */

export const faqs = [
  {
    q: "Who owns the code and the accounts?",
    a: "You do. The code lives in your repository and the product runs on your accounts, so you are never locked in to us.",
  },
  {
    q: "How do you price and bill a project?",
    a: "Fixed price, paid by milestone. Scope, milestones and price are written down before any code, and you pay as working pieces are delivered. We quote in US dollars.",
  },
  {
    q: "How long does a project take?",
    a: "It depends on scope, so we scope first. As a reference point, a 12-module B2B booking portal with card and wallet payments was planned as 5 milestones over roughly 16 weeks. Websites and chatbots are much shorter, and you get a dated plan before we start.",
  },
  {
    q: "How do we start?",
    a: "Fill in the scope request form or book a 30-minute discovery call. We reply with a clear plan, a timeline and a fixed price.",
  },
  {
    q: "What identity and access work do you take on?",
    a: "Single sign-on and federation (OAuth2, OpenID Connect, SAML 2.0), multi-tenant SaaS identity, role, attribute and policy-based authorization, MFA and passkeys, machine-to-machine access, and governance such as access reviews and audit logging. We can build a new identity layer or fix and extend the one you have.",
  },
  {
    q: "Do you only work with Keycloak?",
    a: "Keycloak is where we go deepest: custom authentication flows and SPIs, login themes, token customisation, Admin API automation, upgrades and disaster recovery. We also integrate Microsoft Entra ID, Okta, Auth0, LDAP and Active Directory, including SCIM provisioning.",
  },
  {
    q: "How do you handle security?",
    a: "Security and access rules go in before launch, not after. For sign-in and access work that includes threat modelling, a security design review, rate limiting and protection against abuse and account takeover.",
  },
  {
    q: "What happens after launch?",
    a: "We watch how the product is used and keep improving it. Ongoing work is scoped and priced the same way as the build, so you always know what it covers.",
  },
  {
    q: "Do you work with clients in other countries?",
    a: "Yes. We are a remote team and work with clients worldwide, across time zones.",
  },
  {
    q: "What technology do you use?",
    a: "Node.js, NestJS, React, Next.js and TypeScript for most builds, PostgreSQL for data, Cloudflare for hosting and edge services, and Stripe for payments. For AI work we pick the model and voice stack that fits the job.",
  },
];

/** What happens after someone gets in touch, shown beside the form. */
export const nextSteps = [
  "Send the form, or book a 30-minute discovery call.",
  "We reply with a plan, a timeline and a fixed price.",
  "You decide. Nothing is owed until you approve a scope.",
];

/* ---------- Scope request form ---------- */

/** Keep these lists in step with functions/api/scope.js, which checks them on the server. */
export const scopeForm = {
  needs: [
    "Identity & access",
    "AI agent",
    "Automation or internal tool",
    "Web or mobile app",
    "SaaS or portal",
    "Website",
    "SEO & AI search (GEO)",
    "UGC videos",
    "Something else",
  ],
  budgets: ["Under $5k", "$5k to $15k", "$15k to $40k", "Over $40k", "Not sure yet"],
  timelines: ["As soon as possible", "In 1 to 3 months", "In 3 months or more", "Flexible"],
};
