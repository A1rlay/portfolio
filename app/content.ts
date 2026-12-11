/* ==================================================================== */
/*  CONTENT — everything Abdel edits lives in this file.                */
/*  Components in app/components/* are dumb renderers over these consts */
/*  and app/layout.tsx + app/opengraph-image.tsx import IDENTITY so the */
/*  page, the <title>, and the social card can never drift apart.       */
/* ==================================================================== */

/* ------------------------------------------------------------------ */
/*  Identity — the one place the job title is written down             */
/* ------------------------------------------------------------------ */

export const IDENTITY = {
  name: "Abdel Perez",
  /** Full title, exactly as it reads on the CV. */
  role: "DevOps / Platform Engineer | AWS · Terraform · CI/CD",
  /** The same title split so the hero + OG card can colour it. */
  roleParts: {
    lead: "DevOps / Platform Engineer",
    yellow: "AWS",
    red: "Terraform",
    tail: "CI/CD",
  },
  tagline: "AWS · Terraform · CI/CD",
  location: "Mexico (Remote, CST)",
  siteUrl: "https://abdel-perez.vercel.app",
  /** Deliberately NO phone number: it is on the CV, not on the public page. */
  email: "a1rlay@outlook.com",
  cvPath: "/abdel-perez-cv.pdf",
} as const;

export const EMAIL = IDENTITY.email;
export const CV_PATH = IDENTITY.cvPath;

export const LINKS = {
  github: "https://github.com/A1rlay",
  linkedin: "https://linkedin.com/in/abdelperez",
} as const;

export const NAV = [
  { id: "about", label: "about" },
  { id: "experience", label: "experience" },
  { id: "skills", label: "skills" },
  { id: "projects", label: "projects" },
  { id: "contact", label: "contact" },
] as const;

export type NavItem = (typeof NAV)[number];

/* ------------------------------------------------------------------ */
/*  Hero terminal — the "CI run" that plays on load                    */
/*  Every check below is a fact taken straight from the CV.            */
/* ------------------------------------------------------------------ */

export type Accent = "yellow" | "red" | "orange" | "green" | "cyan" | "purple";

/*
  Accents that clear 4.5:1 as SMALL text on --color-panel.

  red (#f92672) measures 4.12:1 there, so it is reserved for large text
  (>=18.66px bold, where the 3:1 threshold applies), for borders and glyphs
  (non-text, 3:1), and for anything sitting on --color-ink (4.57:1). Using
  this alias for small-text slots makes the failing combination a type error
  rather than something to re-discover in an audit.
*/
export type SmallTextAccent = Exclude<Accent, "red">;

export const TERMINAL = {
  title: "abdel@portfolio: ~",
  command: "ci run --pipeline abdel-perez",
  checks: [
    {
      label: "identity",
      value: "DevOps / Platform Engineer | AWS · Terraform · CI/CD",
      accent: "yellow",
    },
    {
      label: "current",
      value: "FundMiner · SDET · Aug 2025 → present",
      accent: "orange",
    },
    {
      label: "platform",
      value: "ECS Fargate · SQS · Lambda · all in Terraform",
      accent: "green",
    },
    {
      label: "pipelines",
      value: "GitHub Actions · OIDC · sharding · test selection",
      accent: "cyan",
    },
    {
      label: "observability",
      value: "Sentry · CloudWatch alarms · alerting to Teams",
      accent: "purple",
    },
    {
      label: "location",
      value: IDENTITY.location,
      accent: "yellow",
    },
  ] satisfies { label: string; value: string; accent: SmallTextAccent }[],
} as const;

/** Self-referential and therefore honest: it counts the rows above it. */
export const TERMINAL_SUMMARY = `${TERMINAL.checks.length} checks passed · 0 failed · 0 flaky`;

/* ------------------------------------------------------------------ */
/*  Hero + about prose                                                 */
/* ------------------------------------------------------------------ */

export const HERO = {
  /** Paraphrases the CV summary in Abdel's own voice. */
  intro:
    "I build and run AWS infrastructure and CI/CD for a multi-tenant B2B SaaS. I designed a serverless test platform on ECS Fargate, SQS and Lambda, fully in Terraform with OIDC, that tests every PR and runs the full ~52k-test suite on every staging push. I also own the production alerting pipeline and led a company-wide security hardening initiative.",
} as const;

