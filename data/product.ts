/**
 * Everything the product pages say, in one place: prices, plans, features,
 * steps, who it is for, and the questions people ask.
 *
 * Rules for the words here (see README, "Product site"):
 *  - Plain words a shop owner would use. Benefit first. No jargon.
 *  - Only describe what a new business can use today on the live app. A part
 *    that is not open to new businesses (posting for you, ads, WhatsApp sending,
 *    the Google profile check) is not promised anywhere. No "Coming soon" chips.
 *  - No promises about sales, rankings or ad results. No made-up numbers,
 *    customers, logos or quotes.
 */

/* ---------- Pricing ----------
 * SOURCE OF THE LIMITS: the Autobytee app's plan data, in the autobytee-commerce-admin
 * repository, migration prisma/migrations/20261228150000_payments (the owner's
 * decisions: limits, trial limits) and 20261228090000_billing_credits (which
 * features each plan has). The prices are the owner's decision of 28 Dec 2026.
 * Where this file and the app disagree, the app wins: change this file.
 * Things the app does not limit (scheduled posts, connected social accounts,
 * bookings, deals, support) are not listed on purpose.
 * Change a price or the trial here and every page follows
 * (home teaser, /pricing, the structured data search engines read).
 */

export type PlanLimits = {
  /** Businesses one login can run. */
  businesses: number;
  contacts: number;
  emailsPerMonth: number;
  /** WhatsApp offers (messages to people who said yes) each month. 0 = not included. */
  whatsappOffersPerMonth: number;
  storageGb: number;
  /** Facebook and Instagram ads ("Promote"). */
  ads: boolean;
};

export type Plan = {
  id: "starter" | "growth" | "pro";
  name: string;
  /** US dollars a month. */
  price: number;
  /** One line: who this plan suits. */
  suits: string;
  /** Shown as a small badge on the card. */
  badge?: string;
  /**
   * The limits the app enforces, copied from the app's own plan data (see the
   * note above `pricing`). A limit that is not listed here does not exist in the
   * app, so no page may mention it.
   */
  limits: PlanLimits;
};

export const pricing = {
  currency: "USD",
  symbol: "$",
  period: "month",
  trialDays: 7,
  trialNeedsCard: false,
  plans: [
    { id: "starter", name: "Starter", price: 99, suits: "One business, getting started.", limits: { businesses: 1, contacts: 500, emailsPerMonth: 1000, whatsappOffersPerMonth: 0, storageGb: 1, ads: false } },
    { id: "growth", name: "Growth", price: 139, suits: "For up to 3 businesses.", badge: "Recommended", limits: { businesses: 3, contacts: 5000, emailsPerMonth: 10000, whatsappOffersPerMonth: 500, storageGb: 10, ads: true } },
    { id: "pro", name: "Pro", price: 199, suits: "For up to 5 businesses.", limits: { businesses: 5, contacts: 50000, emailsPerMonth: 50000, whatsappOffersPerMonth: 5000, storageGb: 50, ads: true } },
  ] satisfies Plan[],

  /**
   * FOUNDING-MEMBER OFFER: SWITCHED OFF. The owner has not approved any
   * discount, so nothing about it is shown anywhere. To use it later:
   *   1. Set `enabled` to true and fill in `label` and `note` (for example
   *      "Founding member price" and the exact terms).
   *   2. Add a `founding` price to each plan above if it differs.
   *   3. components/product/PricingCards.tsx already reads this block and shows
   *      the label only when `enabled` is true.
   * Do not turn it on without the owner's written yes.
   */
  foundingMember: { enabled: false, label: "", note: "" },
  /** The free trial has smaller limits (app: platform setting billing:trial). */
  trialLimits: { contacts: 100, emailsPerMonth: 100, whatsappOffers: 0 },
  /** Days of grace after a failed payment before the business becomes view only (app: GRACE_DAYS). */
  graceDays: 7,
};

export const money = (amount: number) => `${pricing.symbol}${amount.toLocaleString("en-US")}`;
export const number = (n: number) => n.toLocaleString("en-US");

/** Said once, the same way everywhere. */
export const trialLine = `${pricing.trialDays}-day free trial${pricing.trialNeedsCard ? "" : ", no card needed"}`;

