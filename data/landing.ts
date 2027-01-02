/**
 * Landing pages for one kind of business each (/clothing, /real-estate, /restaurants, /clinics,
 * /retail-shops, /salons-and-services, /schools).
 * People arrive here from a film or an email about their kind of business.
 * Rules (same as data/product.ts): plain words, only what a new business can
 * use today, so nothing here says posting, adverts, WhatsApp messages or
 * courier booking happen by themselves. The pictures are real screens of the
 * app with sample data (public/screens). No made-up customers or results.
 * No "not built yet" or "coming soon" notes: a part that is not ready is left out.
 * Sources: the screens themselves, and the step-by-step user guides per kind of business.
 */

/** `wide` marks a full-width screen with small text: it is shown large, and phones can swipe across it. */
export type LandingShot = { src: string; w: number; h: number; alt: string; wide?: boolean };

export type LandingRow = {
  kicker: string;
  title: string;
  body: string;
  points: string[];
  /** A real screen. A row without one is shown as a text card lower on the page. */
  shot?: LandingShot;
};

export type Landing = {
  slug: "clothing" | "real-estate" | "restaurants" | "clinics" | "retail-shops" | "salons-and-services" | "schools";
  /** Short name for headings, for example "restaurants". */
  plural: string;
  /** Page title (the site adds "| Autobytee"). */
  title: string;
  description: string;
  kicker: string;
  h1: string;
  intro: string;
  /** The first, big screen next to the headline: the screen of the first row. */
  hero: LandingShot;
  /** The first row is shown beside the headline; the page lists the rest below. */
  rows: LandingRow[];
  /** Short list of other tools made for this kind of business. */
  also: { t: string; d: string }[];
  /** The things every business gets, in the same words on both pages. */
  shared: { t: string; d: string; to: string }[];
  faqs: { q: string; a: string }[];
  /** The key the sign-up page uses for this kind of business (its "Kind of business" list). */
  signupKind?: string;
  updated: string;
};

const sharedTools = [
  { t: "One inbox", d: "Messages from your website form, your chat button and replies to your emails land in one list.", to: "inbox" },
  { t: "Emails, offers and follow-ups", d: "Send an offer by email to people who agreed to hear from you, and switch on ready follow-ups so nobody is forgotten.", to: "follow-ups-and-offers" },
  { t: "Plan your posts", d: "Plan your posts ahead and get a reminder on the day, with the caption and pictures ready to copy.", to: "posts" },
  { t: "Reviews", d: "Paste your review link once. Each customer is asked the same way, by email.", to: "reviews" },
  { t: "Bookings", d: "Let customers pick a service, a day and a time on a page of yours.", to: "bookings" },
  { t: "Be found on Google", d: "A check-up of your website in plain words, with what to fix next.", to: "get-found" },
];

const U = "2027-01-02";

