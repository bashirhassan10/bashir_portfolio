export const profile = {
  name: "Bashir Hassan",
  email: "Bqshir10@gmail.com",
  github: "https://github.com/bashirhassan10",
  linkedin: "https://www.linkedin.com/in/bashir-hassan-2246a7454",
  x: "https://x.com/bashirhassan10",
  whatsapp: "https://wa.me/2348128162561",
  phone: "07040704142",
  site: "https://bashir-portfolio.vercel.app",
};

export type Project = {
  slug: string;
  name: string;
  category: "Product engineering" | "AI & automation" | "APIs & integrations";
  subtitle: string;
  description: string;
  stack: string[];
  repo: string;
  live?: string;
  status: string;
  role: string;
  problem: string;
  approach: string[];
  outcome: string;
  next?: string;
  accent: string;
  mark: string;
};

export const services = [
  {
    number: "01",
    title: "Build your product",
    description:
      "Turn a clear idea into a working web application: user journeys, accounts, dashboards, APIs and the database behind them.",
    deliverables: "MVPs · Web applications · Internal tools",
  },
  {
    number: "02",
    title: "Connect your systems",
    description:
      "Bring payments, email, authentication and third-party data into a workflow that makes sense for your business.",
    deliverables: "REST APIs · Integrations · Backend engineering",
  },
  {
    number: "03",
    title: "Make AI useful",
    description:
      "Integrate language models and design bounded agent workflows around a real task, with clear outputs and human review where it matters.",
    deliverables: "LLM integration · Agent workflows · Automation",
  },
  {
    number: "04",
    title: "Get it ready to ship",
    description:
      "Investigate deployment failures, improve mobile interfaces, add meaningful checks and turn an unfinished application into a reviewable release.",
    deliverables: "Debugging · CI/CD · Product improvements",
  },
];

