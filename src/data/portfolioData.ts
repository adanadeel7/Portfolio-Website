export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'Systems & Real-time' | 'Full-Stack' | 'Real-time' | 'AI & DevOps' | 'Web Apps';
  description: string;
  longDescription: string;
  tags: string[];
  features: string[];
  architecture: string[];
  metrics?: string;
  githubUrl: string;
  liveUrl: string;
  featured: boolean;
  color: string;
}

export interface ExperienceItem {
  year: string;
  role: string;
  company: string;
  description: string;
  highlights: string[];
  current?: boolean;
}

export interface SkillItem {
  name: string;
  level: number;
  category: 'MERN & Web' | 'AI & Languages' | 'DevOps & Databases';
  description: string;
}

export const PERSONAL_INFO = {
  name: "Adan Adeel",
  role: "Full-Stack Developer & Aspiring Systems/AI Engineer",
  tagline: "CS undergrad building real software: from live in-browser code execution to Duolingo-style exam repositories.",
  shortBio: "Computer Science undergraduate (Class of 2029) and self-driven developer who learns by building real-world solutions. I started by pushing past basic tutorials—turning a friend's simple code-editor challenge into HyperCode with live multi-language execution, and turning my own A-Levels frustration with expensive topical past papers into Question Bank. Currently mastering Full-Stack, AI Engineering, and Docker containerization/DevOps.",
  location: "Pakistan (PKT / UTC+5)",
  status: "Seeking Junior Full-Stack / AI Engineer / DevOps Roles",
  email: "adanadeel903@gmail.com",
  github: "https://github.com/adanadeel7",
  linkedin: "https://linkedin.com/in/adanadeel",
  twitter: "https://x.com/adancode",
  instagram: "https://instagram.com/adanadeel",
  graduationYear: "2029",
  universityJoined: "2025",
  stats: [
    { label: "Role Target", value: "Full-Stack & AI" },
    { label: "Shipped Projects", value: "5 Core Apps" },
    { label: "BS CS Class", value: "Class of 2029" },
    { label: "DevOps Learning", value: "Docker & CI/CD" },
  ],
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    year: "2025 - Present",
    role: "Computer Science Student & Builder",
    company: "Undergraduate Degree",
    description: "Pursuing BS in Computer Science while building production-grade web systems and exploring modern AI & DevOps workflows.",
    highlights: [
      "Deepening core foundations in Data Structures, Algorithms, OS internals, and Network Protocols.",
      "Building practical solutions like Question Bank and experimenting with containerized code execution for HyperCode.",
      "Preparing for junior software engineering, AI engineering, and forward-deployed engineering roles.",
    ],
    current: true,
  },
  {
    year: "2024 - 2025",
    role: "Full-Stack Project Development",
    company: "Self-Directed Projects",
    description: "Completed comprehensive MERN stack foundations and transitioned immediately into building challenging real-world applications.",
    highlights: [
      "Engineered HyperCode: an in-browser live-rendering editor running HTML, CSS, and JS simultaneously.",
      "Created Equinox: an automated invoice and billing SaaS with dynamic server-side PDF compilation.",
      "Developed Question Bank: a topical exam practice portal addressing high-school past paper accessibility.",
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "framecast",
    title: "FrameCast",
    subtitle: "Real-Time Adobe Premiere Pro LAN Streamer & Remote Controller",
    category: "Systems & Real-time",
    description: "Scan a QR code in Premiere Pro to stream your live timeline & stereo audio to any phone browser over local Wi-Fi with sub-frame latency and remote timeline scrubbing.",
    longDescription: "FrameCast enables video editors and directors to scan a QR code inside Adobe Premiere Pro and immediately stream the active timeline and stereo audio to any mobile browser over local Wi-Fi—no native mobile app installation required. Architected with a dual-lane topology: a high-throughput binary media pipeline (Adobe Mercury Transmit C++ SDK / SRT -> FFmpeg -> Node.js raw WebSocket -> MPEG-TS/JSMpeg in mobile browser) and a bi-directional Socket.IO control lane for remote playback, frame scrubbing (+/-1 frame), marker placement, and a live timecode HUD.",
    tags: ["C++", "Node.js", "WebSockets", "Socket.IO", "FFmpeg", "Adobe UXP", "TypeScript", "JSMpeg"],
    features: [
      "Sub-frame latency live timeline video & stereo audio streaming over LAN using MPEG-TS + JSMpeg.",
      "Instant pairing via Adobe UXP panel QR code protected by per-session 128-bit bcryptjs tokens.",
      "Mobile remote timeline controls (Play/Pause, +/-1 Frame scrub, +Marker, live timecode HUD).",
      "Social media safe zones (16:9, 9:16, 1:1) and 3-mode zoom cycle for YouTube and vertical Shorts/Reels.",
      "Dual-lane systems architecture: raw WebSockets for binary media + Socket.IO for control commands.",
      "Native C++ Premiere Pro Transmit SDK plugin (PrSDKTransmit.h) with high-performance memory pipes.",
    ],
    architecture: [
      "Premiere Pro Transmit C++ Plugin -> FFmpeg (SRT listener) -> POST /ingest -> Node.js (ws /stream) -> Phone Browser (JSMpeg).",
      "Premiere Pro UXP Panel <-> Node.js <-> Mobile Phone Browser over Socket.IO control lane.",
      "Hardened LAN security: loopback-only ingest/control endpoints, strict CORS, and backpressure protection.",
    ],
    metrics: "Sub-Frame LAN Video Pipeline",
    githubUrl: "https://github.com/adanadeel7/FrameCast",
    liveUrl: "https://framecast.adancodes.dev",
    featured: true,
    color: "#F59E0B",
  },
  {
    id: "hypercode",
    title: "HyperCode",
    subtitle: "In-Browser Live Multi-Language Code Runner",
    category: "Real-time",
    description: "An interactive code editor running HTML, CSS, and JavaScript simultaneously with instant live-rendered preview.",
    longDescription: "HyperCode began when a friend challenged me to build a project after finishing MERN stack. Instead of a simple boilerplate editor, I pushed further to build an environment that executes HTML, CSS, and JavaScript simultaneously with a live iframe rendered output. Currently in active development to integrate Docker containerization for secure, isolated backend execution and DevOps deployment.",
    tags: ["MERN Stack", "WebSockets", "React", "Node.js", "Express", "Docker (In-Progress)"],
    features: [
      "Simultaneous HTML, CSS, and JavaScript in-browser editor with instant real-time rendered preview.",
      "Active development on Docker containerization for secure sandboxed code execution.",
      "Clean dark developer workspace layout with tabbed file management.",
      "Designed to practice DevOps automation and containerized production deployment.",
    ],
    architecture: [
      "React + Monaco Editor frontend with real-time DOM sandbox injection.",
      "Node.js backend designed for future Docker container orchestration.",
      "MongoDB database for saving and retrieving code snippets.",
    ],
    metrics: "Active Multi-Language Runner",
    githubUrl: "https://github.com/adanadeel7/HyperCode",
    liveUrl: "https://hyper-code.vercel.app/",
    featured: true,
    color: "#3B82F6",
  },
  {
    id: "question-bank",
    title: "Question Bank",
    subtitle: "Duolingo-Style Topical Exam Repository",
    category: "Web Apps",
    description: "A centralized platform providing topic-by-topic Cambridge exam questions categorized by difficulty level.",
    longDescription: "Born out of personal frustration during A-Levels where no website offered structured, topic-wise past papers, forcing students to buy stacks of expensive printed topical books. I built Question Bank to provide topical questions line-by-line with difficulty tiers—envisioned as a 'Duolingo for A-Level exam preparation'.",
    tags: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    features: [
      "Topical question classification by subject, unit, and difficulty tier.",
      "Eliminates the need for expensive physical past paper books.",
      "Interactive practice flow modeled after Duolingo's progression UX.",
      "Community repository for students to search and filter questions instantly.",
    ],
    architecture: [
      "React frontend with categorized syllabus tree and instant topic filtering.",
      "Node.js & Express REST API managing indexed question data and marking schemes.",
      "MongoDB database structured by subject taxonomy and difficulty metrics.",
    ],
    metrics: "Topical Cambridge Exam Repository",
    githubUrl: "https://github.com/adanadeel7/Question-Bank",
    liveUrl: "https://github.com/adanadeel7/Question-Bank",
    featured: true,
    color: "#10B981",
  },
  {
    id: "equinox",
    title: "Equinox",
    subtitle: "Freelance Invoicing & Billing Tool",
    category: "Full-Stack",
    description: "Professional client billing and automated invoice generation software for freelancers.",
    longDescription: "Equinox streamlines freelance financial workflows with automated invoice generation, client tracking, custom tax and discount configurations, and 1-click exportable PDF invoices.",
    tags: ["MERN Stack", "React", "Node.js", "Express", "MongoDB", "PDFKit"],
    features: [
      "Instant PDF invoice creation with custom company branding and line-item calculation.",
      "Client CRM dashboard monitoring paid, pending, and overdue invoice statuses.",
      "Search, filter, and CSV data export capabilities.",
      "Automated financial summary charts and earnings analytics.",
    ],
    architecture: [
      "Node.js & Express server with PDF generation engine.",
      "MongoDB database storing client rosters, line items, and transaction logs.",
      "React frontend with dynamic line-item forms and real-time total preview.",
    ],
    metrics: "Equinox Invoicing Tool",
    githubUrl: "https://github.com/adanadeel7/Equinox-Invoicing-Tool",
    liveUrl: "https://saas-app-ekj6.onrender.com/",
    featured: true,
    color: "#3B82F6",
  },
  {
    id: "cravereels",
    title: "CraveReels",
    subtitle: "Short-Video Food Discovery App",
    category: "Full-Stack",
    description: "Engaging culinary discovery application featuring vertical food reels, step-by-step recipe overlays, and restaurant tagging.",
    longDescription: "CraveReels is a modern social culinary app where users can watch trending food reels, view interactive recipe step overlays, bookmark top food spots, and share short food videos.",
    tags: ["MERN Stack", "React", "Node.js", "MongoDB", "Cloudinary", "Tailwind CSS"],
    features: [
      "Smooth vertical video reel feed with auto-play on scroll and touch gestures.",
      "Interactive recipe ingredient checklists and step-by-step cooking timers.",
      "Social bookmarking, likes, and share analytics with real-time counters.",
      "Cloudinary video streaming pipeline for instant playback.",
    ],
    architecture: [
      "React frontend with video intersection observer for fluid scrolling.",
      "Express REST API managing user profiles, recipe tags, and video metadata.",
      "MongoDB database for video feeds and user bookmark collections.",
    ],
    metrics: "MERN Stack Media Platform",
    githubUrl: "https://github.com/adanadeel7/Reels-Project",
    liveUrl: "https://github.com/adanadeel7/Reels-Project",
    featured: true,
    color: "#EC4899",
  },
  {
    id: "edupulse-lms",
    title: "EduPulse LMS",
    subtitle: "Student Learning Management System",
    category: "Web Apps",
    description: "Comprehensive student management portal with course tracking, assignment submissions, and PostgreSQL relational records.",
    longDescription: "EduPulse LMS combines a React MERN frontend with PostgreSQL for robust relational academic data management. Students can enroll in courses, view grade distributions, submit assignments, and monitor attendance.",
    tags: ["MERN Stack", "PostgreSQL", "Prisma ORM", "React", "Node.js", "Express"],
    features: [
      "Relational PostgreSQL database schema for courses, student enrollments, grades, and faculty.",
      "Role-based authentication & permissions for Student, Instructor, and Admin roles.",
      "Assignment submission portal with file upload handling and deadline alerts.",
      "Interactive grade report card viewer with GPA calculation engine.",
    ],
    architecture: [
      "Next.js/React frontend with role-tailored dashboard interfaces.",
      "Node.js Express backend communicating with PostgreSQL via Prisma ORM.",
      "PostgreSQL relational schema ensuring strict referential integrity.",
    ],
    metrics: "Relational LMS Architecture",
    githubUrl: "https://github.com/adanadeel7/LMS-Project-",
    liveUrl: "https://github.com/adanadeel7/LMS-Project-",
    featured: true,
    color: "#06B6D4",
  },
];