export const clothing: Landing = {
  slug: "clothing",
  signupKind: "clothing",
  plural: "clothing brands",
  title: "Order, stock and customer software for clothing brands",
  description: "Autobytee gives a clothing brand one place for orders, sizes and stock, cash on delivery confirmations, exchanges and customer messages. Free for 7 days, no card.",
  kicker: "For clothing brands",
  h1: "Run your clothing brand from one place",
  intro: "Orders, sizes, stock, cash on delivery, exchanges and customer messages, all in one app made for clothing brands. You do not need a technical person to set it up.",
  hero: { src: "/screens/clothing-orders.webp", w: 1210, h: 760, wide: true, alt: "The Orders screen of Autobytee with a list of sample orders, their status and totals" },
  rows: [
    {
      kicker: "Orders",
      title: "Every order in one list",
      body: "Orders from your online store arrive in one list with the customer, what they bought, whether it is delivery or pickup, its status and the total. Open one to change its status, contact the customer or print it.",
      points: ["Tabs for New, Processing, Ready or shipped, Completed and Cancelled", "Search by order number, name or phone", "Delivery and pickup orders side by side"],
      shot: { src: "/screens/clothing-orders.webp", w: 1210, h: 760, wide: true, alt: "Orders list with tabs for new, processing, shipped and completed orders" },
    },
    {
      kicker: "Cash on delivery",
      title: "Confirm the order, pack it, get the cash",
      body: "A desk for cash on delivery orders: call the customer, press Customer confirmed, pack the parcel and hand it to the courier. A third tab keeps track of the cash the courier still owes you.",
      points: ["Call or open WhatsApp from the order with one tap", "Customer confirmed, Could not reach and Cancel order on every card", "A Cash from couriers tab so money is not lost in the gap"],
      shot: { src: "/screens/clothing-confirm.webp", w: 1210, h: 470, wide: true, alt: "Confirm and dispatch screen with one cash on delivery order and buttons to confirm or cancel" },
    },
    {
      kicker: "Sizes and stock",
      title: "Make every size and colour in one go",
      body: "Add a product once and create all its sizes and colours together. Each size has its own stock count, and the app tells you when a size is running low. A blank number means that size is always available.",
      points: ["Stock per size, with a warning when it runs low", "A stock board to see every size at once", "Size charts for your products"],
      shot: { src: "/screens/clothing-sizes.webp", w: 1210, h: 460, wide: true, alt: "Sizes and stock screen with three sample dresses, their sizes, stock and a running low note" },
    },
    {
      kicker: "Search and AI",
      title: "Help Google and AI assistants understand your store",
      body: "Autobytee gives your store a simple score for how well Google and AI assistants like ChatGPT can understand it. It lists what to fix in plain words. For the simple things, you see exactly what changes first, and you can undo it all with one press.",
      points: ["A score out of 100 with the red items first", "A Fix everything button for the simple fixes", "After the first check it runs by itself every week"],
      shot: { src: "/screens/clothing-search.webp", w: 1210, h: 585, wide: true, alt: "Search and AI screen with a sample score of 57, a list of things to fix and a Fix everything button" },
    },
    {
      kicker: "Your numbers",
      title: "See how the business is doing",
      body: "A page with your numbers for this week or this month, next to the time before: who visited your website and who got in touch. Nothing is guessed.",
      points: ["This week or this month, compared with the time before", "Visitors counted without following anyone", "Built from your own website, inbox, deals and bookings"],
      shot: { src: "/screens/clothing-results.webp", w: 1210, h: 550, wide: true, alt: "How is my business doing screen with visitors and page views for the week" },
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
    { q: "Do I need a website or an online store already?", a: "No. An online store with products, orders and order emails comes with your plan, on an autobytee.com address." },
    { q: "Does it work with cash on delivery?", a: "Yes. The Confirm and dispatch desk is made for it: you confirm with the customer, pack the parcel, and track the cash the courier owes you." },
    { q: "How do I reach a customer about an order?", a: "Call or open WhatsApp from the order with one tap, and hand the parcel to the courier you already use." },
    { q: "Which currency does it use?", a: "Yours. You choose your country and currency, and amounts show in it. The screens on this page show sample data." },
    { q: "Is it hard to set up?", a: "No. It is made for business owners, not technical people. You choose Clothing as your kind of business when you sign up." },
    { q: "How much does it cost?", a: "Plans start at $99 a month. You can try it free for 7 days, without a card, with smaller limits during the trial." },
  ],
  updated: U,
};

export const realEstate: Landing = {
  slug: "real-estate",
  signupKind: "real_estate",
  plural: "real estate agencies",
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
      body: "Keep every enquiry in one list, with where it came from: your website, a property portal, a walk-in, a referral or WhatsApp. Each one is rated hot, warm or cold and shows its stage, so you know who to call first.",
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
      title: "Every viewing, day by day",
      body: "Book a viewing from a lead, and see all of them by day with the home and the buyer. Move one to a new time or cancel it from the same row.",
      points: ["A list of viewings by day", "Move or cancel with a tap", "A past viewing with no outcome is flagged, so it is not forgotten"],
      shot: { src: "/screens/re-visits.webp", w: 1114, h: 1092, alt: "Viewings listed by day with the property, the buyer and buttons to move or cancel" },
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
      shot: { src: "/screens/re-sources.webp", w: 712, h: 227, alt: "A card showing where sample enquiries came from: website, WhatsApp, referral, walk-in and property portal" },
    },
  ],
  also: [
    { t: "Hand-over rules", d: "Give new leads to agents in turns or by area." },
    { t: "Commission on deals", d: "See the commission on every deal you close." },
    { t: "Property owners", d: "Keep the owners of the homes you list in the same place as the homes." },
    { t: "Projects and units", d: "A project with its units, and a unit held for a buyer." },
    { t: "Instalment plans and rentals", d: "An instalment plan with a statement for the buyer, and rental homes with their tenants." },
  ],
  shared: sharedTools,
  faqs: [
    { q: "Can it match homes to buyers?", a: "Yes. Each lead can hold what the buyer wants, and the lead lists the properties that fit. You press Write the message when you want to send them." },
    { q: "How do I message a buyer?", a: "Open the lead and press Write the message. The app gives you the words and the list of homes that fit, and you send it yourself." },
    { q: "Can I use it for sales and for rentals?", a: "Yes. A lead can be looking to buy or to rent, and a property can be for sale or for rent." },
    { q: "Which currency and units does it use?", a: "Yours. You choose your country and currency, and amounts show in it. The screens on this page show sample data." },
    { q: "Can my agents use it too?", a: "Yes. You invite your team by email and choose what each person can see and do." },
    { q: "How much does it cost?", a: "Plans start at $99 a month. You can try it free for 7 days, without a card, with smaller limits during the trial." },
  ],
  updated: U,
};

