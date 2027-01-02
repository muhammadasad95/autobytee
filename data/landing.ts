/**
 * Landing pages for one kind of business each (/clothing, /real-estate).
 * People arrive here from a film or an email about their kind of business.
 * Rules (same as data/product.ts): plain words, only what a new business can
 * use today, so nothing here says posting, adverts, WhatsApp messages or
 * courier booking happen by themselves. The pictures are real screens of the
 * app with sample data (public/screens). No made-up customers or results.
 */

export type LandingShot = { src: string; w: number; h: number; alt: string };

export type LandingRow = {
  kicker: string;
  title: string;
  body: string;
  points: string[];
  shot: LandingShot;
};

export type Landing = {
  slug: "clothing" | "real-estate";
  /** Page title (the site adds "| Autobytee"). */
  title: string;
  description: string;
  kicker: string;
  h1: string;
  intro: string;
  /** The first, big screen next to the headline. */
  hero: LandingShot;
  /** The first row is shown beside the headline; the page lists the rest below. */
  rows: LandingRow[];
  /** Short list of other tools made for this kind of business. */
  also: { t: string; d: string }[];
  /** The things every business gets, in the same words on both pages. */
  shared: { t: string; d: string }[];
  faqs: { q: string; a: string }[];
  other: { href: string; label: string };
  updated: string;
};

const sharedTools = [
  { t: "One inbox", d: "Messages from your website form and your chat button land in one list, and you answer from one place." },
  { t: "Contacts and follow-ups", d: "Every person you talk to is kept, with a reminder for the ones who have not heard back." },
  { t: "Emails to people who agreed", d: "Send an update or an offer by email to the people who said yes to hearing from you." },
  { t: "Your own website", d: "A website for your business comes with it, and you can change it yourself." },
  { t: "Search and AI check", d: "A score for how easy it is for Google and AI assistants to understand your website, and a button that fixes the simple things." },
];

const U = "2027-01-02";