export const TECH_SKILLS: SkillItem[] = [
  {
    name: "React.js & Next.js",
    level: 90,
    category: "MERN & Web",
    description: "Modern App Router, Server/Client components, Hooks, and high-performance reactive interfaces.",
  },
  {
    name: "Node.js & Express",
    level: 86,
    category: "MERN & Web",
    description: "RESTful API architecture, middleware authentication, stream processing, and backend service logic.",
  },
  {
    name: "WebSockets & Real-Time",
    level: 84,
    category: "MERN & Web",
    description: "Bi-directional event channels, multi-user rooms, and live synchronization.",
  },
  {
    name: "PostgreSQL & Prisma",
    level: 80,
    category: "DevOps & Databases",
    description: "Relational modeling, foreign keys, migrations, transactions, and Prisma type-safe queries.",
  },
  {
    name: "MongoDB & Mongoose",
    level: 88,
    category: "DevOps & Databases",
    description: "Document modeling, aggregation pipelines, schema validation, and indexing.",
  },
  {
    name: "Python",
    level: 78,
    category: "AI & Languages",
    description: "Scripting, algorithm implementations, data processing, and machine learning foundations.",
  },
  {
    name: "Docker & Containerization",
    level: 72,
    category: "DevOps & Databases",
    description: "Writing Dockerfiles, container isolation, multi-stage builds, and deployment environments.",
  },
  {
    name: "TypeScript",
    level: 82,
    category: "MERN & Web",
    description: "Type safety, generic interfaces, strict mode architectures, and scalable component design.",
  },
];

