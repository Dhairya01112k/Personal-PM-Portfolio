/* ============================================================
   Site content. Source of truth for these details: ../about-me
   ============================================================ */

export const profile = {
  name: "Dhairya Mahajan",
  firstName: "Dhairya",
  handle: "dhairya_mahajan",
  role: "Associate Product Manager",
  location: "Pune, India · IST",
  version: "v1.0.0",
  initials: "DM",

  heroKicker: "Hi, Dhairya here!",
  heroTitleA: "I build products",
  heroTitleB: "that ship!",
  heroIntro:
    "I'm an Associate Product Manager at BatteryPool and the sole PM on a battery-swapping platform for 2W and 3W fleets. I own APIs, payments and access systems end to end, from requirements to release.",
  heroSub:
    "Computer engineering background (Thapar B.Tech-MBA). Before BatteryPool, I led CRM, pricing and onboarding work at Shipway. I also prototype AI ideas on the side.",

  email: "dhairyamahajan07@gmail.com",
  github: "https://github.com/Dhairya01112k",
  githubLabel: "Github",
  linkedin: "https://www.linkedin.com/in/dhairya-mahajan-420062193",
  linkedinLabel: "Linkedin",
  resumeUrl: "", // drop resume.pdf into /public, then set "/resume.pdf" (resume links stay hidden while empty)
};

export const assistant = {
  name: "Zephyr",
  tagline:
    " Every great builder has a claude. Meet Zephyr, my portfolio's assistant. It's in the bottom right, ask it anything about me.",
};

// Logo text used in the banner, navbar and footer, e.g. "zephyr_with_dhairya"
export const brand = `${assistant.name.toLowerCase().replace(/\s/g, "_")}_with_${profile.firstName.toLowerCase()}`;

export const terminal = {
  stack: [
    "prds · roadmaps · scrum",
    "rest-apis · webhooks · access-control",
    "sql · python · power-bi",
    "jira · figma · postman · git",
  ],
  projects: ["driver-payment-qr/", "fleet-saas/", "hubspot-crm/", "inspection-app/"],
  status: "building @ batterypool · pune",
};

// What the chatbot says when asked about skills / stack / tools
export const skillsSummary =
  "product strategy, roadmaps, PRDs and Agile/Scrum, plus REST APIs, webhooks and system design, with SQL, Python, GA4, Amplitude, Power BI, JIRA, Figma and Postman day to day.";

export const marqueeSkills = [
  "PRDS",
  "ROADMAPS",
  "SCRUM",
  "REST APIS",
  "WEBHOOKS",
  "ACCESS-BASED CONTROL",
  "SQL",
  "PYTHON",
  "OPENCV",
  "A/B TESTING",
  "GA4",
  "AMPLITUDE",
  "POWER BI",
  "JIRA",
  "FIGMA",
  "POSTMAN",
  "HUBSPOT",
  "RAZORPAY",
];

export const about = {
  headingA: "Product thinker,",
  headingB: "builder,",
  headingC: "shipper,",
  headingD: "learner.",
  meta: ["B2B SaaS · APIs · Payments", "Battery swapping & mobility", "Thapar B.Tech-MBA"],
  paragraphs: [
    "I studied computer engineering and an MBA in business analytics and finance at Thapar, then moved into product. I started at ProSessed.com and Convertway, spent time at Shipway leading CRM, pricing and onboarding work, and now I'm an Associate Product Manager at BatteryPool in Pune.",
    "At BatteryPool I'm the sole PM on a battery-swapping and mobility platform across 2W and 3W vehicles. I own 15+ quarterly initiatives for 3,000+ drivers and 25+ fleet and enterprise customers, including a B2B SaaS platform with reusable REST APIs, a QR-based driver payment solution, and access-based control for the SaaS platform.",
    "I want to be a PM who knows the tech: APIs, systems, workflows, analysis and root causes. Someone who gets things done at MVP or prototype level, carries them through to end users, and stays close to those users.",
  ],
  interests:
    "Interests: data science, AI/ML products, generative AI and LLMs, data-driven product development, fintech and growth strategy. I've also built a few things on my own, from an AI virtual try-on system to a cheque-processing API.",
};