/**
 * The launch offer: 20% off the first month for the first 20 customers (owner's
 * decision). NOT published. Keep `show` false until the app can apply the
 * discount; then set it to true and every page shows the line under the button.
 */
/**
 * Sign-up link with the kind of business already chosen: the sign-up page reads
 * `?kind=` and ignores a value it does not know. Retail shops has no value on
 * purpose: the app has several shop kinds (grocery, electronics, ...), so the
 * owner picks their own on the form.
 */
export const signupKindInLink = true;
export const launchOffer = { show: false, line: "20% off your first month for the first 20 customers." };

export const restaurants: Landing = {
  slug: "restaurants",
  signupKind: "restaurant",
  plural: "restaurants",
  title: "Orders, kitchen, delivery and day close software for restaurants",
  description: "Autobytee gives a restaurant one place for the menu, phone and counter orders, the kitchen board, delivery riders and closing the day. Free for 7 days, no card.",
  kicker: "For restaurants",
  h1: "Take the order, run the kitchen, close the day",
  intro: "Your menu on your website, orders from the phone and the counter, a kitchen board, delivery and the cash riders hold, all in one app made for restaurants. You do not need a technical person.",
  hero: { src: "/screens/restaurant-menu.webp", w: 1400, h: 730, wide: true, alt: "Menu manager with sample dishes, their prices and a switch to show each one in the store" },
  rows: [
    { kicker: "Menu", title: "Your menu on your website in minutes", body: "Paste your dishes from Excel or Google Sheets and the menu is on your website. Your home page shows whether you are open, your delivery areas with the fee and smallest order, and every dish with an Add button.", points: ["Up to 200 dishes pasted at a time, each row checked before it is saved", "Sold out today, or hide a dish until you bring it back", "Sizes and extras on a dish"], shot: { src: "/screens/restaurant-menu.webp", w: 1400, h: 730, wide: true, alt: "Menu manager with sample dishes, their prices and a switch to show each one in the store" } },
    { kicker: "Orders", title: "Take an order by phone or at the counter", body: "Tap the dishes, add a note for the kitchen such as no onion, and choose where it came from and how it is served. For delivery, pick the area and the page shows the fee and the total to tell the caller.", points: ["Phone, WhatsApp, walk-in or a delivery app", "Pickup, dine-in or delivery", "A customer who ordered before is found by their phone number"], shot: { src: "/screens/restaurant-order.webp", w: 1100, h: 458, alt: "Take an order screen with a Find a dish box and sample dishes with prices to tap" } },
    { kicker: "Kitchen", title: "A board the kitchen can read at a glance", body: "Tickets sit under New, Accepted, Cooking and Ready. A red ticket marked LATE has waited too long. Kitchen staff see only this board, with no prices and no phone numbers.", points: ["One big button moves a ticket on", "Print a ticket on paper", "Close for now when you are too busy for website orders"] },
    { kicker: "Delivery", title: "Riders, and the cash they hold", body: "Send an order with a rider and mark it delivered. A page shows how much cash each rider still owes you, order by order, until you count it and press settled.", points: ["Delivery zones with a fee, a smallest order and minutes", "Each rider sees only their own deliveries", "A ready WhatsApp message for the customer that you send yourself"], shot: { src: "/screens/restaurant-delivery.webp", w: 1400, h: 381, wide: true, alt: "Delivery screen with a sample order to send with a rider and the cash a rider still holds" } },
    { kicker: "Close the day", title: "Count the till and close the day", body: "See the sales, the cancelled orders and the cash that should be in the till, with the cash still with riders taken off. Count it, write a note if it does not match, and close the day.", points: ["Closed days are kept and can be downloaded as a sheet", "Open orders must be finished or cancelled first", "Each branch closes its own day"] },
    { kicker: "Your numbers", title: "See what sells and what does not", body: "Sales by hour, day and channel, the average bill, how long the kitchen takes, cancellations with their reasons, your best and slowest dishes and your repeat customers.", points: ["Each cashier and each rider", "Branches side by side", "A figure that cannot be worked out says so. It is never guessed"], shot: { src: "/screens/restaurant-numbers.webp", w: 1400, h: 217, wide: true, alt: "Sample sales by channel (walk-in, phone, WhatsApp) and by hour of the day" } },
  ],
  also: [
    { t: "Tables and reservations", d: "Book tables, seat guests and never book a table twice for the same time." },
    { t: "Combos and deals", d: "A deal price for a set of dishes, and a special of the day that ends by itself." },
    { t: "Food cost and stock", d: "Ingredients, recipes, what a dish costs you and a low-stock list by supplier." },
    { t: "Branches and staff", d: "Each branch has its own orders, kitchen and day close, and each person sees only theirs." },
  ],
  shared: sharedTools,
  faqs: [
    { q: "Can customers order from my website?", a: "Yes. Your website's home page is your menu, and customers add dishes to an order. Cash, bank transfer and pay on delivery work." },
    { q: "Can I message customers from it?", a: "Yes. Each step gives you a ready message, for example for a delivery, and you press send yourself." },
    { q: "Can I use it for more than one branch?", a: "Yes. Each branch has its own orders, kitchen and day close, and you see the branches side by side." },
    { q: "Do I need a printer?", a: "No. You can print tickets and receipts from your browser." },
    { q: "How much does it cost?", a: "Plans start at $99 a month. You can try it free for 7 days, without a card, with smaller limits during the trial." },
  ],
  updated: U,
};

