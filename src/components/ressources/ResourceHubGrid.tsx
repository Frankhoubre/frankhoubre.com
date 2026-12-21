"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Arrow } from "@/components/ui/Cta";
import type { ResourceLocale } from "@/lib/ressources/types";

export type HubCategory = "prep" | "formats" | "craft";

export type HubCardItem = {
  slug: string;
  index: string;
  href: string;
  category: HubCategory;
  label: string;
  title: string;
  titleGold: string;
  outcome: string;
  lede: string;
  stepsCount: number;
  fromTag: string;
  toTag: string;
  image: {
    src: string;
    alt: string;
    position?: string;
  };
  scriptPreview?: string[];
};

const DOTS_BG = {
  backgroundImage: "radial-gradient(rgb(255 255 255 / 0.06) 1px, transparent 1px)",
  backgroundSize: "18px 18px",
} as const;

const UI = {
  fr: {
    filterLabel: "Filtrer les méthodes par objectif",
    all: "Tout",
    categories: {
      prep: "Écriture & préparation",
      formats: "Formats",
      craft: "Réalisation & outils",
    },
    startHere: "Par où commencer",
    open: "Voir la méthode",
    stepLabel: (n: number) => `${n} étapes`,
    scriptLabel: "Votre script",
    boardLabel: "40 plans",
  },
  en: {
    filterLabel: "Filter methods by goal",
    all: "All",
    categories: {
      prep: "Writing & prep",
      formats: "Formats",
      craft: "Directing & tools",
    },
    startHere: "Start here",
    open: "See the method",
    stepLabel: (n: number) => `${n} steps`,
    scriptLabel: "Your script",
    boardLabel: "40 shots",
  },
} as const;

