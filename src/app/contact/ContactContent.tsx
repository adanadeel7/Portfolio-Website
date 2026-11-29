"use client";

import React, { useState } from "react";
import StitchNavbar from "@/components/StitchNavbar";
import { useTheme } from "@/context/ThemeContext";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { Mail, Copy, CheckCircle2, Github, Linkedin, Twitter, MapPin, Send, MessageSquare } from "lucide-react";

export default function ContactContent() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [copied, setCopied] = useState(false);
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formMsg, setFormMsg] = useState("");

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailto = `mailto:${PERSONAL_INFO.email}?subject=Project%20Inquiry%20from%20${encodeURIComponent(
      formName
    )}&body=${encodeURIComponent(`Name: ${formName}\nEmail: ${formEmail}\n\nMessage:\n${formMsg}`)}`;
    window.location.href = mailto;
  };

  const socials = [
    { label: "GitHub", href: PERSONAL_INFO.github, icon: <Github size={15} />, handle: "@adanadeel7" },
    { label: "LinkedIn", href: PERSONAL_INFO.linkedin, icon: <Linkedin size={15} />, handle: "adanadeel" },
    { label: "Twitter / X", href: PERSONAL_INFO.twitter, icon: <Twitter size={15} />, handle: "@adancode" },
  ];

  return (
    <div
      className={`min-h-screen relative overflow-x-hidden flex flex-col justify-between transition-colors duration-300 ${
        isDark ? "bg-[#09090b] text-zinc-100" : "bg-[#fcfcfd] text-zinc-800"
      }`}
      style={{
        backgroundImage: isDark
          ? "radial-gradient(rgba(255, 255, 255, 0.16) 1.25px, transparent 1.25px)"
          : "radial-gradient(rgba(0, 0, 0, 0.12) 1.25px, transparent 1.25px)",
        backgroundSize: "24px 24px",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 transition-all duration-700"
        style={{
          background: isDark
            ? "radial-gradient(circle at 50% 20%, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 40%, rgba(9, 9, 11, 0) 75%)"
            : "radial-gradient(circle at 50% 20%, rgba(228, 228, 231, 0.6) 0%, rgba(244, 244, 245, 0.3) 35%, rgba(252, 252, 253, 0) 75%)",
        }}
      />

      <StitchNavbar />

      <main className="relative z-10 flex-1 max-w-4xl mx-auto px-4 sm:px-6 pt-6 pb-20 w-full space-y-10">
        {/* Header Section */}
        <div className="text-center">
          <div
            className={`inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase px-3.5 py-1.5 rounded-full w-fit mb-3 ${
              isDark
                ? "bg-zinc-900 text-zinc-300 border border-zinc-800"
                : "bg-zinc-100 text-zinc-800 border border-zinc-200"
            }`}
          >
            <Mail size={13} />
            <span>Get In Touch</span>
          </div>
          <h1
            className={`text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight ${
              isDark ? "text-white" : "text-zinc-900"
            }`}
          >
            Let&apos;s Connect
          </h1>
          <p
            className={`text-sm sm:text-base mt-2 max-w-xl mx-auto font-light ${
              isDark ? "text-zinc-400" : "text-zinc-600"
            }`}
          >
            Open to Junior Full-Stack Developer, AI Engineering, and DevOps opportunities, internships, and technical collaborations.
          </p>

          <div className="flex items-center justify-center gap-2 mt-3 text-xs font-mono text-zinc-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Currently Open for Opportunities • Class of 2029</span>
          </div>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Column: Direct Info & Socials */}
          <div className="space-y-4">
            {/* Email Card */}
            <div
              className={`p-6 rounded-3xl border backdrop-blur-xl ${
                isDark
                  ? "bg-zinc-900/85 border-zinc-800 shadow-2xl"
                  : "bg-white/85 border-zinc-200 shadow-md"
              }`}
            >
              <h2
                className={`text-lg font-bold mb-2 ${
                  isDark ? "text-white" : "text-zinc-900"
                }`}
              >
                Direct Email
              </h2>
              <p
                className={`text-xs font-mono mb-4 break-all ${
                  isDark ? "text-zinc-300" : "text-zinc-700"
                }`}
              >
                {PERSONAL_INFO.email}
              </p>

              <div className="flex flex-wrap gap-2">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="px-4 py-2 rounded-xl bg-white text-zinc-950 hover:bg-zinc-200 text-xs font-semibold shadow-lg transition-all active:scale-95 flex items-center gap-1.5 cursor-pointer"
                >
                  <Send size={13} />
                  <span>Send Message</span>
                </a>

                <button
                  onClick={handleCopyEmail}
                  className={`px-4 py-2 rounded-xl text-xs font-medium border transition-all active:scale-95 flex items-center gap-1.5 cursor-pointer ${
                    isDark
                      ? "bg-zinc-800/80 hover:bg-zinc-800 text-zinc-200 border-zinc-700"
                      : "bg-zinc-100 hover:bg-zinc-200 text-zinc-800 border-zinc-200"
                  }`}
                >
                  {copied ? <CheckCircle2 size={13} className="text-emerald-400" /> : <Copy size={13} />}
                  <span>{copied ? "Copied!" : "Copy Email"}</span>
                </button>
              </div>
            </div>

            {/* Location & Timezone Card */}
            <div
              className={`p-6 rounded-3xl border backdrop-blur-xl flex items-center gap-4 ${
                isDark
                  ? "bg-zinc-900/85 border-zinc-800 shadow-2xl"
                  : "bg-white/85 border-zinc-200 shadow-md"
              }`}
            >
              <div className="w-12 h-12 rounded-2xl bg-zinc-800 text-zinc-300 flex items-center justify-center shrink-0">
                <MapPin size={22} />
              </div>
              <div>
                <h3 className={`text-sm font-bold ${isDark ? "text-white" : "text-zinc-900"}`}>
                  Location &amp; Availability
                </h3>
                <p className={`text-xs mt-0.5 ${isDark ? "text-zinc-400" : "text-zinc-600"}`}>
                  {PERSONAL_INFO.location}
                </p>
                <p className="text-[11px] font-mono text-emerald-400 mt-1">
                  Available for Remote &amp; On-Site Roles
                </p>
              </div>
            </div>

            {/* Social Links */}
            <div
              className={`p-6 rounded-3xl border backdrop-blur-xl ${
                isDark
                  ? "bg-zinc-900/85 border-zinc-800 shadow-2xl"
                  : "bg-white/85 border-zinc-200 shadow-md"
              }`}
            >
              <h3 className={`text-sm font-bold mb-3 ${isDark ? "text-white" : "text-zinc-900"}`}>
                Find Me Online
              </h3>
              <div className="space-y-2">
                {socials.map((s, idx) => (
                  <a
                    key={idx}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`p-3 rounded-2xl border flex items-center justify-between transition-all group ${
                      isDark
                        ? "bg-zinc-950/40 hover:bg-zinc-800/60 border-zinc-800 text-zinc-300 hover:text-white"
                        : "bg-zinc-50 hover:bg-zinc-100 border-zinc-200 text-zinc-700 hover:text-zinc-900"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 text-xs font-semibold">
                      <span className="text-zinc-400 group-hover:text-white transition-colors">{s.icon}</span>
                      <span>{s.label}</span>
                    </div>
                    <span className="text-xs font-mono text-zinc-400 group-hover:translate-x-0.5 transition-transform">
                      {s.handle}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Direct Quick Message Form */}
          <div
            className={`p-6 sm:p-8 rounded-3xl border backdrop-blur-xl flex flex-col justify-between ${
              isDark
                ? "bg-zinc-900/85 border-zinc-800 shadow-2xl"
                : "bg-white/85 border-zinc-200 shadow-md"
            }`}
          >
            <div>
              <div className="flex items-center gap-2 mb-2">
                <MessageSquare size={16} className="text-zinc-300" />
                <h2 className={`text-lg font-bold ${isDark ? "text-white" : "text-zinc-900"}`}>
                  Drop a Message
                </h2>
              </div>
              <p className={`text-xs mb-6 font-light ${isDark ? "text-zinc-400" : "text-zinc-600"}`}>
                Fill in your details and this form will launch your preferred mail client instantly.
              </p>

              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div>
                  <label className={`block text-xs font-medium mb-1.5 ${isDark ? "text-zinc-300" : "text-zinc-700"}`}>
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="Engineering Recruiter / Lead"
                    className={`w-full px-4 py-2.5 rounded-xl text-xs sm:text-sm outline-none transition-all ${
                      isDark
                        ? "bg-zinc-950/70 text-zinc-100 border border-zinc-800 focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500"
                        : "bg-zinc-50 text-zinc-900 border border-zinc-200 focus:border-zinc-400 focus:ring-1 focus:ring-zinc-400"
                    }`}
                  />
                </div>

                <div>
                  <label className={`block text-xs font-medium mb-1.5 ${isDark ? "text-zinc-300" : "text-zinc-700"}`}>
                    Your Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                    placeholder="recruiter@company.com"
                    className={`w-full px-4 py-2.5 rounded-xl text-xs sm:text-sm outline-none transition-all ${
                      isDark
                        ? "bg-zinc-950/70 text-zinc-100 border border-zinc-800 focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500"
                        : "bg-zinc-50 text-zinc-900 border border-zinc-200 focus:border-zinc-400 focus:ring-1 focus:ring-zinc-400"
                    }`}
                  />
                </div>

                <div>
                  <label className={`block text-xs font-medium mb-1.5 ${isDark ? "text-zinc-300" : "text-zinc-700"}`}>
                    Message / Opportunity Brief
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formMsg}
                    onChange={(e) => setFormMsg(e.target.value)}
                    placeholder="Hi Adan, we'd like to discuss a software engineering opportunity..."
                    className={`w-full px-4 py-2.5 rounded-xl text-xs sm:text-sm outline-none transition-all resize-none ${
                      isDark
                        ? "bg-zinc-950/70 text-zinc-100 border border-zinc-800 focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500"
                        : "bg-zinc-50 text-zinc-900 border border-zinc-200 focus:border-zinc-400 focus:ring-1 focus:ring-zinc-400"
                    }`}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-white hover:bg-zinc-200 text-zinc-950 text-xs sm:text-sm font-semibold shadow-lg transition-all active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send size={14} />
                  <span>Send Message</span>
                </button>
              </form>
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
