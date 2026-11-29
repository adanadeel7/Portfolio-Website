"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sun, Moon, Calendar, Menu, X, Home, Briefcase, User, Code2, Mail, FileText, Crown, Sparkles } from "lucide-react";
import { useTheme, Theme } from "@/context/ThemeContext";
import { PERSONAL_INFO } from "@/data/portfolioData";

interface StitchNavbarProps {
  theme?: Theme;
  onToggleTheme?: () => void;
  activeTab?: string;
  onSelectTab?: (tab: string) => void;
  isStandalone?: boolean;
}

export default function StitchNavbar({
  theme: propTheme,
  onToggleTheme: propToggleTheme,
  activeTab: propActiveTab,
  onSelectTab,
}: StitchNavbarProps) {
  const { theme: ctxTheme, toggleTheme: ctxToggleTheme, setTheme } = useTheme();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const theme = propTheme || ctxTheme;
  const toggleTheme = propToggleTheme || ctxToggleTheme;
  const isDark = theme === "dark" || theme === "adan";
  const isAdan = theme === "adan";

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { id: "home", label: "Home", href: "/", icon: <Home size={15} /> },
    { id: "work", label: "Work", href: "/work", icon: <Briefcase size={15} /> },
    { id: "about", label: "About", href: "/about", icon: <User size={15} /> },
    { id: "skills", label: "Skills", href: "/skills", icon: <Code2 size={15} /> },
    { id: "contact", label: "Contact", href: "/contact", icon: <Mail size={15} /> },
    { id: "resume", label: "Resume", href: "/resume", icon: <FileText size={15} /> },
  ];

  return (
    <header className="relative z-40 w-full px-3.5 sm:px-6 lg:px-12 pt-4 sm:pt-6 pb-3 max-w-6xl mx-auto flex items-center justify-between">
      {/* Left: Theme toggle icon button & Adan's Theme Pill */}
      <div className="flex items-center gap-2" data-purpose="theme-toggle-container">
        <button
          onClick={toggleTheme}
          type="button"
          aria-label="Toggle theme mode"
          title={
            isAdan
              ? "Adan's Theme Active (Click to switch to Dark Mode)"
              : theme === "dark"
              ? "Dark Mode Active (Click to switch to Light Mode)"
              : "Light Mode Active (Click to activate Adan's Theme)"
          }
          className={`w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all duration-200 active:scale-95 backdrop-blur-md shadow-lg cursor-pointer ${
            isAdan
              ? "bg-amber-950/60 border border-amber-500/60 text-amber-300 shadow-amber-500/20 ring-1 ring-amber-400/40"
              : isDark
              ? "bg-zinc-900/80 border border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-800"
              : "bg-white/90 border border-zinc-200 text-zinc-700 hover:text-zinc-900 shadow-sm"
          }`}
        >
          {isAdan ? (
            <Crown className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 animate-pulse" />
          ) : isDark ? (
            <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-zinc-300" />
          ) : (
            <Moon className="w-4 h-4 sm:w-5 sm:h-5 text-zinc-700" />
          )}
        </button>

        {/* Quick Adan's Theme Switcher Pill */}
        <button
          onClick={() => setTheme(isAdan ? "dark" : "adan")}
          type="button"
          title="Toggle Adan's Signature Theme (Plays 52 Bars by Karan Aujla)"
          className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-mono font-medium transition-all duration-200 active:scale-95 border cursor-pointer ${
            isAdan
              ? "bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-bold border-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.4)]"
              : "bg-zinc-900/60 hover:bg-zinc-800 border-zinc-800 text-amber-400/90 hover:text-amber-300 hover:border-amber-500/40"
          }`}
        >
          <Sparkles size={11} className={isAdan ? "text-zinc-950" : "text-amber-400"} />
          <span>{isAdan ? "Adan's Theme ON" : "Adan's Theme"}</span>
        </button>
      </div>

      {/* Center: Desktop Floating Pill Navigation Bar (visible md and up) */}
      <nav
        className={`hidden md:flex items-center p-1.5 rounded-full shadow-xl backdrop-blur-xl transition-colors duration-200 ${
          isAdan
            ? "bg-[#0c0a06]/90 border border-amber-500/30 shadow-[0_0_20px_rgba(245,158,11,0.1)]"
            : isDark
            ? "bg-zinc-900/85 border border-zinc-800"
            : "bg-white/90 border border-zinc-200 shadow-sm"
        }`}
        data-purpose="top-navigation"
      >
        {navLinks.map((link) => {
          const isActive = pathname === link.href || propActiveTab === link.id;
          return (
            <Link
              key={link.id}
              href={link.href}
              onClick={() => onSelectTab && onSelectTab(link.id)}
              className={`px-3.5 lg:px-5 py-2 rounded-full text-xs font-medium tracking-wide transition-all duration-150 ${
                isActive
                  ? isAdan
                    ? "bg-gradient-to-r from-amber-400 to-yellow-500 text-zinc-950 font-bold shadow-md shadow-amber-500/20"
                    : isDark
                    ? "bg-zinc-100 text-zinc-950 font-semibold shadow-md"
                    : "bg-zinc-900 text-white shadow-sm font-semibold"
                  : isAdan
                  ? "text-zinc-400 hover:text-amber-300 hover:bg-amber-950/30"
                  : isDark
                  ? "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/60"
                  : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>

      {/* Right: Actions on Desktop & Mobile */}
      <div className="flex items-center gap-2" data-purpose="header-cta">
        {/* Book a Call button (desktop & tablet) */}
        <a
          href={`mailto:${PERSONAL_INFO.email}?subject=Booking%20Inquiry%20-%20Adan%20Adeel`}
          className={`inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 active:scale-95 backdrop-blur-md shadow-lg ${
            isAdan
              ? "bg-[#141008] border border-amber-500/40 hover:border-amber-400 text-amber-200 hover:text-amber-100"
              : isDark
              ? "bg-zinc-900/80 border border-zinc-800 hover:border-zinc-700 text-zinc-200 hover:text-white hover:bg-zinc-800"
              : "bg-white/95 border border-zinc-200 hover:border-zinc-300 text-zinc-800 hover:bg-zinc-50 shadow-sm"
          }`}
          data-purpose="book-call-button"
        >
          <Calendar className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isAdan ? "text-amber-400" : "text-zinc-400"}`} />
          <span className="hidden sm:inline">Book a Call</span>
          <span className="sm:hidden text-xs">Call</span>
        </a>

        {/* Mobile Hamburger Menu Toggle Button (hidden on md and up) */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          type="button"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          className={`md:hidden w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 active:scale-95 backdrop-blur-md shadow-lg cursor-pointer ${
            isAdan
              ? "bg-amber-950/70 border border-amber-500/50 text-amber-300"
              : isDark
              ? "bg-zinc-900 border border-zinc-800 text-zinc-200 hover:text-white"
              : "bg-white border border-zinc-200 text-zinc-800 shadow-sm"
          }`}
        >
          {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile Slide-Down Navigation Overlay & Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-3.5 top-18 z-50 animate-fadeIn">
          <div
            className={`p-4 rounded-3xl border shadow-2xl backdrop-blur-2xl space-y-2 ${
              isAdan
                ? "bg-[#0e0c08]/98 border-amber-500/40 text-amber-100 shadow-amber-950/40"
                : isDark
                ? "bg-[#121215]/98 border-zinc-800 text-zinc-100 shadow-black/80"
                : "bg-white/98 border-zinc-200 text-zinc-800 shadow-xl"
            }`}
          >
            {/* Direct Adan's Theme button in mobile drawer */}
            <button
              onClick={() => {
                setTheme(isAdan ? "dark" : "adan");
                setMobileMenuOpen(false);
              }}
              className={`w-full py-2.5 px-3 rounded-2xl flex items-center justify-between text-xs font-bold transition-all border ${
                isAdan
                  ? "bg-gradient-to-r from-amber-400 to-yellow-500 text-zinc-950 border-amber-300"
                  : "bg-amber-950/30 border-amber-500/30 text-amber-300 hover:bg-amber-900/40"
              }`}
            >
              <div className="flex items-center gap-2">
                <Crown size={15} />
                <span>Adan&apos;s Signature Theme</span>
              </div>
              <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-black/30">
                {isAdan ? "Active" : "Switch"}
              </span>
            </button>

            <div className="grid grid-cols-2 gap-1.5 pt-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href || propActiveTab === link.id;
                return (
                  <Link
                    key={link.id}
                    href={link.href}
                    onClick={() => {
                      if (onSelectTab) onSelectTab(link.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl text-xs font-semibold transition-all ${
                      isActive
                        ? isAdan
                          ? "bg-amber-400 text-zinc-950 font-bold shadow-md"
                          : isDark
                          ? "bg-zinc-100 text-zinc-950 shadow-md font-semibold"
                          : "bg-zinc-900 text-white"
                        : isAdan
                        ? "bg-amber-950/20 text-zinc-300 hover:bg-amber-900/30 hover:text-amber-200"
                        : isDark
                        ? "bg-zinc-900/60 text-zinc-400 hover:bg-zinc-800 hover:text-white"
                        : "bg-zinc-100/80 text-zinc-700 hover:bg-zinc-200 hover:text-zinc-900"
                    }`}
                  >
                    <span className={isActive ? (isDark ? "text-zinc-950" : "text-white") : isAdan ? "text-amber-400" : "text-zinc-400"}>
                      {link.icon}
                    </span>
                    <span>{link.label}</span>
                  </Link>
                );
              })}
            </div>

            {/* Quick status bar in mobile menu */}
            <div
              className={`pt-2.5 mt-2 border-t flex items-center justify-between text-[11px] ${
                isAdan
                  ? "border-amber-900/50 text-amber-400"
                  : isDark
                  ? "border-zinc-800 text-zinc-400"
                  : "border-zinc-200 text-zinc-500"
              }`}
            >
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>Available for high-impact engineering roles</span>
              </div>
              <span className="font-mono text-zinc-400">PKT (UTC+5)</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