export const clinics: Landing = {
  slug: "clinics",
  signupKind: "clinic",
  plural: "clinics",
  title: "Appointments, queue and fees software for clinics",
  description: "Autobytee gives a clinic one place for doctors and their hours, appointments, the queue, fees and receipts, and reminders. Free for 7 days, no card.",
  kicker: "For clinics",
  h1: "Appointments, the queue and fees, from one front desk",
  intro: "Doctors and their hours, appointments and a walk-in queue, fees with receipts, and reminders for tomorrow's patients. It runs the business side of your clinic.",
  hero: { src: "/screens/clinic-queue.webp", w: 1400, h: 680, wide: true, alt: "A sample doctor's queue with patients waiting and booked, and Send in and Arrived buttons" },
  rows: [
    { kicker: "Appointments and queue", title: "Book a time. Run the queue.", body: "Choose the doctor, the day and a free time. Times already taken are not shown, so two people never get the same time. A patient who walks in joins the queue for that doctor.", points: ["How many are waiting and about how long", "Arrived, Send in and Finished on one big button", "Ask a patient to come back on a day you pick"], shot: { src: "/screens/clinic-queue.webp", w: 1400, h: 680, wide: true, alt: "A sample doctor's queue with patients waiting and booked, and Send in and Arrived buttons" } },
    { kicker: "Doctors and hours", title: "Every doctor, with sessions and days off", body: "Add each doctor with their speciality, fee and minutes for each patient, then their weekly sessions and leave days. Patients can only be booked inside a session, never on a leave day.", points: ["A doctor who sits mornings and evenings gets two sessions", "A doctor with a login sees only their own list, with no phone numbers", "Show chosen doctors on your website"], shot: { src: "/screens/clinic-doctors.webp", w: 1400, h: 540, wide: true, alt: "Three sample doctors with speciality, fee, minutes for each patient and weekly sessions" } },
    { kicker: "Fees and cash", title: "Take the fee, give a receipt, close the drawer", body: "Finished visits that are not paid yet wait in a list. Press Received, print the receipt, and at the end of the day count the drawer and close it.", points: ["Cash, bank or other", "A refund needs a reason and can never be more than was paid", "The receipt never shows the reason for the visit"] },
    { kicker: "Reminders", title: "A ready message for tomorrow's patients", body: "Tomorrow's patients who agreed to be contacted each get a ready message with the time and the doctor. It never says why they are coming. You open WhatsApp, send it from the clinic's phone and press I sent it.", points: ["Patients asked to come back are listed", "So are those who did not come in the last 7 days", "You send each message yourself from the clinic's phone"], shot: { src: "/screens/clinic-reminders.webp", w: 1400, h: 782, wide: true, alt: "Tomorrow's sample appointments, each with a ready reminder and an Open WhatsApp with this message button" } },
    { kicker: "Patients", title: "Names and phones, kept carefully", body: "Search by name or phone and see a patient's finished visits and total fees. Every time a record is opened, it is written down with who and when. Only the owner can download all patients or erase one.", points: ["A staff note for things like prefers evenings", "Consent recorded for each patient"] },
    { kicker: "Your numbers", title: "See how the clinic is doing", body: "Patients seen, how many did not come, fees after refunds, new and returning patients, average waiting, each doctor, your busiest hours and where bookings came from, for 7, 30 or 90 days.", points: ["Fees still unpaid", "Download the numbers as a sheet", "A figure that cannot be worked out says so. It is never guessed"], shot: { src: "/screens/clinic-numbers.webp", w: 1400, h: 500, wide: true, alt: "Sample clinic numbers: patients seen, did not come, fees recorded, average waiting, each doctor and busiest hours" } },
  ],
  also: [
    { t: "Online booking", d: "Off until you switch it on. Patients pick a doctor, a day and a free time. The page asks nothing about health." },
    { t: "Roles", d: "Reception, doctors and the owner each see only what they need." },
    { t: "Your clinic website", d: "Your website lists each doctor with speciality, fee and hours, and a button to book." },
  ],
  shared: sharedTools,
  faqs: [
    { q: "What does it keep about my patients?", a: "The business side: doctors, bookings, the queue, names, phones, fees and cash. Every time a patient record is opened, it is written down with who and when." },
    { q: "Can patients book online?", a: "Yes, when you switch it on. To change or cancel, the patient phones you." },
    { q: "How do reminders work?", a: "Tomorrow's patients who agreed to be contacted each have a ready message with the time and the doctor. You send it from the clinic's phone." },
    { q: "How much does it cost?", a: "Plans start at $99 a month. You can try it free for 7 days, without a card, with smaller limits during the trial." },
  ],
  updated: U,
};

