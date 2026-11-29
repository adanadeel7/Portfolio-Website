"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function TopLoadingBar() {
  const pathname = usePathname();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [routeLoading, setRouteLoading] = useState(false);

  // Scroll progress listener
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollTop = window.scrollY || document.documentElement.scrollTop;
          const docHeight =
            document.documentElement.scrollHeight - document.documentElement.clientHeight;
          const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
          setScrollProgress(progress);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  // Route transition flash effect
  useEffect(() => {
    setRouteLoading(true);
    const timer = setTimeout(() => {
      setRouteLoading(false);
    }, 450);

    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[100] h-[2.5px] pointer-events-none bg-transparent"
    >
      {/* Route Transition Bar */}
      {routeLoading && (
        <div className="absolute inset-y-0 left-0 bg-gradient-to-r from-zinc-500 via-white to-zinc-200 animate-[pulse_0.4s_ease-in-out_infinite] w-full origin-left transition-all duration-300 shadow-[0_0_8px_rgba(255,255,255,0.7)]" />
      )}

      {/* Dynamic Scroll Progress Bar */}
      <div
        className="h-full bg-gradient-to-r from-zinc-400 via-white to-zinc-100 transition-[width] duration-150 ease-out shadow-[0_0_10px_rgba(255,255,255,0.85)]"
        style={{ width: `${Math.min(100, Math.max(scrollProgress, routeLoading ? 100 : 0))}%` }}
      />
    </div>
  );
}