export const ABOUT = {
  focus: [
    { label: "AWS platforms, fully in Terraform", accent: "cyan" },
    { label: "CI/CD that stays fast and green", accent: "red" },
    { label: "Alerting & observability", accent: "yellow" },
    { label: "Security hardening & least privilege", accent: "orange" },
  ] satisfies { label: string; accent: Accent }[],
  education: {
    degree: "B.S. Computer Systems Engineering",
    school: "Universidad Autónoma de Ciudad Juárez",
    expected: "Expected Jun 2027",
    note: "Taught data structures & algorithms to the university algorithm club (instructor & representative) · ICPC contestant (Codeforces, AtCoder)",
  },
} as const;

/* ------------------------------------------------------------------ */
/*  Experience                                                         */
/* ------------------------------------------------------------------ */

export type Job = {
  role: string;
  company: string;
  period: string;
  location: string;
  accent: Extract<Accent, "yellow" | "red" | "orange">;
  /** Exactly one job should be `current` — it renders as the running stage. */
  current?: boolean;
  stats?: { value: string; label: string }[];
  points: string[];
};

export const EXPERIENCE: Job[] = [
  {
    role: "SDET",
    company: "FundMiner",
    period: "Aug 2025 → Present",
    location: "Remote",
    accent: "yellow",
    current: true,
    stats: [
      { value: "46% → 13%", label: "release-gate unit failures after the Fargate test platform" },
      { value: "~160", label: "security tickets led across 7 engineers" },
    ],
    points: [
      "AWS platform (Testing Lab): designed and built a serverless system that runs each PR's tests on ECS Fargate instead of GitHub runners. SQS with a dead-letter queue, Lambda producer/worker/watchdog, Postgres and LocalStack sidecars with health-checked startup, least-privilege IAM, OIDC dispatch with no long-lived keys, Secrets Manager and CloudWatch alarms to Teams, all in Terraform. Dependencies cached in the ECR image for faster startup, logs kept 365 days for SOC 2.",
      "CI/CD & releases: cut lint/type-check GitHub Actions minutes 44% per commit, sharded the release test suite, and built dependency-graph test selection so PRs run only the tests a change can reach. Added staging and production deploy-failure alerts and a one-click staging database refresh from production via SSM.",
      "Monitoring & alerting: built and own three Terraform-managed production Lambdas that route Sentry and GitHub events to Teams, including a release QA digest with revert detection, plus Sentry reporting for failed background jobs and a Sentry performance dashboard.",
      "Security (initiative lead): after industry breaches, audited the platform and its services, proposed the remediation plan and led the project, ~160 tickets across 7 engineers with ~70 written by me. Personally shipped ~40 fixes (tenant isolation, deny-by-default API auth, privilege escalation, secrets required at startup) and hardened the CI supply chain with least-privilege permissions and SHA-pinned actions.",
      "Test automation: piloted an AI QA agent (Claude + Playwright via MCP) that triages staging deploys against ticket acceptance criteria inside a locked-down sandbox, cutting median time to first QA triage from ~25 h to ~12 h. Raised unit coverage across 14 areas from 51% to 72% and added ~60 PRs of regression tests.",
    ],
  },
  {
    role: "AI Engineer",
    company: "Inode Technology",
    period: "Jul 2025 → Aug 2025",
    location: "Ciudad Juárez, MX",
    accent: "red",
    points: [
      "Built ML-based automation tools in Python for content and code generation, automated dev workflows with n8n, and shipped a client-facing React Native + Node.js mobile app.",
    ],
  },
  {
    role: "Software Programmer",
    company: "Presidencia Municipal",
    period: "Mar 2025 → Jul 2025",
    location: "Ciudad Juárez, MX",
    accent: "orange",
    points: [
      "Built PDF-generation automation (90% less manual effort), REST API integrations automating database operations, and a real-time ReactJS usage dashboard per government department.",
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Skills                                                             */
/* ------------------------------------------------------------------ */

export type SkillGroup = { title: string; accent: Accent; items: string[] };

export const SKILLS: SkillGroup[] = [
  {
    title: "Cloud & IaC",
    accent: "cyan",
    items: [
      "AWS ECS / Fargate",
      "Lambda",
      "SQS",
      "S3",
      "ECR",
      "IAM",
      "Secrets Manager",
      "CloudWatch",
      "SSM",
      "Terraform",
      "Docker",
      "Linux",
    ],
  },
  {
    title: "CI/CD",
    accent: "yellow",
    items: [
      "GitHub Actions",
      "OIDC",
      "Sharding",
      "Caching",
      "Test selection",
      "Deploy alerts",
      "Pinned actions",
      "Least-privilege permissions",
    ],
  },
  {
    title: "Observability & Security",
    accent: "orange",
    items: [
      "Sentry",
      "CloudWatch alarms",
      "Alerting pipelines",
      "Multi-tenant authorization",
      "Secrets management",
      "SOC 2 log retention",
    ],
  },
  {
    title: "Testing",
    accent: "red",
    items: ["Playwright", "Vitest", "Regression testing", "Coverage", "AI QA agents (MCP)"],
  },
  {
    title: "Application Stack",
    accent: "green",
    items: ["Node.js", "Next.js", "PostgreSQL", "Prisma", "React", "React Native"],
  },
];

export const LANGUAGES = {
  title: "Languages",
  accent: "purple",
  items: ["TypeScript", "JavaScript", "Python", "SQL", "C / C++"],
} satisfies SkillGroup;

/* ------------------------------------------------------------------ */
/*  Projects                                                           */
/*                                                                     */
/*  A project either has links, or it has a `status` badge — never     */
/*  neither, and never a link button pointing nowhere. The union below */
/*  makes the broken combination fail to compile.                      */
/* ------------------------------------------------------------------ */

export type ProjectLink = {
  label: string;
  href: string;
  accent: Extract<SmallTextAccent, "yellow" | "orange">;
};

export type Project = {
  name: string;
  blurb: string;
  stack: readonly string[];
  accent: Extract<SmallTextAccent, "yellow" | "orange" | "cyan">;
  /** Renders wide, at the top of the grid. */
  featured?: boolean;
  /** Short line under the title, e.g. what it is / where it runs. */
  kind: string;
} & (
  | { status: string; links?: never }
  | { status?: never; links: readonly [ProjectLink, ...ProjectLink[]] }
);

export const PROJECTS: readonly Project[] = [
  {
    name: "KaliQA",
    kind: "Undergraduate thesis",
    featured: true,
    status: "in progress · no public release yet",
    blurb:
      "A static-analysis CLI for test suites. It reads Playwright and Vitest specs without running them, detects test smells against published detection rules, and reports test-quality metrics, so a suite can be reviewed the way production code is.",
    stack: ["TypeScript", "ts-morph", "Static analysis", "CLI"],
    accent: "yellow",
  },
  {
    name: "RentMint",
    kind: "Side project",
    blurb:
      "A rental management platform where renters and property managers sign in to handle their rental activity (accounts, listings and payments) from one dashboard.",
    stack: ["Next.js", "TypeScript", "React", "Vercel"],
    accent: "cyan",
    links: [
      { label: "live demo", href: "https://rentmint.vercel.app/", accent: "yellow" },
      { label: "source", href: "https://github.com/A1rlay/rentmint", accent: "orange" },
    ],
  },
  {
    name: "LearnWithMe",
    kind: "Side project",
    blurb:
      "An English listening-practice platform: students pick a grammar topic and audio lesson, listen up to a checkpoint, then answer database-driven comprehension questions.",
    stack: ["Next.js", "tRPC", "Prisma", "PostgreSQL", "Tailwind v4"],
    accent: "orange",
    links: [
      {
        label: "live demo",
        href: "https://learn-with-me-sable.vercel.app/",
        accent: "yellow",
      },
      {
        label: "source",
        href: "https://github.com/A1rlay/LearnWithMe",
        accent: "orange",
      },
    ],
  },
];
