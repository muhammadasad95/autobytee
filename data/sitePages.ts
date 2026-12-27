/**
 * The product's feature pages (/features/...) and business pages (/for/...).
 * One entry is one page. Every sentence comes from what the Autobytee app does
 * (its own help pages and code) or from the owner. Parts that are not open to
 * customers yet say "not open yet" in plain words, with no label or chip.
 * Rules: plain words, no promised sales, rankings or results, no invented
 * numbers, customers or logos.
 */
import type { ViewId } from "@/components/product/AppWindow";

export type Faq = { q: string; a: string };
export type Step = { t: string; d: string };
export type Good = { t: string; d: string; icon: "globe" | "posts" | "ads" | "mail" | "inbox" | "whatsapp" | "calendar" | "deals" | "wand" };

export type SitePage = {
  group: "features" | "for";
  slug: string;
  /** Short name used in menus and links. */
  name: string;
  /** Page title (the site adds "| Autobytee"). */
  title: string;
  /** Search description. */
  description: string;
  /** The one question people type. It is the main heading's subject. */
  question: string;
  h1: string;
  /** Two sentences that answer the question directly. */
  answer: string;
  /** Optional plain line when the part is not open yet. */
  notOpen?: boolean;
  steps: Step[];
  good: Good[];
  /** Picture: a real screen of the app, or a drawn sample card. */
  view?: ViewId;
  sample?: { title: string; lines: string[]; note: string };
  faqs: Faq[];
  related: string[];
  updated: string;
};

const U = "2026-12-27";
export const NOT_OPEN = "This part is not open yet. Join the waitlist and we will tell you when it opens and which parts are ready on day one.";

