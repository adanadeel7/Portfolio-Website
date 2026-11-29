"use client";

import React, { useState } from "react";
import StitchNavbar from "@/components/StitchNavbar";
import { useTheme } from "@/context/ThemeContext";
import { TECH_SKILLS } from "@/data/portfolioData";
import { Code2 } from "lucide-react";

export default function SkillsContent() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [selectedGroup, setSelectedGroup] = useState<string>("All");

  const groups = ["All", "MERN & Web", "AI & Languages", "DevOps & Databases"];
  const filteredSkills =
    selectedGroup === "All"
      ? TECH_SKILLS
      : TECH_SKILLS.filter((s) => s.category === selectedGroup);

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

      <main className="relative z-10 flex-1 max-w-5xl mx-auto px-4 sm:px-6 pt-6 pb-20 w-full">
        {/* Header Section */}
        <div className="text-center mb-10">
          <div
            className={`inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase px-3.5 py-1.5 rounded-full w-fit mb-3 ${
              isDark
                ? "bg-zinc-900 text-zinc-300 border border-zinc-800"
                : "bg-zinc-100 text-zinc-700 border border-zinc-200"
            }`}
          >
            <Code2 size={13} />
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
              isDark ? "text-zinc-400" : "text-zinc-600"
            }`}
          >
            Core technologies, programming languages, frameworks, databases, and DevOps tooling utilized across production codebases.
          </p>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            {groups.map((group) => (
              <button
                key={group}
                onClick={() => setSelectedGroup(group)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                  selectedGroup === group
                    ? isDark
                      ? "bg-zinc-100 text-zinc-950 font-semibold shadow-md"
                      : "bg-zinc-900 text-white font-semibold"
                    : isDark
                    ? "bg-zinc-900/60 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-800"
                    : "bg-zinc-100 hover:bg-zinc-200 text-zinc-700"
                }`}
              >
                {group}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {filteredSkills.map((skill, idx) => (
            <div
              key={idx}
              className={`p-5 rounded-2xl border transition-all backdrop-blur-xl ${
                isDark
                  ? "bg-[#121215]/90 border-zinc-800/80 hover:border-zinc-700 shadow-xl"
                  : "bg-white/90 border-zinc-200 hover:border-zinc-300 shadow-md"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span
                  className={`text-base font-bold ${
                    isDark ? "text-white" : "text-zinc-900"
                  }`}
                >
                  {skill.name}
                </span>
                <span className="text-xs font-mono font-bold text-zinc-400">
                  {skill.level}%
                </span>
              </div>

              <div
                className={`w-full h-1.5 rounded-full overflow-hidden mb-3 ${
                  isDark ? "bg-zinc-800" : "bg-zinc-200"
                }`}
              >
                <div
                  className="h-full bg-gradient-to-r from-zinc-300 to-white rounded-full transition-all duration-700"
                  style={{ width: `${skill.level}%` }}
                />
              </div>

              <p
                className={`text-xs leading-relaxed font-light ${
                  isDark ? "text-zinc-400" : "text-zinc-600"
                }`}
              >
                {skill.description}
              </p>

              <div className="mt-3 pt-2.5 border-t border-zinc-800/60 flex items-center justify-between text-[11px] font-mono">
                <span className={isDark ? "text-zinc-400" : "text-zinc-600"}>
                  {skill.category}
                </span>
                <span className="text-emerald-400 font-semibold">Production Ready</span>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer
        className={`relative z-10 w-full py-6 text-center text-xs transition-colors ${
          isDark ? "text-zinc-500" : "text-zinc-400"
        }`}
      >
        <p>© 2026 Adan Adeel • Technical Stack &amp; Skills.</p>
      </footer>
    </div>
  );
}
