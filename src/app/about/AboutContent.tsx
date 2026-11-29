"use client";

import React from "react";
import StitchNavbar from "@/components/StitchNavbar";
import { useTheme } from "@/context/ThemeContext";
import { PERSONAL_INFO, EXPERIENCE } from "@/data/portfolioData";
import { User, MapPin, GraduationCap, Briefcase, Mail, Github, Linkedin, Twitter, Award } from "lucide-react";

export default function AboutContent() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div
      className={`min-h-screen relative overflow-x-hidden flex flex-col justify-between transition-colors duration-300 ${
        isDark ? "bg-[#09090b] text-zinc-100" : "bg-[#fcfcfd] text-zinc-800"
      }`}
      style={{
        backgroundImage: isDark
          ? "radial-gradient(rgba(255, 255, 255, 0.07) 1px, transparent 1px)"
          : "radial-gradient(rgba(0, 0, 0, 0.06) 1px, transparent 1px)",
        backgroundSize: "28px 28px",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 transition-all duration-700"
        style={{
          background: isDark
            ? "radial-gradient(circle at 50% 20%, rgba(255, 255, 255, 0.04) 0%, rgba(56, 189, 248, 0.02) 40%, rgba(9, 9, 11, 0) 75%)"
            : "radial-gradient(circle at 50% 20%, rgba(228, 228, 231, 0.6) 0%, rgba(244, 244, 245, 0.3) 35%, rgba(252, 252, 253, 0) 75%)",
        }}
      />

      <StitchNavbar />

      <main className="relative z-10 flex-1 max-w-4xl mx-auto px-4 sm:px-6 pt-6 pb-20 w-full space-y-12">
        {/* Intro Hero */}
        <div className="text-center">
          <div
            className={`inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase px-3.5 py-1.5 rounded-full w-fit mb-3 ${
              isDark
                ? "bg-zinc-900 text-zinc-300 border border-zinc-800"
                : "bg-zinc-100 text-zinc-700 border border-zinc-200"
            }`}
          >
            <User size={13} />
            <span>Profile &amp; Author Bio</span>
          </div>
          <h1
            className={`text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight ${
              isDark ? "text-white" : "text-zinc-900"
            }`}
          >
            About Adan Adeel
          </h1>
          <p
            className={`text-sm sm:text-base mt-2 max-w-xl mx-auto font-light ${
              isDark ? "text-zinc-400" : "text-zinc-600"
            }`}
          >
            Computer Science undergraduate &amp; Full-Stack Systems Engineer from Pakistan.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mt-4 text-xs font-mono">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border ${
                isDark
                  ? "bg-zinc-900 text-zinc-300 border-zinc-800"
                  : "bg-zinc-100 text-zinc-700 border-zinc-200"
              }`}
            >
              <MapPin size={12} />
              <span>{PERSONAL_INFO.location}</span>
            </span>
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border ${
                isDark
                  ? "bg-zinc-900 text-zinc-300 border-zinc-800"
                  : "bg-zinc-100 text-zinc-700 border-zinc-200"
              }`}
            >
              <GraduationCap size={12} />
              <span>BS Computer Science (Class of 2029)</span>
            </span>
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border ${
                isDark
                  ? "bg-zinc-900 text-emerald-400 border-zinc-800"
                  : "bg-emerald-50 text-emerald-700 border-emerald-200"
              }`}
            >
              <Award size={12} />
              <span>Open for Junior / Intern Roles</span>
            </span>
          </div>
        </div>

        {/* Bio Card */}
        <div
          className={`p-7 sm:p-9 rounded-3xl border backdrop-blur-xl ${
            isDark
              ? "bg-[#121215]/90 border-zinc-800 text-zinc-200 shadow-2xl"
              : "bg-white/95 border-zinc-200 shadow-xl text-zinc-700"
          }`}
        >
          <h2
            className={`text-xl font-bold tracking-tight mb-4 ${
              isDark ? "text-white" : "text-zinc-900"
            }`}
          >
            Engineering Philosophy &amp; Background
          </h2>
          <div className="space-y-4 text-sm sm:text-base leading-relaxed font-light">
            <p>
              I&apos;m <strong className={isDark ? "text-white font-semibold" : "text-zinc-900 font-semibold"}>Adan Adeel</strong>, a Full-Stack Developer and Systems Engineer currently pursuing my Bachelor of Science in Computer Science in Pakistan (Class of 2029).
            </p>
            <p>
              My focus is architecting high-performance web applications, real-time distributed systems using WebSockets, and production-ready SaaS platforms. Over the past year, I have built and shipped multi-user collaborative workspaces (<strong className={isDark ? "text-zinc-100 font-medium" : "text-zinc-900 font-medium"}>HyperCode</strong>), automated invoice engines (<strong className={isDark ? "text-zinc-100 font-medium" : "text-zinc-900 font-medium"}>Equinox</strong>), academic testing repositories (<strong className={isDark ? "text-zinc-100 font-medium" : "text-zinc-900 font-medium"}>Question Bank</strong>), LMS portals (<strong className={isDark ? "text-zinc-100 font-medium" : "text-zinc-900 font-medium"}>EduPulse LMS</strong>), and vertical culinary feeds (<strong className={isDark ? "text-zinc-100 font-medium" : "text-zinc-900 font-medium"}>CraveReels</strong>).
            </p>
            <p>
              I emphasize deep computer science fundamentals: operational transformations for concurrency control, asynchronous non-blocking event loops, optimal database schemas, and resilient CI/CD Docker pipelines.
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8 pt-8 border-t border-zinc-800/80">
            {[
              { label: "Production Apps", value: "5+" },
              { label: "Academic Standing", value: "Class of '29" },
              { label: "Core Stack", value: "MERN + SQL" },
              { label: "Status", value: "Open for Roles" },
            ].map((stat, i) => (
              <div
                key={i}
                className={`p-4 rounded-2xl border text-center ${
                  isDark ? "bg-zinc-900/60 border-zinc-800/80" : "bg-zinc-50 border-zinc-200"
                }`}
              >
                <div
                  className={`text-xl sm:text-2xl font-bold font-mono ${
                    isDark ? "text-white" : "text-zinc-900"
                  }`}
                >
                  {stat.value}
                </div>
                <div
                  className={`text-[11px] font-mono uppercase mt-1 ${
                    isDark ? "text-zinc-400" : "text-zinc-500"
                  }`}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Experience Timeline */}
        <div>
          <div className="flex items-center gap-2 mb-6">
            <Briefcase size={16} className="text-zinc-400" />
            <h2
              className={`text-2xl font-bold tracking-tight ${
                isDark ? "text-white" : "text-zinc-900"
              }`}
            >
              Journey &amp; Track Record
            </h2>
          </div>

          <div className="space-y-4">
            {EXPERIENCE.map((exp, idx) => (
              <div
                key={idx}
                className={`p-6 rounded-2xl border backdrop-blur-md ${
                  isDark
                    ? "bg-[#121215]/80 border-zinc-800"
                    : "bg-white/85 border-zinc-200 shadow-sm"
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                  <h3
                    className={`text-base font-bold ${
                      isDark ? "text-white" : "text-zinc-900"
                    }`}
                  >
                    {exp.role}{" "}
                    <span className="text-zinc-400 font-medium">@ {exp.company}</span>
                  </h3>
                  <span
                    className={`text-xs font-mono px-2.5 py-0.5 rounded-full w-fit ${
                      isDark
                        ? "bg-zinc-900 text-zinc-300 border border-zinc-700"
                        : "bg-zinc-100 text-zinc-700 border border-zinc-200"
                    }`}
                  >
                    {exp.year}
                  </span>
                </div>
                <p
                  className={`text-sm mb-3 font-light ${
                    isDark ? "text-zinc-300" : "text-zinc-600"
                  }`}
                >
                  {exp.description}
                </p>
                <ul className="space-y-1.5">
                  {exp.highlights.map((h, hIdx) => (
                    <li
                      key={hIdx}
                      className={`text-xs flex items-start gap-2 ${
                        isDark ? "text-zinc-400" : "text-zinc-500"
                      }`}
                    >
                      <span className="text-emerald-400 font-bold">•</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Connect Action Card */}
        <div
          className={`p-8 rounded-3xl border text-center backdrop-blur-xl ${
            isDark
              ? "bg-[#121215]/90 border-zinc-800 shadow-xl"
              : "bg-white/90 border-zinc-200 shadow-md"
          }`}
        >
          <h2
            className={`text-2xl font-bold tracking-tight mb-2 ${
              isDark ? "text-white" : "text-zinc-900"
            }`}
          >
            Let&apos;s Build Something Resilient
          </h2>
          <p
            className={`text-sm max-w-md mx-auto mb-6 font-light ${
              isDark ? "text-zinc-400" : "text-zinc-600"
            }`}
          >
            I am available for engineering internships, full-stack contracts, and systems architecture consultations.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="px-5 py-2.5 rounded-xl bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-semibold shadow-md transition-all active:scale-95 flex items-center gap-2"
            >
              <Mail size={14} />
              <span>Email Adan Directly</span>
            </a>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noreferrer"
              className={`px-5 py-2.5 rounded-xl text-xs font-medium border transition-all active:scale-95 flex items-center gap-2 ${
                isDark
                  ? "bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border-zinc-800"
                  : "bg-zinc-100 hover:bg-zinc-200 text-zinc-800 border-zinc-200"
              }`}
            >
              <Github size={14} />
              <span>GitHub</span>
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className={`px-5 py-2.5 rounded-xl text-xs font-medium border transition-all active:scale-95 flex items-center gap-2 ${
                isDark
                  ? "bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border-zinc-800"
                  : "bg-zinc-100 hover:bg-zinc-200 text-zinc-800 border-zinc-200"
              }`}
            >
              <Linkedin size={14} />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer
        className={`relative z-10 w-full py-6 text-center text-xs transition-colors ${
          isDark ? "text-zinc-500" : "text-zinc-400"
        }`}
      >
        <p>© 2026 Adan Adeel • Full-Stack Systems Engineer &amp; CS Undergraduate.</p>
      </footer>
    </div>
  );
}
