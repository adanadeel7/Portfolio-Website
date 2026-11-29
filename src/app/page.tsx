"use client";

import React from "react";
import StitchNavbar from "@/components/StitchNavbar";
import StitchAIConsole from "@/components/StitchAIConsole";
import { useTheme } from "@/context/ThemeContext";

export default function Home() {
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
          ? "radial-gradient(rgba(245, 158, 11, 0.22) 1.25px, transparent 1.25px)"
          : isDark
          ? "radial-gradient(rgba(255, 255, 255, 0.16) 1.25px, transparent 1.25px)"
          : "radial-gradient(rgba(0, 0, 0, 0.12) 1.25px, transparent 1.25px)",
        backgroundSize: "24px 24px",
      }}
    >
      {/* Clean high-contrast ambient spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 transition-all duration-700"
        style={{
          background: isAdan
            ? "radial-gradient(circle at 50% 18%, rgba(245, 158, 11, 0.09) 0%, rgba(245, 158, 11, 0.02) 40%, rgba(4, 4, 6, 0) 75%)"
            : isDark
            ? "radial-gradient(circle at 50% 18%, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 40%, rgba(9, 9, 11, 0) 75%)"
            : "radial-gradient(circle at 50% 20%, rgba(228, 228, 231, 0.6) 0%, rgba(244, 244, 245, 0.3) 35%, rgba(252, 252, 253, 0) 75%)",
        }}
      />

      {/* Floating Pill Top Navigation */}
      <StitchNavbar />

      {/* Main Hero & Engineering Terminal Console */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-start pt-3 pb-12 px-3.5 sm:px-6 w-full max-w-5xl mx-auto">
        <StitchAIConsole theme={theme} />
      </main>

      {/* Footer */}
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
