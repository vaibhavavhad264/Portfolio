import { z } from "zod";

export const projectVisualTypeSchema = z.enum([
  "screenshot",
  "interactup-svg",
  "wyzer-svg",
  "car-rental-svg",
  "campuscare-svg",
  "rento-svg",
]);

export const projectSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  stage: z.string().min(1),
  shortDescription: z.string().min(1),
  problemStatement: z.string().min(1),
  technicalDecision: z.string().min(1),
  visibleTechnologies: z.array(z.string().min(1)).min(1).max(4),
  technologies: z.array(z.string().min(1)).min(1),
  repositoryUrl: z.string().url(),
  demoUrl: z.string().url().optional(),
  demoNote: z.string().optional(),
  featured: z.boolean(),
  sortOrder: z.number().int().positive(),
  visualType: projectVisualTypeSchema,
  screenshotPath: z.string().optional(),
  screenshotAlt: z.string().optional(),
  relatedProjectSlug: z.string().optional(),
  caseStudy: z.object({
    architecture: z.string().min(1),
    verifiedHighlights: z.array(z.string().min(1)).min(1),
    scopeNote: z.string().min(1),
  }),
});

export type ProjectItem = z.infer<typeof projectSchema>;

export const contactRequestSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Please enter your name.")
    .max(80, "Name must be 80 characters or fewer."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .max(254, "Email must be 254 characters or fewer.")
    .email("Please enter a valid email address."),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(2000, "Message must be 2000 characters or fewer."),
  website: z.string().max(200).optional().default(""),
});

export type ContactRequest = z.infer<typeof contactRequestSchema>;

export type ActivityDayStatus = "active" | "zero" | "unavailable";

export interface ActivityDayItem {
  date: string; // YYYY-MM-DD in Asia/Kolkata
  status: ActivityDayStatus;
  count: number | null;
  isToday: boolean;
}

export interface ActivityProviderSummary {
  provider: "github" | "leetcode";
  label: string;
  note: string;
  profileUrl: string;
  configured: boolean;
  available: boolean;
  stale: boolean;
  statusText: string;
  lastRefreshAt: string | null;
  todayDateIst: string;
  days: ActivityDayItem[];
}

export interface ActivityResponse {
  todayDateIst: string;
  timezone: "Asia/Kolkata";
  providers: {
    github: ActivityProviderSummary;
    leetcode: ActivityProviderSummary;
  };
}

export const PORTFOLIO_PROFILE = {
  displayName: "Vaibhav Avhad",
  fullName: "Vaibhav Sanjay Avhad",
  eyebrow: "MCA student at Sardar Patel Institute of Technology · Mumbai",
  role: "Full-Stack (MERN) Developer · Data Science, Analytics & ML",
  intro:
    "I build web apps and ML pipelines that help people make sense of data, from a WhatsApp chat export to Mumbai’s water supply.",
  location: "Mumbai, India",
  resumeFilePath: "/Vaibhav_Avhad_Resume.pdf",
  resumeDownloadName: "Vaibhav_Avhad_Resume.pdf",
  facts: [
    {
      value: "99.07",
      label: "MAH MCA CET percentile (March 2026)",
    },
    {
      value: "8.31",
      label: "BCA CGPA (2023–2026)",
    },
    {
      value: "2×",
      label: "Intra-university kabaddi champion",
    },
  ],
  contact: {
    headline: "Let’s talk about a project.",
    email: "vaibhavavhad264@gmail.com",
    github: "https://github.com/vaibhavavhad264",
    linkedin: "https://www.linkedin.com/in/vaibhav-avhad-9b4884233",
    leetcode: "https://leetcode.com/u/vaibhavavhad264",
  },
} as const;

export const PORTFOLIO_EXPERIENCE = [
  {
    id: "edulyt-india",
    role: "Data Analyst Intern",
    organization: "Edulyt India",
    period: "2 May – 2 Nov 2025",
    duration: "6 months",
    summary:
      "I worked on live projects and helped the team develop and implement business strategies.",
  },
] as const;

export interface SkillItem {
  name: string;
  projectSlug: string;
  projectTitle: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  exampleSlug: string;
  exampleLabel: string;
  summary: string;
  skills: SkillItem[];
}