/* ---------- Product basics ---------- */

export const product = {
  name: "Autobytee",
  /** The one sentence the whole site is built on. */
  promise: "An online app to find, answer and keep your customers.",
  promiseTail: "No expert needed.",
  /** The one paragraph every page, llms.txt and the structured data repeat. */
  whatIs:
    "Autobytee is an online app that helps any business find, answer and keep its customers. You connect the website you already have, press “Set it up for me”, and use only the parts you want: one inbox, bookings, emails and offers, follow-ups, reviews and a simple results page, and a planner for your posts. It is made for people who are not technical, so nobody needs an expert to run it. Plans start at $99 a month, with a 7-day free trial and no card needed. You can start your free trial today.",
  /** Search and share text. */
  title: "Autobytee | One online app to find, answer and keep your customers",
  description:
    "Autobytee is an online app that helps your business find, answer and keep its customers. Connect your website, press one button and we set it up for you. No expert needed. Plans from $99 a month.",
};

/* ---------- What it does ---------- */

export type Feature = {
  id: string;
  icon: "globe" | "posts" | "whatsapp" | "inbox" | "mail" | "calendar" | "deals" | "ads" | "wand";
  title: string;
  body: string;
  /** Every feature shown here is open to a new business today. */
  status: "live";
  /** Optional extra line under the body, used to be exact about what is and is not ready. */
  note?: string;
};

export const features: Feature[] = [
  {
    id: "website",
    icon: "globe",
    title: "Your website, connected",
    body: "Connect the website you already have. Messages from your forms and a chat button on your pages land in one place, and a check-up tells you what to fix.",
    status: "live",
  },
  {
    id: "posts",
    icon: "posts",
    title: "A planner for your posts",
    body: "Plan your posts ahead and see everything that is ready to post today. You copy the caption and pictures and post them yourself.",
    status: "live",
  },
  {
    id: "inbox",
    icon: "inbox",
    title: "One inbox",
    body: "Everyone who writes to you, from your website form, your chat button or by email, in one list. Nobody gets forgotten.",
    status: "live",
  },
  {
    id: "emails",
    icon: "mail",
    title: "Emails to your customers",
    body: "Send an offer or some news to your customers, only to people who agreed to hear from you.",
    status: "live",
  },
  {
    id: "bookings",
    icon: "calendar",
    title: "Bookings",
    body: "Customers pick a time on a page of yours. You see your day in a simple calendar, and they get a reminder.",
    status: "live",
  },
  {
    id: "deals",
    icon: "deals",
    title: "Deals and contacts",
    body: "Every enquiry becomes a card on a simple board. Move it along until it is won. Bring your contacts in, or take them out, any time.",
    status: "live",
  },
];

/** Smaller things that already work, shown as one line under the grid. */
export const alsoIncluded = ["Reviews from happy customers", "A weekly summary of how you did", "A chat button for your website", "Works on your phone"];

/* ---------- How it works ---------- */

export const steps = [
  {
    title: "Tell us about your business",
    body: "Sign up with your email or your Google account and answer a few easy questions: your name, your business, your website if you have one.",
  },
  {
    title: "Press “Set it up for me”",
    body: "Autobytee checks your website, connects what it can, and shows you what is left, one small step at a time. You press the final buttons yourself.",
  },
  {
    title: "Use it from your phone",
    body: "Open one list of what needs you today: new messages, bookings, posts ready to copy. Do the next thing and you are done.",
  },
];

/* ---------- Who it is for ---------- */

export const audiences = [
  { name: "Shops", body: "Answer customers, share new items and keep every enquiry in one list." },
  { name: "Clinics", body: "Let patients book a time, and send them a reminder." },
  { name: "Salons", body: "Fill the diary with bookings and remind people before they come." },
  { name: "Restaurants", body: "Keep your enquiries in one list, send offers to people who said yes, and answer the questions people ask every day." },
  { name: "Clothing brands", body: "Plan your posts, answer buyers and follow up with people who asked." },
  { name: "Agencies", body: "Look after more than one business, each kept separate, from one place." },
];

/* ---------- Questions ---------- */

