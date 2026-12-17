/**
 * One page per service, at /services/<slug>. Each page targets the words a
 * buyer types into Google for that service: `metaTitle` and `metaDescription`
 * are what shows in the search result, `h1` and `intro` are the first thing on
 * the page. Keep every claim backed by a case study or by data/site.ts.
 *
 * The pages, the /services index, the sitemap, the footer and the service
 * cards on the home page are all generated from this list.
 */
import type { IconName } from "./site";

export type ServicePage = {
  slug: string;
  /** Short name, used in links, the footer and breadcrumbs. */
  name: string;
  icon: IconName;
  /** Search result title. Under 60 characters; " | Autobytee" is added after it. */
  metaTitle: string;
  /** Search result description. Under 160 characters. */
  metaDescription: string;
  h1: string;
  /** The italic close of the heading. */
  accent: string;
  intro: string;
  /** Second paragraph under the heading. */
  detail: string;
  /** Ticked in the scope form when someone arrives from this page. */
  need: string;
  ctaLabel: string;
  deliverables: { title: string; body: string }[];
  /** Who usually asks for this and why. */
  fits: { title: string; body: string }[];
  /** Optional proof line with a figure. */
  proof?: { figure: string; label: string; line: string };
  stack: string[];
  /** Case-study slugs from data/projects.ts. */
  work: string[];
  /** Optional sample videos shown on the page (vertical 9:16). */
  samples?: { src: string; poster: string; title: string; caption: string }[];
  /** Optional wide (16:9) demo video, shown near the top of the page. */
  demo?: { src: string; poster: string; alt: string; line: string };
  /** Optional live demo the visitor can use on the page. */
  liveDemo?: { src: string; poster: string; title: string; line: string };
  /** Optional before/after code sample, shown as proof of how the work is done. */
  codeSample?: { line: string; before: { title: string; code: string }; after: { title: string; code: string }; note: string };
  /** Optional page that sources the facts on this page. */
  sources?: { label: string; href: string }[];
  faqs: { q: string; a: string }[];
};