export const PORTFOLIO_SKILL_GROUPS: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    exampleSlug: "interactup",
    exampleLabel: "InteractUP & Mumbai WRMS",
    summary: "Accessible component systems, interactive maps, and client-side audio/chart views.",
    skills: [
      { name: "React", projectSlug: "mumbai-water-resource-management-system", projectTitle: "Mumbai WRMS" },
      { name: "Next.js", projectSlug: "interactup", projectTitle: "InteractUP" },
      { name: "TypeScript", projectSlug: "interactup", projectTitle: "InteractUP" },
      { name: "JavaScript", projectSlug: "car-rental-system", projectTitle: "Car Rental System" },
      { name: "HTML", projectSlug: "campuscare", projectTitle: "CampusCare" },
      { name: "CSS", projectSlug: "campuscare", projectTitle: "CampusCare" },
      { name: "Tailwind CSS", projectSlug: "interactup", projectTitle: "InteractUP" },
    ],
  },
  {
    id: "backend-databases",
    title: "Backend & Databases",
    exampleSlug: "car-rental-system",
    exampleLabel: "Car Rental System & Mumbai WRMS",
    summary: "REST APIs, relational locking, document schemas, and multi-service orchestration.",
    skills: [
      { name: "Node.js", projectSlug: "mumbai-water-resource-management-system", projectTitle: "Mumbai WRMS" },
      { name: "Express", projectSlug: "mumbai-water-resource-management-system", projectTitle: "Mumbai WRMS" },
      { name: "FastAPI", projectSlug: "mumbai-water-resource-management-system", projectTitle: "Mumbai WRMS" },
      { name: "Flask", projectSlug: "car-rental-system", projectTitle: "Car Rental System" },
      { name: "PHP", projectSlug: "campuscare", projectTitle: "CampusCare" },
      { name: "MySQL", projectSlug: "car-rental-system", projectTitle: "Car Rental System" },
      { name: "MongoDB", projectSlug: "mumbai-water-resource-management-system", projectTitle: "Mumbai WRMS" },
    ],
  },
  {
    id: "data-ml-analytics",
    title: "Data Science, ML & Analytics",
    exampleSlug: "wyzer-whatsapp-chat-analyzer",
    exampleLabel: "Wyzer & Mumbai WRMS ML Service",
    summary: "Feature pipelines, supervised forecasting, NLP preprocessing, and analytical charts.",
    skills: [
      { name: "Python", projectSlug: "wyzer-whatsapp-chat-analyzer", projectTitle: "Wyzer" },
      { name: "SQL", projectSlug: "car-rental-system", projectTitle: "Car Rental System" },
      { name: "pandas", projectSlug: "wyzer-whatsapp-chat-analyzer", projectTitle: "Wyzer" },
      { name: "NumPy", projectSlug: "mumbai-water-resource-management-system", projectTitle: "Mumbai WRMS" },
      { name: "scikit-learn", projectSlug: "mumbai-water-resource-management-system", projectTitle: "Mumbai WRMS" },
      { name: "Streamlit", projectSlug: "wyzer-whatsapp-chat-analyzer", projectTitle: "Wyzer" },
      { name: "Recharts", projectSlug: "mumbai-water-resource-management-system", projectTitle: "Mumbai WRMS" },
    ],
  },
  {
    id: "tooling",
    title: "Version Control & Collaboration",
    exampleSlug: "mumbai-water-resource-management-system",
    exampleLabel: "All repositories",
    summary: "Structured branching, documentation, and reproducible multi-package repositories.",
    skills: [
      { name: "Git", projectSlug: "mumbai-water-resource-management-system", projectTitle: "Mumbai WRMS" },
      { name: "GitHub", projectSlug: "interactup", projectTitle: "InteractUP" },
    ],
  },
];

export const PORTFOLIO_EDUCATION = [
  {
    id: "mca",
    degree: "Master of Computer Applications (MCA)",
    institution: "Sardar Patel Institute of Technology, Mumbai",
    period: "2026–2028",
    status: "Expected graduation in 2028",
    detail: "MAH MCA CET, March 2026 — 99.07 percentile",
  },
  {
    id: "bca",
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Tilak Maharashtra Vidyapeeth, Pune",
    period: "2023–2026",
    status: "Completed",
    detail: "CGPA 8.31",
  },
] as const;

export const PORTFOLIO_KABADDI = {
  title: "Intra-University Kabaddi Championships",
  period: "2023–24 & 2024–25",
  institution: "Tilak Maharashtra Vidyapeeth, Pune (BCA)",
  summary:
    "Two consecutive intra-university kabaddi championships representing the BCA department across the 2023–24 and 2024–25 seasons.",
  certificatesNote: "Winning certificates dated 29 January 2024 and 30 September 2024.",
} as const;

