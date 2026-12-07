/**
 * The work, and how finished each piece actually is.
 *
 * The maturity tier is the point of this section: showing unfinished work with the
 * unfinished part labelled is the claim the whole site makes. Design for the tiers,
 * not for these five projects — the roster will churn, the axis won't.
 */

export type Tier = "polished" | "building" | "prototype" | "planned";

export const TIERS: Record<
  Tier,
  { label: string; note: string; steps: number }
> = {
  polished: { label: "Polished", note: "Shipped. In use. Finished.", steps: 4 },
  building: { label: "In progress", note: "Real, and still moving.", steps: 3 },
  prototype: { label: "Prototype", note: "A sketch that runs.", steps: 2 },
  planned: { label: "Planned", note: "Not built yet.", steps: 1 },
};

export type Screen = {
  /** Path under /public/screens/. */
  src: string;
  /** Describes the UI for someone who can't see it — not "screenshot of app". */
  alt: string;
  /** Shown under the image while cycling. */
  caption: string;
  width: number;
  height: number;
  /** Omitted means "mobile" — most projects only have one form factor, and
   * tagging every existing screen would be busywork. Set both "mobile" and
   * "desktop" on a project's screens to get the MOBILE/DESKTOP toggle in
   * `ScreenshotViewer`; a project with only one device present shows no toggle. */
  device?: "mobile" | "desktop";
};

export type Project = {
  slug: string;
  name: string;
  /** A plain-language gloss shown under the name, so a reader knows what the
   * thing is before reading the blurb. Every project has one, to keep the
   * cards consistent. */
  tagline?: string;
  tier: Tier;
  year: string;
  /** Plain text; `backticked` spans render as inline code. */
  blurb: string;
  stack: string[];
  repo?: string;
  live?: string;
  /** Empty is legitimate — a prototype with nothing to show says so. */
  screens: Screen[];
  /** Kept in the roster but not rendered — for work that isn't ready to show yet. */
  hidden?: boolean;
};

