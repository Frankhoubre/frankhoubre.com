"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Arrow } from "@/components/ui/Cta";

const DISMISS_KEY = "fh-sticky-cta-dismissed";

export function StickyArticleCta({
  href,
  external = false,
  eyebrow,
  title,
  ctaLabel,
}: {
  href: string;
  external?: boolean;
  eyebrow: string;
  title: string;
  ctaLabel: string;
}) {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    let raf = 0;
    const isStoredDismissed = () => {
      try {
        return sessionStorage.getItem(DISMISS_KEY) === "1";
      } catch {
        return false;
      }
    };
    const update = () => {
      if (isStoredDismissed()) {
        setVisible(false);
        return;
      }
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - doc.clientHeight;
      const ratio = scrollable > 0 ? doc.scrollTop / scrollable : 0;
      setVisible(ratio > 0.28 && ratio < 0.88);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    raf = requestAnimationFrame(update);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  if (dismissed) return null;

  return (
    <aside
      aria-label={eyebrow}
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition duration-300 xl:hidden ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"
      }`}
    >
      <div className="mx-auto flex max-w-xl items-center gap-2.5 rounded-2xl border border-black/10 bg-white/95 px-4 py-2.5 shadow-[0_-10px_32px_-12px_rgb(0_0_0/0.18)] backdrop-blur-xl">
        <div className="min-w-0 flex-1">
          <p className="meta meta-strong truncate">{eyebrow}</p>
          <p className="mt-0.5 truncate text-xs text-stone">{title}</p>
        </div>
        {external ? (
          <a
            href={href}
            target="_blank"
            rel="noopener"
            className="btn btn-primary shrink-0 px-3.5 py-2 text-xs"
          >
            <span>{ctaLabel}</span>
            <Arrow />
          </a>
        ) : (
          <Link href={href} className="btn btn-primary shrink-0 px-3.5 py-2 text-xs">
            <span>{ctaLabel}</span>
            <Arrow />
          </Link>
        )}
        <button
          type="button"
          onClick={() => {
            setDismissed(true);
            try {
              sessionStorage.setItem(DISMISS_KEY, "1");
            } catch {
              /* ignore */
            }
          }}
          aria-label="Fermer"
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center text-fog transition hover:text-cream"
        >
          <span aria-hidden>×</span>
        </button>
      </div>
    </aside>
  );
}