export const retailShops: Landing = {
  slug: "retail-shops",
  plural: "shops",
  title: "Stock, counter sales and customer credit software for shops",
  description: "Autobytee gives a shop one place for products and stock, counter sales, the customer credit book, suppliers and closing the till. Free for 7 days, no card.",
  kicker: "For retail shops",
  h1: "Keep your stock honest and your counter fast",
  intro: "Products and stock counts, sales at the counter, a customer credit book, suppliers and closing the till. Made for a shop, and it works on a phone.",
  hero: { src: "/screens/retail-stock.webp", w: 1400, h: 807, wide: true, alt: "Sample products with barcode, price, cost, what you keep, the count and Fix the count and History buttons" },
  rows: [
    { kicker: "Products and stock", title: "Counts you can trust", body: "Paste many products at once from a sheet with name, price, cost, stock, barcode, unit and a low-stock mark. After counting a shelf, fix the count with a reason. Every change is kept in History, and stock can never go below zero.", points: ["Up to 300 products pasted at a time, checked before saving", "A low-stock list of what is down to its mark", "A barcode belongs to one product only"], shot: { src: "/screens/retail-stock.webp", w: 1400, h: 807, wide: true, alt: "Sample products with barcode, price, cost, what you keep, the count and Fix the count and History buttons" } },
    { kicker: "Sell at the counter", title: "Ring up a sale in seconds", body: "Find a product by name or scan its barcode, use plus and minus for how many, and choose Cash, Bank transfer or On credit. For cash the page shows the change to give back.", points: ["A receipt to print, or a message to copy for WhatsApp", "Cancel a wrong sale with a reason and the goods go back on the shelf", "A barcode scanner that types works"] },
    { kicker: "Customer credit", title: "A credit book for the customers who pay later", body: "Add a customer with a name and phone and set their credit limit. A sale that would pass the limit is refused. When they pay, press Take the payment. Every sale and payment is a line in the book with a running balance.", points: ["Only the owner sets a limit or writes off a debt", "A ready reminder you send yourself", "Download who owes"], shot: { src: "/screens/retail-credit.webp", w: 1100, h: 1268, alt: "Customer credit book with sample customers, their limits and what each one owes" } },
    { kicker: "Suppliers and buying", title: "What you owe, and what to reorder", body: "When stock arrives, choose the supplier, the products, how many came and the cost of each. Counts go up, the latest cost is remembered and what you still owe is on the supplier's book.", points: ["Pay a supplier in parts, never more than you owe", "What to reorder, grouped by supplier, with a ready message"] },
    { kicker: "Close your till", title: "Know that the cash is right", body: "Each cashier closes their own till: the page shows the cash that should be in the drawer, you type what you counted, and write why if it differs.", points: ["The owner sees every cashier's till", "A discount needs a reason, and the receipt shows only the amount"] },
    { kicker: "Your numbers", title: "Sales, profit and what sits on the shelf", body: "Sales, what you kept, what the shelf is worth, what customers owe you and what you owe suppliers, plus your best sellers and the products that are in stock but not selling.", points: ["Products with no cost are named and left out, never guessed", "A cashier never sees cost"], shot: { src: "/screens/retail-numbers.webp", w: 1400, h: 286, wide: true, alt: "Sample best sellers and products that are in stock but not selling" } },
  ],
  also: [
    { t: "Roles", d: "A cashier sells and uses the credit book. A stock keeper manages products and buying. Only the owner sees cost, margin and numbers." },
    { t: "Discounts", d: "The owner, or a role the owner allows, gives a discount with a short reason." },
  ],
  shared: sharedTools,
  faqs: [
    { q: "Can I print receipts?", a: "Yes. Every sale has a receipt to print, or a message to copy and send on WhatsApp." },
    { q: "Can I use a barcode scanner?", a: "Yes. A scanner that types works." },
    { q: "Can customers buy on credit?", a: "Yes. You set each customer's limit, and the book keeps every sale and payment." },
    { q: "Is it hard to move my products in?", a: "No. Paste them from Excel or Google Sheets, press Check, and save the good lines." },
    { q: "How much does it cost?", a: "Plans start at $99 a month. You can try it free for 7 days, without a card, with smaller limits during the trial." },
  ],
  updated: U,
};