function FeaturedCard({
  item,
  locale,
}: {
  item: HubCardItem;
  locale: ResourceLocale;
}) {
  const t = UI[locale];
  return (
    <article className="carte-noir group overflow-hidden transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-white/25">
      <Link href={item.href} className="grid no-underline lg:grid-cols-[1.02fr_1.18fr]">
        <div className="flex flex-col justify-between p-7 sm:p-10">
          <div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <span className="inline-flex items-center rounded-[5px] border border-white/15 bg-white/[0.04] px-2 py-0.5 font-mono text-[12px] font-medium text-cream">
                {item.index}
              </span>
              <span className="meta text-[color:var(--gold-label)]">{t.startHere}</span>
              <span className="hidden text-fog/40 sm:inline" aria-hidden>
                /
              </span>
              <span className="meta">{t.stepLabel(item.stepsCount)}</span>
            </div>

            <h2 className="mt-5 text-[clamp(1.75rem,2.9vw,2.45rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-cream">
              {item.title} <span className="or">{item.titleGold}</span>
            </h2>

            <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-stone">
              {item.lede}
            </p>

            <p className="meta mt-6 inline-flex items-center gap-2 rounded-[6px] border border-line bg-white/[0.03] px-3 py-1.5 text-[11px] text-stone">
              <span>{item.fromTag}</span>
              <span className="text-[color:var(--gold-label)]" aria-hidden>
                →
              </span>
              <span className="text-cream">{item.toTag}</span>
            </p>
          </div>

          <div className="mt-8 inline-flex items-center gap-2.5 text-[14px] font-medium text-cream">
            <span>{t.open}</span>
            <Arrow className="text-[color:var(--gold-label)] transition-transform duration-200 group-hover:translate-x-1" />
          </div>
        </div>

        <div
          className="relative flex items-center justify-center border-t border-line bg-[#0a0a0d] p-6 sm:p-9 lg:border-l lg:border-t-0"
          style={DOTS_BG}
        >
          <div className="flex w-full max-w-[540px] flex-col items-center gap-4 sm:flex-row sm:gap-5">
            {item.scriptPreview && item.scriptPreview.length > 0 ? (
              <figure className="w-full max-w-[240px] shrink-0 sm:w-[40%]">
                <div className="overflow-hidden rounded-[8px] border border-black/10 bg-[#efece4] p-3.5 font-mono text-[#1c1b19] shadow-[0_18px_40px_-16px_rgb(0_0_0/0.85)] sm:-rotate-2 sm:p-4">
                  {item.scriptPreview.map((line, i) => (
                    <p
                      key={line}
                      className={`text-[9.5px] leading-[1.45] sm:text-[10px] ${
                        i === 0 ? "font-bold uppercase" : "mt-2 opacity-85"
                      }`}
                    >
                      {line}
                    </p>
                  ))}
                </div>
                <figcaption className="meta mt-2.5 text-center text-[10px] text-fog">
                  {t.scriptLabel}
                </figcaption>
              </figure>
            ) : null}

            <svg
              width="28"
              height="18"
              viewBox="0 0 28 18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="shrink-0 rotate-90 text-[color:var(--gold-label)] sm:rotate-0"
              aria-hidden
            >
              <path d="M1 9h25M19 2l7 7-7 7" />
            </svg>

            <figure className="w-full flex-1">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[10px] border border-[color:var(--gold-label)]/60 bg-[#0b0b0e] shadow-[0_0_50px_-18px_rgb(212_168_120/0.45)]">
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  priority
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 52vw, 340px"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  style={{ objectPosition: item.image.position ?? "center" }}
                />
              </div>
              <figcaption className="meta mt-2.5 text-center text-[10px] text-[color:var(--gold-label)]">
                {t.boardLabel}
              </figcaption>
            </figure>
          </div>
        </div>
      </Link>
    </article>
  );
}

function ResourceCard({
  item,
  locale,
}: {
  item: HubCardItem;
  locale: ResourceLocale;
}) {
  const t = UI[locale];
  return (
    <article className="carte-noir group flex h-full flex-col overflow-hidden transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-white/25">
      <Link href={item.href} className="flex h-full flex-col no-underline">
        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-line bg-[#0b0b0e]">
          <Image
            src={item.image.src}
            alt={item.image.alt}
            fill
            sizes="(max-width: 640px) 95vw, (max-width: 1024px) 48vw, 33vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            style={{ objectPosition: item.image.position ?? "center" }}
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#15151a]/65 via-[#15151a]/15 to-transparent"
            aria-hidden
          />
          <span className="vig-num">{item.index}</span>
          <span className="absolute right-2.5 top-2.5 z-[3] rounded-[5px] border border-white/15 bg-[#08080a]/78 px-2 py-0.5 font-mono text-[11px] font-medium tracking-[0.04em] text-stone backdrop-blur-md">
            {t.stepLabel(item.stepsCount)}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
            <span className="meta text-[color:var(--gold-label)]">{item.label}</span>
            <span className="meta text-[10px] text-fog/85">
              {item.fromTag} <span aria-hidden>→</span> {item.toTag}
            </span>
          </div>

          <h2 className="mt-3 text-[1.28rem] font-semibold leading-[1.2] tracking-[-0.02em] text-cream">
            {item.title} <span className="or">{item.titleGold}</span>
          </h2>

          <p className="mt-2.5 flex-1 text-[14.5px] leading-relaxed text-fog">
            {item.outcome}.
          </p>

          <div className="mt-5 flex items-center justify-between border-t border-line/70 pt-4">
            <span className="text-[13px] font-medium text-stone transition-colors duration-200 group-hover:text-cream">
              {t.open}
            </span>
            <Arrow className="text-fog transition-all duration-200 group-hover:translate-x-1 group-hover:text-[color:var(--gold-label)]" />
          </div>
        </div>
      </Link>
    </article>
  );
}

export function ResourceHubGrid({
  locale,
  items,
}: {
  locale: ResourceLocale;
  items: HubCardItem[];
}) {
  const [active, setActive] = useState<"all" | HubCategory>("all");
  const t = UI[locale];

  const counts: Record<HubCategory, number> = {
    prep: items.filter((i) => i.category === "prep").length,
    formats: items.filter((i) => i.category === "formats").length,
    craft: items.filter((i) => i.category === "craft").length,
  };

  const tabs: Array<{ id: "all" | HubCategory; label: string; count: number }> = [
    { id: "all", label: t.all, count: items.length },
    { id: "prep", label: t.categories.prep, count: counts.prep },
    { id: "formats", label: t.categories.formats, count: counts.formats },
    { id: "craft", label: t.categories.craft, count: counts.craft },
  ];

  const showSpotlight = active === "all" && items.length > 0;
  const featured = showSpotlight ? items[0] : null;
  const gridItems = showSpotlight
    ? items.slice(1)
    : items.filter((i) => i.category === active);

  return (
    <div>
      <div
        className="chip-scroller flex flex-wrap items-center gap-2 pb-1"
        role="group"
        aria-label={t.filterLabel}
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className="chip gap-2 whitespace-nowrap"
            aria-pressed={active === tab.id}
            onClick={() => setActive(tab.id)}
          >
            <span>{tab.label}</span>
            <span className="font-mono text-[11px] opacity-70">{tab.count}</span>
          </button>
        ))}
      </div>

      {featured ? (
        <div className="mt-8">
          <FeaturedCard item={featured} locale={locale} />
        </div>
      ) : null}

      <div
        className={`grid gap-6 ${featured ? "mt-6" : "mt-8"} ${
          !featured && gridItems.length === 4 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"
        }`}
      >
        {gridItems.map((item) => (
          <ResourceCard key={item.slug} item={item} locale={locale} />
        ))}
      </div>
    </div>
  );
}