export const PROJECTS: Project[] = [
  {
    slug: "flytrap",
    name: "Flytrap",
    tagline: "LLM code review",
    tier: "polished",
    year: "2026",
    blurb:
      "Comment `@flytrap` on a pull request and get one review back: a verdict, then an inline comment on each finding, with a suggested change where it has one. The model can only read code and return findings; a separate script validates them against a schema and posts the review. A malicious diff can produce a bad review, but never an approval or a push.",
    stack: ["Node.js", "GitHub Actions", "Claude", "JSON Schema", "LLM evals"],
    repo: "https://github.com/oak-wildwood/flytrap",
    screens: [
      {
        src: "/screens/flytrap/request-changes.png",
        alt: "A pull request comment reading @flytrap, followed by Flytrap's review with a Request Changes verdict. The summary says an isExpired helper compares expiry dates backwards, and the review lists two findings.",
        caption: "Comment @flytrap, get a verdict",
        width: 2220,
        height: 1502,
      },
      {
        src: "/screens/flytrap/blocker.png",
        alt: "An inline Flytrap comment on the line of code with the bug, marked Blocker, explaining the inverted comparison, with a suggested change that swaps the greater-than for less-than-or-equal and an Apply suggestion button.",
        caption: "The fix, one click away",
        width: 1964,
        height: 1260,
      },
      {
        src: "/screens/flytrap/approve.png",
        alt: "The same pull request re-reviewed after the fix: a Flytrap Approve verdict, a summary of what the change does and why it is consistent with the rest of the code, and no findings.",
        caption: "Approves once it's fixed",
        width: 2062,
        height: 888,
      },
    ],
  },
  {
    slug: "job-funnel",
    name: "Job Funnel",
    tagline: "Job search tracker",
    tier: "building",
    year: "2026",
    blurb:
      "A tracker for my own job search, with the right model for each job: Claude finds postings and scores them against my rubric, and Jev, a purpose-built classifier, sorts my job-search email. Plain code makes the calls, and anything uncertain waits for my review.",
    stack: ["Node.js", "TypeScript", "SQLite", "Next 16", "Claude", "Jev"],
    screens: [
      {
        src: "/screens/job-funnel/to-apply.png",
        alt: "The To Apply page. A list of job postings, each with a letter band and score (A 4.45, B 3.85, C 2.85) and chips for what raised or lowered it. The selected posting shows a table scoring eight dimensions, such as frontend fit, pay and network, with weights and points that add up to the score, and a bar placing it on the A, B, C scale.",
        caption: "Every posting scored, and the score shows its work",
        width: 2560,
        height: 1800,
      },
      {
        src: "/screens/job-funnel/funnel.png",
        alt: "The Funnel page. 51 applications, 61% heard back. A flow chart runs from Surfaced through Saved, Applied, Acknowledged, Screen and Interview to one offer, with bands peeling off to still open, rejected, withdrew and ghosted.",
        caption: "Where the search leaks",
        width: 2560,
        height: 1800,
      },
      {
        src: "/screens/job-funnel/review-queue.png",
        alt: "The Review Queue page with six emails waiting. Each card shows the sender, a snippet, the proposed status, the model's confidence, the matched application and why it was held back, such as low confidence, with buttons to confirm, discard or change it.",
        caption: "Confident mail records itself; the rest waits for me",
        width: 2560,
        height: 1800,
      },
      {
        src: "/screens/job-funnel/architecture.png",
        alt: "Architecture diagram. Email and job boards feed two local pipelines, email sync and job search. Jev, a classification model, names the kind of each email; Claude judges each job posting. A plain-code guardrails step records an email only when it's confident and names the employer, re-checks every fit score, and sends everything else to a review queue. Results land in SQLite and show in a local web UI.",
        caption: "Models suggest, code decides",
        width: 2600,
        height: 1280,
      },
    ],
  },
  {
    slug: "postmarked",
    name: "Postmarked",
    tagline: "Postcard tracker",
    tier: "polished",
    year: "2025",
    blurb:
      "A postcard tracker my household opens every day — address book, photos, and where each card is on its way to. Google sign-in limited to an allowlist, separate staging and production Firebase projects, and encrypted Firestore backups. Built for us, kept because it works.",
    stack: ["Vue 3", "Pinia", "Firebase Auth", "Firestore", "PWA"],
    screens: [
      {
        src: "/screens/postmarked/mobile-dashboard-light.png",
        alt: "Postmarked's dashboard: who to send next, upcoming birthdays, and running totals of contacts, sent, and never-sent.",
        caption: "Who's overdue, at a glance",
        width: 1170,
        height: 2532,
      },
      {
        src: "/screens/postmarked/mobile-dashboard-dark.png",
        alt: "The same dashboard in dark mode.",
        caption: "Same dashboard, dark mode",
        width: 1170,
        height: 2532,
      },
      {
        src: "/screens/postmarked/mobile-address-book.png",
        alt: "The address book: contacts as cards with birthday, address, phone, and email, each with quick View and Send actions.",
        caption: "Every contact, one card each",
        width: 1170,
        height: 2532,
      },
      {
        src: "/screens/postmarked/mobile-all-mail.png",
        alt: "The All Mail view: a filterable grid of sent postcards, cards, and packages, each with a photo, sender and recipient, and received status.",
        caption: "Every postcard, tracked",
        width: 1170,
        height: 2532,
      },
      {
        src: "/screens/postmarked/mobile-send-postcard.png",
        alt: "The Send a Postcard form: recipient, type, description, location, sender, date, and a photo upload.",
        caption: "Logging what went out",
        width: 1170,
        height: 2532,
      },
      {
        src: "/screens/postmarked/desktop-dashboard-light.png",
        alt: "The dashboard at desktop width, with the send-next card and birthdays list side by side.",
        caption: "Who's overdue, at a glance",
        width: 2880,
        height: 1800,
        device: "desktop",
      },
      {
        src: "/screens/postmarked/desktop-dashboard-dark.png",
        alt: "The same desktop dashboard in dark mode.",
        caption: "Same dashboard, dark mode",
        width: 2880,
        height: 1800,
        device: "desktop",
      },
      {
        src: "/screens/postmarked/desktop-address-book.png",
        alt: "The address book at desktop width, contacts laid out in a multi-column card grid.",
        caption: "Every contact, one card each",
        width: 2880,
        height: 1800,
        device: "desktop",
      },
      {
        src: "/screens/postmarked/desktop-all-mail.png",
        alt: "The All Mail view at desktop width, sent postcards, cards, and packages in a photo grid.",
        caption: "Every postcard, tracked",
        width: 2880,
        height: 1800,
        device: "desktop",
      },
    ],
  },
  {
    slug: "cairn",
    name: "Cairn",
    tagline: "IFS parts map",
    tier: "polished",
    year: "2026",
    blurb:
      "A radial map for Internal Family Systems parts work. Self fixed at the center, parts placed around it by role, connected by lines that show how they relate.",
    stack: ["Svelte", "D3", "TypeScript", "SVG"],
    repo: "https://github.com/oak-wildwood/cairn",
    screens: [
      {
        src: "/screens/cairn/detail.png",
        alt: "The radial parts map with a part's detail panel open, showing its role, triggers, fears, and connections to other parts.",
        caption: "Self at the center, parts placed by role",
        width: 3518,
        height: 2382,
      },
      {
        src: "/screens/cairn/add.png",
        alt: "The 'Add a part' form, with role options — manager, firefighter, exile — and fields for trigger and positive intention.",
        caption: "Naming a part on your terms",
        width: 1444,
        height: 1566,
      },
      {
        src: "/screens/cairn/export.png",
        alt: "The map mid-export, cycling through each part to build a shareable image.",
        caption: "Exporting the whole map",
        width: 2640,
        height: 1792,
      },
      {
        src: "/screens/cairn/export-pdf.png",
        alt: "The exported map as a paginated PDF, one part's detail per page.",
        caption: "One part per page, ready to print",
        width: 3518,
        height: 2398,
      },
    ],
  },
  {
    slug: "work-search-log",
    name: "Work Search Log",
    tagline: "Unemployment work-search record",
    tier: "polished",
    year: "2026",
    blurb:
      "A private log for job-search activity — built for the record most US unemployment agencies can ask for at any time, for any week of a benefit year.",
    stack: ["Vue 3", "TypeScript", "Vitest", "Accessibility"],
    repo: "https://github.com/oak-wildwood/work-search-log",
    screens: [
      {
        src: "/screens/wsl/home.png",
        alt: "Work Search Log's main view: this week's activity count, a form to log a new activity, and a collapsible history grouped by week.",
        caption: "This week, at a glance",
        width: 1453,
        height: 1198,
      },
      {
        src: "/screens/wsl/settings.png",
        alt: "The preferences panel, with state, the weekly activity requirement, and a theme toggle.",
        caption: "Set once per claim",
        width: 850,
        height: 1075,
      },
      {
        src: "/screens/wsl/print.png",
        alt: "The browser print dialog over a formatted, print-ready copy of the work search record.",
        caption: "A record TWC can ask for",
        width: 2268,
        height: 1492,
      },
    ],
  },
  {
    slug: "family-meal",
    name: "Family Meal",
    tagline: "Recipe and meal planning site",
    tier: "building",
    year: "2026",
    blurb:
      "A family recipe collection built for cooking from a phone, growing into a meal planner with roles and a shared pantry. Modern, server-rendered Angular on purpose: I shipped it from AngularJS through Angular 8+ between 2014 and 2022 and had nothing public to show for it.",
    stack: ["Angular", "TypeScript", "Signals", "SSR", "Supabase"],
    repo: "https://github.com/oak-wildwood/family-meal",
    live: "https://family-meal-ten.vercel.app",
    screens: [
      {
        src: "/screens/family-meal/recipe.png",
        alt: "A recipe page on a phone, in dark mode: a photo of linguine with chanterelles, the title Chanterelle Cream Linguine, a one-line description, Pasta and Mushroom tags, prep, cook and total times, servings, and Start cooking and Share buttons.",
        caption: "The recipe, then straight to cooking",
        width: 780,
        height: 1688,
      },
      {
        src: "/screens/family-meal/cook-mode.png",
        alt: "Cook mode on a phone. Step 2 of 6, Brown in butter, in large type, with an In this step list below it giving the amounts it uses, 2 tablespoons butter and 1 tablespoon olive oil, a link to all ingredients, and big Back and Next buttons.",
        caption: "One step at a time, with its amounts",
        width: 780,
        height: 1688,
      },
      {
        src: "/screens/family-meal/home.png",
        alt: "The home screen on a phone: a search box for recipes or ingredients, tag filters, and a list of 10 recipes with their tags and total times.",
        caption: "Search by name or by ingredient",
        width: 780,
        height: 1688,
      },
      {
        src: "/screens/family-meal/draft-review.png",
        alt: "Reviewing an imported recipe as a private draft. A checklist says two ingredients need confirming before it can be published, the description is flagged as copied from the source, and Publish stays disabled until the ingredients are confirmed.",
        caption: "Imports wait as private drafts until checked",
        width: 780,
        height: 1688,
      },
    ],
  },
  {
    slug: "oakcooper",
    name: "oakcooper.com",
    tagline: "Professional portfolio",
    tier: "building",
    year: "2026",
    blurb:
      "This site. Next 16 and React Server Components, written in the open — the repository is as much the exhibit as the page you are reading.",
    stack: ["Next 16", "RSC", "Tailwind v4", "TypeScript"],
    repo: "https://github.com/oak-wildwood/oakcooper.com",
    screens: [
      {
        src: "/screens/oakcooper/home.png",
        alt: "This site's hero section: name, role, a quick-reference panel, and the start of the About section below.",
        caption: "The repository is as much the exhibit",
        width: 3530,
        height: 1978,
      },
    ],
  },
];

/** What the Work section renders, and what the hero's project count counts. */
export const VISIBLE_PROJECTS = PROJECTS.filter((project) => !project.hidden);