export const salonsAndServices: Landing = {
  slug: "salons-and-services",
  signupKind: "salon",
  plural: "salons and service businesses",
  title: "Bookings, quotes and jobs software for salons and service businesses",
  description: "Autobytee gives salons, repair shops, studios, agencies, cleaners and tutors one place for bookings, quotes, jobs and payments. Free for 7 days, no card.",
  kicker: "For salons and services",
  h1: "Book the time, send the quote, get paid",
  intro: "For salons, repair shops, studios, agencies, cleaners and tutors: bookings that never double-book a person, quotes that turn into jobs, and payments with a receipt.",
  hero: { src: "/screens/services-quotes.webp", w: 1100, h: 1142, alt: "A list of sample quotes, accepted, declined and draft, with Send on WhatsApp, Print and Client said yes" },
  rows: [
    { kicker: "Quotes", title: "A quote in a minute", body: "Choose the client, type what the quote is for and each line with item, how many and price. It gets a number like Q-0001. Send on WhatsApp opens a ready message, and Print opens a page to print.", points: ["A valid-until day, so an old quote cannot be accepted", "Client said yes turns it into a job, once"], shot: { src: "/screens/services-quotes.webp", w: 1100, h: 1142, alt: "A list of sample quotes, accepted, declined and draft, with Send on WhatsApp, Print and Client said yes" } },
    { kicker: "Services and people", title: "What you sell, and who does it", body: "Add each service with its price and how many minutes it takes, then your people. A person is never booked twice at the same time.", points: ["Working hours for each person", "A services list with price and time on your website"] },
    { kicker: "Bookings", title: "Choose the service, the person, the time", body: "Type the client's name and phone (a client is found again by phone number) and press Book it. If that person is busy, the page tells you and you choose another time. Press Done when they come, or Did not come.", points: ["Take the payment in parts, never more than the price", "A ready WhatsApp reminder that you send yourself"] },
    { kicker: "Jobs and money", title: "Run the job and take the money", body: "A board shows open jobs, late jobs and what is still due from clients. Move a job along its stages, add small tasks and tick them off, and take payments with a receipt.", points: ["Filter by Late, New, In progress, Waiting on the client or Done", "Only the owner gives money back, and it needs a reason"], shot: { src: "/screens/services-jobs.webp", w: 1400, h: 119, wide: true, alt: "Three tiles: open jobs, late jobs and the amount still due from clients, with sample numbers" } },
    { kicker: "Online booking", title: "Let clients book on your website", body: "When you switch it on, your website gets a booking page. The client picks the service, a person or anyone free, a day and a free time, and leaves a name and phone.", points: ["Off until you say", "Website bookings are marked in your bookings list"] },
    { kicker: "Your numbers", title: "See how the business is doing", body: "Money received, what clients still owe, bookings held and missed, how many quotes you win, open and late jobs, your best services and what each person brought in.", points: ["Download the numbers as a sheet", "A figure that cannot be worked out says so. It is never guessed"], shot: { src: "/screens/services-numbers.webp", w: 1400, h: 286, wide: true, alt: "Sample numbers: money received, what clients still owe, bookings held, quotes won and open jobs" } },
  ],
  also: [
    { t: "Roles", d: "Front desk handles bookings, quotes and clients. A team member handles jobs and their payments. Numbers stay with the owner." },
    { t: "Client consent", d: "A client is only messaged if they agreed, and a box on the booking records it." },
  ],
  shared: sharedTools,
  faqs: [
    { q: "Who is it for?", a: "Salons, repair shops, studios, agencies, cleaners and tutors: any business that books a time or quotes a job." },
    { q: "How do reminders and quotes reach clients?", a: "Every reminder and quote message is a ready text. You open WhatsApp and send it yourself." },
    { q: "Can clients book and cancel online?", a: "Clients can book online when you switch it on. To change or cancel, they phone you." },
    { q: "Can I give clients a receipt?", a: "Yes. Every payment has a receipt to print, and every quote can be printed or sent on WhatsApp." },
    { q: "How much does it cost?", a: "Plans start at $99 a month. You can try it free for 7 days, without a card, with smaller limits during the trial." },
  ],
  updated: U,
};

