"use client";

import React, { useState } from "react";
import StitchNavbar from "@/components/StitchNavbar";
import { useTheme } from "@/context/ThemeContext";
import { PROJECTS } from "@/data/portfolioData";
import { ExternalLink, Github, Code2, CheckCircle2, Crown } from "lucide-react";

export default function WorkContent() {
  const { theme } = useTheme();
  const isDark = theme === "dark" || theme === "adan";
  const isAdan = theme === "adan";
  const [selectedCat, setSelectedCat] = useState("All");

  const categories = ["All", "Systems & Real-time", "Full-Stack", "Real-time", "Web Apps"];
  const filtered =
    selectedCat === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCat);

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
      {/* Subtle clean ambient lighting */}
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
        {/* Adan's Theme Signature Section Banner (like the video player header) */}
        {isAdan && (
          <div className="flex items-center justify-between px-4 py-2.5 rounded-2xl bg-gradient-to-r from-amber-950 via-zinc-950 to-amber-950 border border-amber-500/40 text-amber-300 text-xs font-mono mb-8 shadow-[0_0_20px_rgba(245,158,11,0.18)] animate-in slide-in-from-top-2 duration-300">
            <span className="flex items-center gap-2 font-bold tracking-wide">
              <Crown size={14} className="text-amber-400 animate-pulse" />
              <span>ADAN&apos;S SIGNATURE SHOWCASE • SYSTEMS &amp; REAL-TIME WORK</span>
            </span>
            <span className="text-[10px] text-amber-300 font-mono px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/30 uppercase">
              FEATURED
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
              isAdan ? "text-amber-200/70" : isDark ? "text-zinc-400" : "text-zinc-600"
            }`}
          >
            Real-time LAN streaming tools, collaborative workspaces, SaaS billing engines, and academic question banks.
          </p>

          {/* Filter Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                  selectedCat === cat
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
                isAdan
                  ? "bg-[#0b0906]/95 border-amber-500/35 hover:border-amber-400/70 shadow-[0_0_25px_rgba(245,158,11,0.1)] hover:shadow-[0_0_35px_rgba(245,158,11,0.2)]"
                  : isDark
                  ? "bg-[#121215]/90 border-zinc-800/80 hover:border-zinc-700 shadow-2xl"
                  : "bg-white/90 border-zinc-200 hover:border-zinc-300 shadow-md hover:shadow-lg"
              }`}
            >
              <div>
                {/* Signature Adan Theme Header Bar over each project card */}
                {isAdan && (
                  <div className="flex items-center justify-between px-4 py-1.5 -mt-6 sm:-mt-7 -mx-6 sm:-mx-7 mb-4 bg-gradient-to-r from-amber-950 via-zinc-950 to-amber-950 border-b border-amber-500/35 text-amber-300 text-[11px] font-mono">
                    <span className="flex items-center gap-1.5 font-bold">
                      <Crown size={12} className="text-amber-400" />
                      <span>{project.title} • Signature Project</span>
                    </span>
                    <span className="text-[9px] uppercase px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-400/30">
                      {project.category}
                    </span>
                  </div>
                )}

                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`text-[11px] font-mono uppercase px-2.5 py-0.5 rounded-full ${
                      isAdan
                        ? "bg-amber-950/60 text-amber-300 border border-amber-500/40"
                        : isDark
                        ? "bg-zinc-800/80 text-zinc-300 border border-zinc-700"
                        : "bg-zinc-100 text-zinc-700 border border-zinc-200"
                    }`}
                  >
                    {project.category}
                  </span>
                  {project.metrics && (
                    <span className={`text-[11px] font-mono font-semibold ${isAdan ? "text-amber-400" : "text-emerald-400"}`}>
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
                <p className={`text-xs font-mono mb-3 ${isAdan ? "text-amber-400/80" : "text-zinc-400"}`}>
                  {project.subtitle}
                </p>

                <p
                  className={`text-sm leading-relaxed mb-4 font-light ${
                    isDark ? "text-zinc-300" : "text-zinc-600"
                  }`}
                >
                  {project.longDescription || project.description}
                </p>

                {/* Features */}
                <div className="space-y-1.5 mb-5">
                  {project.features.slice(0, 3).map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs">
                      <CheckCircle2
                        size={13}
                        className={`mt-0.5 shrink-0 ${isAdan ? "text-amber-400" : "text-emerald-400"}`}
                      />
                      <span className={isDark ? "text-zinc-300" : "text-zinc-700"}>
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className={`text-[10px] font-mono px-2 py-0.5 rounded-md ${
                        isAdan
                          ? "bg-amber-950/50 text-amber-300 border border-amber-500/25"
                          : isDark
                          ? "bg-zinc-800/90 text-zinc-300 border border-zinc-700/60"
                          : "bg-zinc-100 text-zinc-700 border border-zinc-200"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Links */}
              <div className={`pt-4 border-t flex items-center justify-between ${isAdan ? "border-amber-900/40" : "border-zinc-800"}`}>
                <div className="flex items-center gap-3">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={`text-xs font-medium flex items-center gap-1 transition-colors ${
                        isAdan
                          ? "text-amber-300 hover:text-amber-100"
                          : isDark
                          ? "text-zinc-400 hover:text-white"
                          : "text-zinc-600 hover:text-zinc-900"
                      }`}
                    >
                      <Github size={13} />
                      <span>Source Code</span>
                    </a>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={`text-xs font-semibold flex items-center gap-1 transition-colors ${
                        isAdan
                          ? "text-amber-400 hover:text-yellow-300"
                          : isDark
                          ? "text-zinc-200 hover:text-white"
                          : "text-zinc-900 hover:text-black"
                      }`}
                    >
                      <ExternalLink size={13} />
                      <span>Live Demo</span>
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
          isAdan ? "text-amber-400/60" : isDark ? "text-zinc-500" : "text-zinc-400"
        }`}
      >
        <p>Adan Adeel • Full-Stack &amp; Systems Engineer</p>
      </footer>
    </div>
  );
}
