import Link from "next/link";
import { Brand } from "@/components/Brand";
import { SUPPORT_EMAIL } from "@/lib/funnel/config";
import { siteName } from "@/lib/site";

type Props = {
  tone?: "dark" | "light";
  /** Page de capture : aucun lien de sortie dans l'en-tête. */
  minimal?: boolean;
  /** Tunnel anglais : libellés et liens EN. Le légal reste en FR (pas de version EN encore). */
  locale?: "fr" | "en";
  /** Conservé pour compatibilité. */
  theme?: "noir";
  children: React.ReactNode;
};

const COPY = {
  fr: {
    home: "/",
    blog: "/blog",
    blogLabel: "Le blog",
    minimalLabel: "Formation offerte",
    legalLabel: "Légal",
    legalText: "Mentions légales",
    privacyText: "Confidentialité",
  },
  en: {
    home: "/en",
    blog: "/en/blog",
    blogLabel: "The blog",
    minimalLabel: "Complete method",
    legalLabel: "Legal",
    legalText: "Legal notice (FR)",
    privacyText: "Privacy (FR)",
  },
} as const;

/**
 * Cadre minimal des pages du tunnel, aligné sur l'Apple Light Mode du site :
 * en-tête blanc dépoli avec logo Figtree fine, pied de page #f8f7f5.
 */
export function FunnelFrame({ minimal = false, locale = "fr", children }: Props) {
  const copy = COPY[locale];
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1d1d1f]">
      <header className="sticky top-0 z-40 border-b border-black/[0.08] bg-white/90 backdrop-blur-xl backdrop-saturate-150">
        <div className="container-x flex h-[var(--header-h)] items-center justify-between gap-4">
          <Link href={copy.home} aria-label={siteName} className="inline-flex shrink-0">
            <Brand className="h-[22px] sm:h-6" />
          </Link>
          {minimal ? (
            <span className="inline-flex items-center rounded-full border border-black/[0.08] bg-[#f5f5f7] px-3.5 py-1 text-[12px] font-semibold text-[#1d1d1f]">
              {copy.minimalLabel}
            </span>
          ) : (
            <Link href={copy.blog} className="nav-link">
              {copy.blogLabel}
            </Link>
          )}
        </div>
      </header>
      <div className="flex-1">{children}</div>
      <footer className="border-t border-black/[0.08] bg-[#f8f7f5]">
        <div className="container-x flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-5 text-[12px] font-medium text-[#6e6e73]">
          <p>
            © {new Date().getFullYear()} {siteName}
          </p>
          <nav aria-label={copy.legalLabel} className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/mentions-legales" className="inline-flex min-h-11 items-center transition-colors hover:text-[#1d1d1f]">
              {copy.legalText}
            </Link>
            <Link href="/politique-confidentialite" className="inline-flex min-h-11 items-center transition-colors hover:text-[#1d1d1f]">
              {copy.privacyText}
            </Link>
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="inline-flex min-h-11 items-center transition-colors hover:text-[#1d1d1f]"
            >
              {SUPPORT_EMAIL}
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