export const PORTFOLIO_CREDENTIALS = [
  {
    id: "swayam-ds",
    title: "Data Science Using Python",
    issuer: "SWAYAM / Aligarh Muslim University",
    score: "90%",
    period: "July–October 2025 · 12 weeks",
  },
  {
    id: "nptel-pds",
    title: "Python for Data Science",
    issuer: "NPTEL / IIT Madras",
    score: "Elite · 82%",
    period: "January–February 2025 · 4 weeks",
  },
  {
    id: "apna-delta",
    title: "Delta (Full Stack Web Development)",
    issuer: "Apna College",
    score: "Completed",
    period: "Course completion certificate",
  },
] as const;

const RAW_PROJECTS: ProjectItem[] = [
  {
    slug: "mumbai-water-resource-management-system",
    title: "Mumbai Water Resource Management System",
    stage: "Independent MCA Project · No BMC affiliation",
    shortDescription:
      "Civic water monitoring dashboard unifying Mumbai’s seven principal reservoirs, 24-ward complaint tracking, multilingual UI (English, Hindi, Marathi), and Python ML forecasting.",
    problemStatement:
      "Residents and water officers need one place to inspect reservoir levels, map ward-level issues, and forecast supply stress without relying on fragmented portals.",
    technicalDecision:
      "Residents can report a water issue by ward. The dashboard brings those reports together with lake storage data. Express handles application requests and caching, while a separate FastAPI service runs the scikit-learn classification and regression models.",
    visibleTechnologies: ["React", "Express", "MongoDB", "FastAPI"],
    technologies: [
      "React",
      "Express",
      "MongoDB",
      "FastAPI",
      "Node.js",
      "Python",
      "scikit-learn",
      "pandas",
      "NumPy",
      "Leaflet",
      "Recharts",
      "Tailwind CSS",
      "i18next",
    ],
    repositoryUrl: "https://github.com/vaibhavavhad264/BMC-WRM-system",
    demoUrl: "https://bmc-wrm-sys.vercel.app/",
    featured: true,
    sortOrder: 1,
    visualType: "screenshot",
    screenshotPath: "/projects/mumbai-wrms-dashboard.png",
    screenshotAlt:
      "Mumbai Water Resource Management System dashboard showing 7 principal reservoirs, 24 municipal ward filters, shortage risk indicator, and Open-Meteo weather metrics",
    caseStudy: {
      architecture:
        "MERN web application (React 18 + Vite + Leaflet + Recharts + 430-key i18next EN/HI/MR translations) paired with a Node/Express REST API (14 Mongoose schemas, 2-minute ML proxy cache) and an independent Python FastAPI ML microservice.",
      verifiedHighlights: [
        "Shortage risk classification via scikit-learn DecisionTreeClassifier (max_depth=4) across 6 inputs: reservoir storage %, 30-day rainfall, temperature, consumption in MLD, unresolved leaks, and month.",
        "Monthly city water demand forecasting via scikit-learn LinearRegression evaluated on a chronological 48/12 month split and charted with Recharts.",
        "Interactive Leaflet + OpenStreetMap ward and complaint visualization across 24 wards and 7 administrative zones, with CSV/PDF report exports.",
      ],
      scopeNote:
        "Independent academic project with no official Brihanmumbai Municipal Corporation (BMC) affiliation. ML models train on 5-year Open-Meteo climate history paired with synthetic scenario/demand figures grounded in BMC scale, not live SCADA telemetry.",
    },
  },
  {
    slug: "interactup",
    title: "InteractUP",
    stage: "Hackathon Project · Team TRINETR (SPIT)",
    shortDescription:
      "Youth opportunity matcher and browser speech-practice studio combining an explainable seven-factor ranking engine with live audio pace and filler-word feedback.",
    problemStatement:
      "Students often receive generic opportunity lists without transparent reasoning or a structured way to practice speaking before competitions and interviews.",
    technicalDecision:
      "Built Compass as a deterministic seven-factor weighted rule engine that scores communities and opportunities with explicit reasons and a 30-day roadmap, paired with SpeakLab using Web Audio API and MediaRecorder.",
    visibleTechnologies: ["Next.js", "TypeScript", "Tailwind CSS", "Web Audio API"],
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Web Audio API",
      "MediaRecorder",
    ],
    repositoryUrl: "https://github.com/vaibhavavhad264/interactup",
    demoUrl: "https://interactup-nexus-reimagined.vercel.app/",
    featured: false,
    sortOrder: 2,
    visualType: "interactup-svg",
    caseStudy: {
      architecture:
        "Next.js App Router application in strict TypeScript with modular recommendation logic (src/lib/compass.ts), deterministic transcript analytics (src/lib/speaklab.ts), and isolated demonstration RBAC routes.",
      verifiedHighlights: [
        "Compass weighs 7 factors—ambition, profile role, confidence scaffolding, weekly bandwidth, discipline affinity, keyword overlap, and session format—to explain each match and build a 4-week roadmap.",
        "SpeakLab captures browser audio via MediaRecorder + Web Audio API waveform, computes WPM pace bands (<95, 95–155, >155 WPM), and counts 7 filler-word patterns with a manual transcript fallback.",
      ],
      scopeNote:
        "Built for the InteractUp NEXUS National Hackathon (2026) with an isolated local demonstration store; no hackathon prize claim is implied.",
    },
  },
  {
    slug: "wyzer-whatsapp-chat-analyzer",
    title: "Wyzer – WhatsApp Chat Analyzer",
    stage: "Data Analytics & NLP Project",
    shortDescription:
      "Python and Streamlit analyzer turning exported WhatsApp .txt chats into hourly heatmaps, activity timelines, emoji distributions, and Hinglish-filtered word analysis.",
    problemStatement:
      "Exported WhatsApp logs mix chat messages, system join/leave events, media placeholders, and Hinglish filler words that skew standard text analytics.",
    technicalDecision:
      "Separated regex message parsing and event classification (preprocessor.py) from pandas aggregation and Matplotlib/Seaborn chart generation (helper.py), filtering noise with a custom Hinglish stop-word list.",
    visibleTechnologies: ["Python", "Streamlit", "pandas", "Seaborn"],
    technologies: [
      "Python",
      "Streamlit",
      "pandas",
      "Matplotlib",
      "Seaborn",
      "WordCloud",
      "emoji",
    ],
    repositoryUrl: "https://github.com/vaibhavavhad264/What-s-App-Chat-Analyser",
    demoUrl: "https://wyzer-analyze-your-whatsapp-chat.streamlit.app",
    demoNote: "Hosted on Streamlit Community Cloud (may require waking or sign-in).",
    featured: false,
    sortOrder: 3,
    visualType: "wyzer-svg",
    caseStudy: {
      architecture:
        "Two-stage Python pipeline: preprocessor.py structures timestamps, speakers, and group notifications into a DataFrame; helper.py computes aggregations across 5 Streamlit tabs (Overview, Timeline, Activity, Words, Emoji).",
      verifiedHighlights: [
        "Charts verified in app.py: monthly bar chart, daily timeline area plot, 24-hour activity bars, day-by-hour Seaborn heatmap, WordCloud, top-20 word horizontal bars (stop_hinglish.txt), and emoji donut + share table.",
        "Optional phone-number masking converts raw phone identifiers into numbered Member labels for safe screen sharing.",
      ],
      scopeNote:
        "Illustrations on this portfolio use synthetic messages only. The public Streamlit Cloud URL currently redirects through Streamlit’s workspace gate when sleeping.",
    },
  },
  {
    slug: "car-rental-system",
    title: "Car Rental System",
    stage: "MCA Semester 1 · Transactional Backend",
    shortDescription:
      "Flask and MySQL vehicle reservation app enforcing transactional row locks against overlapping bookings and server-side hourly pricing with a 30% first-booking discount.",
    problemStatement:
      "Two users booking the same car simultaneously can pass naive availability checks unless reservations are serialized inside database transactions.",
    technicalDecision:
      "Wrapped confirm_booking() in conn.start_transaction() with SELECT ... FOR UPDATE row locks inside check_booking(), validating overlap against confirmed reservations and computing hourly ceil() charges plus a 30% first-booking discount on the server.",
    visibleTechnologies: ["Flask", "MySQL", "JavaScript", "Python"],
    technologies: ["Flask", "MySQL", "JavaScript", "Python", "HTML", "CSS"],
    repositoryUrl: "https://github.com/vaibhavavhad264/CarRntalPlatform",
    featured: false,
    sortOrder: 4,
    visualType: "car-rental-svg",
    relatedProjectSlug: "rento",
    caseStudy: {
      architecture:
        "Server-rendered Flask application backed by relational MySQL tables (users, car, bookings) with explicit transaction boundaries, parameterized SQL queries, and admin CSV booking exports.",
      verifiedHighlights: [
        "Lock-guarded overlap check: TIMESTAMP(date_start, start_time) < requested_end AND TIMESTAMP(date_end, end_time) > requested_start for status='confirmed'.",
        "Server-side pricing rounds partial hours up via math.ceil and applies FIRST_BOOKING_DISCOUNT = Decimal('0.30') only when a user has zero prior bookings.",
      ],
      scopeNote:
        "MCA Semester 1 project extending the car-rental domain explored earlier in the BCA capstone Rento, with independent code and MySQL locking.",
    },
  },
  {
    slug: "campuscare",
    title: "CampusCare",
    stage: "MCA Reengineering Project",
    shortDescription:
      "Five-stage campus maintenance workflow where students report, verify, or reopen repairs while staff update queues and administrators track SLA overdue alerts.",
    problemStatement:
      "Campus repair complaints lose accountability when tickets jump straight to closed without student verification or automated overdue escalation.",
    technicalDecision:
      "Reengineered the workflow into five states (Pending → Assigned → In Progress → Resolved → Verified) using PHP PDO and MySQL, locking resolved complaints from staff edits so only the reporting student can verify or reopen.",
    visibleTechnologies: ["PHP", "PDO", "MySQL", "JavaScript"],
    technologies: ["PHP", "PDO", "MySQL", "JavaScript", "HTML", "CSS"],
    repositoryUrl: "https://github.com/vaibhavavhad264/CampusCare",
    featured: false,
    sortOrder: 5,
    visualType: "campuscare-svg",
    caseStudy: {
      architecture:
        "Multi-role PHP 8 + PDO + MySQL application separating student, staff, and admin portals with CSRF helpers, facility/asset linking, and SLA monitoring.",
      verifiedHighlights: [
        "Pseudonymous reporter privacy hashes identifiers into stable Anonymous #XXXX labels for staff and admins while preserving full history for the reporting student.",
        "SLA overdue checks flag Critical (24h), High (48h), Medium (96h), and Low (168h) unresolved tickets, and flag assets after 3 complaints in 90 days.",
      ],
      scopeNote:
        "MCA reengineering coursework designed for XAMPP / Apache + MySQL with schema migrations (v1 to v3).",
    },
  },
  {
    slug: "rento",
    title: "Rento – Car Rental Management System",
    stage: "BCA Capstone · Earlier Domain Exploration",
    shortDescription:
      "Earlier BCA capstone exploring vehicle rental workflows and separated client/server structure, laying groundwork later revisited in the MCA Flask/MySQL system.",
    problemStatement:
      "Structure customer vehicle discovery, reservation steps, and administrative fleet records as a split client-and-server capstone during BCA.",
    technicalDecision:
      "Organized the repository under a nested rento/ root separating client/ and server/ boundaries before revisiting the domain with transactional MySQL row locking in MCA Semester 1.",
    visibleTechnologies: ["BCA Capstone", "Client / Server", "Car Rental Domain"],
    technologies: ["BCA Capstone", "Client / Server", "Car Rental Domain"],
    repositoryUrl: "https://github.com/vaibhavavhad264/Rento",
    featured: false,
    sortOrder: 6,
    visualType: "rento-svg",
    relatedProjectSlug: "car-rental-system",
    caseStudy: {
      architecture:
        "Nested rento/ repository layout separating client/ and server/ modules as an undergraduate capstone architecture.",
      verifiedHighlights: [
        "Represents the BCA-stage exploration of car-rental domain rules prior to the MCA Semester 1 Flask/MySQL Car Rental System.",
        "Kept distinct from CarRntalPlatform so both academic stages and architectural approaches remain clear.",
      ],
      scopeNote:
        "In the public GitHub repository, rento/client and rento/server are recorded as gitlink/submodule pointers without inline source files; framework tags are intentionally omitted to avoid unverified claims.",
    },
  },
];

export const PORTFOLIO_PROJECTS: ProjectItem[] = z
  .array(projectSchema)
  .parse(RAW_PROJECTS)
  .sort((a, b) => a.sortOrder - b.sortOrder);
