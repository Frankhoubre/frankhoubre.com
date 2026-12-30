"use client";

import { useEffect, useState } from "react";

/** Ligne de progression de lecture, sous l'en-tête fixe. */
export function ReadingProgressBar() {
  const [p, setP] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const scrollTop = el.scrollTop || document.body.scrollTop;
      const height = el.scrollHeight - el.clientHeight;
      const next = height > 0 ? Math.min(100, (scrollTop / height) * 100) : 0;
      setP(next);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed left-0 right-0 top-[var(--header-h)] z-[var(--z-progress)] h-px bg-line"
      aria-hidden
    >
      <div
        className="h-full bg-[#0a48c8] transition-[width] duration-150 ease-out"
        style={{ width: `${p}%` }}
      />
    </div>
  );
}
