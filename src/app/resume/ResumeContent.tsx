"use client";

import React from "react";
import StitchNavbar from "@/components/StitchNavbar";
import { useTheme } from "@/context/ThemeContext";
import { PERSONAL_INFO, EXPERIENCE, PROJECTS, TECH_SKILLS } from "@/data/portfolioData";
import { FileText, Download, Mail, GraduationCap, Briefcase, Code2, Terminal, Crown } from "lucide-react";

export default function ResumeContent() {
  const { theme } = useTheme();
  const isDark = theme === "dark" || theme === "adan";
  const isAdan = theme === "adan";

  return (
    <div
      className={`min-h-screen relative overflow-x-hidden flex flex-col justify-between transition-colors duration-300 ${
        isAdan
          ? "bg-[#040406] text-zinc-100"
          : isDark
          ? "bg-[#09090b] text-zinc-100"
          : "bg-[#fcfcfd] text-zinc-800"
      }`}
      style={{
        backgroundImage: isAdan
          ? "radial-gradient(rgba(245, 158, 11, 0.15) 1.25px, transparent 1.25px)"
          : isDark
          ? "radial-gradient(rgba(255, 255, 255, 0.16) 1.25px, transparent 1.25px)"
          : "radial-gradient(rgba(0, 0, 0, 0.12) 1.25px, transparent 1.25px)",
        backgroundSize: "24px 24px",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 transition-all duration-700"
        style={{
          background: isAdan
            ? "radial-gradient(circle at 50% 20%, rgba(245, 158, 11, 0.08) 0%, rgba(245, 158, 11, 0.02) 40%, rgba(4, 4, 6, 0) 75%)"
            : isDark
            ? "radial-gradient(circle at 50% 20%, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 40%, rgba(9, 9, 11, 0) 75%)"
            : "radial-gradient(circle at 50% 20%, rgba(228, 228, 231, 0.6) 0%, rgba(244, 244, 245, 0.3) 35%, rgba(252, 252, 253, 0) 75%)",
        }}
      />

      <StitchNavbar />

      <main className="relative z-10 flex-1 max-w-4xl mx-auto px-4 sm:px-6 pt-6 pb-20 w-full space-y-10">
        {/* Adan's Theme Signature Section Banner */}
        {isAdan && (
          <div className="flex items-center justify-between px-4 py-2.5 rounded-2xl bg-gradient-to-r from-amber-950 via-zinc-950 to-amber-950 border border-amber-500/40 text-amber-300 text-xs font-mono mb-4 shadow-[0_0_20px_rgba(245,158,11,0.18)] animate-in slide-in-from-top-2 duration-300">
            <span className="flex items-center gap-2 font-bold tracking-wide">
              <Crown size={14} className="text-amber-400 animate-pulse" />
              <span>OFFICIAL DOSSIER • ADAN ADEEL [CLASS OF 2029]</span>
            </span>
            <span className="text-[10px] text-amber-300 font-mono px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/30 uppercase">
              52 BARS MODE
            </span>
          </div>
        )}

        {/* Header Section */}
        <div className="text-center">
          <div
            className={`inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase px-3.5 py-1.5 rounded-full w-fit mb-3 ${
              isAdan
                ? "bg-amber-950/60 text-amber-300 border border-amber-500/40"
                : isDark
                ? "bg-zinc-900 text-zinc-300 border border-zinc-800"
                : "bg-zinc-100 text-zinc-800 border border-zinc-200"
            }`}
          >
            <FileText size={13} className={isAdan ? "text-amber-400" : ""} />
            <span>Curriculum Vitae</span>
          </div>
          <h1
            className={`text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight ${
              isDark ? "text-white" : "text-zinc-900"
            }`}
          >
            Resume &amp; Credentials
          </h1>
          <p
            className={`text-sm sm:text-base mt-2 max-w-xl mx-auto font-light ${
              isAdan ? "text-amber-200/70" : isDark ? "text-zinc-400" : "text-zinc-600"
            }`}
          >
            Computer Science undergraduate (Class of 2029) with hands-on systems architecture, real-time WebSockets, and DevOps experience.
          </p>

          {/* Action Download Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
            <a
              href="/resume.pdf"
              download="Adan_Adeel_Resume.pdf"
              className={`px-5 py-2.5 rounded-xl text-xs font-semibold shadow-lg transition-all active:scale-95 flex items-center gap-2 cursor-pointer ${
                isAdan
                  ? "bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-500 text-zinc-950 font-bold hover:brightness-110 shadow-[0_0_20px_rgba(245,158,11,0.3)]"
                  : "bg-white text-zinc-950 hover:bg-zinc-200"
              }`}
            >
              <Download size={14} />
              <span>Download Resume (PDF)</span>
            </a>

            <a
              href={`mailto:${PERSONAL_INFO.email}?subject=Resume%20Inquiry%20-%20Adan%20Adeel`}
              className={`px-5 py-2.5 rounded-xl text-xs font-medium border transition-all active:scale-95 flex items-center gap-2 cursor-pointer ${
                isAdan
                  ? "bg-amber-950/40 hover:bg-amber-900/60 text-amber-200 border-amber-500/40"
                  : isDark
                  ? "bg-zinc-900/80 hover:bg-zinc-800 text-zinc-200 border-zinc-800"
                  : "bg-zinc-100 hover:bg-zinc-200 text-zinc-800 border-zinc-200"
              }`}
            >
              <Mail size={14} />
              <span>Contact Directly</span>
            </a>
          </div>
        </div>

        {/* Structured Resume Preview Card */}
        <div
          className={`p-7 sm:p-10 rounded-3xl border backdrop-blur-xl space-y-8 ${
            isAdan
              ? "bg-zinc-950/90 border-amber-500/40 shadow-[0_0_35px_rgba(245,158,11,0.18)]"
              : isDark
              ? "bg-zinc-900/85 border-zinc-800 shadow-2xl"
              : "bg-white/85 border-zinc-200 shadow-xl"
          }`}
        >
          {/* Adan signature badge inside card */}
          {isAdan && (
            <div className="flex items-center justify-between px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-950/90 via-zinc-900 to-amber-950/90 border border-amber-500/30 text-amber-400 text-[11px] font-mono">
              <span className="flex items-center gap-1.5 font-semibold">
                <Crown size={12} className="text-amber-400" />
                <span>VERIFIED APPLICANT CREDENTIALS • ADAN ADEEL</span>
              </span>
              <span className="text-[10px] text-amber-300 font-mono">2025–2029</span>
            </div>
          )}

          {/* Header Summary */}
          <div className="border-b border-zinc-800 pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className={`text-2xl font-bold ${isDark ? "text-white" : "text-zinc-900"}`}>
                {PERSONAL_INFO.name}
              </h2>
              <p className={`text-sm font-mono mt-0.5 ${isAdan ? "text-amber-300" : "text-zinc-400"}`}>
                {PERSONAL_INFO.role}
              </p>
              <p className={`text-xs mt-1 ${isDark ? "text-zinc-400" : "text-zinc-600"}`}>
                {PERSONAL_INFO.location} • {PERSONAL_INFO.email}
              </p>
            </div>
            <div className="text-xs font-mono text-left sm:text-right">
              <p className={isAdan ? "text-amber-400 font-semibold" : "text-emerald-400 font-semibold"}>{PERSONAL_INFO.status}</p>
              <p className={isDark ? "text-zinc-500" : "text-zinc-400"}>Class of 2029</p>
            </div>
          </div>

          {/* Education */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <GraduationCap size={16} className={isAdan ? "text-amber-400" : "text-zinc-300"} />
              <h3 className={`text-base font-bold ${isDark ? "text-white" : "text-zinc-900"}`}>
                Education
              </h3>
            </div>
            <div
              className={`p-4 rounded-2xl border ${
                isAdan
                  ? "bg-amber-950/20 border-amber-500/25"
                  : isDark
                  ? "bg-zinc-950/40 border-zinc-800"
                  : "bg-zinc-50 border-zinc-200"
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-1">
                <span className={`text-sm font-semibold ${isDark ? "text-white" : "text-zinc-900"}`}>
                  Bachelor of Science in Computer Science
                </span>
                <span className="text-xs font-mono text-zinc-400">2025 – 2029 (Expected)</span>
              </div>
              <p className={`text-xs ${isDark ? "text-zinc-400" : "text-zinc-600"}`}>
                Focus: AI Engineering, Distributed Systems, Data Structures &amp; Algorithms, Containerization &amp; DevOps.
              </p>
            </div>
          </div>

          {/* Practical Engineering Experience */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Briefcase size={16} className={isAdan ? "text-amber-400" : "text-zinc-300"} />
              <h3 className={`text-base font-bold ${isDark ? "text-white" : "text-zinc-900"}`}>
                Hands-On Experience &amp; Leadership
              </h3>
            </div>
            <div className="space-y-3">
              {EXPERIENCE.map((exp, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-2xl border ${
                    isAdan
                      ? "bg-amber-950/20 border-amber-500/25"
                      : isDark
                      ? "bg-zinc-950/40 border-zinc-800"
                      : "bg-zinc-50 border-zinc-200"
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-1">
                    <span className={`text-sm font-semibold ${isDark ? "text-white" : "text-zinc-900"}`}>
                      {exp.role} — <span className={isAdan ? "text-amber-300" : "text-zinc-300"}>{exp.company}</span>
                    </span>
                    <span className="text-xs font-mono text-zinc-400">{exp.year}</span>
                  </div>
                  <p className={`text-xs mb-2 ${isDark ? "text-zinc-300" : "text-zinc-600"}`}>
                    {exp.description}
                  </p>
                  <ul className="space-y-1">
                    {exp.highlights.map((h, hIdx) => (
                      <li key={hIdx} className={`text-xs flex items-start gap-1.5 ${isDark ? "text-zinc-400" : "text-zinc-600"}`}>
                        <span className={isAdan ? "text-amber-400" : "text-zinc-500"}>•</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Featured Production Projects */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Code2 size={16} className={isAdan ? "text-amber-400" : "text-zinc-300"} />
              <h3 className={`text-base font-bold ${isDark ? "text-white" : "text-zinc-900"}`}>
                Core Projects
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PROJECTS.map((proj) => (
                <div
                  key={proj.id}
                  className={`p-4 rounded-2xl border transition-all ${
                    isAdan
                      ? "bg-amber-950/20 border-amber-500/25 hover:border-amber-500/50"
                      : isDark
                      ? "bg-zinc-950/40 border-zinc-800"
                      : "bg-zinc-50 border-zinc-200"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className={`text-sm font-bold ${isDark ? "text-white" : "text-zinc-900"}`}>
                      {proj.title}
                    </span>
                    <span className={`text-[10px] font-mono ${isAdan ? "text-amber-400" : "text-zinc-400"}`}>
                      {proj.category}
                    </span>
                  </div>
                  <p className={`text-xs line-clamp-2 mb-2 font-light ${isDark ? "text-zinc-300" : "text-zinc-600"}`}>
                    {proj.description}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {proj.tags.slice(0, 3).map((t, i) => (
                      <span key={i} className={`text-[9px] font-mono px-1.5 py-0.5 rounded ${
                        isAdan
                          ? "bg-amber-950/80 text-amber-300 border border-amber-500/30"
                          : isDark
                          ? "bg-zinc-800 text-zinc-300"
                          : "bg-zinc-200 text-zinc-700"
                      }`}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack Skills */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Terminal size={16} className={isAdan ? "text-amber-400" : "text-zinc-300"} />
              <h3 className={`text-base font-bold ${isDark ? "text-white" : "text-zinc-900"}`}>
                Technical Skills
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {TECH_SKILLS.map((skill, idx) => (
                <div
                  key={idx}
                  className={`p-3.5 rounded-2xl border ${
                    isAdan
                      ? "bg-amber-950/20 border-amber-500/25 hover:border-amber-500/40"
                      : isDark
                      ? "bg-zinc-950/40 border-zinc-800"
                      : "bg-zinc-50 border-zinc-200"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className={`text-xs font-semibold ${isDark ? "text-zinc-200" : "text-zinc-800"}`}>
                      {skill.name}
                    </span>
                    <span className={`text-[10px] font-mono ${isAdan ? "text-amber-400" : "text-zinc-400"}`}>
                      {skill.category}
                    </span>
                  </div>
                  <p className={`text-[11px] font-light ${isDark ? "text-zinc-400" : "text-zinc-600"}`}>
                    {skill.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <footer
        className={`relative z-10 w-full py-6 text-center text-xs transition-colors ${
          isDark ? "text-zinc-500" : "text-zinc-400"
        }`}
      >
        <p>Adan Adeel • Full-Stack &amp; Systems Engineer</p>
      </footer>
    </div>
  );
}