export const stats = [
  { value: "15+", label: "Quarterly initiatives owned" },
  { value: "3,000+", label: "Drivers served" },
  { value: "25+", label: "Fleet & enterprise customers" },
  { value: "95%+", label: "Driver QR transaction success" },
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
  {
    title: "Driver Payment QR",
    category: "Payments · BatteryPool",
    year: "2026",
    description:
      "An alternative payment method for 3W drivers: buy subscriptions and pay daily unpaid rental by QR. Includes daily, weekly and monthly EMI options for underprivileged Lease-to-Own drivers. I led it from requirements to launch across product, engineering and testing.",
    metricLabel: "Transaction success",
    metricValue: "95%+",
    tags: ["Payments", "QR", "EMI", "Lease-to-Own", "3W"],
    liveUrl: "",
    codeUrl: "",
  },
  {
    title: "Fleet B2B SaaS Platform",
    category: "B2B SaaS · BatteryPool",
    year: "2026",
    description:
      "A multi-modular SaaS platform that gives fleets a product to use and control drivers, batteries and reporting, backed by reusable REST APIs to monitor drivers, batteries and swap-station operations.",
    metricLabel: "Customer integrations",
    metricValue: "15+",
    tags: ["B2B SaaS", "REST APIs", "Webhooks", "Access-Based Control"],
    liveUrl: "",
    codeUrl: "",
  },
  {
    title: "HubSpot CRM Integration",
    category: "Integration · Shipway",
    year: "2024",
    description:
      "Led a bidirectional data sync between the product and HubSpot, with automated workflow triggers, so Sales, KAM and RevOps work from one view of every merchant lead.",
    metricLabel: "Daily signups, one source of truth",
    metricValue: "200+",
    tags: ["HubSpot", "CRM", "Workflow automation", "Sales · KAM"],
    liveUrl: "",
    codeUrl: "",
  },
  {
    title: "Inspection Scheduling App",
    category: "ERP · ProSessed.com",
    year: "2024",
    description:
      "Product strategy, roadmap, go-to-market and post-launch analytics for an ERP-customized inspection scheduling app used across industry verticals. Ran 5+ targeted social campaigns and used analytics to fix user friction points.",
    metricLabel: "Shorter scheduling time",
    metricValue: "−15%",
    tags: ["ERP customization", "GTM", "Analytics", "Roadmap"],
    liveUrl: "",
    codeUrl: "",
  },
];

export const education = [
  {
    school: "Thapar University",
    detail:
      "B.Tech-MBA (Dual Degree) · Computer Engineering (Data Science) + MBA in Business Analytics & Finance · CGPA 8.8 / 8.4",
    period: "2019 — 2024 · Patiala, India",
    status: "Dual Degree",
    initials: "TU",
  },
  {
    school: "Google & IBM",
    detail: "Google Advanced Data Analytics · IBM Data Analyst",
    period: "Professional Certificates",
    status: "Certificates",
    initials: "G·I",
  },
];

export const experience = [
  {
    company: "BatteryPool",
    role: "Associate Product Manager",
    period: "Apr 2026 — Present · Pune, India",
    status: "Current",
    initials: "BP",
  },
  {
    company: "Shipway",
    role: "Associate Product Manager",
    period: "Jul 2024 — Mar 2026 · Gurugram, India",
    status: "Past",
    initials: "SW",
  },
  {
    company: "Convertway (part of Shipway)",
    role: "Associate Product Manager",
    period: "Jan 2024 — Jul 2024 · Remote",
    status: "6 mo",
    initials: "CW",
  },
  {
    company: "ProSessed.com",
    role: "Founder's Office",
    period: "Jan 2024 — Jul 2024 · Remote",
    status: "6 mo",
    initials: "PS",
  },
];

// No leadership entries yet. The section stays hidden while this is empty.
export const leadership: {
  org: string;
  role: string;
  period: string;
  status: string;
  initials: string;
}[] = [];

export const beyond = [
  {
    period: "Aug 2021 — Aug 2022",
    title: "FACTORS",
    subtitle: "AI · Virtual Try-On",
    description:
      "Led end-to-end product development of an AI virtual try-on system with ML engineers: U2-Net with self-correction human parsing, a full-stack web app and fit-adjustment modules. 93.4% prediction accuracy.",
    initials: "F",
  },
  {
    period: "Aug 2022 — Oct 2022",
    title: "ChecQPro",
    subtitle: "Computer Vision | Cheque Processing",
    description:
      "Built an automated cheque processing system with OpenCV, deep learning, OCR and a Flask API for real-time validation and fraud detection. 90%+ accuracy in feature extraction and validation.",
    initials: "C",
  },
  {
    period: "Jun 2023 — Jul 2023",
    title: "Geospatial Risk Analysis",
    subtitle: "Data | GeoPandas · Folium",
    description:
      "Built an earthquake risk platform with spatial correlation analysis and a multi-factor risk assessment. Flagged Tokyo, Osaka and Kanagawa as critical regions for infrastructure reinforcement.",
    initials: "G",
  },
];

export const contact = {
  headingA: "Koffee with",
  headingB: "Dhairya?",
  intro: "Think we could have an interesting convo? Hit me up.",
  sub: "Happy to talk product, APIs, payments or AI, or just a good rant about onboarding flows!",
};

export const headings = {
  work: "Products I've led and shipped.",
  education: "Where I learned the craft.",
  experience: "Where I've done the work.",
  experienceResume: "For the detailed bullet-point version, grab the resume ↓",
  leadership: "And where I've led people.",
  beyond: "Things I've built on my own.",
  footer: "Kudos on making it to the end!",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Beyond", href: "#beyond" },
  { label: "Contact", href: "#contact" },
];