export const schools: Landing = {
  slug: "schools",
  signupKind: "school",
  plural: "schools",
  title: "Admissions, students and fees software for schools and academies",
  description: "Autobytee gives schools, academies, tutoring and coaching centres one place for admission enquiries, students and parents, monthly fees and late-fee reminders. Free for 7 days, no card.",
  kicker: "For schools",
  h1: "Admissions, students and fees in one place",
  intro: "For schools, academies, tutoring and coaching centres: admission enquiries from your website, students and parents, the month's fees made in one press, and a list of who is late.",
  hero: { src: "/screens/school-admissions.webp", w: 1100, h: 631, alt: "Admission enquiries by stage, one from the website with Visit booked, Test booked, Offer a seat and Enrol buttons" },
  rows: [
    { kicker: "Admissions", title: "Follow every enquiry to a seat", body: "Enquiries from your website arrive with a follow-up set for the next day. Move each one along: Visit booked, Test booked, Offer a seat. Press Enrol and choose the class. A full class refuses, so seats are never over-sold.", points: ["Website enquiries arrive with a follow-up set for the next day", "A full class refuses, so seats are never over-sold", "Not joining asks for a reason, which feeds your numbers"], shot: { src: "/screens/school-admissions.webp", w: 1100, h: 631, alt: "Admission enquiries by stage, one from the website with Visit booked, Test booked, Offer a seat and Enrol buttons" } },
    { kicker: "Classes and programmes", title: "Your classes, with fees and seats", body: "Type the class name, the level, the timing, the monthly fee and the seats. The list shows students and seats left in each class, and your website shows your classes with the monthly fee.", points: ["Leave seats empty for no limit", "Switch a class off to hide it from new admissions"], shot: { src: "/screens/school-classes.webp", w: 1100, h: 1083, alt: "Sample classes with level, timing, monthly fee, students and seats left" } },
    { kicker: "Students and parents", title: "One parent, all their children", body: "Search by child, parent or phone. Brothers and sisters with the same parent phone share one parent. Open a student to see the parent, the siblings and the fee history. Only the least is kept about a child, and nothing about a child is shown on your website.", points: ["Child is leaving, with a reason", "Download the student list (owner only)"] },
    { kicker: "Fees", title: "Make the month's fees in one press", body: "Choose the month and press Make this month's fees. Every current student gets one fee, due on the 10th. Pressing it twice never bills anyone twice. The top shows billed, collected, still due and late.", points: ["Take a payment, or a part payment, and print the receipt", "The owner can waive a fee or give money back, with a reason"], shot: { src: "/screens/school-fees.webp", w: 1400, h: 537, wide: true, alt: "A month's sample fees, each with what is paid and due, and Take payment and Waive buttons" } },
    { kicker: "Late fees", title: "Who is late, and a reminder for each parent", body: "Late fees are grouped by parent, with how long they are late and a ready reminder. You send it yourself. Download the month's fees for everyone as a sheet.", points: ["Download the month's fees for everyone as a sheet", "Each parent gets one ready reminder to send"], shot: { src: "/screens/school-late.webp", w: 1400, h: 293, wide: true, alt: "Sample seats by class and the parents who owe the most" } },
    { kicker: "Your numbers", title: "Seats, fees and admissions", body: "Students and seats by class, what was billed, collected and still due for each class this month, and your admissions: how many came from the website, how many joined, and why families did not join.", points: ["Late fees in total, and who owes the most", "A figure that cannot be worked out says so. It is never shown as zero"], shot: { src: "/screens/school-numbers.webp", w: 1400, h: 278, wide: true, alt: "Sample school numbers: students, enquiries, joined from enquiries, fees billed, collected and late fees" } },
  ],
  also: [
    { t: "Announcements", d: "Write a message once and choose the whole school or one class. Each family has a ready message, and you tick it as sent." },
    { t: "Roles", d: "An admissions officer handles admissions and students. A fee clerk handles fees only. The owner sees everything." },
  ],
  shared: sharedTools,
  faqs: [
    { q: "What does it cover?", a: "Admission enquiries, classes and seats, students and parents, monthly fees and late fees, announcements, and your numbers." },
    { q: "How do parents pay?", a: "You take the payment in cash, by bank transfer or another way, and print the receipt." },
    { q: "How do I message parents?", a: "Every message is a ready text that you send on WhatsApp. A parent is only shown as messageable if they agreed." },
    { q: "Is it only for schools?", a: "It also suits academies, tutoring and coaching centres: anywhere that has classes, students and monthly fees." },
    { q: "How much does it cost?", a: "Plans start at $99 a month. You can try it free for 7 days, without a card, with smaller limits during the trial." },
  ],
  updated: U,
};

export const landings = [clothing, realEstate, restaurants, clinics, retailShops, salonsAndServices, schools];
