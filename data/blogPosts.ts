/**
 * Guides. Each one opens with a short answer (shown on the page and used as
 * the description), then the detail, a FAQ and its sources. Add a post by
 * adding an entry here: /blog, the post page, the sitemap and llms.txt follow.
 *
 * Facts that come from outside sources are listed under `sources`. Figures
 * from Keycloak's sizing guide change between releases, so the post says so.
 */

export type Block = { p: string } | { ul: string[] } | { ol: string[] };

export type BlogPost = {
  slug: string;
  title: string;
  /** <title>, under 70 characters. */
  metaTitle: string;
  /** Meta description, 50 to 160 characters. */
  description: string;
  published: string; // ISO date
  updated: string; // ISO date
  readMinutes: number;
  /** The answer in two or three sentences. Shown first. */
  answer: string;
  sections: { h: string; blocks: Block[] }[];
  faqs: { q: string; a: string }[];
  sources: { title: string; url: string }[];
  /** Service page this guide leads into. */
  service: string;
};

export const author = "Autobytee team";

export const blogPosts: BlogPost[] = [
  {
    slug: "keycloak-organizations-vs-realms",
    title: "Keycloak Organizations vs realms: which one for multi-tenant B2B SaaS?",
    metaTitle: "Keycloak Organizations vs Realms for B2B SaaS",
    description:
      "Realms isolate identity domains, Organizations group users inside one realm. How to choose for a multi-tenant B2B SaaS, and when to combine them.",
    published: "2026-12-13",
    updated: "2026-12-13",
    readMinutes: 6,
    answer:
      "For most B2B SaaS products, use one realm with Keycloak Organizations. Keep separate realms only for customers that need fully isolated identity: their own users, password policy, themes or compliance boundary. Realms isolate identity domains, while Organizations group users inside one realm.",
    sections: [
      {
        h: "What each one is",
        blocks: [
          {
            p: "A realm is a self-contained identity space in Keycloak. It has its own users, clients, roles, identity providers and settings, and nothing is shared with the realm next to it.",
          },
          {
            p: "Organizations are a newer feature for grouping users inside a single realm. They arrived as a technology preview in Keycloak 25 and became a supported feature in Keycloak 26. An organization can have its own members, linked identity providers and email domains, which is what B2B products need when each customer signs in through its own company login.",
          },
          {
            p: "Organizations distinguish managed members, whose accounts belong to the organization, from unmanaged members, who are regular realm users that have been added to it. From Keycloak 26 a user can belong to more than one organization.",
          },
        ],
      },
      {
        h: "Choose Organizations when",
        blocks: [
          {
            ul: [
              "All customers use the same product, with the same applications (clients), roles and login experience.",
              "Each customer should be able to bring its own identity provider for single sign-on, routed by email domain.",
              "You expect many customers, and onboarding one should be an API call rather than a copy of configuration.",
              "Your own staff, partners or consultants need access to several customers with one account.",
            ],
          },
        ],
      },
      {
        h: "Choose separate realms when",
        blocks: [
          {
            ul: [
              "A customer needs a hard boundary: its own administrators, password and session policy, branding, or a contractual requirement that its identities are kept apart.",
              "You have a small number of large customers, so configuration duplication is manageable.",
              "Different customers need different Keycloak settings that cannot be expressed per organization.",
            ],
          },
        ],
      },
      {
        h: "The cost of a realm per customer",
        blocks: [
          {
            p: "A realm per tenant looks clean, and it isolates well. The price is operational. Every realm needs its own copy of clients, client scopes, mappers and flows, so a change to your application has to be rolled out across all of them, and configuration drifts unless you automate it.",
          },
          {
            p: "There is a scale cost as well. Keycloak's own design discussion for multi-tenancy lists using realms as tenants as a concern, and community reports describe admin and login slowdowns once realms number in the hundreds. Treat that as a reason to load test with your real tenant count, not as a fixed limit, because it depends on version, database and hardware.",
          },
        ],
      },
      {
        h: "A hybrid is common",
        blocks: [
          {
            p: "The two are not exclusive. A typical layout is one main realm with Organizations for the ordinary customer base, plus a few dedicated realms for customers with hard isolation requirements, or one realm per region when data residency requires it.",
          },
        ],
      },
      {
        h: "What to decide before the first customer",
        blocks: [
          {
            ol: [
              "Which customers truly need isolation, and which only need separation of their data.",
              "How your application learns the tenant: from the organization claim in the token, or from your own database.",
              "Who administers each organization, and how much of that you delegate to the customer.",
              "How a customer's identity provider is added, tested and rotated, and who owns that process.",
              "If you simulate tenants today with groups, how you will move them to organizations without breaking sessions.",
            ],
          },
          {
            p: "Check the release notes for the Keycloak version you run. Organizations are a newer feature and capabilities continue to be added, so confirm that the ones you need exist in your version.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Are Keycloak Organizations production ready?",
        a: "Organizations are a supported feature from Keycloak 26. Check the release notes of the version you run, because capabilities continue to be added.",
      },
      {
        q: "Can a user belong to more than one organization?",
        a: "Yes. From Keycloak 26 a user can be a member of several organizations, and the token reflects the memberships.",
      },
      {
        q: "Should each B2B customer get its own realm?",
        a: "Only if the customer needs hard isolation or the number of customers stays small. Otherwise one realm with Organizations avoids duplicating configuration across many realms.",
      },
    ],
    sources: [
      {
        title: "Keycloak: Support for Customer Identity and Access Management and multi-tenancy (Keycloak 25 announcement)",
        url: "https://www.keycloak.org/2024/06/announcement-keycloak-organizations",
      },
      {
        title: "Red Hat build of Keycloak 26: Managing organizations",
        url: "https://docs.redhat.com/en/documentation/red_hat_build_of_keycloak/26.0/html/server_administration_guide/managing_organizations",
      },
      {
        title: "Keycloak GitHub discussion: multi-tenancy design",
        url: "https://www.github.com/keycloak/keycloak/discussions/23948",
      },
      {
        title: "Keycloak forum: Organizations vs multi-realm in a B2B SaaS",
        url: "https://forum.keycloak.org/t/organizations-vs-multi-realm-for-delegated-user-role-administration-in-a-b2b-saas/31300",
      },
    ],
    service: "keycloak-consulting",
  },

  {
    slug: "migrate-auth0-to-keycloak",
    title: "How to migrate from Auth0 to Keycloak without forcing password resets",
    metaTitle: "Migrate from Auth0 to Keycloak Without Password Resets",
    description:
      "A practical plan to move users, passwords, apps and MFA from Auth0 to Keycloak: the hash export, bulk import vs gradual migration, and the cutover.",
    published: "2026-12-13",
    updated: "2026-12-13",
    readMinutes: 7,
    answer:
      "You can move users from Auth0 to Keycloak without password resets, but Auth0 does not return password hashes through its API. You request a one-time export from Auth0 support, then either import hashes that Keycloak can verify or migrate users gradually as they sign in. Plan the rest of the work around applications, tokens and MFA, not only users.",
    sections: [
      {
        h: "1. Take an inventory first",
        blocks: [
          {
            p: "Users are the easy part. List everything that depends on Auth0 before choosing a method:",
          },
          {
            ul: [
              "Every application and API, with its protocol (OIDC or SAML) and redirect URLs.",
              "Database connections, social connections and enterprise connections.",
              "Rules, Actions and hooks that add claims, call services or block logins.",
              "Roles, permissions and organizations, and how each application reads them from the token.",
              "MFA factors in use, and machine-to-machine applications.",
            ],
          },
          {
            p: "The application list usually decides the timeline. A service that reads an Auth0-specific claim, or a partner who needs weeks of notice to change a SAML certificate, takes longer than moving ten thousand users.",
          },
        ],
      },
      {
        h: "2. Getting users and hashes out of Auth0",
        blocks: [
          {
            p: "Profile data can be exported with Auth0's bulk export or the Management API. Password hashes are different. Auth0 lets you request a PGP-encrypted export of password hashes and MFA secrets through a support case. It is a one-time file, it is not available later through the API, and it does not include user metadata, so you merge it with the profile export.",
          },
          {
            p: "Treat that file as the most sensitive data you will handle in the project. Agree who may open it, decrypt it on a locked-down machine, and delete every copy after the import.",
          },
        ],
      },
      {
        h: "3. Two ways to keep passwords working",
        blocks: [
          {
            p: "Bulk import with hashes. Import users with their existing hashes so that Keycloak can verify the first login. Keycloak's built-in hashing is PBKDF2 and Argon2. If your hashes use another algorithm, such as the bcrypt hashes Auth0 database connections use, Keycloak needs a password hash provider that can verify them. Confirm the algorithm from the export itself, and test that a migrated user can sign in and that the hash is upgraded to your realm's policy on your Keycloak version.",
          },
          {
            p: "Gradual (trickle) migration. Keycloak is connected to Auth0 as an external user store. On a user's first login Keycloak checks the password against Auth0, stores it in its own hashing and marks the user as migrated. Nobody needs a reset, and you do not need the hash export. The cost is that Auth0 must stay available until the active users have moved, and users who never log in during that window need a reset or an invitation.",
          },
          {
            p: "Choose bulk import when you can obtain the export and verify the algorithm. Choose gradual migration when you cannot, or when you want to move users slowly and watch for problems.",
          },
        ],
      },
      {
        h: "4. Move the applications and their tokens",
        blocks: [
          {
            ul: [
              "Create Keycloak clients for each application and repoint redirect URLs, the issuer and the JSON Web Key Set (JWKS) address.",
              "Rebuild what Actions did to tokens with Keycloak protocol mappers, and keep claim names stable so applications do not change.",
              "Map roles and permissions to realm or client roles, or to organizations if you serve several customers.",
              "Expect every user to sign in again at cutover, because sessions and refresh tokens do not move between systems.",
              "Recreate enterprise single sign-on connections as identity providers, and give each customer's IT team the new metadata or URLs early.",
            ],
          },
        ],
      },
      {
        h: "5. Plan MFA separately",
        blocks: [
          {
            p: "Whether a second factor can be carried over depends on the factor and on the tooling you use for the import. Decide per factor. Where a secret cannot be moved, tell users in advance and let them enrol again on first login, with a clear fallback for people who lose access.",
          },
        ],
      },
      {
        h: "6. Cut over in stages, with a way back",
        blocks: [
          {
            ol: [
              "Run Keycloak in parallel with a copy of the data and test each application against it.",
              "Move one low-risk application first, then the rest in order of risk.",
              "Keep Auth0 and its tenant intact until a defined date, so a rollback is a configuration change.",
              "Rehearse the rollback before the cutover day, not during it.",
              "Monitor failed logins and password-verification errors for the first week.",
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Can I get password hashes from the Auth0 Management API?",
        a: "No. Auth0 provides password hashes and MFA secrets as a one-time encrypted export that you request through a support case.",
      },
      {
        q: "Do users have to reset their passwords after the move?",
        a: "Not if Keycloak can verify the exported hashes or you migrate gradually on first login. Users whose hashes cannot be verified and who never log in during a gradual migration will need a reset.",
      },
      {
        q: "How long does an Auth0 to Keycloak migration take?",
        a: "It depends on the number of applications and customers' single sign-on connections more than on the number of users. Small estates can move in weeks. Estates with many integrations or partners need longer, because each one has to be changed and tested.",
      },
    ],
    sources: [
      {
        title: "Auth0 docs: Import and export user data",
        url: "https://auth0.com/docs/manage-users/user-migration/user-migration-scenarios",
      },
      {
        title: "Auth0 support: Migrate users using the password hashes export",
        url: "https://support.auth0.com/center/s/article/How-to-Use-the-Password-Hashes-Export-from-Auth0",
      },
      {
        title: "Auth0 blog: How to migrate users to Auth0, a technical guide (bulk and trickle methods)",
        url: "https://auth0.com/blog/how-to-migrate-users-to-auth0-a-technical-guide/",
      },
      {
        title: "Keycloak forum: Migrating users with existing passwords",
        url: "https://forum.keycloak.org/t/migrating-users-with-existing-password/16406",
      },
    ],
    service: "identity-access-management",
  },

  {
    slug: "sso-for-b2b-saas",
    title: "SSO for B2B SaaS: SAML, OIDC and SCIM, and what enterprise buyers ask for",
    metaTitle: "SSO for B2B SaaS: SAML, OIDC and SCIM Explained",
    description:
      "What enterprise buyers expect from a B2B SaaS login: SAML and OIDC single sign-on, SCIM provisioning, MFA and audit logs, and how to build it.",
    published: "2026-12-13",
    updated: "2026-12-13",
    readMinutes: 6,
    answer:
      "Enterprise buyers expect single sign-on through their own identity provider using SAML 2.0 or OpenID Connect, user provisioning with SCIM, MFA enforced by their provider, and exportable audit logs. Workforce procurement still names SAML most often, so support both protocols per customer and add SCIM so accounts are removed when people leave.",
    sections: [
      {
        h: "What a security questionnaire asks",
        blocks: [
          {
            p: "\"Do you support SSO?\" is only the first question. Enterprise security reviews usually ask the following, and each needs a specific answer rather than a general statement about security:",
          },
          {
            ul: [
              "Can our employees sign in through our identity provider with SAML 2.0 or OpenID Connect?",
              "Can we enforce MFA at our provider, and does your application respect it?",
              "How are accounts created and removed when people join and leave? Do you support SCIM?",
              "Can we map our groups to roles in your product?",
              "Can we export audit logs, and who can change access?",
              "Can our administrators set this up themselves, without a ticket to you?",
            ],
          },
        ],
      },
      {
        h: "SAML or OIDC?",
        blocks: [
          {
            p: "Both prove who the user is. SAML 2.0 is older, XML-based and still the protocol most workforce identity providers and procurement checklists name. OpenID Connect is built on OAuth 2.0, uses JSON tokens and is the easier fit for modern cloud providers, APIs and mobile apps.",
          },
          {
            p: "Most mature B2B products support both and let each customer pick. If you have to start with one, start with the one your first target customers use, and design the rest of the system so adding the other does not change your application code.",
          },
        ],
      },
      {
        h: "SCIM is the other half",
        blocks: [
          {
            p: "SAML and OIDC handle the login. SCIM 2.0 handles the account's lifecycle: the customer's directory creates, updates and disables users in your product automatically. Without it, an employee who leaves can keep an active account until someone remembers to remove it, which is exactly what security teams want to close.",
          },
        ],
      },
      {
        h: "Designing it into your product",
        blocks: [
          {
            ul: [
              "One connection per customer. Each tenant has its own identity provider settings, stored and tested independently.",
              "Route by email domain. When a user types an address, send them to their company's login. Verify that the customer owns the domain first.",
              "Do not link accounts on unverified email addresses. Matching a federated login to an existing account by email alone lets someone who controls an address on another system take over that account.",
              "Map groups to roles with a table the customer's administrator can edit, and decide what happens to users who match no group.",
              "Keep a break-glass path. A tenant administrator should still be able to recover access if the customer's identity provider is misconfigured.",
              "Log every sign-in, role change and provisioning event, and make the log exportable.",
            ],
          },
        ],
      },
      {
        h: "Build or buy",
        blocks: [
          {
            p: "Hosted services make the first connection quick, and they charge per connection or per user. Running an open-source identity server such as Keycloak gives you control of the data and the cost at scale, and it supports SAML and OIDC brokering, with Organizations to give each customer its own identity provider. Check what the version you run provides for SCIM, because that is often the part that needs an extension or a separate component.",
          },
          {
            p: "The decision rests on how many customers will need SSO, who will operate it, and whether identity data has to stay in your own infrastructure.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need both SAML and OIDC?",
        a: "Most enterprise buyers ask for SAML 2.0, and many modern providers use OIDC. Supporting both per customer avoids losing deals on protocol.",
      },
      {
        q: "What is the difference between SSO and SCIM?",
        a: "SSO is how a user signs in through the customer's identity provider. SCIM is how the customer's directory creates, updates and disables accounts in your product.",
      },
      {
        q: "Can small SaaS companies build enterprise SSO themselves?",
        a: "Yes, but the long tail is large: many identity providers, certificate rotation, domain verification and customer support. Many teams use an identity server or a managed service for it.",
      },
    ],
    sources: [
      {
        title: "Clerk: Federated identity for enterprise SaaS (SAML, OIDC and SCIM)",
        url: "https://clerk.com/articles/federated-identity-for-enterprise-saas-saml-oidc-and-scim",
      },
      {
        title: "Clerk: When to choose SAML vs OIDC for your B2B SaaS",
        url: "https://clerk.com/articles/how-to-add-sso-and-saml-to-my-saas-product-2",
      },
      {
        title: "SSOJet: Enterprise login for B2B SaaS, the buyer's guide (2026)",
        url: "https://ssojet.com/blog/enterprise-login-b2b-saas-buyers-guide-2026",
      },
    ],
    service: "saas-b2b-portals",
  },

  {
    slug: "keycloak-performance-at-scale",
    title: "Keycloak performance at scale: sizing, caches and the database",
    metaTitle: "Keycloak Performance at Scale: Sizing, Caches, Database",
    description:
      "How to size Keycloak for real traffic: logins and refreshes per vCPU, memory per session, cache sizes and database load, from Keycloak's own guides.",
    published: "2026-12-13",
    updated: "2026-12-13",
    readMinutes: 6,
    answer:
      "Size Keycloak from three numbers: password logins per second, refresh-token requests per second and active sessions. Keycloak's sizing guide gives a rate per vCPU for each, recommends generous headroom and warns that CPU throttling hurts badly. After CPU, the usual limits are cache sizes and the database.",
    sections: [
      {
        h: "Start with your real load",
        blocks: [
          {
            p: "A million logins a day sounds large, but it averages about 12 per second (1,000,000 divided by 86,400 seconds). What matters is the peak, which is usually several times the average and arrives in bursts, such as the start of a working day in one region. Measure your own peak instead of guessing.",
          },
          {
            p: "Keycloak exposes the numbers you need. The metric keycloak_credentials_password_hashing_validations_total counts password validations, and keycloak_user_events_total counts login events (including cookie-based logins, so it overstates password logins). Track them over days and weeks to see the daily and weekly pattern.",
          },
        ],
      },
      {
        h: "What the sizing guide says",
        blocks: [
          {
            p: "Keycloak publishes a sizing guide with a rate per vCPU for each kind of request. The numbers change between releases as performance work lands, so use the guide for your version. For reference, the Keycloak 26.4 benchmark post worked from about 15 password logins per second per vCPU, plus one extra vCPU for each 120 refresh-token requests per second. Older guides used lower login rates, around 8 per second per vCPU.",
          },
          {
            ul: [
              "Password logins are the expensive request, because verifying a password is deliberately CPU-heavy.",
              "Refresh-token requests and client-credential grants are much cheaper per request.",
              "Leave generous headroom for spikes and failover. Recent guides recommend at least 150% extra, and older ones 200%.",
              "Do not throttle pods. In Keycloak's tests, performance dropped significantly when pods hit CPU limits, so set requests and limits with that in mind.",
              "Performance per pod falls a little as you add pods, and again with a multi-site setup, because of coordination overhead.",
            ],
          },
        ],
      },
      {
        h: "Memory and sessions",
        blocks: [
          {
            p: "Sessions drive memory. Keycloak's guide gives roughly 500 MB of extra memory per pod for each 100,000 active user sessions in a three-node cluster, assuming each user connects to one client, and the figure rises with more client sessions per user. In containers, Keycloak gives about 70% of the memory limit to the heap, so size the container limit above the heap you want.",
          },
        ],
      },
      {
        h: "Caches and the database",
        blocks: [
          {
            p: "When caches are too small, Keycloak reads users and clients from the database again and again, and the database becomes the bottleneck. The guide advises raising the user cache to about twice the number of concurrently used clients, and the realm cache to about four times that number, to cut database load. Recent Keycloak versions also keep user sessions in the database by default, so database CPU and IOPS must be sized for it, with a larger CPU quota if response times at peak matter.",
          },
        ],
      },
      {
        h: "How to test before you trust the numbers",
        blocks: [
          {
            ol: [
              "Build a test environment that matches production: same version, database type and network layout.",
              "Seed it with a realistic number of users, clients and realms. Results with a small data set flatter you.",
              "Use Keycloak Benchmark, the project's load generator, with your mix of logins, refreshes and client grants.",
              "Raise the load until latency or errors climb, then note which resource ran out: CPU, memory, database or network.",
              "Re-run after upgrades and after configuration changes such as new mappers or authentication flows.",
            ],
          },
          {
            p: "Our partners run an identity platform that serves millions of users and more than a million logins a day, and the same pattern holds there: the work is in measuring the real mix of requests, then sizing and testing against it.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "How many logins per second can one Keycloak instance handle?",
        a: "It depends on the version, hardware and request mix. Keycloak's 26.4 benchmark worked from about 15 password logins per second per vCPU, so measure with your own configuration and use the guide for your version.",
      },
      {
        q: "Why is Keycloak slow even with enough CPU?",
        a: "Common causes are caches too small for the number of users and clients, an undersized database, pods throttled by CPU limits and expensive custom authentication steps.",
      },
      {
        q: "How much memory does Keycloak need for sessions?",
        a: "Keycloak's guide gives about 500 MB per pod for each 100,000 active sessions in a three-node cluster, with more needed when users hold several client sessions.",
      },
    ],
    sources: [
      {
        title: "Keycloak: Performance benchmarks, a deep dive into scaling and sizing (26.4)",
        url: "https://www.keycloak.org/2025/10/keycloak-benchmark",
      },
      {
        title: "Keycloak: Concepts for sizing CPU and memory resources",
        url: "https://www.keycloak.org/high-availability/concepts-memory-and-cpu-sizing",
      },
      {
        title: "Keycloak 26.6: Concepts for sizing CPU and memory resources (single cluster)",
        url: "https://www.keycloak.org/26.6/high-availability/single-cluster/concepts-memory-and-cpu-sizing",
      },
      {
        title: "Keycloak 26.7: Concepts for sizing CPU and memory resources (multi-cluster)",
        url: "https://www.keycloak.org/26.7/high-availability/multi-cluster/concepts-memory-and-cpu-sizing",
      },
    ],
    service: "keycloak-consulting",
  },

  {
    slug: "ai-agent-vs-chatbot",
    title: "AI agent vs chatbot: what is the difference, and which does your business need?",
    metaTitle: "AI Agent vs Chatbot: Differences and When to Use Each",
    description:
      "A chatbot answers questions, an AI agent also takes actions through tools. How to choose, what guardrails to add, and examples from live deployments.",
    published: "2026-12-13",
    updated: "2026-12-13",
    readMinutes: 5,
    answer:
      "A chatbot answers questions. An AI agent also does things: it calls tools to check a record, price a quote, book an appointment or hand the conversation to a person. Choose a chatbot when good answers are enough. Choose an agent when the value is in the action, and then put guardrails on every tool it can use.",
    sections: [
      {
        h: "The difference in one table",
        blocks: [
          {
            ul: [
              "Chatbot: replies to messages. Its answers come from a fixed script, a knowledge base or a language model. It does not change anything in your systems.",
              "AI agent: understands a goal, decides what to do and calls tools, such as a booking system, a rate table or a claims database, to get it done. It can ask a follow-up question, take an action and report back.",
              "The line is the tools. The moment the assistant can read a live record or write to one, you are building an agent, and the design questions change from \"what should it say\" to \"what is it allowed to do\".",
            ],
          },
        ],
      },
      {
        h: "When a chatbot is enough",
        blocks: [
          {
            ul: [
              "Customers mostly ask the same questions, and the answers live in a document or a fact sheet.",
              "Nothing needs to be booked, priced or changed during the conversation.",
              "A person follows up on anything that needs a decision.",
            ],
          },
        ],
      },
      {
        h: "When you need an agent",
        blocks: [
          {
            ul: [
              "The conversation should end in an action: an appointment in a calendar, a viewing request, a quote, a claim status.",
              "Answers depend on live data, such as availability, balances or order status.",
              "Staff should be alerted, or a register updated, without someone copying details across.",
              "Customers speak or type in several languages and expect the same service in each.",
            ],
          },
        ],
      },
      {
        h: "Guardrails that make an agent safe to run",
        blocks: [
          {
            ul: [
              "Answer only from approved sources. A fact sheet or the policy documents are the source of truth, and anything outside them goes to a person.",
              "Let tools produce the numbers. Prices, balances and dates should come from a rate table or a database, never from the language model's own guess.",
              "Validate every tool call. Check each input against a schema before the tool runs, so a malformed or manipulated request is rejected.",
              "Give each agent the least access it needs, and tie that access to the signed-in customer, so one customer's agent can never read another's data.",
              "Hand over to a person on request, and whenever the agent is unsure.",
              "Log every conversation and every action, and give staff a place to review them.",
            ],
          },
        ],
      },
      {
        h: "Two examples from our own work",
        blocks: [
          {
            p: "Sara, an AI front desk for clinics, schools and property agencies, answers on the business's own messaging number and website. Replies come only from the business's approved fact sheet, in the language the customer writes in. When someone wants an appointment or a viewing, Sara collects the details, fills in the front desk register and alerts staff. Anything she cannot answer goes to a person.",
          },
          {
            p: "Sara, the AI insurance agent, is a real-time voice and video agent in the browser. Coverage answers come only from the policy documents, with the clause shown on screen. Quotes are priced from the rate table by tools, not generated by the model, and every tool call is validated before it runs.",
          },
        ],
      },
      {
        h: "Questions to ask before you build or buy",
        blocks: [
          {
            ol: [
              "What action should the conversation end in, and who owns it?",
              "Which systems must the agent read, and which may it change?",
              "What should it do when it does not know?",
              "How will you check that it is right: which test conversations, and who reviews the logs?",
              "Who can see the data it handles, and where is it stored?",
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Is an AI agent just a smarter chatbot?",
        a: "Not quite. The difference is action. An agent calls tools to read and change records in your systems, so it needs permissions, validation and logging that a plain chatbot does not.",
      },
      {
        q: "Can an AI agent give wrong prices?",
        a: "Not if prices are computed by a tool from your rate table or database and the model only presents the result. Letting the model generate numbers itself is what causes errors.",
      },
      {
        q: "Do I need to replace my staff with an AI agent?",
        a: "No. A well-designed agent takes the repetitive enquiries and hands anything it cannot answer to a person, with the conversation attached.",
      },
    ],
    sources: [
      {
        title: "Autobytee case study: Sara, an AI front desk",
        url: "https://autobytee.com/work/ai-chatbot",
      },
      {
        title: "Autobytee case study: Sara, an AI insurance agent",
        url: "https://autobytee.com/work/sara-ai-insurance-agent",
      },
    ],
    service: "ai-agents",
  },

  {
    slug: "keycloak-vs-managed-sso",
    title: "Keycloak vs a managed SSO service: how to choose for B2B SaaS",
    metaTitle: "Keycloak vs Managed SSO Service for B2B SaaS",
    description:
      "Self-hosted Keycloak and a managed SSO service solve the same problem with different trade-offs: licence cost vs per-connection billing, control vs speed.",
    published: "2026-12-14",
    updated: "2026-12-14",
    readMinutes: 6,
    answer:
      "Both routes give a B2B SaaS product enterprise SSO (SAML, OIDC) and SCIM provisioning. Self-hosted Keycloak has no licence cost but needs a team to run it: servers, a database, upgrades and on-call. A managed SSO service has no servers to run but bills per customer connection, so the cost grows with your enterprise logo count rather than your engineering headcount. Pick by which cost curve fits your business, not by which one is \"free.\"",
    sections: [
      {
        h: "They solve the same problem, differently",
        blocks: [
          {
            p: "Both paths get a B2B SaaS product to the same place: a customer's IT admin can connect their own identity provider (Okta, Entra ID, Google Workspace) over SAML or OIDC, and optionally sync their user directory with SCIM. The difference is where the work and the cost sit.",
          },
          {
            p: "Keycloak is a free, Apache 2.0 licensed identity server you run yourself, with SSO, SCIM-adjacent user federation and organizations for multi-tenancy built in. A managed SSO service (WorkOS, SSOJet, Auth0's enterprise connections and others) adds SSO and directory sync to an application you already have, without you running an identity server, and bills per customer connection.",
          },
        ],
      },
      {
        h: "What each one actually costs",
        blocks: [
          {
            p: "Keycloak itself costs nothing to license. The cost is infrastructure and people: several nodes for high availability, a production database, load balancing and TLS, plus the engineering time to configure realms or organizations, write upgrade runbooks and be on call when login breaks at 2am. None of that shows up on an invoice, which is why it is easy to undercount.",
          },
          {
            p: "A managed SSO service turns that into a predictable line item, but one that scales with customers rather than with infrastructure. WorkOS, for one example, publicly prices SSO and Directory Sync the same way: $125 a month for each of the first 15 customer connections, dropping in tiers to $65 each once you pass 50, with custom pricing above 100 connections. Twenty enterprise customers on SSO alone is roughly $2,000 to $2,500 a month before Directory Sync is added for any of them, and that is only one vendor's published numbers; others price per connection, per monthly active user, or bundle SSO into a higher plan tier, so check the current page for any vendor before you commit.",
          },
          {
            p: "That per-connection or per-MAU model is the trade to understand before you sign anything: it is cheap at ten customers and can become the single largest recurring line item once enterprise logos are in the hundreds, where a fixed-cost Keycloak cluster stops growing with your customer count.",
          },
        ],
      },
      {
        h: "When self-hosted Keycloak is the better fit",
        blocks: [
          {
            ul: [
              "You already have, or are building, the operational muscle to run a clustered service: on-call, upgrades, backups, monitoring.",
              "Data residency, air-gapping or a specific compliance boundary means identity data cannot sit on a third party's infrastructure at all.",
              "You expect enterprise connections to reach the hundreds, where per-connection billing from a managed service would cost more than running your own cluster.",
              "You need Keycloak's own extension points (custom authenticators, event listeners, a provider SPI) rather than what a managed service's API exposes.",
            ],
          },
        ],
      },
      {
        h: "When a managed SSO service is the better fit",
        blocks: [
          {
            ul: [
              "You need your first enterprise customer's SSO working in days, not after standing up and hardening an identity cluster.",
              "Your team is small and would rather spend engineering time on the product than on running an identity server.",
              "Enterprise connections are still in the tens, where the subscription is cheaper than the infrastructure and on-call cost of self-hosting.",
              "You want the vendor to carry the work of keeping up with every identity provider's SAML and SCIM quirks.",
            ],
          },
        ],
      },
      {
        h: "The middle path: managed Keycloak hosting",
        blocks: [
          {
            p: "A third option exists between the two: a vendor runs Keycloak for you, on their infrastructure or yours, and you keep Keycloak's data model, extension points and licence-free core. This trades some of the per-connection cost growth of a pure SaaS SSO product for an ongoing hosting fee, while removing most of the day-to-day operational load of self-hosting. It is worth a look when you want Keycloak's control and portability without building the on-call rotation yourself, though it does mean evaluating another vendor's reliability and support alongside the identity decision.",
          },
        ],
      },
      {
        h: "A short checklist before you decide",
        blocks: [
          {
            ol: [
              "Estimate your enterprise connection count at 12 and 24 months, not just today, and price both routes against that number.",
              "Count the engineering hours a self-hosted cluster actually needs: initial setup, every upgrade, and the on-call load when something breaks.",
              "Check each vendor's current published pricing yourself before deciding; per-connection, per-MAU and tiered models are not directly comparable without doing that math for your own numbers.",
              "List any compliance or data-residency requirement before you compare cost, since it can rule out a cloud-only managed service regardless of price.",
              "Decide who owns the relationship with each customer's IT admin during setup, because that support load exists on every route.",
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Is Keycloak actually free?",
        a: "The software is free under the Apache 2.0 licence. Running it is not: you pay for servers, a database, load balancing and the engineering time to operate and upgrade it.",
      },
      {
        q: "How do managed SSO services usually charge?",
        a: "Most bill per customer connection or per monthly active user, often in tiers that get cheaper per connection as you add more. WorkOS, for example, publishes $125 a month for each of the first 15 SSO or Directory Sync connections, falling to $65 each past 50.",
      },
      {
        q: "Can I start with a managed service and move to Keycloak later?",
        a: "Usually yes, since both sides speak standard SAML and OIDC, but migrating customer connections and any synced directories takes planning and testing with each customer's IT admin, so budget real time for the cutover rather than treating it as a quick swap.",
      },
      {
        q: "Is there an option between self-hosting and a SaaS SSO product?",
        a: "Yes. Managed Keycloak hosting runs Keycloak for you while keeping its data model and extension points, trading a hosting fee for most of the operational load of self-hosting.",
      },
    ],
    sources: [
      {
        title: "Keycloak: official documentation and licence (Apache 2.0)",
        url: "https://www.keycloak.org/documentation",
      },
      {
        title: "WorkOS: Pricing (SSO and Directory Sync, per-connection tiers)",
        url: "https://workos.com/pricing",
      },
      {
        title: "Keycloak: Concepts for sizing CPU and memory resources",
        url: "https://www.keycloak.org/high-availability/concepts-memory-and-cpu-sizing",
      },
    ],
    service: "keycloak-consulting",
  },

  {
    slug: "saml-vs-oidc-which-first",
    title: "SAML vs OIDC: which to ship first for B2B SaaS SSO",
    metaTitle: "SAML vs OIDC: Which to Ship First for B2B SSO",
    description:
      "Most enterprise workforce RFPs still name SAML by protocol, but OIDC is the faster build. How to decide which to support first, and when you need both.",
    published: "2026-12-14",
    updated: "2026-12-14",
    readMinutes: 5,
    answer:
      "Ship SAML first if your buyers are enterprise IT teams with an established identity provider like Okta or Entra ID, because many enterprise workforce RFPs still name SAML by protocol and some IdP setups only support IdP-initiated SAML tiles. Ship OIDC first if your early customers are smaller, modern-stack teams, since it is the faster protocol to implement. A product selling upmarket into enterprise accounts usually ends up supporting both within its first few enterprise deals.",
    sections: [
      {
        h: "They are not really competing standards",
        blocks: [
          {
            p: "SAML 2.0 is an XML-based protocol for enterprise single sign-on, standardized in 2005. OIDC (OpenID Connect) is a newer, JSON-based authentication layer built on top of OAuth 2.0. Both let a user sign in to your application using their employer's identity provider, and for the buyer the two can look identical: type your work email, get redirected, land back in the app signed in.",
          },
          {
            p: "The difference that matters for a B2B SaaS roadmap is not which protocol is technically better, it is which one your next few enterprise contracts actually require, and how much engineering time each one costs to ship.",
          },
        ],
      },
      {
        h: "Why SAML still gets named in RFPs",
        blocks: [
          {
            p: "Large, regulated enterprises standardized on SAML years before OIDC existed, and many of their identity provider configurations, IT runbooks and procurement checklists still refer to it by name. An IT team evaluating a new SaaS vendor will often ask for \"SAML SSO support\" even when their identity provider is also capable of OIDC, simply because that is the integration their existing tooling and audits are built around.",
          },
          {
            p: "Some enterprise identity provider setups are also configured for IdP-initiated SSO: the user starts from an app tile inside the identity provider's own dashboard rather than from your login page. That flow has historically been more consistently supported on the SAML side across identity providers, which is one reason SAML keeps showing up as a named requirement rather than a preference.",
          },
        ],
      },
      {
        h: "Why OIDC is usually the faster first build",
        blocks: [
          {
            p: "OIDC's JSON-based tokens and OAuth 2.0 foundation are closer to the authentication flows most engineering teams already use for consumer login (Google, Microsoft, GitHub sign-in), so there is less new protocol surface to learn and fewer XML-signing edge cases to get wrong. For a product whose early customers are smaller or more modern-stack teams, shipping OIDC first can get the first few SSO customers live in days rather than weeks.",
          },
          {
            p: "The trade-off shows up the moment a bigger prospect's IT team sends over a SAML metadata file and asks when SSO will be ready: a product that only speaks OIDC either has to turn the deal away, delay it for a SAML build, or route it through a third-party identity broker in the meantime.",
          },
        ],
      },
      {
        h: "A simple decision rule",
        blocks: [
          {
            ul: [
              "If your current or next-quarter pipeline includes large enterprise accounts with an established IT security review, ship SAML first; it is the protocol those buyers will name.",
              "If your current customers are smaller teams on modern identity providers and no enterprise deal is blocked on SSO today, ship OIDC first and add SAML before it becomes a blocker.",
              "If you are already fielding SSO requests from both kinds of buyer, plan for both protocols from the start rather than bolting the second one on under deal pressure.",
              "Either way, treat SCIM provisioning as a separate, later decision: an enterprise buyer can sign off on SSO alone, and will usually ask about directory sync only once SSO is in place.",
            ],
          },
        ],
      },
      {
        h: "What this means for the build",
        blocks: [
          {
            p: "Keycloak supports both SAML 2.0 and OIDC as an identity provider integration out of the box, which is one reason it suits a B2B SaaS product that expects to need both protocols eventually: the same realm or organization can expose a SAML endpoint to one enterprise customer and an OIDC endpoint to another, without maintaining two separate identity layers.",
          },
          {
            p: "A managed SSO service, covered in our earlier guide on Keycloak vs a managed SSO service, also supports both protocols on most plans, so the SAML-or-OIDC decision and the self-hosted-or-managed decision are independent: pick the protocol your buyers need, then separately decide who runs the identity server.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Do we need both SAML and OIDC eventually?",
        a: "Most B2B SaaS products selling into a mix of enterprise and mid-market accounts end up supporting both within their first several enterprise deals. Very few stay single-protocol once they move upmarket.",
      },
      {
        q: "Is SAML outdated compared to OIDC?",
        a: "Functionally the two are close to parity for enterprise SSO today. SAML is older and XML-based, OIDC is newer and JSON-based, but plenty of large, well-run identity providers run SAML in production and will keep doing so for as long as their customers' IT teams standardize on it.",
      },
      {
        q: "Can one identity provider speak both protocols to us?",
        a: "Yes. Okta, Microsoft Entra ID and most other enterprise identity providers support both SAML and OIDC connections, often to the same application, so the choice is about what your application accepts, not what the buyer's identity provider can send.",
      },
      {
        q: "Does SCIM provisioning depend on which protocol we pick?",
        a: "No. SCIM (user and group provisioning) is a separate standard from both SAML and OIDC, and is usually requested, implemented and billed independently of which SSO protocol a customer uses.",
      },
    ],
    sources: [
      {
        title: "Clerk: How to add SSO and SAML to my SaaS product (series)",
        url: "https://clerk.com/articles/how-to-add-sso-and-saml-to-my-saas-product",
      },
      {
        title: "SSOJet: SAML vs OIDC vs OAuth 2.0, 12 differences for B2B engineering teams",
        url: "https://ssojet.com/blog/saml-vs-oidc-vs-oauth-2-0-12-differences-every-b2b-engineering-team-should-know",
      },
      {
        title: "Keycloak: official documentation (identity provider protocols)",
        url: "https://www.keycloak.org/documentation",
      },
    ],
    service: "identity-access-management",
  },
];

export const blogPost = (slug: string) => blogPosts.find((p) => p.slug === slug);
export const blogPath = (slug: string) => `/blog/${slug}`;

/** Long date, for display: "13 December 2026". */
export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