export const clothing: Landing = {
  slug: "clothing",
  title: "Order, stock and customer software for clothing brands",
  description: "Autobytee gives a clothing brand one place for orders, sizes and stock, cash on delivery confirmations, exchanges and customer messages. Free for 7 days, no card.",
  kicker: "For clothing brands",
  h1: "Run your clothing brand from one place",
  intro: "Orders, sizes, stock, cash on delivery, exchanges and customer messages, all in one app made for clothing brands. You do not need a technical person to set it up.",
  hero: { src: "/screens/clothing-orders.webp", w: 1210, h: 760, alt: "The Orders screen of Autobytee with a list of sample orders, their status and totals" },
  rows: [
    {
      kicker: "Orders",
      title: "Every order in one list",
      body: "Orders from your online store arrive in one list with the customer, what they bought, how it is going to them and what it costs. Open one to change its status, contact the customer or print it.",
      points: ["Tabs for New, Processing, Ready or shipped, Completed and Cancelled", "Search by order number, name or phone", "Delivery and pickup orders side by side"],
      shot: { src: "/screens/clothing-orders.webp", w: 1210, h: 760, alt: "Orders list with tabs for new, processing, shipped and completed orders" },
    },
    {
      kicker: "Cash on delivery",
      title: "Confirm the order, pack it, get the cash",
      body: "A desk for cash on delivery orders: call the customer, press Customer confirmed, pack the parcel and hand it to the courier. A third tab keeps track of the cash the courier still owes you.",
      points: ["Call or open WhatsApp from the order with one tap", "Customer confirmed, Could not reach and Cancel order on every card", "A Cash from couriers tab so money is not lost in the gap"],
      shot: { src: "/screens/clothing-confirm.webp", w: 1210, h: 470, alt: "Confirm and dispatch screen with one cash on delivery order and buttons to confirm or cancel" },
    },
    {
      kicker: "Sizes and stock",
      title: "Make every size and colour in one go",
      body: "Add a product once and create all its sizes and colours together. Each size has its own stock count, and the app tells you when a size is running low. A blank number means that size is always available.",
      points: ["Stock per size, with a warning when it runs low", "A stock board to see every size at once", "Size charts your customers can read before they order"],
      shot: { src: "/screens/clothing-sizes.webp", w: 1210, h: 460, alt: "Sizes and stock screen with three sample dresses, their sizes, stock and a running low note" },
    },
    {
      kicker: "Search and AI",
      title: "Be easier to find on Google and in AI answers",
      body: "Autobytee gives your store a simple score for how well Google and AI assistants like ChatGPT can understand it. It shows exactly what would change first, and you can undo it all with one press.",
      points: ["A score out of 100 with the red items first", "A Fix everything button for the simple fixes", "Nothing on the page costs extra or needs another account"],
      shot: { src: "/screens/clothing-search.webp", w: 760, h: 560, alt: "Search and AI screen with a score of 57 and a Fix everything button" },
    },
    {
      kicker: "Your numbers",
      title: "See how the business is doing",
      body: "A page with your numbers for this week or this month, next to the time before: who visited your website, who got in touch, and what came in. Nothing is guessed.",
      points: ["This week or this month, compared with the time before", "Visitors counted without following anyone", "Built from your own website, inbox, deals and bookings"],
      shot: { src: "/screens/clothing-results.webp", w: 1210, h: 550, alt: "How is my business doing screen with visitors and page views for the week" },
    },
  ],
  also: [
    { t: "Exchanges and returns", d: "Record an exchange or a return for an order and give store credit." },
    { t: "Prices, codes and profit", d: "Sale prices, discount codes, bundles and what each item earns you." },
    { t: "Collections and launches", d: "Group products into collections and prepare a launch." },
    { t: "Made-to-measure jobs", d: "Keep the measurements and the progress of every custom order." },
  ],
  shared: sharedTools,
  faqs: [
    { q: "Do I need a website or an online store already?", a: "No. A website and an online store come with your plan, and you can also keep the one you have and use Autobytee for orders and customers." },
    { q: "Does it work with cash on delivery?", a: "Yes. The Confirm and dispatch desk is made for it: you confirm with the customer, pack the parcel, and track the cash the courier owes you." },
    { q: "Does it book couriers or message customers by itself?", a: "Not yet. You call or open WhatsApp from the order yourself, and you hand the parcel to the courier you already use." },
    { q: "Is it hard to set up?", a: "No. You answer a few questions about your business and the app prepares the tools for a clothing brand. You do not need a technical person." },
    { q: "How much does it cost?", a: "Plans start at $99 a month. You can try it free for 7 days, without a card, with smaller limits during the trial." },
  ],
  other: { href: "/real-estate", label: "Running a real estate agency? See the page for real estate" },
  updated: U,
};

