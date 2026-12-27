/**
 * Everything the product pages say, in one place: prices, plans, features,
 * steps, who it is for, and the questions people ask.
 *
 * Rules for the words here (see README, "Product site"):
 *  - Plain words a shop owner would use. Benefit first. No jargon.
 *  - Only describe what exists. Anything that is not open to strangers yet is
 *    marked "Coming soon" (`status: "soon"`).
 *  - No promises about sales, rankings or ad results. No made-up numbers,
 *    customers, logos or quotes.
 */

/* ---------- Pricing ----------
 * SOURCE OF THE LIMITS: the Autobytee app's plan data, in the autobytee-commerce-admin
 * repository, migration prisma/migrations/20261228150000_payments (the owner's
 * decisions: prices, limits, trial limits, the 500-credit pack) and
 * 20261228090000_billing_credits (which features each plan has), and
 * src/lib/ai/config.ts (what a picture, a voice-over and a reel cost in credits).
 * Where this file and the app disagree, the app wins: change this file.
 * Things the app does not limit (scheduled posts, connected social accounts,
 * bookings, deals, support) are not listed on purpose.
 * Change a price, a credit amount or the trial here and every page follows
 * (home teaser, /pricing, the structured data search engines read).
 */

export type PlanLimits = {
  /** Businesses one login can run. Owner's decision; the app does not enforce it yet, so it is shown as Coming soon above 1. */
  businesses: number;
  teamMembers: number;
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
  /** AI credits included every month. */
  credits: number;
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
    { id: "starter", name: "Starter", price: 15, credits: 100, suits: "Just you, getting started.", limits: { businesses: 1, teamMembers: 1, contacts: 500, emailsPerMonth: 1000, whatsappOffersPerMonth: 0, storageGb: 1, ads: false } },
    { id: "growth", name: "Growth", price: 39, credits: 400, suits: "A growing business with a team.", badge: "Recommended", limits: { businesses: 3, teamMembers: 3, contacts: 5000, emailsPerMonth: 10000, whatsappOffersPerMonth: 500, storageGb: 10, ads: true } },
    { id: "pro", name: "Pro", price: 99, credits: 1500, suits: "A busy business with a bigger team.", limits: { businesses: 5, teamMembers: 10, contacts: 50000, emailsPerMonth: 50000, whatsappOffersPerMonth: 5000, storageGb: 50, ads: true } },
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
  trialLimits: { teamMembers: 1, contacts: 100, emailsPerMonth: 100, aiCredits: 20, whatsappOffers: 0 },
  /** One pack of extra credits (app: platform setting billing:topups). Bought credits last 12 months. */
  creditPack: { credits: 500, price: 15, validMonths: 12 },
  /** Credits one thing costs (app: src/lib/ai/config.ts, default prices). */
  creditCost: { picture: 2, voiceOver: 3, reel: 50 },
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
    "Autobytee is an online app that helps any business find, answer and keep its customers. You connect the website you already have, press “Set it up for me”, and use only the parts you want: one inbox, bookings, emails and offers, follow-ups, reviews and a simple results page, with posts, ads, WhatsApp and an AI studio coming soon. It is made for people who are not technical, so nobody needs an expert to run it. Plans start at $15 a month, with a 7-day free trial and no card needed.",
  /** Search and share text. */
  title: "Autobytee | One online app to find, answer and keep your customers",
  description:
    "Autobytee is an online app that helps your business find, answer and keep its customers. Connect your website, press one button and we set it up for you. No expert needed. Plans from $15 a month.",
};

/* ---------- What it does ---------- */

export type Feature = {
  id: string;
  icon: "globe" | "posts" | "whatsapp" | "inbox" | "mail" | "calendar" | "deals" | "ads" | "wand";
  title: string;
  body: string;
  /** "live" is open to the businesses we invite today. "soon" is not open yet. */
  status: "live" | "soon";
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
    title: "Posts for Facebook and Instagram",
    body: "Plan your posts ahead, get caption ideas, and see everything that is ready to post today.",
    status: "soon",
    note: "Planning works today. Posting for you comes after Meta approves our app.",
  },
  {
    id: "whatsapp",
    icon: "whatsapp",
    title: "WhatsApp",
    body: "Answer customers on WhatsApp from the same place, and send offers to people who said yes.",
    status: "soon",
    note: "Needs your own WhatsApp Business number. Opens after Meta approves our app.",
  },
  {
    id: "inbox",
    icon: "inbox",
    title: "One inbox",
    body: "Everyone who writes to you, from your website form or by email, in one list. Nobody gets forgotten.",
    status: "live",
    note: "WhatsApp, Facebook and Instagram messages join this list when they open.",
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
  {
    id: "ads",
    icon: "ads",
    title: "Facebook and Instagram ads",
    body: "Make an ad in a few taps. You always see the most it can cost, and nothing is shown until you press go.",
    status: "soon",
    note: "Opens after Meta approves our app. We do not promise any ad results.",
  },
  {
    id: "studio",
    icon: "wand",
    title: "AI studio",
    body: "Type an idea. Get a picture, a short reel or a voice-over made for your business. You see the cost in credits before you press Make it.",
    status: "soon",
  },
];