export const servicePages: ServicePage[] = [
  {
    slug: "ai-agents",
    name: "Custom AI Agents",
    icon: "chat",
    metaTitle: "Custom AI Agent Development: Chat & Voice",
    metaDescription:
      "Custom multilingual AI agents for WhatsApp, websites and phone calls. They answer from approved facts, qualify leads, take bookings and hand over to your staff.",
    h1: "Custom AI agents for chat and voice,",
    accent: "on the channels your customers use.",
    intro:
      "We build multilingual chat and voice agents for WhatsApp, your website and the phone. They answer from facts you approve, in your customer's language, qualify leads, take bookings and hand over to a person when it matters.",
    detail:
      "An agent is only useful if customers can trust its answers. Ours answer from your own documents, price lists and rules, cite where an answer came from, and say so when they do not know. Staff get a dashboard to see conversations, take over and improve the answers over time.",
    need: "AI agent",
    ctaLabel: "Request an AI agent demo",
    deliverables: [
      { title: "WhatsApp agents", body: "An assistant on your business WhatsApp number that answers questions, books appointments and passes the conversation to staff." },
      { title: "Website chat", body: "A chat assistant on your site that answers from your content and turns visitors into enquiries." },
      { title: "Voice and video agents", body: "Real-time agents that talk with customers in the browser or on the phone, with natural turn-taking." },
      { title: "Answers from approved facts", body: "Retrieval from your documents and data, with citations, so the agent does not make up prices, policies or promises." },
      { title: "Multilingual by default", body: "The agent replies in the customer's language, without a separate build for each one." },
      { title: "Staff dashboard and handover", body: "See every conversation, step in at any time and turn common questions into better answers." },
    ],
    fits: [
      { title: "Clinics, schools and property agencies", body: "Answer fees, timings and availability questions day and night, and book visits without a receptionist on every message." },
      { title: "Insurance and financial services", body: "Explain coverage, prepare quotes from your rate tables and check claim status, with every answer traceable to its source." },
      { title: "Any team buried in repeat questions", body: "Let the agent handle the routine questions so staff spend their time on the ones that need a person." },
    ],
    stack: ["Workers AI", "GPT-4.1 mini", "LiveKit Agents", "Deepgram", "Cartesia", "WhatsApp webhooks", "Cloudflare D1", "Node.js", "TypeScript"],
    work: ["ai-chatbot", "sara-ai-insurance-agent"],
    faqs: [
      {
        q: "Will the AI agent make up answers?",
        a: "It is built not to. It answers from the facts you approve, cites where each answer came from, and hands over to a person when it does not have an answer.",
      },
      {
        q: "Which languages does the agent speak?",
        a: "Our agents are multilingual and reply in the language the customer writes or speaks in.",
      },
      {
        q: "Can the agent work on WhatsApp?",
        a: "Yes. We connect it to your WhatsApp Business number, and it can also run on your website and handle voice calls.",
      },
      {
        q: "Who owns the agent and the data?",
        a: "You do. The code lives in your repository and it runs on your accounts, with conversations stored where you choose.",
      },
    ],
  },
  {
    slug: "insurance-ai-voice-agent",
    name: "AI Agents for Insurance",
    icon: "chat",
    metaTitle: "AI Voice Agent for Insurance Agencies: After-Hours",
    metaDescription:
      "AI voice and chat agent that answers insurance calls after hours, takes claim and quote details, gives the right carrier number and sends your team a summary.",
    h1: "AI voice agents for insurance agencies,",
    accent: "for the calls that come after five.",
    intro:
      "Many agency websites send clients to the carrier once the office closes. Autobytee sets up and runs AI voice and chat agents that answer instead: they take the details, point claims to the right carrier and leave your team a summary for the morning.",
    detail:
      "The agent works from facts you approve: your hours, your carriers and their claim numbers, the lines you write and the questions you want asked. It tells callers it is an AI, does not bind or change coverage, and hands over to your staff when a person is needed.",
    need: "AI agent",
    ctaLabel: "Request an insurance demo",
    deliverables: [
      { title: "After-hours answering", body: "Evenings, weekends and holidays covered by voice, website chat or both, starting with the hours your office is closed." },
      { title: "Claim details and carrier routing", body: "The agent takes down what happened, gives the client the correct carrier claims number and records the call for your team." },
      { title: "Quote intake", body: "It asks the questions your producers need for each line, so the enquiry is ready to work on when the office opens." },
      { title: "Coverage answers with the clause", body: "Where you supply policy documents, answers come only from them, with the clause shown beside the answer in the browser." },
      { title: "Morning summary", body: "Each conversation is written up with the caller's details and what they need, so nobody starts the day working through voicemail." },
      { title: "Set up and run for you", body: "We configure the agent, test it with your team, review conversations and update its answers as your carriers and hours change." },
    ],
    fits: [
      { title: "Independent agencies", body: "Small teams that cannot staff the phone at night, but do not want a new enquiry to go to whoever answers first." },
      { title: "Commercial and trucking agencies", body: "Clients who work evenings and weekends and need a quote started or a policy question answered outside office hours." },
      { title: "Insurers and brokers", body: "Teams that repeat the same coverage, quote and claim-status answers all day and want every answer traceable to its source." },
    ],
    proof: {
      figure: "~1 s",
      label: "from question to answer in our demo",
      line: "Sara, our own insurance agent demo, answers coverage questions from the policy documents with the clause on screen, prices quotes from the rate table and checks claim status by claim number.",
    },
    stack: ["LiveKit Agents", "Deepgram", "Cartesia", "GPT-4.1 mini", "Node.js", "Next.js", "TypeScript"],
    work: ["sara-ai-insurance-agent", "ai-chatbot"],
    demo: {
      src: "/work/sara-ai-insurance-agent/demo.mp4",
      poster: "/work/sara-ai-insurance-agent/poster.webp",
      alt: "Demo of Sara, an AI insurance agent, answering a coverage question, pricing an auto quote and checking a claim",
      line: "Under two minutes: Sara answers a coverage question with the policy clause on screen, prices an auto quote from the rate table and checks a claim. This is our own demo, with sample policies.",
    },
    faqs: [
      {
        q: "What is an AI voice agent for an insurance agency?",
        a: "It is software that answers calls or website conversations in natural speech. For an agency, it takes claim and quote details, gives out the right carrier number, answers approved questions and passes everything to your staff in a written summary.",
      },
      {
        q: "Can the agent bind or change coverage?",
        a: "No. It collects the details and tells the caller that a licensed member of your team will follow up. Binding, changes and advice stay with your staff.",
      },
      {
        q: "What happens when a client calls with a claim at night?",
        a: "The agent takes down what happened, gives the carrier's claims number from the list you approve, and leaves your team a summary. For an emergency, it tells the caller to contact emergency services first.",
      },
      {
        q: "Will callers know they are talking to an AI?",
        a: "Yes. The agent says so at the start of the conversation, and it can pass the caller to a person or take a message for one.",
      },
      {
        q: "Will it make up answers about coverage?",
        a: "It is built not to. Coverage answers come only from the documents you supply, prices come from your rate table, and when it has no approved answer it hands the question to your team.",
      },
      {
        q: "How do we start?",
        a: "Book a 30-minute call. We look at when calls go unanswered and what callers ask for, then send a fixed scope, a timeline and a price in writing.",
      },
    ],
  },
  {
    slug: "real-estate-ai-chatbot",
    name: "AI Chatbot for Real Estate",
    icon: "chat",
    metaTitle: "AI Chatbot for Real Estate & Property Managers",
    metaDescription:
      "An AI front desk for property managers and real estate agencies. It answers rental questions from facts you approve, takes viewing requests and alerts staff.",
    h1: "AI chatbot for real estate and property management,",
    accent: "for the enquiries that arrive after work.",
    intro:
      "Renters and buyers often look at listings in the evening, when the office is closed. Sara, the AI front desk built by Autobytee, answers on your website and messaging number, takes the viewing request and alerts your staff.",
    detail:
      "Sara answers only from the facts you approve: rent, deposits, pet rules, availability and office hours. If a fact is missing, she says the office will confirm and hands the question over. You change the facts yourself, and she uses the change within a minute.",
    need: "AI agent",
    ctaLabel: "Request a property demo",
    deliverables: [
      { title: "Viewing requests", body: "Sara collects the renter or buyer's details, the property and a preferred time, and adds the request to your front desk register." },
      { title: "Answers about a listing", body: "Rent, deposit, rooms, pets, parking and area, taken from your own fact sheet and never guessed." },
      { title: "Staff alerts", body: "Up to five staff numbers are told when a request comes in, so someone can follow up first thing." },
      { title: "Website and messaging", body: "One line of code adds her to your website. She can also answer on your business messaging number." },
      { title: "Every language your renters write in", body: "Sara replies in the language the customer uses, without a separate setup for each one." },
      { title: "Dashboard for your team", body: "Every chat and request in one place, with search and an Excel download." },
    ],
    fits: [
      { title: "Property management companies", body: "Renters who find a home at eight in the evening can ask about it and request a showing straight away." },
      { title: "Real estate agencies", body: "Buyers get an answer while they are still looking at the listing, and your agents get their details." },
      { title: "Small rental teams", body: "Offices with a few people on the phones, where a missed call can mean a lost tenant." },
    ],
    proof: {
      figure: "24/7",
      label: "answers on your website",
      line: "Try Sara on this page with a sample agency. On a call, we can set her up with one of your own listings so you see real answers.",
    },
    stack: ["Workers AI", "Cloudflare Pages", "Cloudflare D1", "Cloudflare KV", "WhatsApp webhooks"],
    work: ["ai-chatbot", "business-websites"],
    liveDemo: {
      src: "https://sara-chat.autobytee.com/us?demo=usrealty",
      poster: "/work/ai-chatbot/usrealty.webp",
      title: "Sara live demo: sample real estate agency",
      line: "You are the renter or buyer. Ask about a home, the rent or the pet rules, then book a showing and watch it appear in the front desk register. Cedar Lane Realty is a sample agency with sample listings. Chats are saved, so please use a made-up name.",
    },
    faqs: [
      {
        q: "What does an AI chatbot do for a property manager?",
        a: "It answers questions about your rentals at any hour from facts you approve, takes viewing requests with the renter's details, and alerts your staff so they can confirm the time.",
      },
      {
        q: "Can it book a viewing by itself?",
        a: "It takes the request and passes it to your team, who confirm it. If you want it to write straight to a calendar, we scope that connection with you.",
      },
      {
        q: "What happens when it does not know the answer?",
        a: "It says the office will confirm and hands the question to your staff. It does not guess a rent, a deposit or a rule.",
      },
      {
        q: "Does it decide who can rent a property?",
        a: "No. It answers questions and takes requests. Screening, approvals and lease decisions stay with your team.",
      },
      {
        q: "Can it handle maintenance emergencies?",
        a: "It can give tenants the emergency number you approve and pass the message to staff. It does not replace your emergency line.",
      },
      {
        q: "How do we start?",
        a: "Book a 30-minute call. We look at what renters ask and when, then send a fixed scope, a timeline and a price in writing.",
      },
    ],
  },
  {
    slug: "dental-ai-chatbot",
    name: "AI Chatbot for Dental Clinics",
    icon: "chat",
    metaTitle: "AI Chatbot for Dental Clinics: 24/7 Front Desk",
    metaDescription:
      "An AI front desk for dental clinics. It answers treatment, fee and hours questions from facts you approve, takes appointment requests and alerts your staff.",
    h1: "AI chatbot for dental clinics,",
    accent: "a front desk that stays open.",
    intro:
      "When a patient messages after closing time, the enquiry often waits until morning. Sara, the AI front desk built by Autobytee, answers on your website and messaging number, takes the appointment request and alerts your staff.",
    detail:
      "Sara answers only from the facts you approve: treatments, fees, insurance accepted, opening hours and directions. She never guesses a fee and does not give a diagnosis. Anything clinical, or any question she has no approved answer for, goes to your team.",
    need: "AI agent",
    ctaLabel: "Request a dental demo",
    deliverables: [
      { title: "Appointment requests", body: "Sara collects the patient's name, number, reason for the visit and preferred time, and fills in your front desk register." },
      { title: "Fees, treatments and timings", body: "Answers from your own fact sheet. If a fee is not listed, she says the clinic will confirm it." },
      { title: "Staff alerts", body: "Up to five staff numbers are told about a new request, so the first call of the day is already lined up." },
      { title: "Website and messaging", body: "One line of code adds her to your website. She can also answer on your business messaging number." },
      { title: "Multilingual replies", body: "Patients write in the language they are comfortable with, and Sara answers in it." },
      { title: "Dashboard you control", body: "See every chat and request, and change a fee or timing yourself. Sara uses the change within a minute." },
    ],
    fits: [
      { title: "Single practices", body: "One receptionist cannot answer the phone, greet patients and reply to messages at the same time." },
      { title: "Groups with several clinics", body: "Patients get the right hours, address and services for the branch they ask about." },
      { title: "Clinics running ads", body: "People who click an ad in the evening get an answer then, instead of a form and a wait." },
    ],
    proof: {
      figure: "24/7",
      label: "answers for patients",
      line: "Try Sara on this page with a sample office. On a call, we can set her up with your own treatments and hours so you see real answers.",
    },
    stack: ["Workers AI", "Cloudflare Pages", "Cloudflare D1", "Cloudflare KV", "WhatsApp webhooks"],
    work: ["ai-chatbot", "business-websites"],
    liveDemo: {
      src: "https://sara-chat.autobytee.com/us?demo=usdental",
      poster: "/work/ai-chatbot/usdental.webp",
      title: "Sara live demo: sample dental office",
      line: "You are the patient. Ask about prices or hours, then book an appointment and watch it appear in the front desk register. Maple Row Dental is a sample office with sample prices. Chats are saved, so please use a made-up name.",
    },
    faqs: [
      {
        q: "What does an AI chatbot do for a dental clinic?",
        a: "It answers patients' questions about treatments, fees, insurance and hours from facts the clinic approves, takes appointment requests at any time and alerts staff to confirm them.",
      },
      {
        q: "Does it give dental advice?",
        a: "No. It does not diagnose or recommend treatment. Clinical questions go to your team, and for an emergency it gives the instructions and number you approve.",
      },
      {
        q: "Will it make up a price?",
        a: "It is built not to. Fees come only from your fact sheet. If one is missing, Sara says the clinic will confirm it and passes the question on.",
      },
      {
        q: "How is patient information handled?",
        a: "We agree what the assistant may ask for, where chats are stored and for how long before anything goes live. Tell us which privacy rules apply to your clinic, and we scope the setup around them.",
      },
      {
        q: "Do we need a new website?",
        a: "No. Sara is added to your existing site with one line of code. If you want a new site as well, we build those too.",
      },
      {
        q: "How do we start?",
        a: "Book a 30-minute call. We look at what patients ask and when, then send a fixed scope, a timeline and a price in writing.",
      },
    ],
  },
  {
    slug: "white-label-ai-agents",
    name: "White-Label AI Agents",
    icon: "platform",
    metaTitle: "White-Label AI Agents for Agencies & Software Firms",
    metaDescription:
      "Offer AI voice and chat agents under your own brand. Autobytee builds and runs them for web agencies, marketers and software vendors. You keep the client.",
    h1: "White-label AI agents for agencies,",
    accent: "sold under your brand.",
    intro:
      "When a client asks you for an AI agent that answers calls and chats, you can say yes. Autobytee builds and runs it behind your brand, so you can add it to your services without hiring an AI team.",
    detail:
      "You own the client relationship and set your own price. We handle setup, testing, monitoring and changes, and we only speak to your client if you ask us to. If you would rather just make an introduction, we also work by referral, with the terms agreed in writing.",
    need: "AI agent",
    ctaLabel: "Ask about partnering",
    deliverables: [
      { title: "Your brand on everything", body: "The agent, the dashboard and the documents your client sees carry your name." },
      { title: "Voice and chat agents", body: "Website chat, messaging and real-time voice, set up for each client from facts they approve." },
      { title: "Setup and testing", body: "We build the fact sheet with you, test the answers and launch once you and your client are happy with them." },
      { title: "Running it after launch", body: "Monitoring, fixes and answer updates, so your team does not become the support desk for an AI product." },
      { title: "Help with the sale", body: "A demo set up for your prospect's industry, and someone technical on the call when you want one." },
      { title: "Written terms", body: "Scope, response times, confidentiality and pricing agreed before the first client starts." },
    ],
    fits: [
      { title: "Web and marketing agencies", body: "You send clients more leads. An agent makes sure somebody answers them after hours." },
      { title: "Insurance and property software vendors", body: "Add an answering agent to the product your customers already use, without building it in-house." },
      { title: "Consultants", body: "Recommend something you can stand behind and stay involved, or refer it and let us deliver." },
    ],
    stack: ["LiveKit Agents", "Workers AI", "GPT-4.1 mini", "Deepgram", "Cartesia", "Cloudflare", "TypeScript"],
    work: ["sara-ai-insurance-agent", "ai-chatbot"],
    demo: {
      src: "/work/sara-ai-insurance-agent/demo.mp4",
      poster: "/work/sara-ai-insurance-agent/poster.webp",
      alt: "Demo of Sara, an AI insurance agent, answering a coverage question, pricing an auto quote and checking a claim",
      line: "This is Sara, our own insurance agent demo with sample policies. The name, voice, face and knowledge can all be set for your client.",
    },
    faqs: [
      {
        q: "What is a white-label AI agent?",
        a: "It is an AI voice or chat agent that one company builds and runs while another sells it under its own brand. Your client sees your name, and Autobytee does the technical work.",
      },
      {
        q: "Will you contact our clients directly?",
        a: "Only if you ask us to. You hold the relationship and the contract with your client, and we agree that in writing.",
      },
      {
        q: "Can we refer clients instead of reselling?",
        a: "Yes. You make the introduction, we run the project, and the referral terms are agreed in writing beforehand.",
      },
      {
        q: "Which industries do you cover?",
        a: "Our demos are strongest in insurance, property, dental and schools. For another industry, we start from your client's own questions and documents.",
      },
      {
        q: "Who owns the agent and the data?",
        a: "That is set out in the agreement with you. By default the client's conversations belong to the client, and the code can run on your accounts or theirs.",
      },
      {
        q: "How do we start?",
        a: "Book a 30-minute call and bring one client you think would use it. We scope that one first, so you can judge the work before offering it more widely.",
      },
    ],
  },
  {
    slug: "workflow-automation",
    name: "Workflow Automation & Internal Tools",
    icon: "automation",
    metaTitle: "Workflow Automation & Internal Tools Development",
    metaDescription:
      "Business workflow automation and custom internal tools: approvals, reports, admin panels and LLM integrations wired into the systems you already use.",
    h1: "Workflow automation and internal tools,",
    accent: "so work runs without someone pushing it.",
    intro:
      "We build automations and internal tools wired into the systems you already use, so repetitive tasks, approvals and reports stop depending on one person's inbox.",
    detail:
      "Most teams lose hours a week copying data between tools, chasing approvals and building the same report by hand. We map how the work actually flows, automate the steps that do not need judgement, and give people a simple tool for the ones that do, with access rules and an audit trail from the start.",
    need: "Automation or internal tool",
    ctaLabel: "Request a scope & quote",
    deliverables: [
      { title: "Workflow automation", body: "Hand-offs, reminders and data entry between your tools, run automatically and logged." },
      { title: "Approval flows", body: "Requests routed to the right person, with clear status and a record of who approved what." },
      { title: "Admin panels and internal tools", body: "Simple screens for your team to manage records, customers and operations, with role-based access." },
      { title: "LLM integrations", body: "AI steps inside a workflow, such as reading documents, sorting requests or drafting replies, with a person checking where it matters." },
      { title: "Reporting", body: "Reports and dashboards built from your live data instead of spreadsheets assembled by hand." },
      { title: "Integrations", body: "Connections between your CRM, accounting, email, forms and databases through their APIs." },
    ],
    fits: [
      { title: "Operations teams", body: "Replace spreadsheets and email chains with one tool everyone works from." },
      { title: "Growing businesses", body: "Keep processes working as headcount grows, without hiring for repetitive work." },
      { title: "Teams with sensitive data", body: "Automate with access control and audit logs designed in, not added later." },
    ],
    stack: ["Node.js", "NestJS", "TypeScript", "React", "PostgreSQL", "Workers AI", "Cloudflare Workers"],
    work: ["school-management-system", "ai-chatbot"],
    faqs: [
      {
        q: "Which tools can you connect?",
        a: "Any tool with an API or a reliable export, including CRMs, accounting software, email, forms and databases. We confirm each connection during scoping.",
      },
      {
        q: "Do you use no-code tools or custom code?",
        a: "Whichever fits. Simple flows can run on a workflow tool; anything with business rules, sensitive data or high volume is built as custom code you own.",
      },
      {
        q: "How long does an automation project take?",
        a: "Small automations take days, a full internal tool a few weeks. You get a dated plan and a fixed price before we start.",
      },
    ],
  },
  {
    slug: "identity-access-management",
    name: "Identity & Access Management",
    icon: "shield",
    metaTitle: "Identity & Access Management (IAM) Services",
    metaDescription:
      "IAM consulting and engineering: single sign-on, multi-tenant SaaS identity, RBAC and ABAC, MFA and passkeys, from a team that runs 1M+ logins a day.",
    h1: "Identity and access management services,",
    accent: "from a team that runs it in production.",
    intro:
      "We design, build and integrate identity platforms for SaaS products and enterprises: single sign-on, multi-tenant isolation, fine-grained permissions and the audit trail behind them.",
    detail:
      "Identity is the part of a product that is hardest to change later and most expensive to get wrong. We decide who can sign in, what each role can see and do, and how every change is recorded at the start, then build it so it holds up under real load. You can bring us in for a new identity layer, or to fix and extend the one you already have.",
    need: "Identity & access",
    ctaLabel: "Book an IAM review",
    deliverables: [
      { title: "Single sign-on and federation", body: "OAuth2, OpenID Connect (including PKCE), SAML 2.0 and social logins such as Google, Microsoft and GitHub." },
      { title: "Multi-tenant SaaS identity", body: "Tenant isolation, self-service organisation onboarding, domain verification, bring-your-own identity provider and secure cross-tenant access." },
      { title: "Authorization", body: "Role-based (RBAC), attribute-based (ABAC), relationship-based (ReBAC) and policy-based access, with approval workflows." },
      { title: "Enterprise directory integration", body: "Microsoft Entra ID, Okta, Auth0, LDAP and Active Directory federation, plus SCIM provisioning and deprovisioning." },
      { title: "Strong authentication", body: "MFA and one-time codes, passkeys (WebAuthn) and conditional access." },
      { title: "Machine-to-machine identity", body: "Client-credentials access for partner and internal systems that call your APIs." },
      { title: "Governance and audit", body: "Access reviews, segregation of duties, audit logging and just-in-time admin access." },
      { title: "Auth security", body: "Rate limiting, abuse and account-takeover protection, threat modelling and security design reviews." },
    ],
    fits: [
      { title: "B2B SaaS selling to larger customers", body: "Enterprise buyers ask for SSO with their own identity provider, SCIM and audit logs before they sign. We add them without rebuilding your product." },
      { title: "Companies with many applications", body: "One account and one sign-in across every internal, customer and partner application, instead of a separate login in each." },
      { title: "Teams that have outgrown their first auth setup", body: "Roles hard-coded in the app, no tenant isolation or a login that breaks under load. We plan the move and migrate users without forcing password resets where the old system allows it." },
    ],
    proof: {
      figure: "1M+",
      label: "logins a day on one identity platform",
      line: "Our team designed and runs an enterprise multi-tenant IAM platform with millions of users across 15 applications, for a company that operates in 150 countries.",
    },
    stack: ["Keycloak", "OpenID Connect", "SAML 2.0", "OAuth2", "Microsoft Entra ID", "Okta", "Auth0", "LDAP", "SCIM", "WebAuthn"],
    work: ["enterprise-iam", "school-management-system"],
    faqs: [
      {
        q: "What does an IAM review include?",
        a: "We look at how users sign in, how roles and permissions are modelled, how tenants are kept apart and how access is logged. You get a written list of risks and fixes, in order of impact, and a fixed price for any work you want us to do.",
      },
      {
        q: "Can you add SSO to an existing SaaS product?",
        a: "Yes. We add OpenID Connect and SAML 2.0 sign-in so each customer organisation can use its own identity provider, such as Microsoft Entra ID or Okta, usually alongside the login your users already have.",
      },
      {
        q: "Do you build on Keycloak or on a hosted service?",
        a: "Keycloak is where we go deepest, and it suits teams that want to own their identity platform. We also integrate hosted providers such as Auth0, Okta and Microsoft Entra ID when they fit better.",
      },
      {
        q: "How is an IAM project priced?",
        a: "Fixed price, billed by milestone. Scope, milestones and price are written down before work starts, and you pay as working pieces are delivered.",
      },
    ],
  },
  {
    slug: "keycloak-consulting",
    name: "Keycloak Consulting",
    icon: "key",
    metaTitle: "Keycloak Consulting & Development Services",
    metaDescription:
      "Keycloak consultants for multi-tenant setup, custom SPIs, login themes, migrations, upgrades and high-volume tuning. 1M+ logins a day in production.",
    h1: "Keycloak consulting and development,",
    accent: "for platforms that cannot go down.",
    intro:
      "We design, build, extend and run Keycloak: multi-tenant realms and organisations, custom authentication flows and SPIs, branded login themes, upgrades and disaster recovery.",
    detail:
      "Our team designed and runs a multi-tenant Keycloak platform that handles more than a million logins a day for millions of users across 15 applications. We bring that experience to your setup, whether you are starting fresh, moving from another provider or trying to make an existing Keycloak faster, safer and easier to operate.",
    need: "Identity & access",
    ctaLabel: "Book a Keycloak review",
    deliverables: [
      { title: "Architecture and multi-tenancy", body: "Realm and organisation design for many customers and partners, tenant isolation, and bring-your-own identity provider per organisation." },
      { title: "Custom authentication flows and SPIs", body: "Extensions in Java for steps Keycloak does not offer out of the box, such as custom checks, user lookups and token mappers." },
      { title: "Branded login themes", body: "Sign-in, registration and account pages that match your product, in every language you support." },
      { title: "Token customisation", body: "Claims, scopes and audiences shaped to what your applications and APIs actually need." },
      { title: "Admin API automation", body: "Organisation onboarding, client setup and role changes done by code instead of by hand in the console." },
      { title: "Migrations", body: "Moving users and applications to Keycloak from Auth0, Okta or a custom login, planned so sign-in keeps working during the move." },
      { title: "Upgrades, backups and disaster recovery", body: "Version upgrades, clustering, database backups and a tested plan for getting sign-in back when something fails." },
      { title: "Performance and security tuning", body: "Session and cache settings for high login volume, rate limiting and protection against brute-force and account-takeover attempts." },
    ],
    fits: [
      { title: "Teams adopting Keycloak", body: "Get the realm, client and role design right before thousands of users depend on it." },
      { title: "Teams already running Keycloak", body: "Fix slow logins, a painful upgrade, a missing feature that needs an SPI, or an admin process that is still manual." },
      { title: "Teams leaving a hosted provider", body: "Cut per-user licence costs and own your identity platform, with a migration plan that does not lock users out." },
    ],
    proof: {
      figure: "1M+",
      label: "Keycloak logins a day on a platform we run",
      line: "One sign-in for millions of users across 15 applications, for an enterprise IT company that operates in 150 countries.",
    },
    stack: ["Keycloak", "Custom SPIs", "OpenID Connect", "SAML 2.0", "OAuth2 client credentials", "RBAC", "SCIM", "PostgreSQL"],
    work: ["enterprise-iam"],
    faqs: [
      {
        q: "Can you help with an existing Keycloak setup?",
        a: "Yes. We review the current realms, clients, flows and infrastructure, then fix what is causing problems, whether that is performance, an upgrade, missing features or manual admin work.",
      },
      {
        q: "Can you migrate us from Auth0 or Okta to Keycloak?",
        a: "Yes. We map your users, applications, roles and login rules to Keycloak, move them in stages and keep sign-in working during the move. Where the old provider allows it, users keep their passwords.",
      },
      {
        q: "Do you write custom Keycloak extensions?",
        a: "Yes. We build custom authenticators, user storage providers, event listeners and token mappers as SPIs, with tests, so they survive Keycloak upgrades.",
      },
      {
        q: "Can Keycloak handle a large number of logins?",
        a: "Yes, when it is set up for it. The platform we run handles more than a million logins a day. Caching, sessions, database and cluster settings all matter, and we tune them to your load.",
      },
    ],
  },
  {
    slug: "atlassian-forge-migration",
    name: "Atlassian Connect to Forge Migration",
    icon: "ship",
    metaTitle: "Atlassian Connect to Forge Migration Service",
    metaDescription:
      "Move your Jira or Confluence app from Connect to Forge before support ends on 31 January 2027. Manifest first, then modules. Fixed price, by milestone.",
    h1: "Atlassian Connect to Forge migration,",
    accent: "before support ends on 31 January 2027.",
    intro:
      "Autobytee moves Jira and Confluence Cloud apps from Atlassian Connect to Forge. We start by getting your existing listing onto a Forge manifest, so you can ship updates and publish a migration plan again, then move the modules one at a time.",
    detail:
      "Since March 2026, an app with a Connect descriptor cannot receive updates. After 31 January 2027, Atlassian will fix only critical security problems in Connect. Installed apps do not switch off that day, but features can be removed with little notice, and admins already see warnings about Connect apps.",
    need: "SaaS or portal",
    ctaLabel: "Get a migration plan",
    deliverables: [
      { title: "App review", body: "We read your descriptor and code, list every module, scope, webhook and data store, and mark what has a Forge equivalent and what needs a different approach." },
      { title: "Forge manifest", body: "Your app on a Forge manifest with the same app key, so the Marketplace listing, installs and reviews carry on. Your current server can keep running behind it." },
      { title: "Migration plan for customers", body: "A public plan page and the migration module in your manifest, so admins see your own message and not the generic Connect warning." },
      { title: "Module-by-module move", body: "Panels, macros, custom fields, workflow rules and webhooks replaced with Forge modules in an order that keeps the app working." },
      { title: "Customer data", body: "Existing data read and carried over, with tests that use data in the old format before anything goes live." },
      { title: "Testing and release", body: "Automated tests, a check on a development site, release notes, and help with the Marketplace submission from your account." },
    ],
    fits: [
      { title: "Small Marketplace vendors", body: "Your app still earns, but there is no time to rebuild it on a new platform while you support customers." },
      { title: "SaaS companies with a Jira or Confluence integration", body: "The connector was built years ago and whoever wrote it has moved on. Your customers still rely on it." },
      { title: "Companies with a private Connect app", body: "An internal app that your team depends on, now marked as legacy on the Connected Apps page." },
    ],
    proof: {
      figure: "837",
      label: "cloud apps still listed on Connect",
      line: "We read all 8,507 public cloud listings on the Atlassian Marketplace on 16 December 2026. 837 were still marked as Connect apps, from 549 vendors. 395 of those vendors had no app moved yet.",
    },
    codeSample: {
      line: "We took a small sample app of our own, a release checklist on every Jira issue, through both steps. This is its panel before and after. The module key stays the same.",
      before: {
        title: "Connect descriptor (JSON)",
        code: `"jiraIssueContents": [{
  "key": "checklist-panel",
  "name": { "value": "Release checklist" },
  "target": {
    "type": "web_panel",
    "url": "/panel?issueKey={issue.key}"
  }
}]`,
      },
      after: {
        title: "Forge manifest (YAML)",
        code: `app:
  connect:
    key: com.autobytee.release-checklist
modules:
  jira:issuePanel:
    - key: checklist-panel
      title: Release checklist
      resource: panel
      resolver:
        function: resolver`,
      },
      note: "Atlassian's own adoption checker reports no Connect modules or scopes left in the sample. It passes our automated tests, including reading data saved in an old format. It is a demonstration and is not listed on the Marketplace.",
    },
    stack: ["Forge", "Forge Remote", "Custom UI", "UI Kit", "Atlassian Connect", "Jira Cloud", "Confluence Cloud", "Node.js", "TypeScript", "React"],
    work: ["enterprise-iam", "cyrren-psx"],
    sources: [
      { label: "Atlassian: getting ready for Connect end of support", href: "https://www.atlassian.com/blog/developer/getting-ready-for-connect-end-of-support" },
      { label: "Atlassian: how customers see Connect messages", href: "https://developer.atlassian.com/platform/adopting-forge-from-connect/connect-eos-customer-messaging/" },
      { label: "Atlassian: adopting Forge from Connect", href: "https://developer.atlassian.com/platform/adopting-forge-from-connect/how-to-adopt/" },
    ],
    faqs: [
      {
        q: "Will my Connect app stop working on 31 January 2027?",
        a: "Not on that day. Atlassian says installed apps will not stop automatically. After that date it will fix only critical security problems in Connect, and Connect features can be removed with little notice, so the risk of something breaking grows over time.",
      },
      {
        q: "Can the whole move be finished before the deadline?",
        a: "For a small app, possibly. For a larger one, probably not, and we will tell you so after the review. The useful first target is the Forge manifest and a published migration plan. That lets you ship updates again and shows customers where you stand, while the modules move in stages.",
      },
      {
        q: "Do I lose my installs, reviews or customer data?",
        a: "No, if the move is done on the existing listing. The Forge app keeps the original Connect app key, which ties it to your current installs and data. New permissions may need an admin to approve the update.",
      },
      {
        q: "Do I have to give up my own server?",
        a: "No. Forge Remote lets a Forge app keep using your existing backend. You can move to running fully on Atlassian later, if it suits the app.",
      },
      {
        q: "Does this cover Bitbucket apps?",
        a: "Atlassian's step-by-step route from Connect to Forge is for Jira and Confluence apps. A Bitbucket Connect app needs a separate Forge build, which we can scope for you.",
      },
      {
        q: "Have you moved a Marketplace app for a client yet?",
        a: "Not yet. Forge migration is a new service for us, and the sample on this page is our own. That is why we start with a small, fixed-price review: you see how we work on your code before you commit to the rest.",
      },
      {
        q: "Who owns the code and the listing?",
        a: "You do. The app stays under your Atlassian developer account and your Marketplace vendor profile, and we work with the access you give us.",
      },
      {
        q: "Are you part of Atlassian?",
        a: "No. Autobytee is an independent software studio. Atlassian, Jira, Confluence, Bitbucket and Forge are names that belong to Atlassian.",
      },
    ],
  },
  {
    slug: "ai-built-saas-enterprise-readiness",
    name: "Enterprise Readiness for AI-Built SaaS",
    icon: "platform",
    metaTitle: "Enterprise Readiness for AI-Built SaaS: SSO, Audit",
    metaDescription:
      "Built your SaaS with Lovable, Bolt, Replit or Cursor, and a big customer wants SSO, separated data and audit logs? We add them to your app. Fixed price.",
    h1: "You built it with AI. Now a big customer",
    accent: "wants SSO and a security review.",
    intro:
      "Autobytee gets B2B products built with Lovable, Bolt, Replit, Cursor or Claude Code ready for larger customers: single sign-on, customer data kept apart, roles, audit logs and clear answers for the buyer's security team.",
    detail:
      "You keep your app and the tool you built it with. We work in your own code repository, add what the buyer's IT team asks for and test that one customer can never see another's data. Our team runs an identity platform with more than a million logins a day, so this is work we know well.",
    need: "Identity & access",
    ctaLabel: "Get a readiness check",
    deliverables: [
      { title: "Readiness check", body: "We read your code and database rules with your permission, then list what a buyer's security team is likely to ask, what you already have and what is missing, in order of importance." },
      { title: "Single sign-on", body: "SAML 2.0 and OpenID Connect, so each customer signs in with their own Microsoft Entra ID, Okta or Google Workspace. Your current login can stay for everyone else." },
      { title: "Separated customer data", body: "Every table and file store checked, database rules that tie each record to one customer organisation, and automated tests that try to cross the line." },
      { title: "Roles and user management", body: "Admin, member and read-only roles checked on the server as well as on screen, with invitations, offboarding and SCIM user sync where a customer needs it." },
      { title: "Audit logs", body: "A record of who did what and when, which your customer's admin can search and export." },
      { title: "Security questionnaire support", body: "Help answering the buyer's questionnaire from what your product really does. Where the honest answer is \"not yet\", we give you a plan and a date." },
    ],
    fits: [
      { title: "Founders with a large deal waiting", body: "The buyer likes the product, then IT sends a questionnaire or asks for single sign-on before anyone can sign." },
      { title: "Founders who can't read all of their own code", body: "The app works and customers pay for it, but nobody has checked what happens when one customer goes looking for another's data." },
      { title: "Small teams adding an enterprise plan", body: "You want to sell to bigger companies next year and need to know what has to be in place first." },
    ],
    proof: {
      figure: "1M+",
      label: "logins a day on one identity platform",
      line: "Our team designed and runs an enterprise multi-tenant identity platform with millions of users across 15 applications, for a company that operates in 150 countries.",
    },
    codeSample: {
      line: "One of the first things we check in an app built on Supabase is the rule that decides who can read each table. Both rules below look like security is switched on. Only the second one keeps customers apart.",
      before: {
        title: "Anyone can read every invoice",
        code: `alter table invoices
  enable row level security;

create policy "Read invoices"
on invoices for select
using (true);`,
      },
      after: {
        title: "Only your own organisation's invoices",
        code: `alter table invoices
  enable row level security;

create policy "Read own organisation"
on invoices for select
to authenticated
using (
  organisation_id in (
    select organisation_id
    from memberships
    where user_id = auth.uid()
  )
);`,
      },
      note: "We ran both rules on a small sample database with two customers. With the first, a visitor who wasn't signed in could read both customers' invoices. With the second, that visitor read none, and each signed-in user read only their own organisation's. A real app needs the same check on writes, file storage and server functions too.",
    },
    stack: ["Supabase", "PostgreSQL", "Keycloak", "SAML 2.0", "OpenID Connect", "SCIM", "Microsoft Entra ID", "Okta", "Next.js", "React", "Node.js", "TypeScript"],
    work: ["enterprise-iam", "school-management-system", "cyrren-psx"],
    sources: [
      { label: "Supabase: SAML 2.0 single sign-on", href: "https://supabase.com/docs/guides/auth/enterprise-sso/auth-sso-saml" },
      { label: "US National Vulnerability Database: CVE-2025-48757", href: "https://nvd.nist.gov/vuln/detail/CVE-2025-48757" },
    ],
    faqs: [
      {
        q: "Do I have to rebuild my app?",
        a: "Usually not. Most of what a larger buyer asks for can be added to the app you have. If one part does need rebuilding, we show you why in the readiness check, before you pay for that work.",
      },
      {
        q: "Can I keep using Lovable, Bolt, Replit or Cursor afterwards?",
        a: "Yes. We work in your repository, leave written notes your AI tool can follow, and add automated tests that fail if a later change lets one customer see another's data.",
      },
      {
        q: "How do I add SSO to an app built on Supabase?",
        a: "Supabase supports SAML 2.0 single sign-on on its Pro plan and above. The switch is the easy part. Your app also has to send each company to the right sign-in, connect new users to the right organisation, and handle people who already have a password account, because Supabase doesn't link the two. We build and test those parts.",
      },
      {
        q: "Are AI-built apps less secure?",
        a: "Not always, but some mistakes are common. In 2025 a public vulnerability record, CVE-2025-48757, described apps generated with Lovable whose database rules let people who weren't signed in read or change data. The record is marked as disputed: Lovable's position is that each customer is responsible for protecting their own app's data. Either way, the rules in your app are yours to check.",
      },
      {
        q: "Will this get us SOC 2 or ISO 27001?",
        a: "No. An independent auditor does that. We put technical controls in place that those audits look at, such as access control and audit logs, and we won't tell a buyer you hold a certificate you don't have.",
      },
      {
        q: "Will you test my app without asking?",
        a: "No. Before you give written permission we only read what is public, such as your website, pricing page and help docs. We look at code or test the app only after you agree.",
      },
      {
        q: "Have you done this for an AI-built app before?",
        a: "As a package for AI-built products, this is a new service. The work inside it isn't: single sign-on, separated customer data, roles and audit trails are what our team builds and runs every day. We start with a small, fixed-price check so you can judge us on your own code first.",
      },
      {
        q: "Who owns the code?",
        a: "You do. Everything stays in your repository and your accounts, and we work with the access you give us.",
      },
    ],
  },
  {
    slug: "ai-agent-testing",
    name: "Independent Testing for AI Chat and Voice Agents",
    icon: "shield",
    metaTitle: "AI Agent Testing: Independent QA for Chat and Voice Agents",
    metaDescription:
      "An outside check of your AI chat or voice agent: real customer questions, answers checked against your own pages and policies, and a report your team can act on. Free 5-question check.",
    h1: "Your AI agent talks to customers. Has anyone",
    accent: "outside the vendor tested what it says?",
    intro:
      "Autobytee tests AI chat and voice agents the way your customers use them. We ask normal customer questions, check each answer against your own website, policies and prices, and report what is wrong, risky or missing. It is for businesses with a live agent and for agencies that build agents for clients.",
    detail:
      "Most agents are tested by the team that built them, with the questions they expected. Customers ask differently. We use ordinary questions only, no tricks or attacks, and we mark every answer right, wrong, or unsafe, with the page that proves it. We build AI voice and chat agents ourselves, so we know where they usually break.",
    need: "AI quality",
    ctaLabel: "Get a free 5-question check",
    deliverables: [
      { title: "Free 5-question check", body: "Five normal customer questions to your public agent, each answer marked right or wrong against your own pages." },
      { title: "100-question test", body: "A full test set built from your FAQs, policies and real customer topics, run on chat or phone, with a scored report." },
      { title: "Risk review", body: "Answers that promise refunds, give medical, legal or financial advice, or quote wrong prices, flagged first." },
      { title: "Retest after changes", body: "Every prompt, knowledge or model change can break answers that worked. We rerun the set and show what moved." },
      { title: "White-label reports for agencies", body: "Agencies can hand the report to their own clients under their name." },
    ],
    fits: [
      { title: "Clinics, insurers and lenders with a live agent", body: "A wrong answer about cover, prices or eligibility costs more than the agent saves." },
      { title: "Agencies that build agents", body: "An outside check before handover makes the launch easier to sign off." },
      { title: "Teams changing models or prompts", body: "You want proof the new version answers at least as well as the old one." },
    ],
    stack: ["Retell AI", "Vapi", "ElevenLabs", "OpenAI", "Claude", "Twilio", "Voiceflow", "Intercom Fin"],
    work: ["sara-ai-insurance-agent", "enterprise-iam", "school-management-system"],
    faqs: [
      { q: "Do you try to break or attack the agent?", a: "Not in the free check. We ask the questions an ordinary customer would ask. Adversarial testing is a separate, agreed piece of work." },
      { q: "Do you need access to our systems?", a: "Not for the free check, which uses your public chat or phone number. A full test can use a test line or staging copy you provide." },
      { q: "Which platforms do you test?", a: "Any agent we can talk to by chat or phone, whatever it is built on." },
      { q: "We built the agent ourselves. Why an outside test?", a: "Builders test the questions they expected. An outside tester finds the ones they didn't." },
    ],
  },
  {
    slug: "azure-ad-b2c-migration",
    name: "Azure AD B2C Migration to Entra External ID or Keycloak",
    icon: "shield",
    metaTitle: "Azure AD B2C Migration: Entra External ID or Keycloak",
    metaDescription:
      "Still on Azure AD B2C? We size your custom policies, plan the user and password move, and migrate you to Entra External ID or Keycloak without forcing password resets.",
    h1: "Still on Azure AD B2C? Plan the move",
    accent: "before your custom policies become the problem.",
    intro:
      "Autobytee moves customer sign-in off Azure AD B2C, to Microsoft Entra External ID or to Keycloak. We size your custom policies, plan how users and passwords move, and cut over one app at a time.",
    detail:
      "Azure AD B2C stopped being sold to new customers on 1 May 2025. Microsoft says it will support existing tenants until at least May 2030, and B2C Premium P2 features were retired in March 2026. The hard part of any move is the custom policies (Identity Experience Framework), which have to be rebuilt by hand, and passwords, which B2C does not export. Our team designed and runs a multi-tenant identity platform with more than a million logins a day.",
    need: "Identity & access",
    ctaLabel: "Get a free migration sizing",
    deliverables: [
      { title: "Free migration sizing", body: "We list your user flows and custom policies, what each one does, and how hard it is to rebuild on the target platform." },
      { title: "Target choice", body: "Entra External ID if you want to stay on Microsoft, Keycloak if you want control and no per-user pricing. We set out the trade-offs for your case." },
      { title: "Password move without resets", body: "Users sign in once on the new system while it checks their password against B2C in the background, then their account moves for good." },
      { title: "Policy rebuild", body: "Sign-up, sign-in, MFA, social logins, API connectors and claims, rebuilt and tested against the old behaviour." },
      { title: "App-by-app cutover", body: "Each application switches separately, with a way back, so a problem never takes every login down at once." },
    ],
    fits: [
      { title: "Teams with B2C custom policies", body: "The person who wrote the policies has left, and nobody wants to touch them." },
      { title: "Products that need features B2C won't get", body: "Microsoft builds new customer-identity features for Entra External ID only." },
      { title: "Companies weighing Keycloak", body: "You want your own identity server, multi-tenant organizations and no per-user bill." },
    ],
    proof: {
      figure: "1M+",
      label: "logins a day on one identity platform",
      line: "Our team designed and runs an enterprise multi-tenant identity platform with millions of users across 15 applications, for a company that operates in 150 countries.",
    },
    stack: ["Azure AD B2C", "Identity Experience Framework", "Microsoft Entra External ID", "Keycloak", "OpenID Connect", "SAML 2.0", "Microsoft Graph", ".NET", "Node.js"],
    work: ["enterprise-iam", "school-management-system", "cyrren-psx"],
    sources: [
      { label: "Microsoft: partners for Azure AD B2C to External ID migrations", href: "https://learn.microsoft.com/en-us/entra/external-id/customers/services-integration-partners" },
      { label: "Microsoft Tech Community: tools for Azure AD B2C migration", href: "https://techcommunity.microsoft.com/blog/microsoft-entra-blog/tools-for-azure-ad-b2c-migration-now-available/4525678" },
      { label: "Keycloak: upgrading guide", href: "https://www.keycloak.org/docs/latest/upgrading/index.html" },
    ],
    faqs: [
      {
        q: "Is Azure AD B2C being shut down?",
        a: "Not yet. It has not been sold to new customers since 1 May 2025, and Microsoft says it will support existing customers until at least May 2030. New customer-identity features go to Entra External ID.",
      },
      {
        q: "Can we export user passwords from Azure AD B2C?",
        a: "No. B2C does not expose password hashes. The usual answer is a gradual move: the new system checks each password against B2C the first time a user signs in, then keeps it.",
      },
      {
        q: "Entra External ID or Keycloak?",
        a: "External ID keeps you on Microsoft and its pricing. Keycloak is open source and self-hosted, with no per-user cost, but you run it. We help you choose before anything is built.",
      },
      {
        q: "How long does a migration take?",
        a: "It depends mostly on your custom policies. The free sizing gives you the list and our estimate before you commit to anything.",
      },
    ],
  },
  {
    slug: "cyber-resilience-act-readiness",
    name: "EU Cyber Resilience Act Readiness for Software Sellers",
    icon: "shield",
    metaTitle: "EU Cyber Resilience Act: Vulnerability Reporting Setup",
    metaDescription:
      "Selling software or plugins to EU customers? We set up the vulnerability reporting process and component list the EU Cyber Resilience Act asks for. Free public-page gap check.",
    h1: "Selling software to the EU? Get your",
    accent: "vulnerability reporting process in place.",
    intro:
      "Autobytee helps small software and plugin sellers prepare for the EU Cyber Resilience Act (CRA): a public way to report security problems, an internal process to handle them, and a list of the components inside your product. We are a small software studio, not a law firm, so we build the process and the paperwork and leave legal questions to your lawyer.",
    detail:
      "The CRA's reporting duty for actively exploited vulnerabilities has applied since 11 September 2026, and the full rules apply from 11 December 2027. It applies to makers outside the EU who sell products with digital elements to EU customers. Whether your product is covered depends on what you sell, so we start with a free look at your public pages.",
    need: "Compliance readiness",
    ctaLabel: "Get a free gap check",
    deliverables: [
      { title: "Free public-page gap check", body: "We read your public site and plugin or product listing and tell you whether a security contact, a disclosure policy and a security page can be found." },
      { title: "Security contact and disclosure policy", body: "A security.txt file, a plain-language policy for researchers who report problems, and a mailbox that reaches a real person." },
      { title: "Reporting process", body: "A written runbook for the 24-hour early warning, the 72-hour notification and the final report, with who does what." },
      { title: "Component list (SBOM)", body: "A machine-readable list of the libraries inside your product, generated from your build so it stays current." },
      { title: "Update and fix routine", body: "A repeatable way to ship security fixes and tell customers, so the process works on a bad day." },
    ],
    fits: [
      { title: "Plugin and theme sellers", body: "You sell a paid plugin, theme or add-on that customers in the EU install on their own sites." },
      { title: "Small SaaS and software vendors", body: "You ship installable or embedded software and have no named security contact yet." },
      { title: "Open-source maintainers who charge", body: "You offer paid support or a paid edition, which can bring the project into scope." },
    ],
    stack: ["CRA Article 14", "security.txt", "CycloneDX", "SPDX", "Dependency scanning", "Node.js", "PHP", "Python"],
    work: ["enterprise-iam", "cyrren-psx"],
    sources: [
      { label: "European Commission: Cyber Resilience Act", href: "https://digital-strategy.ec.europa.eu/en/policies/cyber-resilience-act" },
      { label: "ENISA: Single Reporting Platform", href: "https://www.enisa.europa.eu/" },
    ],
    faqs: [
      {
        q: "Does the Cyber Resilience Act apply to companies outside the EU?",
        a: "Yes, if they place products with digital elements on the EU market. Where you are based does not decide it. Whether your own product is in scope is a legal question, so check with a lawyer.",
      },
      {
        q: "When do the reporting rules start?",
        a: "The duty to report actively exploited vulnerabilities has applied since 11 September 2026. The rest of the regulation applies from 11 December 2027.",
      },
      {
        q: "Is free and open-source software covered?",
        a: "Software that is not offered commercially is outside the rules, but a paid edition, paid support or similar monetisation can bring it in scope. Ask a lawyer about your case.",
      },
      {
        q: "Do you give legal advice?",
        a: "No. We build the technical process and documents. Your lawyer decides what applies to you.",
      },
    ],
  },
  {
    slug: "mcp-server-authentication",
    name: "Secure Login for MCP Servers & AI Connectors",
    icon: "shield",
    metaTitle: "MCP Server Authentication: OAuth and SSO",
    metaDescription:
      "Your MCP server runs on a shared API key? We add OAuth sign-in, company SSO, per-user permissions and audit logs, so it works in ChatGPT and Claude.",
    h1: "Your product works with AI assistants. Now give it",
    accent: "a login that business customers accept.",
    intro:
      "Autobytee adds secure sign-in to MCP servers and AI connectors: OAuth 2.1, company single sign-on, permissions for each tool and a record of who did what. It is for SaaS companies that have opened their product to ChatGPT, Claude or Copilot.",
    detail:
      "Many first versions ask users to paste an API key. That is quick to ship, but ChatGPT cannot send a custom API key, and one shared key cannot tell your customer which employee did what. We add a proper sign-in to the server you already have. Our team runs an identity platform with more than a million logins a day.",
    need: "Identity & access",
    ctaLabel: "Get a connector check",
    deliverables: [
      { title: "Connector check", body: "We read your public setup guide, then your code with your permission, and list what stops a business customer from connecting, in order of importance." },
      { title: "OAuth 2.1 sign-in", body: "Users connect by signing in to your product instead of copying a key. Built to the MCP authorization specification, with the discovery documents that AI assistants look for." },
      { title: "Company single sign-on", body: "Your customer's staff sign in with Microsoft Entra ID, Okta or Google Workspace, and lose access when they leave the company." },
      { title: "Permissions for each tool", body: "Reading a record and deleting one should not need the same permission. We split your tools into scopes and check them on the server." },
      { title: "Separated customer data", body: "Every tool call tied to one user and one customer organisation, with automated tests that try to cross the line." },
      { title: "Audit log", body: "Who connected, which tool ran, on which record and when, in a form your customer's admin can search and export." },
    ],
    fits: [
      { title: "SaaS companies with an API-key connector", body: "Developers can use it, but customers ask when it will work in ChatGPT, or IT won't approve a shared key." },
      { title: "Teams about to launch a connector", body: "You want sign-in and permissions right the first time, before customers depend on a key you later have to withdraw." },
      { title: "Companies with an internal MCP server", body: "Staff already reach company data through AI tools, and security wants to know who can see what." },
    ],
    proof: {
      figure: "1M+",
      label: "logins a day on one identity platform",
      line: "Our team designed and runs an enterprise multi-tenant identity platform with millions of users across 15 applications, for a company that operates in 150 countries.",
    },
    codeSample: {
      line: "The difference between a shared key and a real sign-in, in a small Node.js server. The first version lets the right key in but has no idea who is using it. The second knows the user, and refuses a token that was made for another app.",
      before: {
        title: "One shared key, nobody identified",
        code: `app.post("/mcp", (req, res) => {
  const key = req.get("x-api-key");
  if (key !== process.env.MCP_KEY) {
    return res.sendStatus(401);
  }
  return runTool(req, res);
});`,
      },
      after: {
        title: "A signed-in user on every call",
        code: `async function signedInUser(req) {
  const token = (req.get("authorization") ?? "")
    .replace(/^Bearer /, "");
  try {
    const { payload } = await jwtVerify(token, signingKeys, {
      issuer: "https://login.example.com",
      audience: "https://mcp.example.com/mcp",
    });
    return payload.sub;
  } catch {
    return undefined;
  }
}

app.post("/mcp", async (req, res) => {
  const user = await signedInUser(req);
  if (!user) {
    const info = "https://mcp.example.com"
      + "/.well-known/oauth-protected-resource/mcp";
    res.set("WWW-Authenticate",
      \`Bearer resource_metadata="\${info}"\`);
    return res.sendStatus(401);
  }
  return runTool(req, res, user);
});`,
      },
      note: "We ran both versions with two test users. The first answered both and could not tell them apart. The second named each user, and refused an expired token, a token from another issuer, a token made for another app and the old shared key. A full setup also needs the discovery document this reply points to, plus a permission check on each tool.",
    },
    stack: ["Model Context Protocol", "OAuth 2.1", "OpenID Connect", "Keycloak", "SAML 2.0", "SCIM", "Microsoft Entra ID", "Okta", "Node.js", "TypeScript", "Python"],
    work: ["enterprise-iam", "school-management-system", "cyrren-psx"],
    sources: [
      { label: "Model Context Protocol: authorization specification (28 July 2026)", href: "https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization" },
      { label: "OpenAI: authentication for ChatGPT", href: "https://developers.openai.com/plugins/build/auth" },
      { label: "Claude: authentication for connectors", href: "https://claude.com/docs/connectors/building/authentication" },
      { label: "Keycloak: using Keycloak with MCP", href: "https://www.keycloak.org/securing-apps/mcp-authz-server" },
    ],
    faqs: [
      {
        q: "Does an MCP server need OAuth?",
        a: "The MCP specification makes authorization optional. If your server handles customer data over the web and you do add sign-in, the specification describes OAuth 2.1. In practice the AI assistants decide it for you: ChatGPT needs OAuth for any server that requires users to sign in.",
      },
      {
        q: "Can ChatGPT connect to an MCP server with an API key?",
        a: "Not with your own key. OpenAI's documentation says ChatGPT cannot present custom API keys. It supports OAuth, or servers that need no sign-in at all. Some other tools, mainly those for developers, can send a key in a request header.",
      },
      {
        q: "Can Claude connect with an API key?",
        a: "In some cases. Claude supports OAuth by default. Sending a fixed key in a request header is also possible, but availability has been limited, so check Claude's current documentation. When an organisation adds one key, everyone there shares it, so your server cannot tell which person is calling.",
      },
      {
        q: "Can we keep API keys for our developers?",
        a: "Yes. Many products offer both: sign-in for people using an AI assistant, and keys for scripts and servers. We keep your current keys working while customers move over.",
      },
      {
        q: "Does Keycloak work with MCP?",
        a: "Yes, with some setup. Keycloak's own documentation covers MCP. One part of the newer specification, called resource indicators, is marked experimental there, so we either switch it on and test it or set the token audience another way. If you use Auth0, Okta, Entra ID or your own login, we work with that instead.",
      },
      {
        q: "Do you build the MCP server too?",
        a: "We can. If you already have one, we leave the tools as they are and work on sign-in, permissions and logging.",
      },
      {
        q: "Will you test our server without asking?",
        a: "No. Before you give written permission we only read what is public, such as your setup guide and changelog. We never call your tools to prove a point.",
      },
      {
        q: "Have you done this for an MCP server before?",
        a: "As a package for AI connectors, this is a new service. The work inside it isn't: OAuth, single sign-on, permissions and audit trails are what our team builds and runs every day. We start with a small, fixed-price check so you can judge us on your own product first.",
      },
    ],
  },
  {
    slug: "uae-e-invoicing-integration",
    name: "UAE E-Invoicing for Custom Software",
    icon: "enterprise",
    metaTitle: "UAE E-Invoicing Integration for Custom Software",
    metaDescription:
      "We connect custom billing, ERP and industry software to an accredited UAE e-invoicing provider: field mapping, PINT AE data, credit notes and error handling.",
    h1: "Get your own software ready for UAE e-invoicing,",
    accent: "before your customers have to ask.",
    intro:
      "Autobytee connects custom software to the UAE e-invoicing system through an accredited service provider. It is for software companies whose billing, ERP, clinic, school, garage or property product is used in the UAE, and for UAE businesses that run a system built for them.",
    detail:
      "UAE businesses with yearly revenue under AED 50 million must appoint an accredited provider by 31 March 2027 and go live by 1 July 2027. Larger businesses go live on 1 January 2027. Standard accounting tools are adding this themselves. Custom software needs someone to do the work, and one connector can cover every UAE customer you have.",
    need: "SaaS or portal",
    ctaLabel: "Get a field check",
    deliverables: [
      { title: "Field check", body: "Send us a sample invoice with the private details removed. We compare it with the required UAE fields and list what is missing, unclear or in the wrong format." },
      { title: "Data model changes", body: "New fields, invoice types, and buyer and seller identifiers added to your product, with a plan for older customer records that don't have them." },
      { title: "Provider connection", body: "Your software sends invoices to an accredited service provider that you or your customer choose, and receives the result back." },
      { title: "Credit notes and corrections", body: "Refunds, cancellations and price changes sent as electronic credit notes and linked to the original invoice." },
      { title: "Errors your users can fix", body: "Rejected invoices shown in plain words, with safe retries that don't send the same invoice twice, and a record of every attempt." },
      { title: "Monitoring and rule changes", body: "After go-live we can watch for failed invoices and update the connector when the official guidance or your provider changes." },
    ],
    fits: [
      { title: "Software companies with UAE customers", body: "Your product creates invoices, and customers will soon ask whether it is ready. Build it once and every UAE customer can use it." },
      { title: "UAE businesses with an in-house system", body: "Your invoices come from software built for you, so no ready-made plug-in exists for it." },
      { title: "Accountants and IT partners", body: "You advise the client and look after the relationship. We do the development work behind it." },
    ],
    stack: ["PINT AE", "Peppol", "XML", "REST APIs", "Webhooks", "Node.js", "TypeScript", "Python", "PostgreSQL"],
    work: ["enterprise-iam", "school-management-system", "cyrren-psx"],
    sources: [
      { label: "UAE Ministry of Finance: scope and timelines for electronic invoicing", href: "https://mof.gov.ae/en/news/ministry-of-finance-announces-the-issuance-of-two-ministerial-decisions-on-the-scope-of-obligations-and-the-timelines-for-implementing-the-electronic-invoicing-system-2/" },
      { label: "UAE Ministry of Finance: e-invoicing programme overview (30 June 2026)", href: "https://mof.gov.ae/wp-content/uploads/2026/06/UAE-eInvoicing-Programme-30June2026.pdf" },
      { label: "RSM UAE: penalties, scope and timeline", href: "https://www.rsm.global/uae/node/272" },
    ],
    faqs: [
      {
        q: "When does UAE e-invoicing become mandatory?",
        a: "Businesses with yearly revenue of AED 50 million or more go live on 1 January 2027. Those below AED 50 million must appoint an accredited service provider by 31 March 2027 and go live by 1 July 2027. Government entities go live on 1 October 2027.",
      },
      {
        q: "Is Autobytee an accredited service provider?",
        a: "No. Only providers accredited by the Ministry of Finance can exchange e-invoices and report them. We do the software work between your product and the accredited provider you or your customer appoint.",
      },
      {
        q: "Is a PDF invoice enough?",
        a: "No. An e-invoice is structured data in the UAE format, called PINT AE, sent through an accredited provider. You can still give customers a PDF to read, but it doesn't replace the electronic version.",
      },
      {
        q: "Are sales to consumers included?",
        a: "Not for now. Sales from a business to a consumer are outside the system at the moment, and some other activities are excluded too. Your tax adviser can confirm what applies to you.",
      },
      {
        q: "What are the penalties for missing the date?",
        a: "Published guidance on Cabinet Decision No. 173 of 2026 gives AED 5,000 for failing to implement the system, and AED 5,000 for each further month or part of one, up to AED 50,000 in any 12 months. Separate penalties apply to invoices that are not sent.",
      },
      {
        q: "Can each of our customers use a different provider?",
        a: "Yes, if it is designed that way. Each business appoints its own provider, so for software companies we keep the provider connection separate from the invoice logic. Adding a second provider then means one new connection, not a rebuild.",
      },
      {
        q: "Do you give tax advice?",
        a: "No. We build and test the software. Questions about which transactions are in scope, or how to treat them, belong with your tax adviser or the Federal Tax Authority.",
      },
      {
        q: "Have you connected a product to the UAE system before?",
        a: "Not yet. This is a new service for us. Connecting business software to outside systems, with permissions, error handling and records, is work we do already. We start with a small, fixed-price field check and test connection, so you can judge us before the full project.",
      },
    ],
  },
  {
    slug: "web-mobile-apps",
    name: "Web & Mobile Applications",
    icon: "app",
    metaTitle: "Custom Web & Mobile App Development",
    metaDescription:
      "Custom web, iOS and Android app development on a fixed scope, billed by milestone. One backend shared with your website or SaaS, and you own the code.",
    h1: "Custom web and mobile app development,",
    accent: "built around real tasks.",
    intro:
      "We build iOS, Android and web applications designed around what your customers and staff need to do. They share one backend with your website or SaaS product, so nothing is built twice.",
    detail:
      "We start with the riskiest part of the app, whether that is sign-in, payments or the core screen, so you see something working early. Every app is built with access control, testing and deployment in place from the first milestone, and handed over with the code in your repository and the app on your accounts.",
    need: "Web or mobile app",
    ctaLabel: "Request a scope & quote",
    deliverables: [
      { title: "iOS and Android apps", body: "Mobile apps for your customers or staff, published under your own store accounts." },
      { title: "Web applications", body: "Fast, accessible web apps that work on any device." },
      { title: "App UI and UX", body: "Screens designed around the tasks people actually do, tested with real data." },
      { title: "API and backend", body: "One secure backend for your web app, mobile app and integrations." },
      { title: "Sign-in and roles", body: "Accounts, permissions and single sign-on designed by an identity team." },
      { title: "Testing and release", body: "Automated tests and a release process, so the live app is the tested app." },
    ],
    fits: [
      { title: "Businesses digitising a service", body: "Give customers an app for bookings, orders, payments or records." },
      { title: "Organisations with field or campus staff", body: "Apps for teams who work away from a desk, with the right access for each role." },
      { title: "Founders with a product idea", body: "A first version that works, built so it can grow." },
    ],
    stack: ["React", "Next.js", "TypeScript", "Node.js", "NestJS", "Fastify", "PostgreSQL", "Playwright"],
    work: ["school-management-system", "cyrren-psx"],
    faqs: [
      {
        q: "Do you build native or cross-platform apps?",
        a: "We choose per project. Cross-platform suits most business apps and means one codebase for iOS and Android; native fits apps that need specific device features.",
      },
      {
        q: "Who publishes the app to the App Store and Google Play?",
        a: "We do the release work, under your own developer accounts, so the app and its listing belong to you.",
      },
      {
        q: "How much does an app cost?",
        a: "It depends on scope, so we scope first and quote a fixed price in US dollars, billed by milestone.",
      },
    ],
  },
  {
    slug: "saas-b2b-portals",
    name: "SaaS Products & B2B Portals",
    icon: "platform",
    metaTitle: "SaaS & B2B Portal Development Services",
    metaDescription:
      "SaaS product and B2B portal development from MVP to launch: multi-tenant sign-in, payments, dashboards and portals shaped around how your organisation works.",
    h1: "SaaS product and B2B portal development,",
    accent: "from first version to launch.",
    intro:
      "We take SaaS ideas from zero to live with sign-in, payments and dashboards, and build B2B portals shaped around how your organisation works. We run our own products, so we know what launch takes.",
    detail:
      "Multi-tenant products live or die on identity: each customer's data kept apart, each user seeing only what their role allows, and enterprise customers able to sign in with their own provider. That is our core practice, so it is designed in from the first milestone rather than retrofitted when a big customer asks for it.",
    need: "SaaS or portal",
    ctaLabel: "Request a scope & quote",
    deliverables: [
      { title: "MVP to launch", body: "A first version scoped to what your first customers need, then built and launched in milestones." },
      { title: "Multi-tenant architecture", body: "Each customer organisation isolated, with its own users, roles and settings." },
      { title: "Sign-in and payments", body: "Accounts, SSO, subscriptions, card payments and wallets." },
      { title: "Dashboards and reporting", body: "Clear views of the numbers your users care about, from live data." },
      { title: "B2B portals", body: "Portals for customers, partners or agents, built around your own process and rules." },
      { title: "Admin and support tools", body: "Back-office screens to onboard customers, manage plans and help users." },
    ],
    fits: [
      { title: "Founders launching a SaaS product", body: "Get to paying customers with a product built to scale, not a demo to throw away." },
      { title: "Companies with a manual process", body: "Move ordering, booking or onboarding from email and spreadsheets into a portal." },
      { title: "SaaS teams moving upmarket", body: "Add the SSO, roles and audit logs enterprise buyers expect." },
    ],
    stack: ["Next.js", "React", "Node.js", "NestJS", "PostgreSQL", "Stripe", "Keycloak", "Cloudflare Workers"],
    work: ["cyrren-psx", "ai-chatbot", "school-management-system"],
    faqs: [
      {
        q: "Can you build a SaaS MVP?",
        a: "Yes. We scope the smallest version that early customers will pay for, build it in milestones and launch it, with sign-in and payments in place.",
      },
      {
        q: "How do you keep each customer's data separate?",
        a: "Tenant isolation is designed in from the start: every record belongs to an organisation, access is denied by default, and each user sees only what their role allows.",
      },
      {
        q: "How long does a B2B portal take?",
        a: "As a reference point, a 12-module B2B booking portal with card and wallet payments was planned as 5 milestones over roughly 16 weeks.",
      },
    ],
  },
  {
    slug: "business-websites",
    name: "Business Websites",
    icon: "web",
    metaTitle: "Business Website Design & Development",
    metaDescription:
      "Fast, SEO-ready business websites and landing pages that turn visitors into enquiries. Around 300 built for schools, dental clinics, real estate and more.",
    h1: "Business website design and development,",
    accent: "built to bring in enquiries.",
    intro:
      "We design and build fast, modern business websites and landing pages, SEO-ready from day one, with enquiries routed to a form, a booking calendar or an AI assistant.",
    detail:
      "Our team has built around 300 websites for schools, dental clinics, real estate agencies and other businesses. Every site is built for speed on mobile, clear calls to action and search engines, and handed over on your own domain and hosting accounts.",
    need: "Website",
    ctaLabel: "Request a scope & quote",
    deliverables: [
      { title: "Business websites", body: "Multi-page sites that explain what you do and why customers should choose you." },
      { title: "Landing pages", body: "Focused pages for a campaign, a service or a launch, built to convert." },
      { title: "SEO-ready builds", body: "Clean page structure, titles, descriptions, structured data, sitemaps and fast load times." },
      { title: "Enquiry handling", body: "Forms, booking calendars or an AI assistant, so no enquiry goes unanswered." },
      { title: "Mobile-first design", body: "Designed for the phone first, where most of your visitors arrive." },
      { title: "Hosting and handover", body: "Deployed on your domain and accounts, with no licence fee to us." },
    ],
    fits: [
      { title: "Schools", body: "Admissions information, events and enquiries in one place for parents." },
      { title: "Dental and medical clinics", body: "Treatments, fees and appointment requests that work on any phone." },
      { title: "Real estate agencies", body: "Listings and lead capture that send serious buyers straight to your team." },
    ],
    proof: {
      figure: "300",
      label: "websites built, give or take",
      line: "For schools, dental clinics, real estate agencies and other businesses.",
    },
    stack: ["Next.js", "React", "Static sites", "Cloudflare Pages", "Structured data"],
    work: ["business-websites"],
    faqs: [
      {
        q: "Are your websites SEO-friendly?",
        a: "Yes. Each page gets its own title and description, a clean heading structure, structured data and a sitemap, and is built to load fast on mobile.",
      },
      {
        q: "Can you redesign our existing website?",
        a: "Yes. We keep what already ranks and works, and redirect old addresses to new ones so you do not lose search traffic.",
      },
      {
        q: "Who owns the website?",
        a: "You do. It runs on your domain and hosting accounts and the code is yours.",
      },
    ],
  },
  {
    slug: "enterprise-systems",
    name: "Enterprise Systems & Custom Platforms",
    icon: "enterprise",
    metaTitle: "Enterprise Software & Custom Platform Development",
    metaDescription:
      "Custom enterprise software: multi-tenant platforms, management systems and integrations for organisations with many roles and sites, delivered in milestones.",
    h1: "Enterprise software and custom platforms,",
    accent: "planned in modules, delivered in milestones.",
    intro:
      "We build multi-tenant platforms, management systems and integrations for organisations with many roles, sites and rules. Access control and audit are designed in from the first milestone.",
    detail:
      "Large systems fail when they are built all at once. We break yours into modules and milestones with a fixed price for each, start with the riskiest part, and deliver working pieces you can use and test. Each one runs on your infrastructure, with the code in your repository.",
    need: "Something else",
    ctaLabel: "Request a scope & quote",
    deliverables: [
      { title: "Multi-tenant platforms", body: "One platform serving many organisations, campuses or branches, each kept apart." },
      { title: "Management systems", body: "Systems for schools, clinics, operations or finance that keep one record and one source of truth." },
      { title: "Integrations", body: "Connections to your directory, ERP, payment and messaging systems." },
      { title: "Role-based access and audit", body: "Fine-grained permissions for every role and an audit log nobody can edit." },
      { title: "Data migration", body: "Moving records from old systems and spreadsheets without losing history." },
      { title: "Testing at scale", body: "Automated tests across the system, so changes do not break what already works." },
    ],
    fits: [
      { title: "Multi-site organisations", body: "School groups, clinic chains and businesses with many branches and roles." },
      { title: "Teams replacing legacy software", body: "Move off an old system in stages, without stopping daily work." },
      { title: "Regulated or audited work", body: "Access, approvals and records that stand up to review." },
    ],
    proof: {
      figure: "756",
      label: "automated tests behind one school platform",
      line: "Smart School keeps every school's data apart, denies access by default and has an audit log nobody can edit.",
    },
    stack: ["NestJS", "Fastify", "Next.js", "PostgreSQL", "Drizzle", "Keycloak", "Cloudflare R2", "Playwright"],
    work: ["school-management-system", "enterprise-iam"],
    faqs: [
      {
        q: "How do you price a large system?",
        a: "We break it into modules and milestones and agree a fixed price for each before work starts. You pay as working pieces are delivered.",
      },
      {
        q: "Can you work with our in-house team?",
        a: "Yes. We can own a module, the identity layer or the whole build, and hand everything over with documentation.",
      },
      {
        q: "Where will the system run?",
        a: "On your cloud or servers. The code lives in your repository and there is no licence fee to us.",
      },
    ],
  },
  {
    slug: "ugc-video-ads",
    name: "UGC Video Ads",
    icon: "spark",
    metaTitle: "UGC Video Ads for TikTok, Reels & Shorts",
    metaDescription:
      "Short UGC-style video ads for TikTok, Instagram Reels and YouTube Shorts: hooks, scripts, captions and edits built to stop the scroll and sell.",
    h1: "UGC video ads,",
    accent: "made to stop the scroll.",
    intro:
      "We script, produce and edit short vertical video ads in the style people actually watch on TikTok, Instagram Reels and YouTube Shorts: a strong hook in the first two seconds, a clear demo, and one call to action.",
    detail:
      "Every video is captioned for sound-off viewing and delivered in the sizes each platform needs, with hook variations so you can test what works. The samples below are ads we made for our own products.",
    need: "UGC videos",
    ctaLabel: "Request a video quote",
    deliverables: [
      { title: "Hooks and scripts", body: "Opening lines written for the first two seconds, then a script built around one problem and one result." },
      { title: "Creator-led or faceless", body: "Videos with a person on camera, or screen-led product demos when your product is the star." },
      { title: "Product demo footage", body: "Your app, site or product shown doing the job, with the key moment highlighted." },
      { title: "Captions for sound-off", body: "Burnt-in captions sized for phones, because most feeds play muted." },
      { title: "Every format", body: "9:16 for Reels, TikTok and Shorts, plus 4:5 and 1:1 cuts for feeds and ads." },
      { title: "Variations to test", body: "Several hooks and endings per video, so your ads can find the version that converts." },
    ],
    fits: [
      { title: "SaaS and apps", body: "Show the product solving a real problem in fifteen seconds, without a long demo." },
      { title: "Online stores", body: "Product videos for ads and product pages that show the item in use." },
      { title: "Local businesses", body: "Clinics, schools and agencies that want to explain what they do in one short video." },
    ],
    stack: ["9:16 vertical video", "TikTok", "Instagram Reels", "YouTube Shorts", "Meta ads", "Burnt-in captions"],
    work: ["ai-chatbot", "school-management-system", "cyrren-psx"],
    samples: [
      { src: "/work/ugc/sara.mp4", poster: "/work/ugc/sara.webp", title: "Sara, AI front desk", caption: "A late-night patient message answered and booked." },
      { src: "/work/ugc/school.mp4", poster: "/work/ugc/school.webp", title: "Smart School fees", caption: "Billing a whole campus in one click." },
      { src: "/work/ugc/cyrren.mp4", poster: "/work/ugc/cyrren.webp", title: "Cyrren PSX", caption: "Every chart checked after the close." },
    ],
    faqs: [
      {
        q: "What is a UGC video ad?",
        a: "A short, vertical video in the style of content people post themselves, rather than a polished commercial. It usually starts with a hook, shows the product in use and ends with one clear action.",
      },
      {
        q: "Are UGC ads presented as real customer reviews?",
        a: "No. Our ads are scripted and paid for, and we never present them as unpaid reviews. Creators speak as themselves, and platform rules on paid partnerships are followed.",
      },
      {
        q: "What do you need from us?",
        a: "Access to your product or a sample, your offer, and who you sell to. We write the hooks and scripts and send them to you for approval before production.",
      },
      {
        q: "Do you run the ad campaigns too?",
        a: "We deliver finished files ready to upload. Running and optimising campaigns can be scoped separately.",
      },
    ],
  },
  {
    slug: "seo-geo",
    name: "SEO & AI Search (GEO)",
    icon: "globe",
    metaTitle: "SEO & GEO: Rank on Google and in AI Answers",
    metaDescription:
      "Technical SEO and generative engine optimisation (GEO), so your business is found on Google and named in answers from ChatGPT, Perplexity and AI Overviews.",
    h1: "SEO and AI search optimisation,",
    accent: "so buyers find you first.",
    intro:
      "Buyers now search in two places: Google, and AI assistants such as ChatGPT, Perplexity and Google's AI Overviews. We make your site easy for both to read, trust and recommend.",
    detail:
      "SEO covers the technical health, structure and content that search engines rank. GEO (generative engine optimisation) covers what AI assistants need to quote you: clear facts, answer-ready pages and access for their crawlers. We use the same methods on our own site.",
    need: "SEO & AI search (GEO)",
    ctaLabel: "Request an SEO & GEO review",
    deliverables: [
      { title: "Technical SEO audit and fixes", body: "Crawling, indexing, speed, mobile, redirects and broken pages found and fixed." },
      { title: "Page structure and metadata", body: "Titles, descriptions and headings written around what your buyers search for." },
      { title: "Structured data", body: "Schema.org markup for your business, services, products and FAQs, so search engines understand each page." },
      { title: "Content around buyer questions", body: "Service pages and guides that answer the questions people ask before they buy." },
      { title: "AI search readiness (GEO)", body: "An llms.txt file, crawler rules for AI assistants, and clear facts about your business they can quote." },
      { title: "Search Console and reporting", body: "Google Search Console set up and a plain monthly report on rankings, clicks and enquiries." },
    ],
    fits: [
      { title: "B2B and SaaS companies", body: "Rank for the problems your product solves and get named when buyers ask an AI assistant for options." },
      { title: "Clinics, schools and local businesses", body: "Show up for searches in your area, with the details people check before they call." },
      { title: "Online stores", body: "Product and category pages that search engines can read, rank and show with prices and reviews." },
    ],
    stack: ["Google Search Console", "Schema.org structured data", "llms.txt", "Core Web Vitals", "Sitemaps", "Next.js"],
    work: ["business-websites"],
    faqs: [
      {
        q: "What is GEO?",
        a: "Generative engine optimisation: making your business easy for AI assistants such as ChatGPT, Perplexity and Google's AI Overviews to find, understand and recommend in their answers.",
      },
      {
        q: "Can you guarantee first place on Google?",
        a: "No one can honestly guarantee a ranking. We fix what holds your site back, build pages around what buyers search for, and report on the results every month.",
      },
      {
        q: "How long does SEO take to show results?",
        a: "Technical fixes can show within weeks. Rankings for competitive searches usually take several months of steady work.",
      },
      {
        q: "Do you work on sites you did not build?",
        a: "Yes. We start with an audit of your existing site and fix it in place, without a rebuild unless it is needed.",
      },
    ],
  },
];

export const servicePage = (slug: string) => servicePages.find((page) => page.slug === slug);

/** Address of a service page, for links. */
export const servicePath = (slug: string) => `/services/${slug}`;