export const realEstate: Landing = {
  slug: "real-estate",
  title: "Lead, listing and viewing software for real estate agencies",
  description: "Autobytee keeps every enquiry, rates it hot or warm, shows which properties fit each buyer and tracks viewings and deals for real estate agencies. Free for 7 days, no card.",
  kicker: "For real estate",
  h1: "Never lose a buyer because nobody called back",
  intro: "Every enquiry in one place, rated hot or warm, with the properties that fit each buyer already listed. Viewings, deals and numbers on the same screens. No technical setup.",
  hero: { src: "/screens/re-leads.webp", w: 1039, h: 980, alt: "Leads screen with sample buyers rated hot or warm and their stage, such as visiting or offer made" },
  rows: [
    {
      kicker: "Leads",
      title: "Every enquiry in one list, rated hot or warm",
      body: "Enquiries from your website, the property portals, walk-ins, referrals and WhatsApp land in one list. Each one is rated hot, warm or cold and shows its stage, so you know who to call first.",
      points: ["Hot, warm or cold on every lead", "The stage of each buyer: new, visiting, offer made, won", "Hand a lead to an agent, or choose who handles it yourself"],
      shot: { src: "/screens/re-leads.webp", w: 1039, h: 980, alt: "List of sample leads with hot and warm ratings and stages" },
    },
    {
      kicker: "Matching",
      title: "See which homes fit each buyer",
      body: "Write down what a buyer wants: buy or rent, the kind of home, the highest budget, the areas and the number of bedrooms. The lead then lists the properties that fit. When you are ready, Write the message gives you the words to send.",
      points: ["Budget, area, kind of home and bedrooms on every lead", "A Properties that fit list that updates by itself", "You press Write the message, so nothing goes out without you"],
      shot: { src: "/screens/re-matches.webp", w: 993, h: 665, alt: "A lead's wish list with a Properties that fit list and a Write the message button" },
    },
    {
      kicker: "Properties",
      title: "Your listings, with price and status",
      body: "Keep every property for sale or rent with its price, size, area and status, so you can tell at a glance what is available and what is under offer.",
      points: ["Sale and rent prices, size and area", "Available and under offer at a glance", "The home a buyer asked about stays on their lead"],
      shot: { src: "/screens/re-properties.webp", w: 1142, h: 986, alt: "Properties list with sample homes, their prices, sizes, areas and availability" },
    },
    {
      kicker: "Viewings",
      title: "Every viewing on a calendar you can trust",
      body: "Book a viewing from a lead, and see all of them by day with the home and the buyer. Move one to a new time, cancel it, or send a reminder from the same row.",
      points: ["A list of viewings by day", "Move or cancel with a tap", "A past viewing with no outcome is flagged, so it is not forgotten"],
      shot: { src: "/screens/re-visits.webp", w: 1114, h: 1092, alt: "Viewings listed by day with the property, the buyer and buttons to send a reminder, move or cancel" },
    },
    {
      kicker: "Deals",
      title: "Follow an offer until the papers are signed",
      body: "Start a deal from a lead when an offer comes in. Each deal shows its stage, the price and a checklist of papers, so you can see what is still missing.",
      points: ["Offer, token received and the stages after", "A papers checklist on every deal", "Commission tracked for the deals you close"],
      shot: { src: "/screens/re-deals.webp", w: 1086, h: 317, alt: "Two sample deals, one at offer and one with token received, each with a papers checklist" },
    },
    {
      kicker: "Your numbers",
      title: "Know where your enquiries come from",
      body: "See how many enquiries came from your website, the portals, referrals, walk-ins and WhatsApp, which homes people ask about most, and what needs you today.",
      points: ["New enquiries, offers and closed deals for 7, 30 or 90 days", "Where enquiries come from", "The properties people ask about most"],
      shot: { src: "/screens/re-sources.webp", w: 1480, h: 240, alt: "A card showing where sample enquiries came from: website, WhatsApp, referral, walk-in and property portal" },
    },
  ],
  also: [
    { t: "Hand-over rules", d: "Give new leads to agents in turns or by area." },
    { t: "Commission on deals", d: "See the commission on every deal you close." },
    { t: "Autopilot steps", d: "Steps for the whole journey, from first enquiry to closing, each with its own switch and a by-hand way to do it." },
  ],
  shared: sharedTools,
  faqs: [
    { q: "Can it match homes to buyers?", a: "Yes. Each lead can hold what the buyer wants, and the lead lists the properties that fit. You press Write the message when you want to send them." },
    { q: "Does it send WhatsApp messages by itself?", a: "Not yet. You write and send messages yourself, and the app gives you the words and the list of homes." },
    { q: "Can I use it for sales and for rentals?", a: "Yes. A lead can be looking to buy or to rent, and a property can be for sale or for rent, in the currency you choose." },
    { q: "Can my agents use it too?", a: "Yes. You invite your team by email and choose what each person can see and do." },
    { q: "How much does it cost?", a: "Plans start at $99 a month. You can try it free for 7 days, without a card, with smaller limits during the trial." },
  ],
  other: { href: "/clothing", label: "Running a clothing brand? See the page for clothing brands" },
  updated: U,
};

export const landings = [clothing, realEstate];
