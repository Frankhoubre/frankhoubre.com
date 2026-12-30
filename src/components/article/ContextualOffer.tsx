"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Arrow } from "@/components/ui/Cta";
import type { ContextualOffer, OfferAction } from "@/lib/contextual-offer";

function relFor(action: OfferAction): string {
  return action.sponsored ? "sponsored nofollow noopener" : "noopener noreferrer";
}

function ActionButton({
  action,
  primary,
  compact = false,
}: {
  action: OfferAction;
  primary: boolean;
  compact?: boolean;
}) {
  const base = compact
    ? "inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-semibold transition"
    : "btn w-full justify-center py-2.5 text-xs";

  const tone = primary
    ? "bg-[#0a48c8] text-white hover:bg-[#0839a0] border border-transparent"
    : "border border-black/10 bg-[#f5f5f7] text-[#1d1d1f] hover:bg-[#e8e8ed]";

  return (
    <a
      href={action.href}
      target="_blank"
      rel={relFor(action)}
      className={`${base} ${tone}`}
    >
      <span>{action.label}</span>
      <Arrow />
    </a>
  );
}

/** Carte latérale collante visible dès le haut de l'article sur desktop. */
export function ContextualOfferSidebarCard({ offer }: { offer: ContextualOffer }) {
  const isFr = offer.locale === "fr";
  return (
    <aside
      className="carte-noir mb-6 border-l-2 border-l-amber p-5"
      aria-label={offer.kicker}
    >
      <p className="meta flex items-center gap-2">
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-amber" aria-hidden />
        <span className="meta-strong">{offer.kicker}</span>
      </p>
      <p className="mt-2.5 text-sm font-semibold leading-snug text-cream">
        {offer.title}
      </p>

      <div className="mt-4 space-y-3">
        <div>
          <ActionButton action={offer.primary} primary />
          <p className="mt-1.5 flex items-center justify-between gap-2 text-[11px] leading-tight text-fog">
            <span className="truncate">{offer.primary.brand}</span>
            <span className="shrink-0 text-fog/80">{offer.primary.disclosure}</span>
          </p>
        </div>

        {offer.secondary ? (
          <div className="border-t border-line pt-3">
            <p className="mb-2 text-[11px] leading-snug text-stone/90">
              {offer.secondary.pitch}
            </p>
            <ActionButton action={offer.secondary} primary={false} />
            <p className="mt-1.5 text-right text-[11px] text-fog/80">
              {offer.secondary.disclosure}
            </p>
          </div>
        ) : null}
      </div>

      <p className="mt-4 border-t border-line pt-3 text-center text-[11px] text-fog">
        <a
          href={isFr ? "/formation-ia-gratuite" : "https://imaginode.ai/go/bl-home-a/sidebar"}
          {...(isFr ? {} : { target: "_blank", rel: "noopener noreferrer" })}
          className="underline decoration-line-strong underline-offset-4 transition hover:text-cream"
        >
          {isFr ? "Formation vidéo IA offerte →" : "Compare all AI models →"}
        </a>
      </p>
    </aside>
  );
}

/**
 * Barre flottante (desktop + mobile) + mini-popup personnalisée non bloquante
 * pour les articles Higgsfield et ScreenWeaver.
 */
