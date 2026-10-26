/* ============================================================
   ★ EDIT THIS FILE TO MAKE THE SITE YOURS ★
   Every dummy value below is marked with REPLACE.
   Fill in your real details, run `npm run dev`, done.
   ============================================================ */

export const profile = {
  name: "Alex Verma", // REPLACE: your full name
  firstName: "Alex", // REPLACE
  handle: "alex_verma", // REPLACE: lowercase terminal handle
  role: "Product Manager & AI Builder", // REPLACE
  location: "Bengaluru, India · IST", // REPLACE
  version: "v1.0.0",
  initials: "AV", // REPLACE: avatar initials

  heroKicker: "Hi, Alex here!", // REPLACE
  heroTitleA: "I build AI products",
  heroTitleB: "that ship!",
  heroIntro:
    "I work at the intersection of product strategy and AI engineering — turning fuzzy problems into shipped products. Discovery, PRDs, experiments, agents, evals, whatever the outcome calls for.", // REPLACE
  heroSub:
    "Four years taking B2B SaaS products from 0→1 and 1→N, now building AI-native products and shipping side projects in public. Still discovering, still shipping.", // REPLACE

  email: "alex.verma@example.com", // REPLACE
  github: "https://github.com/your-handle", // REPLACE
  githubLabel: "github.com/your-handle", // REPLACE
  linkedin: "https://www.linkedin.com/in/your-handle", // REPLACE
  linkedinLabel: "linkedin.com/in/your-handle", // REPLACE
  resumeUrl: "", // REPLACE: drop resume.pdf into /public, then set "/resume.pdf" (resume links stay hidden while empty)
};

export const assistant = {
  name: "Nova", // REPLACE: your AI assistant's name
  tagline:
    "Every great builder has a copilot. I built my own Nova. This portfolio is an AI project — she's in the bottom right, ask her anything.",
};

// Logo text used in the banner, navbar and footer, e.g. "nova_with_alex"
export const brand = `${assistant.name.toLowerCase().replace(/\s/g, "_")}_with_${profile.firstName.toLowerCase()}`;

export const terminal = {
  stack: [
    "discovery · prds · roadmaps",
    "experiments · amplitude · sql",
    "openai · langchain · rag",
    "nextjs · typescript · python",
  ],
  projects: ["insight-copilot/", "onboard-iq/", "churn-sense/", "prompt-play/"],
  status: "discovering · open to PM roles",
};

// What the chatbot says when asked about skills / stack / tools
export const skillsSummary =
  "discovery → delivery → AI: PRDs, roadmaps, A/B testing, SQL, Amplitude/Mixpanel, Figma, plus OpenAI, LangChain, RAG, agents and evals — with Next.js/TypeScript/Python for building."; // REPLACE

export const marqueeSkills = [
  "PRDs",
  "ROADMAPS",
  "A/B TESTING",
  "SQL",
  "AMPLITUDE",
  "MIXPANEL",
  "FIGMA",
  "NOTION",
  "OPENAI",
  "LANGCHAIN",
  "RAG",
  "AGENTS",
  "EVALS",
  "PYTHON",
  "NEXT.JS",
  "TYPESCRIPT",
  "POSTHOG",
  "LAUNCHDARKLY",
];

export const about = {
  headingA: "Product thinker,",
  headingB: "builder,",
  headingC: "shipper,",
  headingD: "learner.",
  meta: ["B2B SaaS · 4 yrs", "AI-native products", "0→1 & 1→N"], // REPLACE
  paragraphs: [
    "I spent four years as a Product Manager at B2B SaaS companies, owning onboarding, analytics and growth surfaces used by thousands of teams. The pattern I kept seeing was the same: smart users drowning in dashboards, doing repetitive sense-making work that a well-designed AI product could handle.",
    "So I started building. First at work: an AI insights copilot that cut weekly reporting effort by 35% across 200+ accounts. Then on my own time: onboarding experiment engines, churn predictors and prompt playgrounds. Live products with real users, not slideware.",
    "What I care about: outcomes over outputs. Discovery before delivery. Instrumentation from day one. Evals before vibes. Products that behave at 3am without a human in the loop.",
  ],
  interests:
    "Outside roadmaps, I mentor aspiring PMs, run product teardown workshops and write about building AI products. I also host a monthly AI-builders meetup and demo whatever I shipped that month.",
};

export const stats = [
  { value: "4+", label: "Years in product" }, // REPLACE
  { value: "12+", label: "Products shipped" }, // REPLACE
  { value: "40K+", label: "Users reached" }, // REPLACE
  { value: "+18%", label: "Avg. activation lift" }, // REPLACE
];

export type Project = {
  title: string;
  category: string;
  year: string;
  description: string;
  metricLabel: string;
  metricValue: string;
  tags: string[];
  liveUrl: string;
  codeUrl: string;
};