export const featurePages: SitePage[] = [
  {
    group: "features", slug: "inbox", name: "One inbox", updated: U,
    title: "One inbox for customer messages",
    description: "Autobytee puts every message from your website form, chat button and email replies in one inbox, so nobody who writes to your business is forgotten.",
    question: "How do I keep all my customer messages in one place?",
    h1: "One inbox for everyone who writes to your business",
    answer: "Autobytee gives you one inbox for everyone who writes to your business: your website form, your chat button and replies to the emails you send. Nobody is forgotten, and you answer from one list on your phone.",
    view: "inbox",
    steps: [
      { t: "Someone writes to you", d: "They fill in a form on your website, tap your chat button, or reply to an email you sent from Autobytee." },
      { t: "It lands in your inbox", d: "Each person is one conversation. Buttons for Open, Unread, Mine, Unassigned and Done show how many are waiting, and search finds a name, a number or a word." },
      { t: "You answer", d: "Choose how to reply, write your answer or start from a quick reply, and press Send. Give a conversation to a teammate with Assign to." },
    ],
    good: [
      { t: "Quick replies", d: "Ready answers you edit once and use again. Write {{name}} and it becomes the person's first name.", icon: "mail" },
      { t: "Every enquiry is a card", d: "A new enquiry also becomes a card on your deals board, so you can follow it until it is won or lost.", icon: "deals" },
      { t: "Share the work", d: "Give a conversation to a teammate with Assign to. They find it under Mine.", icon: "inbox" },
      { t: "No surprise charges", d: "When a limit is reached, sending pauses and you see a plain message.", icon: "whatsapp" },
    ],
    faqs: [
      { q: "What messages come into the inbox?", a: "People who fill in a form on your website, people who use the chat button, and people who reply to an email you sent from Autobytee. WhatsApp joins when you connect your own number." },
      { q: "Do I need to be technical to set it up?", a: "No. You connect your website with one line, or use a form page or booking page that Autobytee gives you, and the messages arrive by themselves." },
      { q: "Can my team share the inbox?", a: "Yes. You invite people by email, choose what each one may see and do, and give conversations to each other with Assign to." },
      { q: "Does it replace my email?", a: "No. It keeps the conversations with your customers together. You keep your own email account for everything else." },
    ],
    related: ["bookings", "follow-ups-and-offers", "reviews"],
  },
  {
    group: "features", slug: "bookings", name: "Bookings", updated: U,
    title: "Online bookings for your business",
    description: "Let customers pick a service, a day and a time on a page of yours. You see everyone who is coming in a simple calendar.",
    question: "How can customers book a time with my business online?",
    h1: "Let customers book a time themselves",
    answer: "Autobytee gives you a booking page with its own link. Customers pick a service, a day and a time, and you see everyone who is coming in a simple calendar.",
    view: "bookings",
    steps: [
      { t: "Add your services and hours", d: "Name each service and how long it takes. Pick the days you work. Add a break if you take one." },
      { t: "Share your link", d: "Send it by WhatsApp, put it in your Instagram profile, or add a Book now button to your website." },
      { t: "See your day", d: "Every booking appears in a Day or Week calendar. Mark it done, mark a no-show, move it or cancel it." },
    ],
    good: [
      { t: "Confirmation page", d: "Customers get Add to calendar and a link to change or cancel.", icon: "calendar" },
      { t: "Your rules", d: "Set a break between bookings, how far ahead people can book and the shortest notice.", icon: "calendar" },
      { t: "Time off", d: "Block time keeps a break, a holiday or a day off free. Nobody can double-book.", icon: "calendar" },
      { t: "Also in your inbox", d: "A booking made online appears in your inbox and in that person's card.", icon: "inbox" },
    ],
    faqs: [
      { q: "Do customers need an account?", a: "No. They choose a service, a day and a time, type a name and a phone number or an email, and they are booked." },
      { q: "Can I add a booking for someone who phoned me?", a: "Yes. Add booking lets you pick the service, the day and a free time, then a name and a phone or an email." },
      { q: "Which time zone do customers see?", a: "Times are shown in your business time zone." },
      { q: "Are reminders sent?", a: "Yes, by email: 24 hours before, 2 hours before, or off, as you choose. Customers who give an email also get a short email when you cancel. WhatsApp reminders are not open yet." },
    ],
    related: ["inbox", "follow-ups-and-offers", "reviews"],
  },
  {
    group: "features", slug: "get-found", name: "Be found on Google", updated: U,
    title: "Set up your website to be found by Google and AI assistants",
    description: "A check-up of your website in plain words: security, titles, descriptions, phone layout, sitemap and picture descriptions, with what to fix next.",
    question: "Is my website set up so Google and AI assistants can find it?",
    h1: "Set up to be found by Google and AI assistants",
    answer: "Autobytee checks your website in plain words and shows what is missing: security, page titles and descriptions, how it looks on a phone, a sitemap and picture descriptions. Nobody can promise first place on Google, so we show you what to fix next.",
    sample: {
      title: "Website check-up (a made-up example)",
      lines: ["Your site uses a secure address", "Two pages have no description", "Pictures on the Menu page have no description", "The sitemap is found"],
      note: "A drawn example, not a real result.",
    },
    steps: [
      { t: "Connect your website", d: "You paste one line into your own website, or use the website Autobytee gives you." },
      { t: "Read the check-up", d: "The page lists what is fine and what is missing, in words a shop owner understands." },
      { t: "Fix the next thing", d: "Each line says what to change. Fix them one at a time." },
    ],
    good: [
      { t: "Plain words", d: "Each line says what is missing and what to change, not a score you cannot read.", icon: "globe" },
      { t: "More for an online store", d: "A score from 0 to 100, a to-do list, an automatic sitemap, product data for Google and a guide file for AI assistants, with a switch to turn AI reading off.", icon: "globe" },
      { t: "Counts visits", d: "With the one line on your website, Autobytee also counts visits that came from search and from AI assistants.", icon: "deals" },
      { t: "SEO and GEO", d: "SEO means helping Google find your pages. GEO means making your site easy for AI assistants to read.", icon: "wand" },
    ],
    faqs: [
      { q: "Will this put my website first on Google?", a: "No. Nobody can promise first place or a number of visitors. The check-up shows what is missing so your site is easy for Google and AI assistants to understand." },
      { q: "Does it work with a website I already have?", a: "Yes. Paste the one line into your website, whether it is WordPress, Shopify, Wix or built by a developer." },
      { q: "Does it track my position on Google?", a: "No. Autobytee does not track positions. It checks how your site is set up and counts visits." },
      { q: "What is GEO?", a: "It means making your site easy for AI assistants such as ChatGPT to read. Autobytee gives an online store a guide file for them, and you can switch it off." },
    ],
    related: ["google-profile", "posts", "reviews"],
  },
  {
    group: "features", slug: "follow-ups-and-offers", name: "Emails, offers and follow-ups", updated: U,
    title: "Send offers and automatic follow-ups to your customers",
    description: "Send an offer by email to people who agreed to hear from you, and switch on ready follow-ups so nobody is forgotten.",
    question: "How do I send offers and follow-ups to my customers?",
    h1: "Offers and follow-ups for the people who already know you",
    answer: "Autobytee lets you email an offer to the people who agreed to hear from you, and switch on follow-ups that go out by themselves. Each follow-up is a ready card with a switch, and everything starts off.",
    steps: [
      { t: "Pick who", d: "Choose a group. You see exactly how many people are in it. Anyone who unsubscribed is left out automatically." },
      { t: "Pick the message", d: "Start from a ready offer, announcement, thank-you or follow-up, change any word and watch the preview." },
      { t: "Check and send", d: "Send yourself a test first. You see how many people it will go to and how many emails you can still send today." },
    ],
    good: [
      { t: "Four ready follow-ups", d: "Thank new enquiries, remind you about waiting enquiries, check in again, ask for a review.", icon: "mail" },
      { t: "Kind to people", d: "One message per person per day, and quiet hours you set. One switch, Pause all, stops everything.", icon: "inbox" },
      { t: "Forms and offer pages", d: "One link or a QR code for an enquiry, a quote request or an offer. People who send them appear in your inbox.", icon: "deals" },
      { t: "WhatsApp offers", d: "For people who agreed, from your own WhatsApp number. Meta charges its own fees.", icon: "whatsapp" },
    ],
    faqs: [
      { q: "Who can I send offers to?", a: "Only people who agreed: people who ticked the box on your form and people who signed up to your newsletter. Imported contacts are never signed up by the import." },
      { q: "Can I bring my customer list?", a: "Yes. Import a CSV file of up to 5,000 people at a time. You see what will happen before anything is saved." },
      { q: "Will follow-ups go to people who did not ask?", a: "No. Only people who agreed to hear from you get a message, and each follow-up runs once for each person and moment." },
      { q: "What if I reach my email limit?", a: "Sending pauses with a plain message, and you are never charged extra. Plans list how many emails you can send each month." },
    ],
    related: ["inbox", "reviews", "bookings"],
  },
  {
    group: "features", slug: "reviews", name: "Reviews", updated: U,
    title: "Ask customers for reviews the fair way",
    description: "Paste your review link once. Autobytee asks each customer the same way, by email, and keeps the reviews you receive.",
    question: "How do I get more Google reviews for my business?",
    h1: "Ask every customer for a review, the same way",
    answer: "Paste the link where people can write a review for you, then switch on the automatic ask. A day or three after you mark someone as a customer, they get one friendly email with your link.",
    steps: [
      { t: "Paste your review link", d: "Find it in Google by searching for your business and pressing Get more reviews. Press Open my link to test it." },
      { t: "Switch on the ask", d: "After you mark someone as a customer, they get one email with your link. Or ask one customer yourself." },
      { t: "Keep your reviews", d: "Add the reviews you receive exactly as written. Show one on your website only after the customer agreed." },
    ],
    good: [
      { t: "The same ask for everyone", d: "There is no way to ask only the happy customers, and there will not be.", icon: "mail" },
      { t: "Not too often", d: "Nobody is asked more than once in 30 days.", icon: "calendar" },
      { t: "Privacy on your website", d: "Only a first name and the first letter of the last name, the stars, the words and where it came from.", icon: "globe" },
      { t: "Honest by design", d: "We never buy, invent, hide or filter reviews.", icon: "deals" },
    ],
    faqs: [
      { q: "Can I ask only my happy customers?", a: "No. Asking only the happy ones is not fair to your customers or to the people who read the reviews. Everyone gets the same message." },
      { q: "Can I show a review on my website?", a: "Yes, after the customer agrees. Take away their OK or delete the review and it disappears from your site." },
      { q: "How are review requests sent?", a: "By email, with your own link." },
      { q: "Does this work for a Google review?", a: "Any link where people can write a review for you works, and a Google review link is the usual choice." },
    ],
    related: ["follow-ups-and-offers", "google-profile", "inbox"],
  },
  {
    group: "features", slug: "posts", name: "Posts", updated: U,
    title: "Plan Facebook and Instagram posts ahead",
    description: "Plan your posts ahead and get a reminder on the day with the caption and pictures ready to copy.",
    question: "How can I plan my Facebook and Instagram posts ahead?",
    h1: "Plan your posts ahead, then post in a minute",
    answer: "Autobytee helps you plan what to post and when. On the day, the post waits at the top of your list with the caption and pictures ready to copy.",
    view: "posts",
    steps: [
      { t: "Plan a post", d: "Add pictures, write the caption, tick where it will go and choose the date and time in your business time zone." },
      { t: "Get the reminder", d: "On the day it appears under Ready to post today and stays there until you mark it." },
      { t: "Post it", d: "Copy the caption, download the pictures, post on Facebook or Instagram, and mark it as posted." },
    ],
    good: [
      { t: "Drafts", d: "Save a draft and finish later.", icon: "posts" },
      { t: "Pictures ready", d: "Download the pictures with one press and post them yourself.", icon: "posts" },
      { t: "Your time zone", d: "The reminder follows your business time zone, not your phone's.", icon: "calendar" },
      { t: "Labels, nothing sent", d: "Tick Facebook, Instagram, WhatsApp status or Other so you remember where it goes. Autobytee sends nothing.", icon: "whatsapp" },
    ],
    faqs: [
      { q: "Does Autobytee post for me?", a: "Not yet. It plans your posts and reminds you with everything ready to copy. " },
      { q: "Can I plan posts for WhatsApp status too?", a: "You can tick WhatsApp status as a label so you remember where it goes. Nothing is sent." },
      { q: "Which time zone is used?", a: "Your business time zone, even if your phone shows another." },
    ],
    notOpen: true,
    related: ["ads", "ai-studio", "get-found"],
  },
  {
    group: "features", slug: "ads", name: "Ads", updated: U,
    title: "Facebook and Instagram ads with a limit you set",
    description: "Make an ad in a few steps. You always see the most it can cost, and it is made paused until the owner starts it.",
    question: "How can I run Facebook and Instagram ads with a daily limit?",
    h1: "Make an ad, see the most it can cost, then decide",
    answer: "Autobytee helps you make a Facebook and Instagram ad in a few steps. You see the most it can ever cost before anything runs, and it is made paused until the owner starts it. We cannot promise sales or any ad result.",
    view: "ads",
    notOpen: true,
    steps: [
      { t: "Pick what you want", d: "More WhatsApp messages, more enquiries on your website, or more visitors." },
      { t: "Check the money", d: "A daily amount and 7 days are filled in. A plain line shows the most it can ever cost." },
      { t: "Make it, then start it", d: "The ad is made paused. Only the business owner can start it, with a two-step code and by typing the most it can cost." },
    ],
    good: [
      { t: "You set the limit", d: "A plain line shows the most it can ever cost before anything runs.", icon: "ads" },
      { t: "Paid to Meta", d: "Meta charges for ads to your own account with Meta. Autobytee adds nothing and takes no share.", icon: "whatsapp" },
      { t: "Words ready", d: "Headline, text and picture are already written, and you can change any of it.", icon: "posts" },
      { t: "Stop any time", d: "Pause or finish a campaign with one press.", icon: "ads" },
    ],
    faqs: [
      { q: "Will the ads get me sales?", a: "We cannot promise that, and nobody honest can. What we promise is control: you set the amount, you see the most it can cost, and nothing is shown until you press go." },
      { q: "Who pays for the ads?", a: "You pay Meta directly, through your own account with them." },
      { q: "Can an ad start by itself?", a: "No. It is always made paused, and only the owner can start it." },
    ],
    related: ["posts", "ai-studio", "get-found"],
  },
  {
    group: "features", slug: "ai-studio", name: "AI studio", updated: U,
    title: "AI studio: pictures, short videos and voice-overs",
    description: "Write your idea and get a picture, a short video or a voice-over for your business. You see the cost in credits before you press Make it.",
    question: "Can I make pictures and videos for my business without a designer?",
    h1: "Write your idea. Get a picture, a video or a voice.",
    answer: "The AI studio turns an idea you type into a picture, a 6-second video or a voice-over for your business. You see the cost in credits before you press Make it, and the credits come back if something fails.",
    view: "studio",
    notOpen: true,
    steps: [
      { t: "Write your idea", d: "A sentence is enough: a dish, an offer, a new design." },
      { t: "See the cost, then make it", d: "A picture uses 2 credits (4 for best quality), a short video 50 and a voice-over 3." },
      { t: "Use it", d: "Post it or use it in an ad from the same app." },
    ],
    good: [
      { t: "Credits in every plan", d: "Monthly credits: 100, 400 or 1,500. For example 100 credits is up to 50 pictures or 2 short videos.", icon: "wand" },
      { t: "More when you need it", d: "A pack of 500 extra credits is $15 and lasts 12 months.", icon: "wand" },
      { t: "Made with AI", d: "Videos and voices are marked. We never make pictures, videos or voices of real people without their permission.", icon: "inbox" },
      { t: "My voice", d: "A voice that sounds like you, only after you record your consent. It opens later than the rest.", icon: "whatsapp" },
    ],
    faqs: [
      { q: "What is a credit?", a: "A credit is what the studio spends when it makes something. You see the cost before you press Make it." },
      { q: "Do unused credits carry over?", a: "Unused monthly credits end with the month. Credits you buy last 12 months." },
      { q: "Can I use anyone's face or voice?", a: "No. We never make pictures, videos or voices of real people without their permission." },
    ],
    related: ["posts", "ads", "get-found"],
  },
  {
    group: "features", slug: "google-profile", name: "Google profile", updated: U,
    title: "Check and improve your Google business profile",
    description: "Your opening hours, photos, services and reviews are often the first thing people see on Google Maps. Autobytee checks them and shows what is missing.",
    question: "How do I check and improve my Google Maps business profile?",
    h1: "Your Google profile, checked and improved in one click",
    answer: "Your opening hours, photos, services and reviews are often the first thing people see on Google Maps. Autobytee scans your profile, shows what is missing, and fixes what Google lets us change after you say yes once.",
    notOpen: true,
    sample: {
      title: "Profile check (a made-up example)",
      lines: ["Opening hours: set", "Description: missing", "Photos: add two more", "2 reviews have no answer"],
      note: "A drawn example, not a real profile.",
    },
    steps: [
      { t: "We scan your profile", d: "Opening hours, description, category, services, website and phone, photos, recent posts and reviews without an answer." },
      { t: "You see what is missing", d: "A short to-do list, before and after." },
      { t: "You say yes once", d: "We fix what Google lets us change. Review replies are written for you and sent only after you say yes." },
    ],
    good: [
      { t: "You stay the owner", d: "Google asks the owner to do some things personally, such as proving the business is theirs. We show the exact steps and links.", icon: "globe" },
      { t: "Replies written for you", d: "Nothing is sent until you say yes.", icon: "mail" },
      { t: "Honest", d: "We never buy, invent, hide or filter reviews, and we do not promise a higher place on Google Maps.", icon: "deals" },
      { t: "Before and after", d: "A short to-do list of what is missing, then the same list again after you have fixed it.", icon: "deals" },
    ],
    faqs: [
      { q: "Will this make me rank higher on Google Maps?", a: "We cannot promise a higher place. We show what is missing so your profile is complete." },
      { q: "Can Autobytee reply to my reviews?", a: "It can write the replies for you. Nothing is sent until you say yes." },
      { q: "Is Autobytee connected to Google?", a: "It works with Google through your own sign-in. Autobytee is not a Google product and is not run by Google." },
    ],
    related: ["get-found", "reviews", "inbox"],
  },
];

