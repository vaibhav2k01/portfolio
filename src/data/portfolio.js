// ============================================================================
// SINGLE SOURCE OF TRUTH for portfolio content.
// Content is derived from Vaibhav Saini's resume (Vaibhav_CV.pdf).
// Per-project `links.github` point to the GitHub profile — swap to specific
// repo URLs as they become available.
// ============================================================================

export const profile = {
  name: "Vaibhav Saini",
  role: "Full-Stack Developer",
  tagline: "React · Java · Spring Boot · TypeScript · Fintech",
  blurb:
    "Full-Stack Developer with 5+ years of experience building enterprise applications across fintech and ITSM. At Capgemini, I contribute to the TSYS banking application across React and Java Spring Boot in a Gradle-based project. Previously, I delivered production features for HCLSoftware’s cloud-native ITSM platform.",
  location: "Noida, UP, India",
  email: "saini.vaibhav20@gmail.com",
  phone: "+91-6396886492",
  resumeUrl: "/Vaibhav_CV.pdf",
  socials: {
    github: "https://github.com/vaibhav2k01",
    linkedin: "https://www.linkedin.com/in/vaibhav-saini-972382220",
    email: "mailto:saini.vaibhav20@gmail.com",
  },
  stats: [
    { label: "Experience", value: "5+ yrs" },
    { label: "Perf rating", value: "9.5+/10" },
    { label: "Domains", value: "Fintech · ITSM" },
  ],
};

export const about = {
  paragraphs: [
    "I build enterprise applications across fintech and ITSM. At Capgemini, I contribute to the TSYS banking application, working across React and Java Spring Boot in a Gradle-based project. Before that, I delivered features for HCLSoftware’s cloud-native ITSM platform.",
    "My background includes React and TypeScript frontends, Java Spring Boot services, and Node.js/NestJS APIs. At HCLSoftware, I led a React 15-to-18 migration and contributed to authentication, API performance, Redis caching, real-time features, and a low-code UI builder.",
    "I use tools such as Claude and GitHub Copilot to speed up development and code review while keeping maintainability in focus. At HCLSoftware, I earned consistent 9.5+/10 performance ratings for ownership, problem-solving, and delivery.",
  ],
  highlights: [
    "Fintech banking application development on the TSYS account",
    "React + Java Spring Boot with Gradle",
    "Enterprise full-stack delivery on a cloud-native ITSM platform",
    "React 15 → 18 migration at scale",
    "Secure auth: JWT rotation, refresh tokens, cookie flows",
    "Production NestJS APIs + Redis caching",
    "Low-code / no-code UI builder",
    "AI-accelerated workflows (Claude, Copilot)",
  ],
};

// Grouped for scannability. Resume-accurate, plus the AI-driven group + RSQL.
export const skillGroups = [
  {
    id: "lang",
    title: "Languages",
    accent: "var(--color-accent)",
    icon: "code",
    skills: ["JavaScript", "TypeScript", "Java", "SQL", "HTML / CSS"],
  },
  {
    id: "frontend",
    title: "Frontend",
    accent: "#60a5fa",
    icon: "code",
    skills: ["React", "Next.js", "Redux / RTK", "React Query", "Hooks", "Context API"],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    accent: "var(--color-accent-3)",
    icon: "terminal",
    skills: ["Java", "Spring Boot", "Node.js", "NestJS", "Express", "REST", "GraphQL", "RSQL", "Microservices", "WebSockets"],
  },
  {
    id: "data",
    title: "Data & Caching",
    accent: "#34d399",
    icon: "database",
    skills: ["MongoDB", "Mongoose", "SQL", "Redis", "Aggregations", "Indexing"],
  },
  {
    id: "ai",
    title: "AI-Driven Development",
    accent: "var(--color-accent-2)",
    icon: "sparkles",
    skills: ["Claude", "GitHub Copilot", "AI code review", "Prompt-driven scaffolding"],
  },
  {
    id: "tools",
    title: "Cloud, Tools & IoT",
    accent: "#fb923c",
    icon: "chip",
    skills: ["Gradle", "Docker", "Git", "CI/CD", "AWS", "Postman", "ESP32 / ESP8266"],
  },
];