/** Smaller things that already work, shown as one line under the grid. */
export const alsoIncluded = ["Reviews from happy customers", "A weekly summary of how you did", "A chat button for your website", "Works on your phone"];

/* ---------- How it works ---------- */

export const steps = [
  {
    title: "Tell us about your business",
    body: "Sign in with your Google account and answer a few easy questions: your name, your website, what you sell.",
  },
  {
    title: "Press “Set it up for me”",
    body: "Autobytee checks your website, connects what it can, and shows you what is left, one small step at a time. You press the final buttons yourself.",
  },
  {
    title: "Use it from your phone",
    body: "Open one list of what needs you today: new messages, bookings, posts ready to go. Do the next thing and you are done.",
  },
];

/* ---------- Who it is for ---------- */

export const audiences = [
  { name: "Shops", body: "Answer customers, share new items and keep every enquiry in one list." },
  { name: "Clinics", body: "Let patients book a time, and send them a reminder." },
  { name: "Salons", body: "Fill the diary with bookings and remind people before they come." },
  { name: "Restaurants", body: "Share your menu and offers, and answer the questions people ask every day." },
  { name: "Clothing brands", body: "Post new designs, answer buyers and follow up with people who asked." },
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
    a: "It walks you through the set-up one small step at a time. You tell us your business and website, you sign in to Google and Facebook yourself (we never see your password), and Autobytee connects what it can and shows you exactly what is left. You press the final buttons yourself, so nothing is changed behind your back.",
  },
  {
    q: "Is everything open today?",
    a: "No, and we say so on every page. Your website connection, inbox, chat button, bookings, emails, follow-ups, review requests, deals and weekly results are open to the businesses we invite. Posting for you, WhatsApp, ads, the Google profile and the AI studio are marked “Coming soon”. Join the waitlist and we will email you when your place opens.",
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
    q: "Is it safe to connect my Facebook?",
    a: "You sign in to Facebook yourself, and we never see your Facebook or Google password. Ads are always made paused and nothing is spent until you press go. A second code from an authenticator app protects every login, and each business sees only its own information. You can disconnect at any time.",
  },
  {
    q: "Can my staff use it?",
    a: "Yes. You invite people by email and choose what each one may see and do. How many people you can invite depends on your plan.",
  },
  {
    q: "Will it post on Facebook and Instagram for me?",
    a: "Planning posts and getting caption ideas works today. Posting for you needs Meta, the company behind Facebook and Instagram, to review our app for it. It is marked “Coming soon” until then.",
  },
  {
    q: "Do I need a WhatsApp Business number?",
    a: "Yes, WhatsApp requires it. You use your own number, so your customers keep talking to the number they already know. WhatsApp is marked “Coming soon” until it opens in the app. Meta charges its own message fees directly to your WhatsApp account, and we add nothing on top.",
  },
  {
    q: "Will the ads get me sales?",
    a: "We cannot promise that, and nobody honest can. What we promise is control: you set the daily amount, you always see the most the ad can cost, and nothing is shown until you press go.",
  },
  {
    q: "What are AI credits?",
    a: `Credits pay for things the AI makes for you: a picture uses ${pricing.creditCost.picture} (best quality 4), a voice-over ${pricing.creditCost.voiceOver} and a short video ${pricing.creditCost.reel}. Before you press Make it, you see how many credits it will use and how many you have left, and credits come back if something fails. Your plan gives you new credits every month. The AI studio is Coming soon.`,
  },
  {
    q: "What does the free trial include?",
    a: `${pricing.trialDays} days free, with no card needed. The limits are smaller while you try: ${pricing.trialLimits.teamMembers} team member, ${pricing.trialLimits.emailsPerMonth} emails, ${pricing.trialLimits.contacts} contacts and ${pricing.trialLimits.aiCredits} AI credits, and no WhatsApp offers. You can prepare an ad but not start it. The trial starts when your place opens, not when you join the waitlist.`,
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
    a: "Help is by email and WhatsApp, in English. Write to contact@autobytee.com and a real person will reply.",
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
  "Is everything open today?",
  "Do I need a website?",
  "What happens when I reach a limit?",
  "Is it safe to connect my Facebook?",
  "Is this a CRM or an ERP?",
].map((q) => productFaqs.find((f) => f.q === q)!);

/* ---------- Waitlist form ---------- */

export const waitlistForm = {
  businessTypes: [
    "Shop or store",
    "Clinic or health",
    "Salon or spa",
    "Restaurant or cafe",
    "Clothing brand",
    "Agency",
    "Something else",
  ],
};
