import {
  SEEN_ON_LOGOS,
  SUPPORTED_BY_LOGOS,
  type PartnerLogo,
} from "@/lib/showcase";

function LogoMark({ id }: { id: string }) {
  switch (id) {
    case "bbc":
      return (
        <span className="inline-flex items-center gap-[2px]" aria-hidden>
          {["B", "B", "C"].map((ch, i) => (
            <span
              key={i}
              className="inline-flex h-[18px] w-[18px] items-center justify-center rounded-[2px] bg-[#1d1d1f] text-[10px] font-bold leading-none text-white"
            >
              {ch}
            </span>
          ))}
        </span>
      );
    case "imdb":
      return (
        <span className="inline-flex items-center rounded-[4px] bg-[#1d1d1f] px-1.5 py-0.5 text-[11px] font-black tracking-tight text-white">
          IMDb
        </span>
      );
    case "tmdb":
      return (
        <span className="inline-flex items-center rounded-full bg-[#0a48c8] px-2 py-0.5 text-[10.5px] font-bold tracking-wide text-white">
          TMDB
        </span>
      );
    case "elevenlabs":
      return (
        <span className="inline-flex items-center gap-[3px]" aria-hidden>
          <span className="h-3.5 w-[2.5px] rounded-full bg-[#1d1d1f]" />
          <span className="h-3.5 w-[2.5px] rounded-full bg-[#1d1d1f]" />
        </span>
      );
    case "screenweaver":
      return (
        <svg viewBox="0 0 18 18" className="h-4 w-4 text-[#0a48c8]" fill="currentColor" aria-hidden>
          <rect x="1.5" y="2" width="15" height="3.2" rx="1.2" />
          <rect x="1.5" y="7.4" width="11" height="3.2" rx="1.2" opacity="0.72" />
          <rect x="5.5" y="12.8" width="11" height="3.2" rx="1.2" opacity="0.48" />
        </svg>
      );
    case "imaginode":
      return (
        <svg viewBox="0 0 18 18" className="h-4 w-4 text-[#1d1d1f]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
          <circle cx="5" cy="9" r="2.2" />
          <circle cx="13" cy="5" r="2.2" />
          <circle cx="13" cy="13" r="2.2" />
          <path d="M7.1 8l3.8-2M7.1 10l3.8 2" />
        </svg>
      );
    case "higgsfield":
      return (
        <span className="inline-flex h-4 w-4 items-center justify-center rounded-[4px] bg-[#1d1d1f] text-[10px] font-black text-white" aria-hidden>
          H
        </span>
      );
    case "ai-studios":
      return (
        <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#0a48c8] text-[9px] font-bold text-white" aria-hidden>
          AI
        </span>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 20 14" className="h-3.5 w-auto text-[#1d1d1f]" fill="currentColor" aria-hidden>
          <rect x="0" y="0" width="20" height="14" rx="3.5" />
          <path d="M8 4l5.5 3L8 10V4z" fill="#fff" />
        </svg>
      );
    case "letterboxd":
      return (
        <span className="inline-flex items-center -space-x-1" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-[#1d1d1f]/90" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#1d1d1f]/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#1d1d1f]/35" />
        </span>
      );
    case "lepine":
      return (
        <span className="inline-flex h-3 w-3 rounded-full bg-[#d49600]" aria-hidden />
      );
    case "french-tech":
      return (
        <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#e11d48]" aria-hidden />
      );
    default:
      return <span className="inline-flex h-2 w-2 rounded-full bg-[#0a48c8]" aria-hidden />;
  }
}

function LogoBadge({ item, locale }: { item: PartnerLogo; locale: "fr" | "en" }) {
  const showTextName = !["bbc", "imdb", "tmdb"].includes(item.id);
  const content = (
    <span className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-black/[0.07] bg-white px-4 py-2 text-[#1d1d1f]/80 shadow-[0_1px_2px_rgb(0_0_0/0.03)] transition-[border-color,color,box-shadow] duration-200 hover:border-black/[0.16] hover:text-[#1d1d1f] hover:shadow-[0_6px_18px_-10px_rgb(0_0_0/0.16)]">
      <LogoMark id={item.id} />
      {showTextName ? (
        <span className="whitespace-nowrap text-[13.5px] font-semibold tracking-[-0.015em]">
          {item.name}
        </span>
      ) : null}
      {item.subtitle ? (
        <span className="hidden whitespace-nowrap border-l border-black/[0.08] pl-2.5 text-[11.5px] font-medium text-[#6e6e73] sm:inline">
          {item.subtitle[locale]}
        </span>
      ) : null}
    </span>
  );

  if (item.href) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className="shrink-0 no-underline"
        aria-label={item.name}
      >
        {content}
      </a>
    );
  }
  return content;
}

/**
 * Double bandeau défilant de crédibilité : « Soutenu par » et « Vu sur ».
 * Aucune mention non vérifiée.
 */
export function TrustLogosStrip({ locale = "fr" }: { locale?: "fr" | "en" }) {
  const isEn = locale === "en";

  const renderTrack = (items: readonly PartnerLogo[], dir: "left" | "right", speed: string, label: string) => (
    <div className="grid grid-cols-1 items-center gap-3 md:grid-cols-[9rem_minmax(0,1fr)] md:gap-5">
      <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#6e6e73]">
        {label}
      </p>
      <div className="marquee" aria-label={label}>
        <div
          className={`marquee-track ${dir === "left" ? "marquee-left" : "marquee-right"}`}
          style={{ animationDuration: speed }}
        >
          {[0, 1].map((copy) => (
            <div
              key={copy}
              className="flex shrink-0 items-center gap-3 pr-3"
              aria-hidden={copy === 1 || undefined}
            >
              {items.map((item) => (
                <LogoBadge key={`${copy}-${item.id}`} item={item} locale={locale} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <section
      className="border-b border-black/[0.08] bg-[#f8f7f5] py-6 sm:py-7"
      aria-label={isEn ? "Backed by and featured on" : "Soutenu par et vu sur"}
    >
      <div className="container-x space-y-4">
        {renderTrack(SUPPORTED_BY_LOGOS, "left", "42s", isEn ? "Backed by" : "Soutenu par")}
        <div className="border-t border-black/[0.06]" aria-hidden />
        {renderTrack(SEEN_ON_LOGOS, "right", "48s", isEn ? "Featured on" : "Vu sur")}
      </div>
    </section>
  );
}
