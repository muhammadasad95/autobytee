/**
 * The questions behind /tools/enterprise-readiness-checker. Each one is a
 * topic larger buyers commonly ask about. Weights add up to 100; "partly" earns
 * half, "no" and "not sure" earn nothing, and "n/a" leaves the question out.
 */

export type Answer = "yes" | "partly" | "no" | "unsure" | "na";

export type ReadinessQuestion = {
  id: string;
  topic: string;
  question: string;
  hint: string;
  weight: number;
  /** Shown as an extra choice when the question may not apply. */
  na?: string;
  why: string;
  fix: string;
  link?: { label: string; href: string };
};

export const readinessQuestions: ReadinessQuestion[] = [
  {
    id: "separation",
    topic: "Separated customer data",
    question: "Have you tested that one customer can never see another customer's data?",
    hint: "Every table, file and API call, tested by trying to cross the line. Trusting that it works counts as partly.",
    weight: 15,
    why: "A leak between customers is the failure that costs the most trust, and it is hard to explain afterwards.",
    fix: "Tie every record and file to one customer organisation, check it on the server or in database rules, and add automated tests that try to read another customer's data.",
    link: { label: "How we separate customer data", href: "/services/ai-built-saas-enterprise-readiness" },
  },
  {
    id: "sso",
    topic: "Single sign-on",
    question: "Can a customer's staff sign in with their own company account?",
    hint: "SAML or OpenID Connect with Microsoft Entra ID, Okta or Google Workspace. A public \"Sign in with Google\" button counts as partly.",
    weight: 15,
    why: "IT teams want one place to control who can sign in. Without it, some companies cannot approve a new tool.",
    fix: "Add SAML 2.0 and OpenID Connect for each customer, and decide what happens to people who already have a password account.",
    link: { label: "SSO for B2B SaaS", href: "/blog/sso-for-b2b-saas" },
  },
  {
    id: "audit",
    topic: "Audit log",
    question: "Can a customer's admin see who did what, and when?",
    hint: "A searchable record they can open or export themselves. Server logs only your team can read count as partly.",
    weight: 12,
    why: "When something goes wrong, the customer has to answer who changed it. They can't do that from a shared inbox of support tickets.",
    fix: "Record sign-ins, permission changes, exports and deletions with the person and the time, then give admins a page to search and export them.",
  },
  {
    id: "roles",
    topic: "Roles and permissions",
    question: "Do you have roles, and does your server check them on every request?",
    hint: "For example admin, member and read-only. Only hiding buttons on the screen counts as partly.",
    weight: 10,
    why: "Larger teams can't give everyone full access. A hidden button does not stop a direct request to your server.",
    fix: "Start with admin, member and read-only, and check the role on the server for every action as well as on the screen.",
  },
  {
    id: "offboarding",
    topic: "Adding and removing users",
    question: "Can a customer's IT team add and remove users automatically?",
    hint: "Usually through SCIM. Admins removing people one by one in your app counts as partly.",
    weight: 8,
    why: "People who leave should lose access the same day, without anyone remembering to do it.",
    fix: "Support SCIM, so accounts follow the customer's own directory, and make sure removing a user also ends their open sessions.",
  },
  {
    id: "mfa",
    topic: "Stronger sign-in",
    question: "Can a customer require two-step sign-in for all of their users?",
    hint: "If only individual users can switch it on, that counts as partly.",
    weight: 8,
    why: "A stolen password is one of the simplest ways into an account, and buyers will ask how you limit it.",
    fix: "Offer an authenticator app or passkeys, and let an admin make it compulsory for the whole company.",
  },
  {
    id: "connector",
    topic: "AI connector sign-in",
    question: "If your product connects to ChatGPT or Claude, does each person sign in as themselves?",
    hint: "One API key or token shared by a team counts as no.",
    weight: 8,
    na: "We don't offer one",
    why: "A shared key can't show which employee asked the AI to do something, and ChatGPT can't send a custom API key at all.",
    fix: "Add OAuth sign-in to your MCP server, with separate permissions for reading, changing and deleting.",
    link: { label: "Secure login for AI connectors", href: "/services/mcp-server-authentication" },
  },
  {
    id: "backup",
    topic: "Backups",
    question: "Have you restored a backup in the last 12 months to check that it works?",
    hint: "Having backups that nobody has restored counts as partly.",
    weight: 8,
    why: "Buyers ask how long you could be down and how much data could be lost. A tested restore gives you an honest answer.",
    fix: "Restore to a separate environment, time it, and write down both numbers.",
  },
  {
    id: "paperwork",
    topic: "Security answers",
    question: "Could you answer a buyer's security questionnaire this week?",
    hint: "You have a security page or document, a contact for reporting problems and a list of the providers that handle customer data.",
    weight: 8,
    why: "The questionnaire often arrives late in a deal, and slow or vague answers hold up the signature.",
    fix: "Write down what your product really does today: hosting, encryption, access, backups, providers and a security contact. Where the answer is \"not yet\", give a date.",
  },
  {
    id: "exit",
    topic: "Data export and deletion",
    question: "When a customer leaves, can you hand over their data and then delete it?",
    hint: "If it takes a developer and a few days each time, that counts as partly.",
    weight: 8,
    why: "Buyers want to know how they get out before they get in, and privacy rules may require deletion.",
    fix: "Build an export the customer can run, and a deletion routine that also covers files, search indexes and old backups.",
  },
];