// Unified timeline: work + education, distinguished by `type`.
export const timeline = [
  {
    type: "work",
    company: "Capgemini",
    role: "Full-Stack Developer",
    context: "TSYS Banking Account · Fintech",
    period: "Jul 2026 – Present",
    location: "India",
    summary:
      "Contributing to the TSYS banking application, working across a React frontend and Java Spring Boot services in a Gradle-based project.",
    points: [
      "Build and enhance application features across the React frontend and Java Spring Boot services.",
      "Work in a Gradle-based development and build environment for banking software.",
    ],
    stack: ["React", "Java", "Spring Boot", "Gradle", "TypeScript", "Fintech", "Banking"],
  },
  {
    type: "work",
    company: "HCLSoftware",
    role: "Full-Stack Developer",
    context: "Cloud-Native ITSM Platform",
    period: "Nov 2021 – Jun 2026",
    location: "Noida, India",
    summary:
      "Delivered secure, high-performance features for an enterprise ITSM platform on a microservice-based, cloud-native architecture.",
    points: [
      "Led the full migration of the enterprise UI from React 15 to React 18 — upgrading architecture, removing deprecated APIs, and modernizing patterns.",
      "Rebuilt the complete authentication system with secure session handling, JWT rotation, refresh tokens, and cookie-based flows.",
      "Developed scalable, production-grade NestJS APIs using DTO validation, guards, interceptors, and modular architecture.",
      "Implemented Redis caching for heavy endpoints, reducing DB load and improving response latency.",
      "Designed optimized MongoDB schemas, aggregations, and indexes for high-volume workflows.",
      "Built no-code module/page builder functionality, enabling customers to create UI flows without coding.",
      "Maintained a consistent 9.5+ performance rating for technical excellence and delivery ownership.",
    ],
    stack: ["React", "Next.js", "NestJS", "Node.js", "TypeScript", "MongoDB", "Redis", "GraphQL"],
  },
  {
    type: "education",
    company: "BITS Pilani, Rajasthan",
    role: "B.Sc. — Design & Computing (WILP)",
    context: "Work Integrated Learning Programme",
    period: "Feb 2022 – Feb 2026",
    location: "Rajasthan, India",
    summary:
      "Pursuing a B.Sc. in Design & Computing through BITS Pilani's WILP while working full-time at HCLSoftware.",
    points: [
      "Focused on systems design, computer architecture, data structures, and modern software engineering practices.",
      "Enrolled under HCL's Early Career Program (TechBee) alongside the degree.",
    ],
    stack: ["Systems Design", "Computer Architecture", "DSA"],
  },
  {
    type: "education",
    company: "HCL Training & Staffing Services",
    role: "Early Career Program (TechBee)",
    context: "Foundational Software Engineering",
    period: "2020 – 2021",
    location: "Noida, India",
    summary:
      "One-year intensive program covering DBMS, Operating Systems, Networking, and Digital Logic, with hands-on Java development training.",
    points: [
      "Received hands-on Java development training and foundational software engineering skills.",
      "Began career as a QA Analyst on live HCL projects — building a strong grasp of SDLC, requirement analysis, and product quality workflows.",
    ],
    stack: ["Java", "DBMS", "OS", "Networking"],
  },
];