export type Kind = { slug: string; name: string; plural: string; h1: string; question: string; answer: string; day: { ask: string; reply: string; book: string; offer: string }; uses: { t: string; d: string; to: string }[]; faqs: Faq[]; related: string[] };

export const businessPages: SitePage[] = [];

const kinds: Kind[] = [
  {
    slug: "shops", name: "Shops", plural: "a shop",
    h1: "Answer customers and keep them coming back to your shop",
    question: "What is the easiest way to answer customers and promote a shop?",
    answer: "Autobytee gives your shop one inbox for the questions customers ask, an email you can send when new stock arrives, and a simple page for enquiries. An online store with products, orders and order emails is one optional part, on an autobytee.com address.",
    day: { ask: "Do you have this in blue?", reply: "Yes, one left. Want me to hold it for you?", book: "Pick-up · Saturday 11:00", offer: "New stock is in this week. Show this message for a small gift." },
    uses: [
      { t: "One inbox", d: "Price and stock questions from your website and chat button in one list.", to: "inbox" },
      { t: "Offers when stock arrives", d: "An email to the customers who agreed to hear from you.", to: "follow-ups-and-offers" },
      { t: "Reviews", d: "Ask every customer the same way, with your own link.", to: "reviews" },
    ],
    faqs: [
      { q: "Can I sell online with Autobytee?", a: "An online store is one optional part: products, orders and order emails, on an autobytee.com address. Using your own web address for it is not included." },
      { q: "Do I need a website?", a: "No. A form page and a booking page each have their own link you can share." },
    ],
    related: ["inbox", "follow-ups-and-offers", "reviews"],
  },
  {
    slug: "salons", name: "Salons", plural: "a salon",
    h1: "Fill your diary and remind people before they come",
    question: "How can a salon take bookings online and keep clients coming back?",
    answer: "Autobytee gives your salon a booking page with its own link, so clients pick a service, a day and a time. You see your day in a calendar and can write to clients who agreed to hear from you.",
    day: { ask: "Can I come after work on Friday?", reply: "Yes, Friday 6:00 pm is free. Shall I book it?", book: "Haircut · Friday 6:00 pm", offer: "Bring a friend this month and you both get a free hair treatment." },
    uses: [
      { t: "A booking page", d: "Services, hours and a break between clients, with a link for your Instagram profile.", to: "bookings" },
      { t: "Offers for quiet days", d: "An email to clients who agreed, with a ready message you change.", to: "follow-ups-and-offers" },
      { t: "Review requests", d: "After you mark someone as a customer, they get one email with your link.", to: "reviews" },
    ],
    faqs: [
      { q: "Can clients cancel or move a booking?", a: "Yes. They get a link on the confirmation page. You can also move or cancel from your calendar." },
      { q: "Can several stylists use it?", a: "You can invite your team by email and choose what each person may see and do." },
    ],
    related: ["bookings", "follow-ups-and-offers", "reviews"],
  },
  {
    slug: "clinics", name: "Clinics", plural: "a clinic",
    h1: "Let patients book a time, and remind them",
    question: "How can a clinic let patients book a time online?",
    answer: "Autobytee gives your clinic a booking page where patients pick a service, a day and a time. You see the day in a calendar. Please keep health details out of messages: use it for bookings, general questions and reminders.",
    day: { ask: "Do you see children?", reply: "Yes. Pick a time that suits you.", book: "Check-up · Tuesday 10:00", offer: "A reminder: it is time for your yearly check-up. Book a time here." },
    uses: [
      { t: "A booking page", d: "Patients choose a time themselves, in your business time zone.", to: "bookings" },
      { t: "One inbox", d: "General questions from your website in one list.", to: "inbox" },
      { t: "Follow-ups", d: "A thank-you or a check-in, each one a ready switch that sends only to people who agreed.", to: "follow-ups-and-offers" },
    ],
    faqs: [
      { q: "Is Autobytee for medical records?", a: "No. It is for bookings, general questions and reminders. Do not send or ask for health details in messages." },
      { q: "Do patients need an account?", a: "No. They choose a time and give a name and a phone number or an email." },
    ],
    related: ["bookings", "inbox", "follow-ups-and-offers"],
  },
  {
    slug: "restaurants", name: "Restaurants", plural: "a restaurant",
    h1: "Answer the questions guests ask every day",
    question: "How can a restaurant answer guests and promote its menu online?",
    answer: "Autobytee gives your restaurant one inbox for the questions guests ask every day, a booking page where guests pick a time, and emails for new dishes or offers. A store with menu items, orders and order emails is one optional part.",
    day: { ask: "Is there a table for six tonight?", reply: "Yes, at 8:00 pm. Shall I hold it?", book: "Table for 6 · 8:00 pm", offer: "Try our new lunch plate this week." },
    uses: [
      { t: "One inbox", d: "Opening hours, menu and table questions from your website and chat button.", to: "inbox" },
      { t: "A booking page", d: "Guests choose a time on a page with its own link.", to: "bookings" },
      { t: "Offers", d: "Tell the guests who agreed to hear from you about a new dish.", to: "follow-ups-and-offers" },
    ],
    faqs: [
      { q: "Can guests order online?", a: "An online store is one optional part, with menu items, orders and order emails, on an autobytee.com address." },
      { q: "Can I share my menu?", a: "Yes, through your website, a form or offer page, or an email to your guests." },
    ],
    related: ["inbox", "bookings", "follow-ups-and-offers"],
  },
  {
    slug: "clothing-brands", name: "Clothing brands", plural: "a clothing brand",
    h1: "Show new designs, answer buyers and follow up",
    question: "How can a clothing brand answer buyers and announce new designs?",
    answer: "Autobytee gives your clothing brand one inbox for buyers asking about sizes and stock, emails for new collections, and follow-ups for people who asked. An online store for your products is one optional part.",
    day: { ask: "Is the green kurta back in stock?", reply: "Yes, in sizes M and L. Want the link?", book: "Fitting · Saturday 4:00 pm", offer: "The new collection is here. Be the first to see it." },
    uses: [
      { t: "One inbox", d: "Size, price and stock questions in one list.", to: "inbox" },
      { t: "New collection emails", d: "To the customers who agreed to hear from you.", to: "follow-ups-and-offers" },
      { t: "Plan your posts", d: "Plan Facebook and Instagram posts ahead, with the caption and pictures ready on the day.", to: "posts" },
    ],
    faqs: [
      { q: "Can I run an online store?", a: "An online store with products, orders and order emails is one optional part, on an autobytee.com address." },
      { q: "Can I bring my buyers' list?", a: "Yes, from a CSV file. Imported people are not signed up to emails by the import." },
    ],
    related: ["inbox", "follow-ups-and-offers", "posts"],
  },
  {
    slug: "agencies", name: "Agencies", plural: "an agency",
    h1: "Keep every enquiry and every client in one place",
    question: "What is a simple way for an agency to manage enquiries and follow-ups?",
    answer: "Autobytee gives your agency one inbox for enquiries, a deals board that follows each enquiry from first message to yes or no, and follow-ups so nobody is forgotten. Growth covers up to 3 businesses and Pro up to 5.",
    day: { ask: "Can you take on a new client in March?", reply: "Yes. Let us set up a short call.", book: "Intro call · Monday 2:00 pm", offer: "A free website check for new enquiries this month." },
    uses: [
      { t: "One inbox", d: "Enquiries from forms and your chat button in one list, given to the right person.", to: "inbox" },
      { t: "A deals board", d: "Each enquiry is a card: New enquiry, Contacted, Won or Lost, with a next step and a day.", to: "inbox" },
      { t: "Follow-ups", d: "Remind yourself about enquiries nobody answered.", to: "follow-ups-and-offers" },
    ],
    faqs: [
      { q: "Can I look after several businesses?", a: "Growth covers up to 3 businesses and Pro up to 5. The monthly limits are shared across the businesses on one plan, not multiplied." },
      { q: "Can my team use it?", a: "Yes. You invite people by email and choose what each one may see and do." },
    ],
    related: ["inbox", "follow-ups-and-offers", "bookings"],
  },
];

export const kindData = kinds;
for (const k of kinds) {
  businessPages.push({
    group: "for", slug: k.slug, name: k.name, updated: U,
    title: `Customer messages, bookings and offers for ${k.plural}`,
    description: k.answer.slice(0, 155).replace(/\s+\S*$/, ""),
    question: k.question, h1: k.h1, answer: k.answer,
    steps: k.uses.map((u) => ({ t: u.t, d: u.d })),
    good: [],
    faqs: k.faqs.concat([{ q: "How much does it cost?", a: "Plans start at $15 a month with a 7-day free trial and no card needed. See the pricing page for every limit." }]),
    related: k.related,
  });
}

export const allPages = [...featurePages, ...businessPages];
export const pagePath = (p: Pick<SitePage, "group" | "slug">) => `/${p.group}/${p.slug}`;