export const productFaqs = [
  {
    q: "What is Autobytee?",
    a: product.whatIs,
  },
  {
    q: "Do I need to be good with computers?",
    a: "No. Autobytee is made for business owners, not experts. Every screen has one main button, the words are plain, and it works in the browser on any phone. If you can use WhatsApp, you can use this.",
  },
  {
    q: "What does “Set it up for me” do?",
    a: "It walks you through the set-up one small step at a time. You tell us your business and website, you sign in yourself (we never see your password), and Autobytee connects what it can and shows you exactly what is left. You press the final buttons yourself, so nothing is changed behind your back.",
  },
  {
    q: "Can I start today?",
    a: `Yes. Start your ${pricing.trialDays}-day free trial, with no card, on the sign-up page. You get your own business space, the inbox, bookings, emails and offers, follow-ups, reviews, a results page and a planner for your posts.`,
  },
  {
    q: "Do I need a website?",
    a: "No. A business without a website can start with a booking page and a form or offer page, each with its own link you can share on WhatsApp, on social media or as a QR code. If you do have a website, connect it and Autobytee works with it.",
  },
  {
    q: "Can I bring my customer list?",
    a: "Yes. Import your contacts from a spreadsheet saved as CSV. You see what will happen before anything is saved, and imported people are never signed up to your emails by the import.",
  },
  {
    q: "Who owns my information?",
    a: "You do. Each business sees only its own information. You can export your contacts at any time, and the owner can export everything in the business.",
  },
  {
    q: "What happens when I reach a limit?",
    a: "The part that hit the limit pauses, and you see a plain message. You are never charged extra. You can move up a plan or wait for the new month. If a payment fails, everything keeps working for 7 days, and after that you can still see and download everything.",
  },
  {
    q: "Is my information safe?",
    a: "Each business sees only its own information. A second code from an authenticator app protects every login, and we never see your password. You can export your contacts at any time.",
  },
  {
    q: "Can my staff use it?",
    a: "Yes. You invite people by email and choose what each one may see and do.",
  },
  {
    q: "Does Autobytee post on Facebook and Instagram, run ads or send WhatsApp messages?",
    a: "Not for new businesses today. Autobytee helps you plan your posts and shows what is ready to post each day, and you copy and post them yourself. Ads, and sending WhatsApp messages from Autobytee, are not part of what you get now. A chat button on your website works, and your own WhatsApp stays yours.",
  },
  {
    q: "What does the free trial include?",
    a: `${pricing.trialDays} days free, with no card needed. The limits are smaller while you try: 1 business, ${pricing.trialLimits.contacts} contacts and ${pricing.trialLimits.emailsPerMonth} emails. The trial starts when you sign up.`,
  },
  {
    q: "What happens when the trial ends?",
    a: "Nothing is charged and nothing is deleted. You can still see and download everything. Adding contacts, sending emails and uploading pause until you choose a plan. Today you pay by bank transfer: ask for an invoice inside the app, and we switch your plan on when your payment arrives.",
  },
  {
    q: "Is there an online store?",
    a: "Yes, as one optional part. A business that sells products can have an online store with products, orders and order emails, on an autobytee.com address, included in every plan. Using your own web address for the store is not included.",
  },
  {
    q: "Can I take my data with me?",
    a: "Yes. You can export your contacts, and the owner can export the whole business, whenever you like. It is your data.",
  },
  {
    q: "How do I get help?",
    a: "Help is by email, in English. Write to contact@autobytee.com and a real person will reply.",
  },
  {
    q: "Is this a CRM or an ERP?",
    a: "Not really. Those are big systems for running a company from the inside. Autobytee is simpler: one app to answer customers, take bookings, send offers and keep in touch. It does not do your wages or accounts.",
  },
];

/** The questions shown on the home page. The structured data lists exactly these. */
export const homeFaqs = [
  "What is Autobytee?",
  "What does “Set it up for me” do?",
  "Can I start today?",
  "Do I need a website?",
  "What happens when I reach a limit?",
  "Is my information safe?",
  "What happens when the trial ends?",
  "Is this a CRM or an ERP?",
].map((q) => productFaqs.find((f) => f.q === q)!);