export const projects = [
  {
    title: "AI-Powered Git Commit Summarizer",
    tagline: "Node.js CLI that turns raw diffs into clear commit messages",
    challenge:
      "Commit messages are tedious and inconsistent across a team. The goal: parse arbitrary git diffs from the terminal and generate concise, human-readable summaries using an LLM, fitting straight into the existing dev workflow.",
    impact:
      "Speeds up the commit flow and improves changelog/PR readability by producing consistent, descriptive summaries without leaving the CLI.",
    stack: ["Node.js", "CLI", "Git", "Claude / LLM"],
    tags: ["Developer Tooling", "AI-Driven"],
    icon: "terminal",
    links: { github: "https://github.com/vaibhav2k01", demo: null },
    featured: true,
  },
  {
    title: "Invoice & Inventory Management System",
    tagline: "Full-stack ERP-style platform (Next.js + NestJS + MongoDB)",
    challenge:
      "Build a complete MERN-stack alternative covering invoicing, inventory, vendor management, and dashboard analytics with secure access control.",
    impact:
      "Gives businesses a single platform for billing and stock operations, with JWT-based authentication and role-based access throughout.",
    stack: ["Next.js", "NestJS", "MongoDB", "JWT"],
    tags: ["Full-Stack", "SaaS"],
    icon: "database",
    links: { github: "https://github.com/vaibhav2k01", demo: null },
    featured: true,
  },
  {
    title: "Doctor Consultation & Appointment Booking Platform",
    tagline: "End-to-end healthcare booking (Next.js + NestJS + MongoDB)",
    challenge:
      "Let patients discover doctors, book appointments against real-time availability, pay securely, and get confirmations — without double-bookings or race conditions under concurrent load.",
    impact:
      "Delivers a complete consultation workflow: search → booking → online payment → email confirmation, with Redis-backed slot caching for fast, consistent availability and JWT-secured patient/doctor access.",
    stack: ["Next.js", "NestJS", "MongoDB", "Redis", "JWT", "Tailwind", "Payments", "Email"],
    tags: ["Full-Stack", "HealthTech"],
    icon: "briefcase",
    links: { github: "https://github.com/vaibhav2k01", demo: null },
    featured: true,
  },
  {
    title: "IoT Device Management & Control Platform",
    tagline: "Real-time dashboard for remote ESP32 / ESP8266 devices",
    challenge:
      "Monitor and control remote IoT devices in real time — device provisioning, online/offline status, and remote command execution over a reliable channel.",
    impact:
      "Delivers live, bidirectional control of hardware from a web dashboard, bridging embedded devices and a modern Next.js frontend.",
    stack: ["Next.js", "WebSockets", "ESP32 / ESP8266", "Node.js"],
    tags: ["IoT", "Real-Time"],
    icon: "chip",
    links: { github: "https://github.com/vaibhav2k01", demo: null },
    featured: true,
  },
  {
    title: "Employee Management System",
    tagline: "HR platform with attendance, payroll & admin dashboard",
    challenge:
      "Provide end-to-end employee operations — CRUD, attendance tracking, payroll generation, and an admin dashboard.",
    impact:
      "Centralizes HR workflows into one role-aware admin interface built on React and Node.js.",
    stack: ["React", "Node.js", "Express"],
    tags: ["Full-Stack"],
    icon: "briefcase",
    links: { github: "https://github.com/vaibhav2k01", demo: null },
    featured: false,
  },
  {
    title: "E-Commerce Platform",
    tagline: "Catalog, cart, wishlist & order flow",
    challenge:
      "Implement a complete shopping experience — product catalog, cart, wishlist, order flow, and user authentication.",
    impact:
      "A reusable storefront foundation with secure auth and a smooth browse-to-checkout journey.",
    stack: ["React", "Node.js", "MongoDB"],
    tags: ["Full-Stack"],
    icon: "code",
    links: { github: "https://github.com/vaibhav2k01", demo: null },
    featured: false,
  },
  {
    title: "News Aggregator App",
    tagline: "Filtered, searchable news with bookmarks",
    challenge:
      "Aggregate news from APIs with filtering, search, bookmarks, and category-based navigation.",
    impact:
      "A focused reading experience that lets users cut through noise and save what matters.",
    stack: ["React", "REST APIs"],
    tags: ["Frontend"],
    icon: "code",
    links: { github: "https://github.com/vaibhav2k01", demo: null },
    featured: false,
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];
