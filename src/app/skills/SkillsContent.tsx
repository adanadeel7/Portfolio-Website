"use client";

import React, { useState } from "react";
import StitchNavbar from "@/components/StitchNavbar";
import { useTheme } from "@/context/ThemeContext";
import { TECH_SKILLS } from "@/data/portfolioData";
import { Code2, Crown } from "lucide-react";

export default function SkillsContent() {
  const { theme } = useTheme();
  const isDark = theme === "dark" || theme === "adan";
  const isAdan = theme === "adan";
  const [selectedGroup, setSelectedGroup] = useState<string>("All");

  const groups = ["All", "MERN & Web", "AI & Languages", "DevOps & Databases"];
  const filteredSkills =
    selectedGroup === "All"
      ? TECH_SKILLS
      : TECH_SKILLS.filter((s) => s.category === selectedGroup);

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

      <main className="relative z-10 flex-1 max-w-5xl mx-auto px-4 sm:px-6 pt-6 pb-20 w-full">
        {/* Adan's Theme Signature Section Banner */}
        {isAdan && (
          <div className="flex items-center justify-between px-4 py-2.5 rounded-2xl bg-gradient-to-r from-amber-950 via-zinc-950 to-amber-950 border border-amber-500/40 text-amber-300 text-xs font-mono mb-8 shadow-[0_0_20px_rgba(245,158,11,0.18)] animate-in slide-in-from-top-2 duration-300">
            <span className="flex items-center gap-2 font-bold tracking-wide">
              <Crown size={14} className="text-amber-400 animate-pulse" />
              <span>ADAN&apos;S SIGNATURE SHOWCASE • TECHNICAL COMPETENCIES</span>
            </span>
            <span className="text-[10px] text-amber-300 font-mono px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/30 uppercase">
              PROFICIENT
            </span>
          </div>
        )}

        {/* Header Section */}
        <div className="text-center mb-10">
          <div
            className={`inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase px-3.5 py-1.5 rounded-full w-fit mb-3 ${
              isAdan
                ? "bg-amber-950/60 text-amber-300 border border-amber-500/40"
                : isDark
                ? "bg-zinc-900 text-zinc-300 border border-zinc-800"
                : "bg-zinc-100 text-zinc-700 border border-zinc-200"
            }`}
          >
            <Code2 size={13} className={isAdan ? "text-amber-400" : ""} />
            <span>Technical Stack &amp; Competencies</span>
          </div>
          <h1
            className={`text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight ${
              isDark ? "text-white" : "text-zinc-900"
            }`}
          >
            Engineering Proficiencies
          </h1>
          <p
            className={`text-sm sm:text-base mt-2 max-w-xl mx-auto font-light ${
              isAdan ? "text-amber-200/70" : isDark ? "text-zinc-400" : "text-zinc-600"
            }`}
          >
            Core technologies, programming languages, frameworks, databases, and DevOps tooling utilized across production codebases.
          </p>

          {/* Group Filter Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            {groups.map((grp) => (
              <button
                key={grp}
                onClick={() => setSelectedGroup(grp)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                  selectedGroup === grp
                    ? isAdan
                      ? "bg-gradient-to-r from-amber-400 to-yellow-500 text-zinc-950 font-bold shadow-md shadow-amber-500/25"
                      : isDark
                      ? "bg-zinc-100 text-zinc-950 font-semibold shadow-md"
                      : "bg-zinc-900 text-white"
                    : isAdan
                    ? "bg-amber-950/30 hover:bg-amber-900/40 text-amber-300 hover:text-amber-100 border border-amber-500/30"
                    : isDark
                    ? "bg-zinc-900/60 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-800"
                    : "bg-zinc-100 hover:bg-zinc-200 text-zinc-700"
                }`}
              >
                {grp}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {filteredSkills.map((skill, idx) => (
            <div
              key={idx}
              className={`p-5 sm:p-6 rounded-3xl border transition-all duration-300 backdrop-blur-xl relative overflow-hidden ${
                isAdan
                  ? "bg-[#0b0906]/95 border-amber-500/35 hover:border-amber-400/60 shadow-[0_0_20px_rgba(245,158,11,0.08)]"
                  : isDark
                  ? "bg-[#121215]/90 border-zinc-800/80 hover:border-zinc-700 shadow-xl"
                  : "bg-white/90 border-zinc-200 hover:border-zinc-300 shadow-md"
              }`}
            >
              {isAdan && (
                <div className="flex items-center justify-between px-3 py-1 -mt-5 sm:-mt-6 -mx-5 sm:-mx-6 mb-3 bg-gradient-to-r from-amber-950 via-zinc-950 to-amber-950 border-b border-amber-500/30 text-amber-300 text-[10px] font-mono">
                  <span className="flex items-center gap-1 font-bold">
                    <Crown size={11} className="text-amber-400" />
                    <span>{skill.category}</span>
                  </span>
                  <span className="text-amber-400 font-mono font-semibold">{skill.level}%</span>
                </div>
              )}

              <div className="flex items-center justify-between mb-2">
                <span
                  className={`text-base font-bold ${
                    isDark ? "text-white" : "text-zinc-900"
                  }`}
                >
                  {skill.name}
                </span>
                {!isAdan && (
                  <span className="text-xs font-mono text-zinc-400">
                    {skill.level}%
                  </span>
                )}
              </div>

              {/* Progress Bar */}
              <div
                className={`w-full h-1.5 rounded-full overflow-hidden mb-3 ${
                  isAdan ? "bg-amber-950/50" : isDark ? "bg-zinc-800" : "bg-zinc-200"
                }`}
              >
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    isAdan
                      ? "bg-gradient-to-r from-amber-500 to-yellow-400 shadow-[0_0_8px_rgba(245,158,11,0.5)]"
                      : isDark
                      ? "bg-white"
                      : "bg-zinc-800"
                  }`}
                  style={{ width: `${skill.level}%` }}
                />
              </div>

              <p
                className={`text-xs leading-relaxed font-light ${
                  isAdan ? "text-amber-200/80" : isDark ? "text-zinc-400" : "text-zinc-600"
                }`}
              >
                {skill.description}
              </p>
            </div>
          ))}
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
