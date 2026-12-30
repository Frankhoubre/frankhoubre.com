"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { SUBSCRIBED_COOKIE } from "@/lib/funnel/config";
import {
  FORMATION_COPY,
  FORMATION_PROMO_STORAGE_KEY,
  formationHref,
  formationPromoTodayKey,
  isRessourcesPath,
} from "@/lib/formation-promo";
import { localeFromPathname } from "@/lib/i18n";
import { Arrow } from "@/components/ui/Cta";

const DELAY_MS = 30_000;

/** Photogramme de la fenêtre : extrait de film IA de Frank (galerie de l'accueil). */
const PROMO_STILL_SRC = "/images/home/gallery/shot-37.webp";

/** Textes de la fenêtre, dans la langue de la page (la formation est en français). */
const MODAL_COPY = {
  fr: {
    stillAlt:
      "Extrait de film IA : une silhouette assise sur une chaise dans une forêt embrumée, face au soleil couchant",
    closeVeil: "Fermer la promotion",
    close: "Fermer",
    fig: "Fig. 01 · Extrait de film IA",
    offered: "Méthode offerte",
    videos: "3 vidéos",
    specs: "24 min · 0 €",
    kicker: "Formation vidéo IA gratuite",
    title: "Le film que vous imaginez peut enfin exister.",
    text: "Une idée écrite, un storyboard clair, puis une vidéo IA crédible. Même si vous débutez.",
    button: "Recevoir la méthode",
    later: "Plus tard",
    note: "Accès immédiat · sans carte bancaire · désinscription en un clic",
  },
  en: {
    stillAlt:
      "AI film still: a figure sitting on a chair in a misty forest, facing the setting sun",
    closeVeil: "Close this offer",
    close: "Close",
    fig: "Fig. 01 · AI film still",
    offered: "Free method",
    videos: "3 videos",
    specs: "24 min · €0",
    kicker: "Free AI video training · in French",
    title: "The film you imagine can finally exist.",
    text: "A written idea, a clear storyboard, then a believable AI video. Even if you are just starting. The videos are in French.",
    button: "Get the method",
    later: "Later",
    note: "Instant access · no credit card · unsubscribe in one click",
  },
} as const;

function markShownToday() {
  try {
    localStorage.setItem(
      FORMATION_PROMO_STORAGE_KEY,
      formationPromoTodayKey(),
    );
  } catch {
    /* private mode / quota */
  }
}

/** Déjà inscrit à la formation (cookie posé par l'API du funnel). */
function alreadySubscribed(): boolean {
  try {
    return document.cookie
      .split(";")
      .some((c) => c.trim().startsWith(`${SUBSCRIBED_COOKIE}=`));
  } catch {
    return false;
  }
}

function wasShownToday(): boolean {
  try {
    return (
      localStorage.getItem(FORMATION_PROMO_STORAGE_KEY) ===
      formationPromoTodayKey()
    );
  } catch {
    return false;
  }
}

/**
 * Fenêtre promo (une fois par jour, après 30 s) : double page façon dossier
 * de production, photogramme cadré à gauche, offre à droite, un seul bouton
 * plein. Fermeture au clic hors cadre ou à Échap.
 */
export function FormationPromoModal() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const locale = localeFromPathname(pathname);
  const onRessources = isRessourcesPath(pathname);
  const c = MODAL_COPY[locale];
  const days = FORMATION_COPY[locale].end.days;

  const dismiss = useCallback(() => {
    setOpen(false);
    markShownToday();
  }, []);

  useEffect(() => {
    if (onRessources || wasShownToday() || alreadySubscribed()) return;

    const t = window.setTimeout(() => {
      if (document.querySelector("[data-contextual-offer='1']")) return;
      setOpen(true);
      markShownToday();
    }, DELAY_MS);

    return () => window.clearTimeout(t);
  }, [onRessources]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, dismiss]);

  if (!open || onRessources) return null;

  return (
    <div className="fixed inset-0 z-[var(--z-modal)] flex items-end justify-center p-3 sm:items-center sm:p-8">
      <button
        type="button"
        className="modal-veil absolute inset-0 bg-black/45 backdrop-blur-sm"
        aria-label={c.closeVeil}
        onClick={dismiss}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="formation-promo-title"
        aria-describedby="formation-promo-text"
        className="modal-in relative flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-y-auto rounded-[22px] border border-black/10 bg-white shadow-[0_32px_80px_-24px_rgb(0_0_0/0.35)] md:grid md:grid-cols-[0.95fr_1.05fr]"
      >
        {/* Photogramme */}
        <figure className="relative aspect-[5/2] shrink-0 overflow-hidden bg-[#0d0d10] sm:aspect-[16/9] border-b border-black/[0.08] md:aspect-auto md:min-h-[30rem] md:border-b-0 md:border-r">
          <Image
            src={PROMO_STILL_SRC}
            alt={c.stillAlt}
            fill
            sizes="(max-width: 768px) 100vw, 440px"
            className="object-cover object-[55%_center]"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/30" aria-hidden />
          <span className="absolute left-5 top-4 hidden text-[11px] font-medium text-white/80 sm:block">{c.fig}</span>
          <figcaption className="absolute bottom-5 left-5 right-5">
            <span className="block text-[11px] font-semibold text-[#93c5fd]">{c.offered}</span>
            <span className="mt-1.5 block text-[clamp(2rem,4.6vw,3rem)] font-bold leading-[0.95] tracking-[-0.03em] text-white">
              {c.videos}
              <span className="block text-white/75">{c.specs}</span>
            </span>
          </figcaption>
        </figure>

        {/* Offre */}
        <div className="flex flex-col p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <p className="text-[12px] font-semibold text-[#0a48c8]">{c.kicker}</p>
            <button
              type="button"
              onClick={dismiss}
              className="-mr-2 -mt-2 flex h-11 items-center gap-2 rounded-full px-3 text-[13px] font-medium text-[#6e6e73] transition-colors hover:bg-[#f5f5f7] hover:text-[#1d1d1f]"
              aria-label={c.close}
            >
              <span>{c.close}</span>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden>
                <path d="M1 1l10 10M11 1L1 11" />
              </svg>
            </button>
          </div>

          <h2 id="formation-promo-title" className="mt-5 text-[clamp(1.55rem,2.4vw,2.05rem)] font-bold leading-[1.1] tracking-[-0.025em] text-[#1d1d1f]">
            {c.title}
          </h2>
          <p id="formation-promo-text" className="mt-3.5 text-[15.5px] leading-relaxed text-[#424245]">
            {c.text}
          </p>

          <dl className="mt-6">
            {days.map(([k, v]) => (
              <div
                key={k}
                className="grid grid-cols-[4.25rem_minmax(0,1fr)] items-baseline gap-4 border-t border-black/[0.08] py-2.5 last:border-b"
              >
                <dt className="text-[12px] font-semibold text-[#0a48c8]">{k}</dt>
                <dd className="text-sm leading-snug text-[#424245]">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              href={formationHref("modal")}
              onClick={dismiss}
              className="btn btn-primary flex-1"
              {...(locale === "en" ? { hrefLang: "fr" } : {})}
            >
              <span>{c.button}</span>
              <Arrow />
            </Link>
            <button type="button" onClick={dismiss} className="btn sm:flex-none">
              <span>{c.later}</span>
            </button>
          </div>
          <p className="mt-auto pt-6 text-xs text-[#6e6e73]">
            {c.note}
          </p>
        </div>
      </div>
    </div>
  );
}
