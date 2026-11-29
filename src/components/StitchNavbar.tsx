"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sun, Moon, Calendar, Menu, X, Home, Briefcase, User, Code2, Mail, FileText } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { PERSONAL_INFO } from "@/data/portfolioData";

interface StitchNavbarProps {
  theme?: "dark" | "light";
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
  const { theme: ctxTheme, toggleTheme: ctxToggleTheme } = useTheme();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const theme = propTheme || ctxTheme;
  const toggleTheme = propToggleTheme || ctxToggleTheme;
  const isDark = theme === "dark";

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
      {/* Left: Theme toggle icon button */}
      <div className="flex items-center" data-purpose="theme-toggle-container">
        <button
          onClick={toggleTheme}
          type="button"
          aria-label="Toggle theme mode"
          className={`w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all duration-200 active:scale-95 backdrop-blur-md shadow-lg cursor-pointer ${
            isDark
              ? "bg-zinc-900/80 border border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-800"
              : "bg-white/90 border border-zinc-200 text-zinc-700 hover:text-zinc-900 shadow-sm"
          }`}
        >
          {isDark ? (
            <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-zinc-300" />
          ) : (
            <Moon className="w-4 h-4 sm:w-5 sm:h-5 text-zinc-700" />
          )}
        </button>
      </div>

      {/* Center: Desktop Floating Pill Navigation Bar (visible md and up) */}
      <nav
        className={`hidden md:flex items-center p-1.5 rounded-full shadow-xl backdrop-blur-xl transition-colors duration-200 ${
          isDark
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
                  ? isDark
                    ? "bg-zinc-100 text-zinc-950 font-semibold shadow-md"
                    : "bg-zinc-900 text-white shadow-sm font-semibold"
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
            isDark
              ? "bg-zinc-900/80 border border-zinc-800 hover:border-zinc-700 text-zinc-200 hover:text-white hover:bg-zinc-800"
              : "bg-white/95 border border-zinc-200 hover:border-zinc-300 text-zinc-800 hover:bg-zinc-50 shadow-sm"
          }`}
          data-purpose="book-call-button"
        >
          <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-zinc-400" />
          <span className="hidden sm:inline">Book a Call</span>
          <span className="sm:hidden text-xs">Call</span>
        </a>

        {/* Mobile Hamburger Menu Toggle Button (hidden on md and up) */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          type="button"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          className={`md:hidden w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 active:scale-95 backdrop-blur-md shadow-lg cursor-pointer ${
            isDark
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
              isDark
                ? "bg-[#121215]/98 border-zinc-800 text-zinc-100 shadow-black/80"
                : "bg-white/98 border-zinc-200 text-zinc-800 shadow-xl"
            }`}
          >
            <div className="grid grid-cols-2 gap-1.5">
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
                        ? isDark
                          ? "bg-zinc-100 text-zinc-950 shadow-md font-semibold"
                          : "bg-zinc-900 text-white"
                        : isDark
                        ? "bg-zinc-900/60 text-zinc-400 hover:bg-zinc-800 hover:text-white"
                        : "bg-zinc-100/80 text-zinc-700 hover:bg-zinc-200 hover:text-zinc-900"
                    }`}
                  >
                    <span className={isActive ? (isDark ? "text-zinc-950" : "text-white") : "text-zinc-400"}>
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
                isDark ? "border-zinc-800 text-zinc-400" : "border-zinc-200 text-zinc-500"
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