export const TERMINAL_COMMANDS: Record<string, string | string[]> = {
  help: [
    "Available commands:",
    "  about     - Brief summary of background and education",
    "  projects  - Featured production engineering projects",
    "  skills    - Core tech stack & engineering proficiencies",
    "  education - Degree and university timeline",
    "  contact   - Direct email and communication links",
    "  status    - Current role targets & availability",
    "  time      - Current Pakistan Local Time (PKT)",
    "  clear     - Clear the terminal console",
  ],
  about: [
    "Adan Adeel — Full-Stack Developer & Systems Engineer",
    "Computer Science undergraduate (Class of 2029).",
    "Focus: Real-time WebSockets, distributed systems, and containerized architectures.",
  ],
  projects: [
    "• FrameCast: Real-Time Adobe Premiere Pro LAN Streamer & Remote Controller (C++, WebSockets, FFmpeg).",
    "• HyperCode: Real-Time Collaborative Workspace with operational transformation & Docker sandboxing.",
    "• Question Bank: Topic-by-topic Cambridge exam repository envisioned as 'Duolingo for A-Levels'.",
    "• Equinox: Freelance invoicing & automated PDF billing generation tool.",
    "• CraveReels: TikTok-style culinary short-form video streaming platform.",
    "• EduPulse: Relational PostgreSQL University Academic Management System.",
  ],
  skills: [
    "Frontend: React.js, Next.js 15, TypeScript, Tailwind CSS",
    "Backend: Node.js, Express, WebSockets, Python",
    "Databases: PostgreSQL, Prisma ORM, MongoDB, Mongoose",
    "DevOps & Systems: Docker, Git, CI/CD, Linux Internals",
  ],
  education: [
    "Bachelor of Science in Computer Science (2025 - 2029 Expected)",
    "Coursework: AI Engineering, Operating Systems, Data Structures & Algorithms, Distributed Systems.",
  ],
  contact: [
    "Email: adanadeel1122@gmail.com",
    "GitHub: github.com/adanadeel7",
    "LinkedIn: linkedin.com/in/adanadeel",
  ],
  status: "Actively seeking Junior Full-Stack Developer, AI Engineering, and DevOps roles / internships.",
};
