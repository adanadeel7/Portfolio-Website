"use client";

import React from "react";
import StitchNavbar from "@/components/StitchNavbar";
import { useTheme } from "@/context/ThemeContext";
import { PERSONAL_INFO, EXPERIENCE } from "@/data/portfolioData";
import { User, MapPin, GraduationCap, Briefcase, Mail, Github, Linkedin, Twitter, Award, Crown } from "lucide-react";

export default function AboutContent() {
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
          ? "radial-gradient(rgba(255, 255, 255, 0.07) 1px, transparent 1px)"
          : "radial-gradient(rgba(0, 0, 0, 0.06) 1px, transparent 1px)",
        backgroundSize: "28px 28px",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 transition-all duration-700"
        style={{
          background: isAdan
            ? "radial-gradient(circle at 50% 20%, rgba(245, 158, 11, 0.08) 0%, rgba(245, 158, 11, 0.02) 40%, rgba(4, 4, 6, 0) 75%)"
            : isDark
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
              isAdan
                ? "bg-amber-950/60 text-amber-300 border border-amber-500/40"
                : isDark
                ? "bg-zinc-900 text-zinc-300 border border-zinc-800"
                : "bg-zinc-100 text-zinc-700 border border-zinc-200"
            }`}
          >
            <User size={13} className={isAdan ? "text-amber-400" : ""} />
            <span>Profile &amp; Biography</span>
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
              isAdan ? "text-amber-200/70" : isDark ? "text-zinc-400" : "text-zinc-600"
            }`}
          >
            Computer Science undergraduate &amp; systems builder specializing in real-time streaming and production SaaS.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mt-4 text-xs font-mono">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border ${
                isAdan
                  ? "bg-amber-950/40 text-amber-300 border-amber-500/30"
                  : isDark
                  ? "bg-zinc-900 text-zinc-300 border-zinc-800"
                  : "bg-zinc-100 text-zinc-700 border-zinc-200"
              }`}
            >
              <MapPin size={12} className={isAdan ? "text-amber-400" : ""} />
              <span>{PERSONAL_INFO.location}</span>
            </span>
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border ${
                isAdan
                  ? "bg-amber-950/40 text-amber-300 border-amber-500/30"
                  : isDark
                  ? "bg-zinc-900 text-zinc-300 border-zinc-800"
                  : "bg-zinc-100 text-zinc-700 border-zinc-200"
              }`}
            >
              <GraduationCap size={12} className={isAdan ? "text-amber-400" : ""} />
              <span>BS Computer Science (Class of 2029)</span>
            </span>
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border ${
                isAdan
                  ? "bg-gradient-to-r from-amber-500/20 to-yellow-500/20 text-amber-300 border-amber-500/40"
                  : isDark
                  ? "bg-zinc-900 text-emerald-400 border-zinc-800"
                  : "bg-emerald-50 text-emerald-700 border-emerald-200"
              }`}
            >
              <Award size={12} className={isAdan ? "text-amber-400" : ""} />
              <span>Open for Junior / Intern Roles</span>
            </span>
          </div>
        </div>

        {/* Bio Card */}
        <div
          className={`p-7 sm:p-9 rounded-3xl border backdrop-blur-xl relative overflow-hidden ${
            isAdan
              ? "bg-[#0b0906]/95 border-amber-500/40 text-amber-100 shadow-[0_0_35px_rgba(245,158,11,0.15)] ring-1 ring-amber-400/20"
              : isDark
              ? "bg-[#121215]/90 border-zinc-800 text-zinc-200 shadow-2xl"
              : "bg-white/95 border-zinc-200 shadow-xl text-zinc-700"
          }`}
        >
          {/* Adan's Signature Theme Header Bar */}
          {isAdan && (
            <div className="flex items-center justify-between px-4 py-2 -mt-7 sm:-mt-9 -mx-7 sm:-mx-9 mb-6 bg-gradient-to-r from-amber-950 via-zinc-950 to-amber-950 border-b border-amber-500/35 text-amber-300 text-xs font-mono rounded-t-3xl">
              <span className="flex items-center gap-2 font-bold tracking-wide">
                <Crown size={13} className="text-amber-400 animate-pulse" />
                <span>ADAN&apos;S DOSSIER • FOUNDER &amp; BUILDER PROFILE</span>
              </span>
              <span className="text-[10px] text-amber-300 font-mono px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/30 uppercase">
                CLASS OF 2029
              </span>
            </div>
          )}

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
              My focus is architecting high-performance web applications, real-time distributed systems using WebSockets, and production-ready SaaS platforms. Recently, I built <strong className={isAdan ? "text-amber-300 font-medium" : isDark ? "text-zinc-100 font-medium" : "text-zinc-900 font-medium"}>FrameCast</strong> (a low-latency Premiere Pro LAN video &amp; audio streamer with C++ Transmit SDK and raw WebSockets), multi-user collaborative workspaces (<strong className={isAdan ? "text-amber-300 font-medium" : isDark ? "text-zinc-100 font-medium" : "text-zinc-900 font-medium"}>HyperCode</strong>), automated invoice engines (<strong className={isAdan ? "text-amber-300 font-medium" : isDark ? "text-zinc-100 font-medium" : "text-zinc-900 font-medium"}>Equinox</strong>), academic testing repositories (<strong className={isAdan ? "text-amber-300 font-medium" : isDark ? "text-zinc-100 font-medium" : "text-zinc-900 font-medium"}>Question Bank</strong>), LMS portals (<strong className={isAdan ? "text-amber-300 font-medium" : isDark ? "text-zinc-100 font-medium" : "text-zinc-900 font-medium"}>EduPulse LMS</strong>), and vertical culinary feeds (<strong className={isAdan ? "text-amber-300 font-medium" : isDark ? "text-zinc-100 font-medium" : "text-zinc-900 font-medium"}>CraveReels</strong>).
            </p>
            <p>
              I emphasize deep computer science fundamentals: operational transformations for concurrency control, asynchronous non-blocking event loops, optimal database schemas, and resilient CI/CD Docker pipelines.
            </p>
          </div>

          {/* Quick Metrics */}
          <div className={`grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8 pt-8 border-t ${isAdan ? "border-amber-900/40" : "border-zinc-800/80"}`}>
            {[
              { label: "Production Apps", value: "6+" },
              { label: "Academic Standing", value: "Class of '29" },
              { label: "Core Stack", value: "C++ / MERN / SQL" },
              { label: "Status", value: "Open for Roles" },
            ].map((stat, i) => (
              <div
                key={i}
                className={`p-4 rounded-2xl border text-center ${
                  isAdan
                    ? "bg-[#141008] border-amber-500/30 text-amber-200"
                    : isDark
                    ? "bg-zinc-900/60 border-zinc-800/80"
                    : "bg-zinc-50 border-zinc-200"
                }`}
              >
                <div
                  className={`text-xl sm:text-2xl font-bold font-mono ${
                    isAdan ? "text-amber-300" : isDark ? "text-white" : "text-zinc-900"
                  }`}
                >
                  {stat.value}
                </div>
                <div
                  className={`text-[11px] font-mono uppercase mt-1 ${
                    isAdan ? "text-amber-400/80" : isDark ? "text-zinc-400" : "text-zinc-500"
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
            <Briefcase size={16} className={isAdan ? "text-amber-400" : "text-zinc-400"} />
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
                className={`p-6 rounded-2xl border backdrop-blur-md relative overflow-hidden ${
                  isAdan
                    ? "bg-[#0b0906]/90 border-amber-500/30 text-amber-100 shadow-md"
                    : isDark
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
                    {exp.role} <span className={isAdan ? "text-amber-400 font-medium" : "text-zinc-400 font-medium"}>@ {exp.company}</span>
                  </h3>
                  <span
                    className={`text-xs font-mono px-2.5 py-0.5 rounded-full w-fit ${
                      isAdan
                        ? "bg-amber-950/60 text-amber-300 border border-amber-500/40"
                        : isDark
                        ? "bg-zinc-800 text-zinc-300 border border-zinc-700"
                        : "bg-zinc-100 text-zinc-700 border border-zinc-200"
                    }`}
                  >
                    {exp.year}
                  </span>
                </div>
                <p
                  className={`text-xs sm:text-sm mb-3 font-light ${
                    isDark ? "text-zinc-300" : "text-zinc-600"
                  }`}
                >
                  {exp.description}
                </p>
                <ul className="space-y-1">
                  {exp.highlights.map((h, hIdx) => (
                    <li
                      key={hIdx}
                      className={`text-xs flex items-start gap-2 ${
                        isDark ? "text-zinc-400" : "text-zinc-600"
                      }`}
                    >
                      <span className={`mt-0.5 ${isAdan ? "text-amber-400" : "text-zinc-400"}`}>•</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer
        className={`relative z-10 w-full py-6 text-center text-xs transition-colors ${
          isAdan ? "text-amber-400/60" : isDark ? "text-zinc-500" : "text-zinc-400"
        }`}
      >
        <p>Adan Adeel • Full-Stack &amp; Systems Engineer</p>
      </footer>
    </div>
  );
}