export function ContextualOfferFloat({
  offer,
  authorImage,
}: {
  offer: ContextualOffer;
  authorImage: string;
}) {
  const dockKey = `fh-ctx-dock-dismissed:${offer.slug}`;
  const popupKey = `fh-ctx-popup-shown:${offer.slug}`;

  const [dockVisible, setDockVisible] = useState(false);
  const [dockDismissed, setDockDismissed] = useState(false);
  const [popupOpen, setPopupOpen] = useState(false);
  const [popupDone, setPopupDone] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(dockKey) === "1") {
        setDockDismissed(true);
      }
      if (sessionStorage.getItem(popupKey) === "1") {
        setPopupDone(true);
      }
    } catch {
      /* private mode */
    }
  }, [dockKey, popupKey]);

  useEffect(() => {
    if (dockDismissed) return;
    let raf = 0;
    let footerInView = false;
    let maxRatio = 0;

    const getRatio = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - doc.clientHeight;
      return scrollable > 0 ? doc.scrollTop / scrollable : 0;
    };

    const update = () => {
      const ratio = getRatio();
      if (ratio > maxRatio) maxRatio = ratio;
      setDockVisible(ratio > 0.14 && !footerInView);

      if (!popupDone && !footerInView && ratio >= 0.42) {
        setPopupDone(true);
        setPopupOpen(true);
        try {
          sessionStorage.setItem(popupKey, "1");
        } catch {
          /* ignore */
        }
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    const footer = document.querySelector("footer");
    let observer: IntersectionObserver | null = null;
    if (footer) {
      observer = new IntersectionObserver((entries) => {
        footerInView = entries.some((e) => e.isIntersecting);
        update();
      });
      observer.observe(footer);
    }

    const timer = window.setTimeout(() => {
      if (!popupDone && !footerInView && maxRatio >= 0.1) {
        setPopupDone(true);
        setPopupOpen(true);
        try {
          sessionStorage.setItem(popupKey, "1");
        } catch {
          /* ignore */
        }
      }
    }, 22_000);

    window.addEventListener("scroll", onScroll, { passive: true });
    raf = requestAnimationFrame(update);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
    };
  }, [dockDismissed, popupDone, popupKey]);

  useEffect(() => {
    if (!popupOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPopupOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [popupOpen]);

  const dismissDock = () => {
    setDockDismissed(true);
    setDockVisible(false);
    setPopupOpen(false);
    try {
      sessionStorage.setItem(dockKey, "1");
    } catch {
      /* ignore */
    }
  };

  return (
    <div data-contextual-offer="1">
      {/* Mini-popup personnalisée (non bloquante, coin inférieur droit desktop) */}
      {popupOpen && !dockDismissed ? (
        <aside
          role="dialog"
          aria-modal="false"
          aria-label={offer.popupTitle}
          className="fixed bottom-20 left-3 right-3 z-50 rounded-[18px] border border-black/10 bg-white/95 p-4 shadow-[0_20px_50px_-16px_rgb(0_0_0/0.24)] backdrop-blur-xl sm:bottom-24 sm:left-auto sm:right-6 sm:w-[23rem] sm:p-5"
        >
          <div className="flex items-start gap-3">
            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-amber/60 bg-graphite">
              <Image
                src={authorImage}
                alt="Frank Houbre"
                fill
                sizes="40px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="meta flex items-center gap-1.5 text-[10px]">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-amber" aria-hidden />
                <span className="meta-strong">{offer.kicker}</span>
              </p>
              <p className="mt-1 text-sm font-semibold leading-snug text-cream">
                {offer.popupTitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPopupOpen(false)}
              aria-label={offer.locale === "fr" ? "Fermer la recommandation" : "Close recommendation"}
              className="-mr-1 -mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center text-fog transition hover:text-cream"
            >
              <span aria-hidden className="text-lg leading-none">×</span>
            </button>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-stone">
            {offer.popupIntro}
          </p>

          <div className="mt-3.5 space-y-2.5">
            <div className="rounded-xl border border-[#0a48c8]/20 bg-[#f8faff] p-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-[#1d1d1f]">{offer.primary.brand}</p>
                <span className="text-[10.5px] font-semibold text-[#0a48c8]">
                  {offer.primary.disclosure}
                </span>
              </div>
              <p className="mt-1 text-[11.5px] leading-snug text-[#424245]">
                {offer.primary.pitch}
              </p>
              <div className="mt-2.5">
                <ActionButton action={offer.primary} primary />
              </div>
            </div>

            {offer.secondary ? (
              <div className="rounded-xl border border-black/[0.08] bg-[#f5f5f7] p-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-[#1d1d1f]">{offer.secondary.brand}</p>
                  <span className="text-[10.5px] font-medium text-[#6e6e73]">
                    {offer.secondary.disclosure}
                  </span>
                </div>
                <p className="mt-1 text-[11.5px] leading-snug text-[#6e6e73]">
                  {offer.secondary.pitch}
                </p>
                <div className="mt-2.5">
                  <ActionButton action={offer.secondary} primary={false} />
                </div>
              </div>
            ) : null}
          </div>
        </aside>
      ) : null}

      {/* Dock flottant bas d'écran (desktop ET mobile) */}
      {!dockDismissed ? (
        <aside
          aria-label={offer.kicker}
          inert={!dockVisible}
          className={`fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition duration-300 motion-reduce:transition-none ${
            dockVisible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"
          }`}
        >
          <div className="mx-auto flex max-w-3xl items-center gap-2.5 rounded-2xl border border-black/10 border-l-4 border-l-[#0a48c8] bg-white/95 px-3.5 py-2.5 shadow-[0_-10px_36px_-12px_rgb(0_0_0/0.18)] backdrop-blur-xl sm:gap-4 sm:px-5 sm:py-3">
            <div className="hidden min-w-0 flex-1 sm:block">
              <p className="meta flex items-center gap-1.5 text-[10px]">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-amber" aria-hidden />
                <span className="meta-strong">{offer.kicker}</span>
                {offer.primary.sponsored ? (
                  <span className="text-fog/75">· {offer.primary.disclosure}</span>
                ) : null}
              </p>
              <p className="mt-0.5 truncate text-xs font-medium text-cream">
                {offer.primary.pitch}
              </p>
            </div>

            <div className="flex min-w-0 flex-1 items-center gap-2 sm:flex-none">
              <ActionButton action={offer.primary} primary compact />
              {offer.secondary ? (
                <ActionButton action={offer.secondary} primary={false} compact />
              ) : null}
            </div>

            <button
              type="button"
              onClick={dismissDock}
              aria-label={offer.locale === "fr" ? "Fermer" : "Close"}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center text-fog transition hover:text-cream"
            >
              <span aria-hidden className="text-lg leading-none">×</span>
            </button>
          </div>
        </aside>
      ) : null}
    </div>
  );
}