const credit: Record<Answer, number> = { yes: 1, partly: 0.5, no: 0, unsure: 0, na: 0 };

export type ReadinessResult = {
  score: number;
  headline: string;
  summary: string;
  gaps: { item: ReadinessQuestion; answer: Answer }[];
  strengths: ReadinessQuestion[];
};

/** Pure, so the page, the copied text and the tests all agree. */
export function scoreReadiness(answers: Record<string, Answer>): ReadinessResult {
  const counted = readinessQuestions.filter((q) => answers[q.id] !== "na");
  const total = counted.reduce((sum, q) => sum + q.weight, 0);
  const earned = counted.reduce((sum, q) => sum + q.weight * credit[answers[q.id] ?? "unsure"], 0);
  const score = total ? Math.round((earned / total) * 100) : 0;

  const gaps = counted
    .filter((q) => answers[q.id] !== "yes")
    .map((item) => ({ item, answer: answers[item.id] ?? ("unsure" as Answer) }))
    // Most points lost first.
    .sort((a, b) => b.item.weight * (1 - credit[b.answer]) - a.item.weight * (1 - credit[a.answer]));
  const strengths = counted.filter((q) => answers[q.id] === "yes");

  const separation = answers.separation;
  if (separation === "no" || separation === "unsure") {
    return {
      score,
      headline: "Start with customer data.",
      summary:
        "Whatever the score, check first that one customer can't reach another's data. Everything else on this list can wait until you are sure.",
      gaps,
      strengths,
    };
  }
  if (!gaps.length)
    return {
      score,
      headline: "You look ready.",
      summary: "By your answers, the common questions are covered. Keep proof of each one to hand, because buyers will ask to see it.",
      gaps,
      strengths,
    };
  if (score >= 80)
    return {
      score,
      headline: "You are close.",
      summary: "Most of what a larger buyer asks about is in place. Close the gaps below before the next security review starts.",
      gaps,
      strengths,
    };
  if (score >= 50)
    return {
      score,
      headline: "Some gaps will come up.",
      summary: "A larger buyer is likely to raise several of the points below. Fix the first two or three, and have dates for the rest.",
      gaps,
      strengths,
    };
  return {
    score,
    headline: "There is groundwork to do.",
    summary: "That is common for a product that has sold to smaller teams so far. Take the list in order. You don't need all of it before your first large customer.",
    gaps,
    strengths,
  };
}

export const answerLabel: Record<Answer, string> = { yes: "Yes", partly: "Partly", no: "No", unsure: "Not sure", na: "Doesn't apply" };

export function resultAsText(result: ReadinessResult, url: string): string {
  return [
    `Enterprise readiness: ${result.score} out of 100. ${result.headline}`,
    "",
    ...(result.gaps.length ? ["To fix, in order:", ...result.gaps.map(({ item, answer }, i) => `${i + 1}. ${item.topic} (${answerLabel[answer]}): ${item.fix}`)] : ["No gaps found from these answers."]),
    ...(result.strengths.length ? ["", `Already in place: ${result.strengths.map((q) => q.topic).join(", ")}.`] : []),
    "",
    `Checked at ${url}`,
  ].join("\n");
}