export const projects: Project[] = [
  {
    slug: "bashir_portfolio",
    name: "Bashir Portfolio",
    category: "Product engineering",
    subtitle: "Software engineering portfolio",
    description:
      "A personal portfolio presenting software projects, technical skills, and the thinking behind selected work.",
    stack: ["Next.js 16", "TypeScript", "Tailwind CSS", "React"],
    repo: "https://github.com/bashirhassan10/bashir_portfolio",
    status: "In development",
    role: "Full Stack Developer",
    problem: "Present a growing collection of software projects clearly and make it easy to explore the code and approach behind each one.",
    approach: [
      "Built with the Next.js App Router and TypeScript",
      "Created a responsive project catalogue with category filters",
      "Added case study pages with source links and project context",
    ],
    outcome: "A responsive portfolio for presenting Bashir's software work, skills, and contact details.",
    next: "Deploy to Vercel for public access.",
    accent: "lavender",
    mark: "BP",
  },
  {
    slug: "football-team-network",
    name: "Football Team Network",
    category: "Product engineering",
    subtitle: "Football management platform",
    description:
      "A platform for managing football teams, players, and matches with comprehensive statistics and tracking.",
    stack: ["Go", "TypeScript", "PostgreSQL", "Gin"],
    repo: "https://github.com/bashirhassan10/football-team-network",
    status: "Active",
    role: "Full Stack Developer",
    problem: "Football teams need a centralized system to manage players, matches, and statistics.",
    approach: [
      "Built backend with Go and Gin framework",
      "Designed PostgreSQL database schema for teams and players",
      "Implemented REST APIs for match tracking and player stats",
    ],
    outcome: "Football management platform with team and player tracking features.",
    next: "Continue adding features for match analysis and reporting.",
    accent: "sage",
    mark: "FTN",
  },
  {
    slug: "mystery-island",
    name: "Mystery Island",
    category: "Product engineering",
    subtitle: "Exploration and discovery platform",
    description:
      "A web application for tracking exploration and discovery of mystery locations with interactive maps and reports.",
    stack: ["Python", "Flask", "Leaflet", "PostgreSQL"],
    repo: "https://github.com/bashirhassan10/mystery-island",
    status: "Experimental",
    role: "Backend Developer",
    problem: "Need a system to track and explore mystery locations with geographical data.",
    approach: [
      "Built backend with Python Flask framework",
      "Integrated Leaflet maps for location visualization",
      "Designed database for location metadata and reports",
    ],
    outcome: "Exploration tracking platform with map visualization.",
    next: "Add user authentication and collaborative features.",
    accent: "peach",
    mark: "MI",
  },
  {
    slug: "DSA_Challenges_Medium",
    name: "DSA Challenges Medium",
    category: "APIs & integrations",
    subtitle: "Data Structures and Algorithms problems",
    description:
      "A collection of medium difficulty Data Structures and Algorithms problems with solutions and explanations.",
    stack: ["Go", "Python", "HTML", "CSS"],
    repo: "https://github.com/bashirhassan10/DSA_Challenges_Medium",
    status: "Active",
    role: "Developer",
    problem: "Developers need a curated collection of DSA problems with medium difficulty level.",
    approach: [
      "Curated medium difficulty DSA problems",
      "Built Go backend with problem API",
      "Created frontend with problem listing and solutions",
    ],
    outcome: "DSA problem collection platform with search and filtering.",
    next: "Add hard difficulty problems and video explanations.",
    accent: "sand",
    mark: "DC",
  },
  {
    slug: "football-team-network-frontend",
    name: "Football Team Network Frontend",
    category: "Product engineering",
    subtitle: "Frontend for football management",
    description:
      "The frontend interface for the Football Team Network platform built with React and TypeScript.",
    stack: ["React", "TypeScript", "Tailwind CSS", "Axios"],
    repo: "https://github.com/bashirhassan10/football-team-network-frontend",
    status: "Active",
    role: "Frontend Developer",
    problem: "Need a responsive frontend interface for the football team management platform.",
    approach: [
      "Built React component library",
      "Integrated with existing Go backend APIs",
      "Implemented responsive designs with Tailwind CSS",
    ],
    outcome: "React frontend for football team management platform.",
    next: "Add real-time updates and improved UI/UX.",
    accent: "ink",
    mark: "FTF",
  },
  {
    slug: "DSA_Challenges",
    name: "DSA Challenges",
    category: "APIs & integrations",
    subtitle: "Data Structures and Algorithms problems",
    description:
      "A collection of Data Structures and Algorithms problems with solutions, categorized by difficulty level.",
    stack: ["Go", "Python", "JavaScript", "HTML"],
    repo: "https://github.com/bashirhassan10/DSA_Challenges",
    status: "Active",
    role: "Developer",
    problem: "Developers need a comprehensive collection of DSA problems across difficulty levels.",
    approach: [
      "Curated problems across easy, medium, and hard difficulty",
      "Built Go API for problem management",
      "Created interactive frontend with code editor integration",
    ],
    outcome: "DSA platform with multi-difficulty problem collection.",
    next: "Add video solutions and community contributions.",
    accent: "blue",
    mark: "DS",
  },
  {
    slug: "campusNext-team",
    name: "Campus Next Team",
    category: "Product engineering",
    subtitle: "Campus management platform",
    description:
      "A comprehensive campus management system for universities with student tracking, course management, and analytics.",
    stack: ["Go", "React", "TypeScript", "PostgreSQL"],
    repo: "https://github.com/bashirhassan10/campusNext-team",
    status: "Active",
    role: "Full Stack Developer",
    problem: "Universities need a centralized system to manage students, courses, and campus operations.",
    approach: [
      "Built Go backend with REST APIs",
      "React frontend with TypeScript",
      "Designed PostgreSQL schema for students, courses, and analytics",
    ],
    outcome: "Campus management platform used by educational institutions.",
    next: "Add mobile app integration and advanced analytics.",
    accent: "lavender",
    mark: "CNT",
  },
  {
    slug: "campusflow-team1",
    name: "CampusFlow Team1",
    category: "Product engineering",
    subtitle: "Campus flow optimization",
    description:
      "A workflow optimization tool for campus events, resources, and scheduling with real-time updates.",
    stack: ["Python", "Node.js", "React", "PostgreSQL"],
    repo: "https://github.com/bashirhassan10/campusflow-team1",
    status: "Active",
    role: "Full Stack Developer",
    problem: "Campus events and resources need better flow optimization and scheduling.",
    approach: [
      "Built Python Node.js backend with WebSockets",
      "React frontend with real-time updates",
      "Designed PostgreSQL for event and resource tracking",
    ],
    outcome: "Campus flow optimization platform with scheduling features.",
    next: "Add AI-powered scheduling recommendations.",
    accent: "sage",
    mark: "CFT",
  },
  {
    slug: "go-reloade-first-one",
    name: "Go Reloaded First One",
    category: "Product engineering",
    subtitle: "Go language learning projects",
    description:
      "A collection of Go language learning projects and utilities for practicing Go programming concepts.",
    stack: ["Go", "Bash", "Docker"],
    repo: "https://github.com/bashirhassan10/go-reloade-first-one",
    status: "Learning",
    role: "Go Developer",
    problem: "Need practice projects to improve Go programming skills.",
    approach: [
      "Created Go language learning projects",
      "Built CLI utilities for Go development",
      "Containerized projects with Docker",
    ],
    outcome: "Go learning portfolio with 10+ practice projects.",
    next: "Master advanced Go concurrency patterns.",
    accent: "peach",
    mark: "GR",
  },
  {
    slug: "ASCII-ART--updating",
    name: "ASCII Art Updating",
    category: "AI & automation",
    subtitle: "Planner-to-worker orchestration system",
    description:
      "A planner-to-worker orchestration system for coordinating frontend and backend generation with configurable model providers.",
    stack: ["Python", "LangGraph", "LLM APIs", "pytest"],
    repo: "https://github.com/bashirhassan10/ASCII-ART--updating",
    status: "Engineering project",
    role: "AI workflow development",
    problem:
      "Generating software across several models requires more than a single prompt: tasks need boundaries, outputs need validation, and failures need to remain visible.",
    approach: [
      "Structured planning and parallel frontend/backend workers around explicit file tasks",
      "Supported provider configuration, role-specific models and bounded retries",
      "Separated generated artifacts from filesystem writes, with workspace boundary checks and regression tests",
    ],
    outcome:
      "A configurable orchestration foundation and a documented activation protocol for agents joining collaborative projects.",
    next: "Artifact validation does not establish generated-code correctness. Test execution and product acceptance remain separate steps.",
    accent: "ink",
    mark: "AI",
  },
  {
    slug: "ASCII-ART-recoding",
    name: "ASCII ART Recoding",
    category: "Product engineering",
    subtitle: "Credit-tracking application",
    description:
      "A credit-tracking application with mutual-consent transactions, clear balances and role-aware dashboards.",
    stack: ["Go", "SQL", "HTMX", "PWA"],
    repo: "https://github.com/bashirhassan10/ASCII-ART-recoding",
    status: "Published application",
    role: "Product builder · Backend & interface",
    problem:
      "Informal credit is easy to record inconsistently. Both sides need a shared account of what is owed and a clear way to acknowledge repayment.",
    approach: [
      "Modelled seller and buyer workflows with mutual-consent records and role-aware actions",
      "Built balance views and debt netting so the interface communicates the actual amount owed",
      "Used Go templates and progressive enhancement for a lightweight mobile experience, with CSRF protection, rate limits and secure sessions",
    ],
    outcome:
      "A focused ledger experience for everyday credit, with searchable transactions, repayment updates and mobile installation support.",
    next: "Keep balances authoritative and refine the experience using real transaction workflows.",
    accent: "sand",
    mark: "CRD",
  },
  {
    slug: "ASCII-Art",
    name: "ASCII Art Generator",
    category: "Product engineering",
    subtitle: "Voice-driven sales and inventory system",
    description:
      "A voice-driven sales and inventory system that connects counter capture, stock movements, and human review.",
    stack: ["Go", "Gin", "PostgreSQL", "Brevo"],
    repo: "https://github.com/bashirhassan10/ASCII-Art",
    status: "Published platform",
    role: "Product builder · Full-stack development",
    problem:
      "Recording a sale should not interrupt serving a customer. Small shops need a way to capture transactions while keeping their stock and accounts trustworthy.",
    approach: [
      "Built shop-scoped authentication and a ledger with atomic stock movements and retry protection",
      "Connected browser speech capture to a review workflow so uncertain interpretations can be checked by a person",
      "Developed responsive counter, inventory and reporting flows, with PostgreSQL migrations and a restricted production database role",
    ],
    outcome:
      "The repository brings transaction capture, inventory and review into one product. The application has been deployed on Render with Supabase-backed PostgreSQL.",
    next:
      "Real-device and real-shop acceptance remain essential. Voice accuracy and pilot outcomes are not presented as established results.",
    accent: "lavender",
    mark: "LL",
  },
  {
    slug: "fix-punctuation-and-Quote",
    name: "Fix Punctuation and Quote",
    category: "APIs & integrations",
    subtitle: "Text processing utility",
    description:
      "A text processing utility for fixing punctuation and quote issues in written content.",
    stack: ["Go", "Python", "HTTPS APIs"],
    repo: "https://github.com/bashirhassan10/fix-punctuation-and-Quote",
    status: "Experimental",
    role: "Developer",
    problem: "Written content often has punctuation and quote formatting issues that need automated fixing.",
    approach: [
      "Built Go backend with text processing API",
      "Created Python scripts for punctuation fixing",
      "Implemented HTTPS API for integration with content workflows",
    ],
    outcome: "Text processing utility that automatically fixes punctuation and quote formatting.",
    next: "Add support for more languages and formatting styles.",
    accent: "blue",
    mark: "FP",
  },
  {
    slug: "calc.go",
    name: "Calc Go",
    category: "Product engineering",
    subtitle: "Go calculator utility",
    description:
      "A simple calculator utility written in Go for performing mathematical operations.",
    stack: ["Go"],
    repo: "https://github.com/bashirhassan10/calc.go",
    status: "Learning",
    role: "Go Developer",
    problem: "Need a simple calculator to practice Go programming fundamentals.",
    approach: [
      "Implemented basic arithmetic operations in Go",
      "Built command-line interface",
      "Added unit tests for calculation functions",
    ],
    outcome: "Go calculator utility for basic mathematical operations.",
    next: "Add advanced mathematical functions and graphing capabilities.",
    accent: "peach",
    mark: "CG",
  },
  {
    slug: "fix-Articles-and-Quotes",
    name: "Fix Articles and Quotes",
    category: "APIs & integrations",
    subtitle: "Content formatting utility",
    description:
      "A content formatting utility for fixing articles and quotes in written text.",
    stack: ["Go", "Python", "HTTPS APIs"],
    repo: "https://github.com/bashirhassan10/fix-Articles-and-Quotes",
    status: "Experimental",
    role: "Developer",
    problem: "Written content often has article and quote formatting issues that need automated fixing.",
    approach: [
      "Built Go backend with content formatting API",
      "Created Python scripts for article and quote fixing",
      "Implemented HTTPS API for integration with content workflows",
    ],
    outcome: "Content formatting utility that automatically fixes articles and quote formatting.",
    next: "Add support for more languages and formatting styles.",
    accent: "blue",
    mark: "FA",
  },
];
