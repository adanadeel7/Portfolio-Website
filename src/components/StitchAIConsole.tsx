"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from "framer-motion";
import { PERSONAL_INFO, PROJECTS, TECH_SKILLS, EXPERIENCE } from "@/data/portfolioData";
import { Theme } from "@/context/ThemeContext";
import {
  Send,
  Sparkles,
  Code2,
  Briefcase,
  User,
  Mail,
  FileText,
  ExternalLink,
  Github,
  Crown,
} from "lucide-react";

interface StitchAIConsoleProps {
  theme?: Theme;
  onThemeToggle?: () => void;
  showFullHeader?: boolean;
}

interface ChatMessage {
  id: string;
  sender: "user" | "ai";
  text: string;
  badges?: string[];
  links?: { label: string; href: string }[];
}

export default function StitchAIConsole({
  theme = "dark",
  onThemeToggle,
  showFullHeader = true,
}: StitchAIConsoleProps) {
  const isDark = theme === "dark" || theme === "adan";
  const isAdan = theme === "adan";
  const [inputVal, setInputVal] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [activePromptLabel, setActivePromptLabel] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const chatScrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll inside chat when messages update
  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  // Exact 3D Cursor-Following Dynamics for the Avatar
  const avatarRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const cursorDist = useMotionValue(1);

  // Smooth, reactive organic spring physics
  const springConfig = { damping: 22, stiffness: 150, mass: 0.65 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);
  const smoothDist = useSpring(cursorDist, springConfig);

  // 3D rotations directly following cursor coordinate
  // Cursor to right -> head turns right (rotateY positive)
  const rotateY = useTransform(smoothX, [-1, 1], [-30, 30]);
  // Cursor below avatar -> head tilts down (rotateX negative)
  const rotateX = useTransform(smoothY, [-1, 1], [24, -24]);
  // Organic head roll tilt when looking sideways
  const rotateZ = useTransform(smoothX, [-1, 1], [-7, 7]);

  // Head physically translates towards cursor (leaning in)
  const headTranslateX = useTransform(smoothX, [-1, 1], [-16, 16]);
  const headTranslateY = useTransform(smoothY, [-1, 1], [-10, 10]);

  // Dynamic 3D depth shadow that shifts opposite to the head's angle
  const shadowOffsetX = useTransform(smoothX, [-1, 1], [16, -16]);
  const shadowOffsetY = useTransform(smoothY, [-1, 1], [24, 10]);
  const avatarShadow = useMotionTemplate`drop-shadow(${shadowOffsetX}px ${shadowOffsetY}px 26px rgba(0, 0, 0, 0.42))`;

  useEffect(() => {
    let centerX = 0;
    let centerY = 0;

    const measureCenter = () => {
      if (!avatarRef.current) return;
      const rect = avatarRef.current.getBoundingClientRect();
      centerX = rect.left + rect.width / 2;
      centerY = rect.top + rect.height / 2;
    };

    measureCenter();

    let rafId: number | null = null;
    let pendingX = 0;
    let pendingY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      pendingX = e.clientX;
      pendingY = e.clientY;

      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          rafId = null;
          if (centerX === 0) measureCenter();

          const dx = pendingX - centerX;
          const dy = pendingY - centerY;

          const maxDistX = Math.max(window.innerWidth / 2, 400);
          const maxDistY = Math.max(window.innerHeight / 2, 400);

          const normX = Math.max(-1, Math.min(1, dx / maxDistX));
          const normY = Math.max(-1, Math.min(1, dy / maxDistY));

          mouseX.set(normX);
          mouseY.set(normY);

          const dist = Math.sqrt(dx * dx + dy * dy);
          cursorDist.set(Math.min(1, dist / 500));
        });
      }
    };

    const handleMouseLeave = () => {
      mouseX.set(0);
      mouseY.set(0);
      cursorDist.set(1);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", measureCenter, { passive: true });
    window.addEventListener("resize", measureCenter, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", measureCenter);
      window.removeEventListener("resize", measureCenter);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [mouseX, mouseY, cursorDist]);

  const presetQueries = [
    {
      label: "Work",
      icon: <Briefcase size={13} />,
      query: "Show me all of Adan's featured projects and work",
      answer: `Here are Adan's core engineering projects:

1. FrameCast — Real-time Adobe Premiere Pro LAN streamer & remote controller (C++, WebSockets, FFmpeg).
2. HyperCode — In-browser live multi-language code runner with live preview & Docker containerization.
3. Equinox — Automated freelance invoicing & client billing SaaS with server-side PDF compilation.
4. CraveReels — Short-video culinary discovery platform with vertical feed & interactive recipe overlays.
5. Question Bank — Duolingo-style Cambridge exam repository for topic-by-topic practice.
6. EduPulse LMS — Student learning management portal with role-based auth & PostgreSQL relational schemas.`,
      badges: [
        "FrameCast",
        "HyperCode",
        "Equinox",
        "CraveReels",
        "Question Bank",
        "EduPulse LMS",
      ],
      links: [
        { label: "FrameCast (GitHub)", href: "https://github.com/adanadeel7/FrameCast" },
        { label: "FrameCast (Site)", href: "https://framecast.adancodes.dev" },
        { label: "HyperCode (Live)", href: "https://hyper-code.vercel.app/" },
        { label: "Equinox (Live)", href: "https://saas-app-ekj6.onrender.com/" },
        { label: "Question Bank (GitHub)", href: "https://github.com/adanadeel7/Question-Bank" },
        { label: "CraveReels (GitHub)", href: "https://github.com/adanadeel7/Reels-Project" },
        { label: "EduPulse LMS (GitHub)", href: "https://github.com/adanadeel7/LMS-Project-" },
      ],
    },
    {
      label: "About me",
      icon: <User size={13} />,
      query: "Who is Adan Adeel and what is his background?",
      answer: `Adan Adeel is a Computer Science undergraduate (Class of 2029) and self-driven fresher developer based in Pakistan.

Rather than sticking to basic tutorials, Adan learns by tackling real engineering challenges: from building live multi-language in-browser execution in HyperCode to solving high-school exam preparation headaches with Question Bank. He is actively expanding his skills across modern Full-Stack engineering (Next.js, Node.js, WebSockets, PostgreSQL), practical AI, and Docker containerization/DevOps.`,
      badges: ["CS Student", "Full-Stack Dev", "Fresher Builder", "Pakistan (UTC+5)", "Class of 2029"],
      links: [
        { label: "LinkedIn Profile", href: PERSONAL_INFO.linkedin },
        { label: "GitHub Profile", href: PERSONAL_INFO.github },
      ],
    },
    {
      label: "Skills",
      icon: <Code2 size={13} />,
      query: "What technologies and skills do you excel at?",
      answer: `Adan's core technical competencies and learning roadmap:

• Frontend: React.js, Next.js, Tailwind CSS, TypeScript, Framer Motion
• Backend & Real-time: Node.js, Express, WebSockets (Socket.io), REST APIs
• Databases: MongoDB (Mongoose), PostgreSQL (Prisma ORM)
• DevOps & Systems (In-Progress): Docker, Containerization, Linux, Git & GitHub
• Future Focus: AI Engineering, Forward-Deployed Systems & Model Integrations`,
      badges: [
        "React & Next.js",
        "Node.js & Express",
        "WebSockets",
        "PostgreSQL & Prisma",
        "MongoDB",
        "Docker (Learning)",
        "TypeScript",
      ],
      links: [
        { label: "View GitHub Repos", href: PERSONAL_INFO.github },
      ],
    },
    {
      label: "Contact",
      icon: <Mail size={13} />,
      query: "How can I contact Adan or collaborate?",
      answer: `You can reach Adan directly for junior full-stack roles, AI engineering internships, or engineering collaborations:

• Email: adanadeel903@gmail.com
• Location: Pakistan (PKT / UTC+5)
• GitHub: github.com/adanadeel7
• LinkedIn: linkedin.com/in/adanadeel
• Twitter/X: @adancode`,
      badges: ["Seeking Junior Roles", "Pakistan (PKT / UTC+5)", "Fast Response"],
      links: [
        { label: "Email Directly", href: `mailto:${PERSONAL_INFO.email}` },
        { label: "GitHub Profile", href: PERSONAL_INFO.github },
        { label: "LinkedIn Profile", href: PERSONAL_INFO.linkedin },
        { label: "Twitter / X", href: PERSONAL_INFO.twitter },
      ],
    },
    {
      label: "Resume",
      icon: <FileText size={13} />,
      query: "Can I view or download Adan's resume?",
      answer: `Adan Adeel's resume details his Computer Science degree coursework, core hands-on production projects (HyperCode, Question Bank, Equinox, CraveReels, EduPulse LMS), and full-stack & DevOps technical toolkit.`,
      badges: ["Resume Ready", "Junior Engineer", "PDF Document"],
      links: [
        { label: "Download Resume (PDF)", href: "/resume.pdf" },
        { label: "Request via Email", href: `mailto:${PERSONAL_INFO.email}?subject=Resume%20Request%20-%20Adan%20Adeel` },
      ],
    },
  ];

  const DEEP_DIVE_QUESTIONS = [
    {
      question: "How does FrameCast achieve sub-frame latency live streaming from Premiere Pro?",
      shortLabel: "FrameCast Architecture",
      icon: <Code2 size={13} />,
      answer: `FrameCast achieves sub-frame latency live streaming using a dual-lane systems architecture:

1. High-Throughput Media Lane: Timeline frames and audio from Adobe Premiere Pro are extracted via Mercury Transmit (or native C++ Transmit SDK plugin) and piped via FFmpeg SRT to an ingest endpoint, broadcasting MPEG-TS chunks over raw WebSockets (/stream) directly to mobile browsers decoding with JSMpeg (zero mobile app install needed).
2. Bi-Directional Socket.IO Control Lane: A separate WebSocket channel allows remote timeline scrubbing (Play/Pause, +/-1 Frame scrub, +Marker) and synchronizes sequence timecode in real-time.
3. Hardened LAN Pairing: Connections are authorized by scanning a QR code in Premiere's UXP panel containing a 128-bit session token authenticated via bcryptjs with loopback-only ingest security.`,
      badges: ["C++ SDK", "FFmpeg SRT", "Raw WebSockets", "JSMpeg", "Socket.IO", "Adobe UXP"],
      links: [
        { label: "FrameCast Repository", href: "https://github.com/adanadeel7/FrameCast" },
        { label: "Live Landing Page", href: "https://framecast.adancodes.dev" },
      ],
    },
    {
      question: "Why did Adan choose WebSockets for HyperCode instead of polling?",
      shortLabel: "WebSockets vs Polling",
      icon: <Code2 size={13} />,
      answer: `Adan chose WebSockets over HTTP polling for HyperCode for three foundational engineering reasons:

1. Sub-10ms Latency: Collaborative code editing requires instant synchronization as developers type at 60–120 WPM. Short/long polling introduces artificial intervals and variable lag (typically 200–500ms+), which breaks the perception of real-time presence.
2. Zero Header Overhead: Traditional HTTP polling transmits full headers (500–1000 bytes) with every request. WebSockets establish a single persistent TCP connection with a lightweight frame header (as low as 2–6 bytes), slashing network bandwidth by over 90%.
3. True Bi-Directional Push: With WebSockets, the Node.js server immediately broadcasts document deltas and remote cursor coordinates to all active room participants without clients having to repeatedly ask for updates.`,
      badges: ["WebSockets", "Sub-10ms Latency", "Bi-directional Push", "Socket.io", "HyperCode"],
      links: [
        { label: "Launch HyperCode Demo", href: "https://hyper-code.vercel.app/" },
        { label: "Adan's Projects", href: "/work" },
      ],
    },
    {
      question: "Can Adan build an invoice SaaS with PDF export from scratch?",
      shortLabel: "Invoice SaaS from Scratch",
      icon: <Briefcase size={13} />,
      answer: `Yes, absolutely — Adan has already built and deployed Equinox, a full-featured freelance invoicing and billing SaaS platform entirely from scratch.

Key engineering highlights of Equinox:
• Full-Stack Architecture: Built with React, Node.js, Express, and database models managing Client CRMs, Line Items, Tax Rates, and invoice lifecycle states (Draft, Sent, Paid, Overdue).
• Server-Side Dynamic PDF Engine: Generates pixel-perfect, branded, print-ready PDF invoices dynamically on the backend with custom client logos, itemized fee tables, and automated tax calculations.
• Client Management & Analytics: Includes client directory tracking, automated payment follow-ups, and a financial dashboard visualizing monthly revenue trends.`,
      badges: ["Equinox SaaS", "PDF Generation", "Full-Stack from Scratch", "React & Node.js", "Production Ready"],
      links: [
        { label: "Live Equinox Demo", href: "https://saas-app-ekj6.onrender.com/" },
        { label: "View Architecture", href: "/work" },
      ],
    },
    {
      question: "How does Adan handle concurrency and conflict resolution in collaborative editors?",
      shortLabel: "Concurrency & Conflict Resolution",
      icon: <Sparkles size={13} />,
      answer: `In HyperCode, Adan addresses the classic concurrency challenge of concurrent edits over network jitter using distributed synchronization principles:

1. Operation-Based Synchronization: Rather than sending entire document snapshots, keystrokes are transmitted as atomic operations: Insert(position, text), Delete(position, count), and Retain(offset).
2. Operational Transformation & Causality: When two peers make concurrent edits at overlapping offsets, the server deterministically transforms pending operations against committed ones (A' = T(A, B)), ensuring all connected clients converge to the exact same document state without data loss.
3. Decoupled Ephemeral State: Live cursor positions and text selections are separated from document history. They are broadcasted as lightweight, transient presence events with client-side interpolation for smooth 60fps tracking.`,
      badges: ["Operational Transformation", "Atomic Operations", "Eventual Consistency", "Presence Sync", "Zero Data Loss"],
      links: [
        { label: "Try HyperCode", href: "https://hyper-code.vercel.app/" },
        { label: "Adan's Projects", href: "/work" },
      ],
    },
    {
      question: "Write a pitch for why we should hire Adan for our internship.",
      shortLabel: "Why Hire Adan (Pitch)",
      icon: <User size={13} />,
      answer: `Here is why Adan Adeel is an exceptional candidate for your engineering team:

1. Proven Production Track Record: Unlike theoretical candidates, Adan has already architected, built, and shipped 5 production applications — including a real-time collaborative code editor (HyperCode), a deployed billing SaaS (Equinox), and a culinary video platform (CraveReels).
2. Deep Technical Versatility: Adan bridges modern frontend craft (React, Next.js, Framer Motion, Three.js) with scalable backend systems (Node.js, Express, WebSockets, PostgreSQL, MongoDB, Docker) and practical AI engineering.
3. Strong Computer Science Foundations: Pursuing his Computer Science degree (Class of 2029), Adan brings rigorous understanding of data structures, algorithms, operating system internals, and distributed systems.
4. High Ownership & Velocity: With 1+ year of freelance client engineering, Adan takes complete ownership from concept to deployment, ramps up rapidly on new codebases, and writes clean, production-grade code.`,
      badges: ["High Ownership", "Production Proven", "Full-Stack + AI", "Fast Ramp-Up", "Class of 2029"],
      links: [
        { label: "Email Directly", href: `mailto:${PERSONAL_INFO.email}` },
        { label: "View Resume", href: "/resume" },
        { label: "LinkedIn Profile", href: PERSONAL_INFO.linkedin },
      ],
    },
  ];

  const handleQuery = (queryText: string, preset?: (typeof presetQueries)[0]) => {
    // Rate limit: Allow only 1 query at a time until the previous is fully completed
    if (isTyping || !queryText.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: "user",
      text: queryText,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal("");
    setIsTyping(true);
    setActivePromptLabel(preset?.label || null);

    setTimeout(() => {
      let aiText = "";
      let badges: string[] | undefined = undefined;
      let links: { label: string; href: string }[] | undefined = undefined;

      const lower = queryText.toLowerCase();

      // Check direct match in deep-dive questions
      const matchedDeep = DEEP_DIVE_QUESTIONS.find(
        (d) =>
          d.question.toLowerCase() === lower ||
          lower.includes(d.question.toLowerCase().slice(0, 30))
      );

      if (preset) {
        aiText = preset.answer;
        badges = preset.badges;
        links = preset.links;
      } else if (matchedDeep) {
        aiText = matchedDeep.answer;
        badges = matchedDeep.badges;
        links = matchedDeep.links;
      } else if (
        lower.includes("websocket") &&
        (lower.includes("poll") || lower.includes("why") || lower.includes("hypercode"))
      ) {
        aiText = DEEP_DIVE_QUESTIONS[0].answer;
        badges = DEEP_DIVE_QUESTIONS[0].badges;
        links = DEEP_DIVE_QUESTIONS[0].links;
      } else if (
        lower.includes("invoice") &&
        (lower.includes("scratch") || lower.includes("pdf") || lower.includes("saas") || lower.includes("build"))
      ) {
        aiText = DEEP_DIVE_QUESTIONS[1].answer;
        badges = DEEP_DIVE_QUESTIONS[1].badges;
        links = DEEP_DIVE_QUESTIONS[1].links;
      } else if (
        (lower.includes("concurrency") || lower.includes("conflict")) &&
        (lower.includes("collaborat") || lower.includes("editor") || lower.includes("resolut"))
      ) {
        aiText = DEEP_DIVE_QUESTIONS[2].answer;
        badges = DEEP_DIVE_QUESTIONS[2].badges;
        links = DEEP_DIVE_QUESTIONS[2].links;
      } else if (
        (lower.includes("pitch") || (lower.includes("why") && lower.includes("hire"))) &&
        (lower.includes("intern") || lower.includes("adan") || lower.includes("team") || lower.includes("us"))
      ) {
        aiText = DEEP_DIVE_QUESTIONS[3].answer;
        badges = DEEP_DIVE_QUESTIONS[3].badges;
        links = DEEP_DIVE_QUESTIONS[3].links;
      } else if (lower.includes("question") || lower.includes("bank") || lower.includes("exam")) {
        aiText = "Question Bank is Adan's centralized academic repository and question management system enabling students to search, practice, and review categorized course questions and past papers.";
        badges = ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"];
        links = [{ label: "Question Bank Repo", href: "https://github.com/adanadeel7/Question-Bank" }];
      } else if (lower.includes("hypercode") || lower.includes("editor") || lower.includes("collab")) {
        aiText = "HyperCode is Adan's real-time collaborative workspace featuring concurrent code editing via WebSockets, multi-language execution (JS, Python, C++), and active cursor sync.";
        badges = ["MERN Stack", "WebSockets", "Monaco Editor"];
        links = [{ label: "HyperCode Demo", href: "https://hyper-code.vercel.app/" }];
      } else if (lower.includes("equinox") || lower.includes("invoice") || lower.includes("billing")) {
        aiText = "Equinox is an invoicing and client billing tool built for freelancers, featuring automated PDF invoice generation, CRM tracking, and earnings analytics.";
        badges = ["MERN", "PDFKit", "SaaS"];
        links = [{ label: "Equinox Demo", href: "https://saas-app-ekj6.onrender.com/" }];
      } else if (lower.includes("cravereels") || lower.includes("reels") || lower.includes("food")) {
        aiText = "CraveReels is a short-video culinary app featuring vertical food reels, step-by-step interactive recipe overlays, and Cloudinary video streaming.";
        badges = ["MERN", "Cloudinary", "IntersectionObserver"];
        links = [{ label: "CraveReels Repo", href: "https://github.com/adanadeel7/Reels-Project" }];
      } else if (lower.includes("edupulse") || lower.includes("lms") || lower.includes("student")) {
        aiText = "EduPulse LMS is a comprehensive student learning management portal featuring course tracking, assignment submissions, and PostgreSQL relational records with Prisma ORM.";
        badges = ["MERN", "PostgreSQL", "Prisma ORM"];
        links = [{ label: "EduPulse LMS Repo", href: "https://github.com/adanadeel7/LMS-Project-" }];
      } else if (lower.includes("resume") || lower.includes("cv")) {
        aiText = "You can download Adan's resume directly or request an updated copy via email.";
        badges = ["Resume", "PDF"];
        links = [
          { label: "Download Resume (PDF)", href: "/resume.pdf" },
          { label: "Request via Email", href: `mailto:${PERSONAL_INFO.email}?subject=Resume%20Request%20-%20Adan%20Adeel` },
        ];
      } else if (lower.includes("hire") || lower.includes("job") || lower.includes("internship") || lower.includes("work with")) {
        aiText = "Adan is currently open to AI engineering internships, full-stack contracts, and freelance projects! Reach out at adanadeel903@gmail.com.";
        badges = ["Available Now", "Internship", "Freelance"];
        links = [{ label: "Email Adan", href: `mailto:${PERSONAL_INFO.email}` }];
      } else if (lower.includes("education") || lower.includes("university") || lower.includes("graduate") || lower.includes("degree")) {
        aiText = "Adan is currently pursuing his Bachelor of Science in Computer Science (2025–2029), with a focus on AI Engineering, Distributed Systems, and DevOps pipelines.";
        badges = ["B.S. Computer Science", "Graduation: 2029", "Pakistan"];
      } else if (lower.includes("skill") || lower.includes("stack") || lower.includes("tech")) {
        aiText = "Adan works across the modern stack: React, Next.js, Node.js, Express, MongoDB, PostgreSQL, WebSockets, Python, and Docker.";
        badges = ["Full-Stack", "Real-Time", "AI & DevOps"];
        links = [{ label: "View GitHub Repos", href: PERSONAL_INFO.github }];
      } else {
        aiText = `Thanks for asking! Adan is an AI Engineer and Full-Stack Developer with 1+ year freelance experience building real-time platforms. Feel free to explore his Work or reach out via email!`;
        badges = ["AI Engineer", "Full-Stack Dev"];
        links = [{ label: "View GitHub", href: PERSONAL_INFO.github }];
      }

      // Create placeholder AI message for streaming
      const msgId = (Date.now() + 1).toString();
      setMessages((prev) => [
        ...prev,
        {
          id: msgId,
          sender: "ai",
          text: "",
          badges: undefined,
          links: undefined,
        },
      ]);

      // Stream words progressively
      const words = aiText.split(" ");
      let currentWordIndex = 0;
      let accumulatedText = "";

      const streamInterval = setInterval(() => {
        if (currentWordIndex < words.length) {
          accumulatedText += (currentWordIndex === 0 ? "" : " ") + words[currentWordIndex];
          const textSnapshot = accumulatedText;
          currentWordIndex++;

          setMessages((prev) =>
            prev.map((m) => (m.id === msgId ? { ...m, text: textSnapshot } : m))
          );
        } else {
          clearInterval(streamInterval);
          setMessages((prev) =>
            prev.map((m) => (m.id === msgId ? { ...m, badges, links } : m))
          );
          setIsTyping(false);
        }
      }, 30);
    }, 1400); // Realistic 1.4s thinking & preparation delay
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isTyping || !inputVal.trim()) return;
    handleQuery(inputVal);
  };

  return (
    <div className="w-full flex flex-col items-center">
      {/* Hero Avatar & Identity Section */}
      <section className="flex flex-col items-center text-center mt-2 mb-6" data-purpose="hero-identity">
        {/* Animated 3D Face Model Following Cursor */}
        <div
          ref={avatarRef}
          className="relative w-32 h-32 sm:w-44 sm:h-44 md:w-48 md:h-48 mx-auto flex items-center justify-center mb-2 cursor-pointer select-none"
          style={{ perspective: 1000 }}
          onClick={() => {
            if (isTyping) return;
            handleQuery("Who is Adan and what is his background?");
          }}
          title={isTyping ? "Adan is speaking..." : "Click to interact with Adan!"}
        >
          {/* Outer 3D Cursor-Tracking Layer */}
          <motion.div
            style={{
              rotateX,
              rotateY,
              rotateZ,
              x: headTranslateX,
              y: headTranslateY,
              transformStyle: "preserve-3d",
            }}
            whileHover={{ scale: 1.1, transition: { duration: 0.25 } }}
            whileTap={{ scale: 0.93, transition: { duration: 0.1 } }}
            className="w-full h-full flex items-center justify-center relative"
          >
            {/* Inner Breathing & Speaking Animation Layer */}
            <motion.div
              animate={
                isTyping
                  ? {
                      y: [0, -5, 0, -3, 0],
                      scale: [1, 1.04, 0.99, 1.02, 1],
                      transition: { repeat: Infinity, duration: 1.2, ease: "easeInOut" },
                    }
                  : {
                      y: [0, -7, 0],
                      transition: { repeat: Infinity, duration: 3.8, ease: "easeInOut" },
                    }
              }
              className="w-full h-full flex items-center justify-center relative"
            >
              {/* Dynamic 3D depth-shadow that shifts opposite to head angle */}
              <motion.div
                style={{
                  filter: avatarShadow,
                }}
                className="w-full h-full flex items-center justify-center"
              >
                <Image
                  src="/avatar.png"
                  alt="Adan Adeel 3D Memoji Avatar"
                  width={192}
                  height={192}
                  className="w-full h-full object-contain pointer-events-none"
                  priority
                />
              </motion.div>

              {/* Speaking voice ripple when responding */}
              {isTyping && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: [0.5, 0.9, 0], scale: [1, 1.35, 1.5] }}
                  transition={{ repeat: Infinity, duration: 1.2, ease: "easeOut" }}
                  className="absolute inset-0 rounded-full border border-zinc-400/30 pointer-events-none"
                />
              )}
            </motion.div>
          </motion.div>
        </div>

        {/* Hero Headline with clean high-contrast typography */}
        <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight flex items-center justify-center flex-wrap gap-1.5 sm:gap-2.5">
          <span className={isDark ? "text-zinc-400" : "text-zinc-500"}>Hi, I&apos;m</span>
          <span className={isDark ? "text-white" : "text-zinc-900"}>Adan</span>
          <span className={isDark ? "text-zinc-200" : "text-zinc-800"}>Adeel</span>
        </h1>

        <p
          className={`mt-2 text-xs sm:text-sm font-medium tracking-wide uppercase ${
            isDark ? "text-zinc-400" : "text-zinc-600"
          }`}
        >
          Full-Stack Developer &amp; Systems Engineer
        </p>
      </section>

      {/* Engineering Console Card in Refined Obsidian/Zinc or Signature Adan Gold */}
      <section className="w-full max-w-3xl" data-purpose="interactive-chat-card">
        <div
          className={`relative w-full rounded-2xl sm:rounded-3xl backdrop-blur-2xl transition-all duration-300 overflow-hidden flex flex-col min-h-[380px] sm:min-h-[420px] ${
            isAdan
              ? "bg-[#0b0906]/95 border border-amber-500/40 shadow-[0_0_35px_rgba(245,158,11,0.18)] ring-1 ring-amber-400/25 text-amber-100"
              : isDark
              ? "bg-[#121215]/95 border border-zinc-800/80 shadow-2xl ring-1 ring-white/5 text-zinc-100"
              : "bg-white/95 border border-zinc-200 shadow-xl ring-1 ring-black/5 text-zinc-800"
          }`}
        >
          {/* Adan's Signature Theme Header Bar (matching the video player header style) */}
          {isAdan && (
            <div className="relative z-10 flex items-center justify-between px-4 py-2 bg-gradient-to-r from-amber-950 via-zinc-950 to-amber-950 border-b border-amber-500/35 text-amber-300 text-xs font-mono">
              <span className="flex items-center gap-2 font-bold tracking-wide">
                <Crown size={13} className="text-amber-400 animate-pulse" />
                <span>ADAN&apos;S SIGNATURE CONSOLE • 52 BARS MODE</span>
              </span>
              <span className="text-[10px] text-amber-300 font-mono px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/30 uppercase">
                ACTIVE
              </span>
            </div>
          )}

          {/* Subtle radial spotlight inside the card */}
          <div
            className={`absolute inset-0 pointer-events-none ${
              isAdan
                ? "bg-[radial-gradient(ellipse_at_top,_rgba(245,158,11,0.06),transparent_65%)]"
                : isDark
                ? "bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,0.03),transparent_65%)]"
                : "bg-[radial-gradient(ellipse_at_top,_rgba(0,0,0,0.02),transparent_65%)]"
            }`}
          />

          {/* Center Stage: Interactive Output / Conversation Log */}
          <div
            ref={chatScrollRef}
            className="relative z-10 flex-1 flex flex-col justify-start p-4 sm:p-7 overflow-y-auto max-h-[320px] sm:max-h-[360px] space-y-3 sm:space-y-4"
          >
            {messages.length === 0 ? (
              <div className="h-full flex-1 flex flex-col items-center justify-center text-center py-3 select-none w-full">
                <div
                  className={`w-10 h-10 rounded-full mb-2 flex items-center justify-center border transition-colors ${
                    isDark
                      ? "bg-zinc-900 text-zinc-200 border-zinc-700"
                      : "bg-zinc-100 text-zinc-800 border-zinc-300"
                  }`}
                >
                  <Sparkles size={18} />
                </div>
                <p
                  className={`text-base font-semibold tracking-wide ${
                    isDark ? "text-zinc-200" : "text-zinc-800"
                  }`}
                >
                  Explore Adan&apos;s Engineering &amp; Architecture
                </p>
                <p className={`text-xs mt-0.5 mb-3 ${isDark ? "text-zinc-400" : "text-zinc-500"}`}>
                  Select a deep-dive topic or explore credentials below:
                </p>

                {/* 4 Deep Dive Questions Grid */}
                <div className="w-full max-w-2xl grid grid-cols-1 sm:grid-cols-2 gap-2 text-left">
                  {DEEP_DIVE_QUESTIONS.map((q, idx) => (
                    <button
                      key={idx}
                      type="button"
                      disabled={isTyping}
                      onClick={() => handleQuery(q.question)}
                      className={`p-2.5 sm:p-3 rounded-2xl border text-left transition-all active:scale-98 flex items-start gap-2.5 group ${
                        isTyping
                          ? "opacity-40 cursor-not-allowed pointer-events-none"
                          : "cursor-pointer"
                      } ${
                        isDark
                          ? "bg-zinc-900/50 hover:bg-zinc-800/80 border-zinc-800/90 hover:border-zinc-700 text-zinc-300 hover:text-white"
                          : "bg-zinc-50 hover:bg-zinc-100 border-zinc-200 hover:border-zinc-300 text-zinc-700 hover:text-zinc-900 shadow-xs"
                      }`}
                    >
                      <div className="mt-0.5 text-zinc-400 group-hover:text-zinc-200 shrink-0">
                        {q.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold line-clamp-1">{q.shortLabel}</p>
                        <p className={`text-[11px] line-clamp-1 mt-0.5 ${isDark ? "text-zinc-400" : "text-zinc-500"}`}>
                          {q.question}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.sender === "user" ? "items-end" : "items-start"
                  } animate-fadeIn`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                      msg.sender === "user"
                        ? isDark
                          ? "bg-zinc-100 text-zinc-950 font-medium shadow-md"
                          : "bg-zinc-900 text-white shadow-md"
                        : isDark
                        ? "bg-zinc-900/70 border border-zinc-800 text-zinc-200 backdrop-blur-sm"
                        : "bg-zinc-100 border border-zinc-200 text-zinc-800"
                    }`}
                  >
                    <p>{msg.text}</p>

                    {/* Optional Badges */}
                    {msg.badges && msg.badges.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-2.5">
                        {msg.badges.map((b, i) => (
                          <span
                            key={i}
                            className={`text-[11px] font-mono px-2 py-0.5 rounded-full ${
                              isDark
                                ? "bg-zinc-800/80 text-zinc-300 border border-zinc-700"
                                : "bg-zinc-200/80 text-zinc-800 border border-zinc-300"
                            }`}
                          >
                            {b}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Optional Action Links */}
                    {msg.links && msg.links.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-3 pt-2 border-t border-zinc-800">
                        {msg.links.map((link, i) => (
                          <a
                            key={i}
                            href={link.href}
                            target={link.href.startsWith("http") ? "_blank" : undefined}
                            rel="noreferrer"
                            className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-lg border transition-colors ${
                              isDark
                                ? "bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border-zinc-700"
                                : "bg-zinc-200 hover:bg-zinc-300 text-zinc-900 border-zinc-300"
                            }`}
                          >
                            <span>{link.label}</span>
                            <ExternalLink size={11} />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}

            {/* Response Loading Indicator */}
            {isTyping && (
              <div className="flex items-center gap-2 text-xs text-zinc-400 font-mono animate-pulse">
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 animate-bounce" />
                <span>Compiling response...</span>
              </div>
            )}
          </div>

          {/* Card Bottom: Query Pills & Input Container */}
          <div className="relative z-10 p-3 sm:p-6 pt-0 flex flex-col gap-2.5 sm:gap-3.5">
            {/* Quick query filter pills row with strict 1-query rate limiting */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2.5" data-purpose="quick-queries">
              {presetQueries.map((pq) => {
                const isActive = activePromptLabel === pq.label;
                return (
                  <button
                    key={pq.label}
                    type="button"
                    disabled={isTyping}
                    onClick={() => handleQuery(pq.query, pq)}
                    className={`inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 backdrop-blur-sm ${
                      isTyping
                        ? isActive
                          ? isDark
                            ? "bg-zinc-100 text-zinc-900 border border-zinc-200 cursor-wait shadow-md"
                            : "bg-zinc-900 text-white border border-zinc-900 cursor-wait shadow-md"
                          : "opacity-35 cursor-not-allowed pointer-events-none border border-transparent"
                        : "cursor-pointer active:scale-95"
                    } ${
                      !isTyping && isActive
                        ? isAdan
                          ? "bg-gradient-to-r from-amber-400 to-yellow-500 text-zinc-950 font-bold border border-amber-300 shadow-md shadow-amber-500/20"
                          : isDark
                          ? "bg-zinc-100 text-zinc-900 border border-white shadow-md"
                          : "bg-zinc-900 text-white border border-zinc-900 shadow-md"
                        : !isTyping && isAdan
                        ? "bg-amber-950/30 hover:bg-amber-900/40 text-amber-300 hover:text-amber-100 border border-amber-500/30 hover:border-amber-400/50"
                        : !isTyping && isDark
                        ? "bg-zinc-900/60 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-800 hover:border-zinc-700"
                        : !isTyping
                        ? "bg-zinc-100 hover:bg-zinc-200 text-zinc-700 hover:text-zinc-900 border border-zinc-200"
                        : ""
                    }`}
                  >
                    {pq.icon}
                    <span>{pq.label}</span>
                    {isTyping && isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-zinc-900 animate-ping ml-0.5" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Bottom Full-Width Rounded Pill Search/Chat Input */}
            <form
              onSubmit={handleSubmit}
              className="relative flex items-center w-full"
              data-purpose="chat-input-form"
            >
              <div className="relative w-full">
                <input
                  type="text"
                  value={inputVal}
                  disabled={isTyping}
                  onChange={(e) => setInputVal(e.target.value)}
                  placeholder={
                    isTyping
                      ? "Compiling response, please wait..."
                      : "Ask anything about Adan's engineering..."
                  }
                  className={`w-full pl-4 sm:pl-5 pr-10 sm:pr-12 py-3 sm:py-3.5 rounded-full text-xs sm:text-sm md:text-base outline-none transition-all duration-200 shadow-inner ${
                    isTyping ? "opacity-50 cursor-not-allowed" : ""
                  } ${
                    isAdan
                      ? "bg-[#141008] hover:bg-[#1a140a] focus:bg-[#141008] text-amber-100 placeholder-amber-400/40 border border-amber-500/40 focus:border-amber-400 focus:ring-1 focus:ring-amber-400/50"
                      : isDark
                      ? "bg-zinc-950/80 hover:bg-zinc-950 focus:bg-zinc-950 text-zinc-100 placeholder-zinc-500 border border-zinc-800 focus:border-zinc-600 focus:ring-1 focus:ring-zinc-600"
                      : "bg-white hover:bg-zinc-50 focus:bg-white text-zinc-900 placeholder-zinc-400 border border-zinc-300 focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500"
                  }`}
                />
                <button
                  type="submit"
                  disabled={isTyping || !inputVal.trim()}
                  aria-label="Send query"
                  className={`absolute right-2 sm:right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-all duration-200 active:scale-90 ${
                    isTyping || !inputVal.trim()
                      ? "opacity-30 cursor-not-allowed pointer-events-none"
                      : "cursor-pointer"
                  } ${
                    isAdan
                      ? "bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 text-zinc-950 font-bold shadow-md shadow-amber-500/30"
                      : isDark
                      ? "bg-zinc-100 hover:bg-white text-zinc-900"
                      : "bg-zinc-900 hover:bg-black text-white"
                  }`}
                >
                  <Send size={13} />
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
