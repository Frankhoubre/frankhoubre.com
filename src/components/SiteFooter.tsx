"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteName, socialLinks } from "@/lib/site";
import { getDictionary, localeFromPathname } from "@/lib/i18n";
import { isRessourcesPath } from "@/lib/formation-promo";
import { SKOOL_URL } from "@/lib/funnel/config";
import { Brand } from "@/components/Brand";
import { ManageCookies } from "@/components/ConsentBanner";
import { Arrow } from "@/components/ui/Cta";

/**
 * Pied de page Apple Light Mode : fond #f8f7f5, logo Figtree fine,
 * trois colonnes de liens nettes et ligne de métadonnées sobre.
 */
export function SiteFooter() {
  const pathname = usePathname();
  const locale = localeFromPathname(pathname);
  const dict = getDictionary(locale);
  const year = new Date().getFullYear();

  const legal = [
    { label: dict.footer.terms, href: locale === "en" ? "/en/terms" : "/cgv" },
    { label: dict.footer.legalNotice, href: "/mentions-legales" },
    { label: dict.footer.privacy, href: "/politique-confidentialite" },
  ];

  const ctaHref =
    locale === "en"
      ? "https://courses.frankhoubre.com/about?utm_source=frankhoubre-en&utm_medium=footer"
      : "https://formations.frankhoubre.com/a-propos?utm_source=frankhoubre&utm_medium=footer";
  const ctaLabel =
    locale === "en"
      ? "Join the free AI filmmaking community"
      : "Rejoindre la communauté IA gratuite";
  const ctaSub =
    locale === "en"
      ? "Just launched: free for the first 1,000 members"
      : "Communauté + 1er cours offerts";
  const ctaKicker = locale === "en" ? "Next step" : "Prochaine étape";

  return (
    <footer className="relative z-10 mt-auto border-t border-black/[0.08] bg-[#f8f7f5]">
      <div className="container-x">
        <div className="grid-12 gap-y-12 py-14 sm:py-20">
          <div className="col-span-12 lg:col-span-5">
            <Link href={locale === "en" ? "/en" : "/"} aria-label={siteName} className="inline-flex">
              <Brand className="h-7 sm:h-8" />
            </Link>
            <p className="mt-4 text-[13px] font-medium text-[#6e6e73]">
              {locale === "en" ? "AI filmmaker, trainer, creator" : "Réalisateur IA, formateur, créateur"}
            </p>
            <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-[#424245]">
              {dict.footer.tagline}
            </p>
          </div>

          <div className="col-span-12 grid gap-10 sm:grid-cols-3 lg:col-span-7 lg:gap-8">
            <nav aria-label={dict.footer.nav}>
              <p className="border-b border-black/[0.08] pb-3 text-[12.5px] font-semibold text-[#1d1d1f]">
                {dict.footer.nav}
              </p>
              <ul className="mt-4 space-y-2.5 text-[14px] pointer-coarse:space-y-0">
                {dict.nav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="tap text-[#6e6e73] transition-colors hover:text-[#1d1d1f]">
                      {item.label}
                    </Link>
                  </li>
                ))}
                {locale === "fr" ? (
                  <li>
                    <Link href="/presse" className="tap text-[#6e6e73] transition-colors hover:text-[#1d1d1f]">
                      Kit presse
                    </Link>
                  </li>
                ) : (
                  <li>
                    <Link href="/contact" className="tap text-[#6e6e73] transition-colors hover:text-[#1d1d1f]" hrefLang="fr">
                      Contact
                    </Link>
                  </li>
                )}
              </ul>
            </nav>

            <nav aria-label={dict.footer.social}>
              <p className="border-b border-black/[0.08] pb-3 text-[12.5px] font-semibold text-[#1d1d1f]">
                {dict.footer.social}
              </p>
              <ul className="mt-4 space-y-2.5 text-[14px] pointer-coarse:space-y-0">
                {socialLinks.map((social) => (
                  <li key={social.href}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="tap text-[#6e6e73] transition-colors hover:text-[#1d1d1f]"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <p className="border-b border-black/[0.08] pb-3 text-[12.5px] font-semibold text-[#1d1d1f]">
                {ctaKicker}
              </p>
              <div className="mt-4 rounded-2xl border border-black/[0.08] bg-white p-4 shadow-[0_1px_2px_rgb(0_0_0/0.04)]">
                {isRessourcesPath(pathname) ? (
                  <a href={SKOOL_URL} target="_blank" rel="noopener noreferrer" className="group block no-underline">
                    <span className="block text-[14.5px] font-semibold leading-snug text-[#1d1d1f] transition-colors group-hover:text-[#0a48c8]">
                      Rejoindre AI Studios sur Skool
                    </span>
                    <span className="mt-2 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#0a48c8]">
                      <span>7 jours gratuits</span>
                      <Arrow />
                    </span>
                  </a>
                ) : (
                  <a href={ctaHref} target="_blank" rel="noopener noreferrer" className="group block no-underline">
                    <span className="block text-[14.5px] font-semibold leading-snug text-[#1d1d1f] transition-colors group-hover:text-[#0a48c8]">
                      {ctaLabel}
                    </span>
                    <span className="mt-2 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#0a48c8]">
                      <span>{ctaSub}</span>
                      <Arrow />
                    </span>
                  </a>
                )}
              </div>
              <nav aria-label="Legal" className="mt-6">
                <ul className="space-y-2 text-[12.5px] pointer-coarse:space-y-0">
                  {legal.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className="tap text-[#6e6e73] transition-colors hover:text-[#1d1d1f]">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <ManageCookies
                      locale={locale}
                      className="tap text-[#6e6e73] transition-colors hover:text-[#1d1d1f]"
                    />
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-black/[0.08] py-5 text-[12px] font-medium text-[#6e6e73]">
          <span>
            © {year} · {siteName} · {dict.footer.rights}
          </span>
          <span className="flex items-center gap-4">
            <span>FR / EN</span>
            <span className="text-black/20" aria-hidden>|</span>
            <Link href={locale === "en" ? "/en/feed.xml" : "/feed.xml"} className="tap tap-w transition-colors hover:text-[#1d1d1f]">
              RSS
            </Link>
            <span className="text-black/20" aria-hidden>|</span>
            <span>frankhoubre.com</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
