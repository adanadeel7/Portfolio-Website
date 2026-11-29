"use client";

import React, { useState } from "react";
import StitchNavbar from "@/components/StitchNavbar";
import { useTheme } from "@/context/ThemeContext";
import { PROJECTS } from "@/data/portfolioData";
import { ExternalLink, Github, Code2, CheckCircle2 } from "lucide-react";

export default function WorkContent() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [selectedCat, setSelectedCat] = useState("All");

  const categories = ["All", "Full-Stack", "Real-time", "Web Apps"];
  const filtered =
    selectedCat === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCat);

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
      {/* Subtle clean ambient lighting */}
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
            <span>Featured Engineering Work</span>
          </div>
          <h1
            className={`text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight ${
              isDark ? "text-white" : "text-zinc-900"
            }`}
          >
            Production Systems &amp; SaaS
          </h1>
          <p
            className={`text-sm sm:text-base mt-2 max-w-xl mx-auto font-light ${
              isDark ? "text-zinc-400" : "text-zinc-600"
            }`}
          >
            Real-time collaborative workspaces, SaaS billing engines, culinary video platforms, and academic question banks.
          </p>

          {/* Filter Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                  selectedCat === cat
                    ? isDark
                      ? "bg-zinc-100 text-zinc-950 font-semibold shadow-md"
                      : "bg-zinc-900 text-white"
                    : isDark
                    ? "bg-zinc-900/60 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-800"
                    : "bg-zinc-100 hover:bg-zinc-200 text-zinc-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((project) => (
            <div
              key={project.id}
              className={`p-6 sm:p-7 rounded-3xl border transition-all duration-300 flex flex-col justify-between backdrop-blur-xl relative overflow-hidden ${
                isDark
                  ? "bg-[#121215]/90 border-zinc-800/80 hover:border-zinc-700 shadow-2xl"
                  : "bg-white/90 border-zinc-200 hover:border-zinc-300 shadow-md hover:shadow-lg"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`text-[11px] font-mono uppercase px-2.5 py-0.5 rounded-full ${
                      isDark
                        ? "bg-zinc-800/80 text-zinc-300 border border-zinc-700"
                        : "bg-zinc-100 text-zinc-700 border border-zinc-200"
                    }`}
                  >
                    {project.category}
                  </span>
                  {project.metrics && (
                    <span className="text-[11px] font-mono text-emerald-400 font-semibold">
                      {project.metrics}
                    </span>
                  )}
                </div>

                <h2
                  className={`text-2xl font-bold tracking-tight mb-1.5 ${
                    isDark ? "text-white" : "text-zinc-900"
                  }`}
                >
                  {project.title}
                </h2>
                <p className="text-xs text-zinc-400 font-mono mb-3">
                  {project.subtitle}
                </p>

                <p
                  className={`text-sm leading-relaxed mb-4 font-light ${
                    isDark ? "text-zinc-300" : "text-zinc-600"
                  }`}
                >
                  {project.longDescription || project.description}
                </p>

                {/* Key Features */}
                {project.features && (
                  <div className="space-y-1.5 mb-5">
                    {project.features.slice(0, 3).map((feat, idx) => (
                      <div
                        key={idx}
                        className={`text-xs flex items-start gap-2 ${
                          isDark ? "text-zinc-400" : "text-zinc-600"
                        }`}
                      >
                        <CheckCircle2 size={13} className="text-emerald-400 mt-0.5 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className={`text-[10px] font-mono px-2 py-0.5 rounded-md ${
                        isDark
                          ? "bg-zinc-800/60 text-zinc-300 border border-zinc-700/60"
                          : "bg-zinc-100 text-zinc-700 border border-zinc-200"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-3 pt-3 border-t border-zinc-800/80">
                  {project.liveUrl && project.liveUrl !== project.githubUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-semibold shadow-md transition-all active:scale-95"
                    >
                      <span>Live Demo</span>
                      <ExternalLink size={12} />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium border transition-all active:scale-95 ${
                        isDark
                          ? "bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border-zinc-800"
                          : "bg-zinc-100 hover:bg-zinc-200 text-zinc-800 border-zinc-200"
                      }`}
                    >
                      <Github size={13} />
                      <span>Source Code</span>
                    </a>
                  )}
                </div>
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
        <p>© 2026 Adan Adeel • Production Systems &amp; Engineering Work.</p>
      </footer>
    </div>
  );
}