export const projects: Project[] = [
  // REPLACE each project with your own
  {
    title: "Insight Copilot",
    category: "AI Product",
    year: "2026",
    description:
      "Natural-language analytics copilot for non-technical users. Ask a question in English, get a chart, a SQL-backed answer and a one-line takeaway — with guardrails and evals at every step.",
    metricLabel: "Time-to-insight",
    metricValue: "−35%",
    tags: ["Python", "FastAPI", "OpenAI", "React", "Postgres", "+1"],
    liveUrl: "#work",
    codeUrl: "https://github.com/your-handle",
  },
  {
    title: "OnboardIQ",
    category: "Growth · Experiments",
    year: "2025",
    description:
      "Onboarding experiment engine. Personalized checklists, empty states and lifecycle nudges, shipped as 11 sequenced A/B tests with activation as the North Star.",
    metricLabel: "Activation lift",
    metricValue: "+18%",
    tags: ["Next.js", "Amplitude", "LaunchDarkly", "PostHog", "+1"],
    liveUrl: "#work",
    codeUrl: "https://github.com/your-handle",
  },
  {
    title: "ChurnSense",
    category: "ML · Retention",
    year: "2025",
    description:
      "Churn-risk scoring plus a win-back workflow for CS. Risk tiers sync to the CRM daily; playbooks trigger automatically before renewal windows close.",
    metricLabel: "Logo churn",
    metricValue: "−12%",
    tags: ["Python", "scikit-learn", "dbt", "HubSpot", "+1"],
    liveUrl: "#work",
    codeUrl: "https://github.com/your-handle",
  },
  {
    title: "PromptPlay",
    category: "Internal Tool",
    year: "2024",
    description:
      "Internal prompt playground with versioned prompts, side-by-side model comparison and human-rating queues — the eval harness the whole team actually uses.",
    metricLabel: "Team adoption",
    metricValue: "30+ weekly users",
    tags: ["TypeScript", "Next.js", "LangChain", "SQLite", "+1"],
    liveUrl: "#work",
    codeUrl: "https://github.com/your-handle",
  },
];

export const education = [
  // REPLACE
  {
    school: "Indian Institute of Management Bangalore",
    detail: "General Management Programme · Product & Strategy",
    period: "2023 — 2024 · Bengaluru, India",
    status: "Certificate",
    initials: "IIM",
  },
  {
    school: "Visvesvaraya Technological University",
    detail: "B.E. Computer Science · 8.9 / 10",
    period: "2015 — 2019 · Karnataka, India",
    status: "B.E.",
    initials: "VTU",
  },
];

export const experience = [
  // REPLACE
  {
    company: "Northwind SaaS",
    role: "Senior Product Manager · Growth & AI",
    period: "2023 — Present · Bengaluru, India",
    status: "Current",
    initials: "NW",
  },
  {
    company: "Acme Analytics",
    role: "Product Manager · Onboarding & Activation",
    period: "2021 — 2023 · Remote",
    status: "2 yrs",
    initials: "AA",
  },
  {
    company: "Startup Studio",
    role: "Associate PM Intern",
    period: "2020 — 2021 · Bengaluru, India",
    status: "1 yr",
    initials: "SS",
  },
];

export const leadership = [
  // REPLACE
  {
    org: "AI Builders Meetup",
    role: "Organizer & Host",
    period: "2024 — Present · Bengaluru",
    status: "Current",
    initials: "AI",
  },
  {
    org: "PM Mentorship Circle",
    role: "Mentor · 25+ mentees",
    period: "2022 — Present · Remote",
    status: "Ongoing",
    initials: "PM",
  },
];

export const beyond = [
  // REPLACE
  {
    period: "2024 — Present",
    title: "Meetup Organizer",
    subtitle: "Community | AI Builders Monthly",
    description:
      "Run a 400-member monthly meetup for AI builders — live demos, teardown nights and ship-showcases. 12 editions and counting, with talks from PMs, founders and researchers.",
    initials: "M",
  },
  {
    period: "2025",
    title: "Hackathon Finalist",
    subtitle: "Building | National AI Hackathon",
    description:
      "Built a voice-first PRD assistant in 48 hours with a team of four. Top-5 finish out of 200+ teams. The demo crashed once on stage; the recovery got the bigger applause.",
    initials: "H",
  },
  {
    period: "2023 — Present",
    title: "Teardown Writer",
    subtitle: "Content | Product Breakdowns",
    description:
      "Write public teardowns of onboarding flows, pricing pages and AI features. 20+ essays, 50K+ reads — my activation teardown is still the most-shared post I've written.",
    initials: "W",
  },
  {
    period: "2022",
    title: "Guest Lecturer",
    subtitle: "Teaching | Product 101",
    description:
      "Guest lectures on discovery and experimentation for B-school product clubs. Known for live PRD critiques and the mantra: fall in love with the problem, not your roadmap.",
    initials: "T",
  },
];

export const contact = {
  headingA: "Koffee with",
  headingB: "Alex?", // REPLACE
  intro: "Think we could have an interesting convo? Hit me up.",
  sub: "Open to PM roles, advising, hackathon teams — or just a good rant about onboarding flows!",
};

export const headings = {
  work: "Products I've shipped, live and open.",
  education: "Where I'm learning the craft.",
  experience: "Where I've done the work.",
  experienceResume: "For the detailed bullet-point version, grab the resume ↓",
  leadership: "And where I've led people.",
  beyond: "Leadership in action!",
  footer: "Kudos on making it to the end!",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Beyond", href: "#beyond" },
  { label: "Contact", href: "#contact" },
];
