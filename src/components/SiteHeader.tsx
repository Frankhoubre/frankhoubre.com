"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { isRessourcesPath } from "@/lib/formation-promo";
import { SKOOL_URL } from "@/lib/funnel/config";
import { siteName } from "@/lib/site";
import { Brand } from "@/components/Brand";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { getDictionary, localeFromPathname, withLocale } from "@/lib/i18n";
import { Arrow } from "@/components/ui/Cta";

/**
 * En-tête fixe Apple Light Mode : verre blanc translucide, logo Figtree fine
 * aligné sur formations.frankhoubre.com, navigation naturelle, bascule de langue
 * et bouton cobalt en pilule. Menu plein écran clair sur mobile.
 */
export function SiteHeader({ enBlogSlugs }: { enBlogSlugs?: readonly string[] } = {}) {
  const pathname = usePathname();
  const locale = localeFromPathname(pathname);
  const dict = getDictionary(locale);
  const navItems = dict.nav;
  const homeHref = withLocale("/", locale);
  const onRessources = isRessourcesPath(pathname);
  const ctaLabel = onRessources
    ? "Rejoindre AI Studios"
    : locale === "en"
      ? "Join free community"
      : "Communauté gratuite";
  const ctaHref = onRessources
    ? SKOOL_URL
    : locale === "en"
      ? "https://courses.frankhoubre.com/about?utm_source=frankhoubre-en&utm_medium=header"
      : "https://formations.frankhoubre.com/a-propos?utm_source=frankhoubre&utm_medium=header";
  const ctaExternal = { target: "_blank", rel: "noopener noreferrer" };
  const isHome = pathname === homeHref;
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const solid = !isHome || isScrolled || menuOpen;
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className={`site-header ${solid ? "is-solid" : ""}`}>
      <div className="container-x flex h-[var(--header-h)] items-center justify-between gap-6">
        <Link
          href={homeHref}
          className="flex min-h-11 shrink-0 items-center whitespace-nowrap no-underline"
          aria-label={siteName}
        >
          <Brand className="h-[22px] sm:h-6" />
        </Link>

        <nav
          className="hidden items-center gap-5 xl:flex xl:gap-6"
          aria-label={locale === "en" ? "Main navigation" : "Navigation principale"}
        >
          {navItems.map((item) =>
            item.href.startsWith("http") ? (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-link"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className="nav-link"
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ),
          )}
          <span className="ml-1 h-4 w-px bg-black/[0.1]" aria-hidden />
          <LanguageSwitcher enBlogSlugs={enBlogSlugs} />
          <Link href={ctaHref} {...ctaExternal} className="btn btn-primary btn-sm">
            <span>{ctaLabel}</span>
            <Arrow />
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={
            menuOpen
              ? locale === "en"
                ? "Close menu"
                : "Fermer le menu"
              : locale === "en"
                ? "Open menu"
                : "Ouvrir le menu"
          }
          className="flex h-11 items-center gap-2.5 text-[14px] font-medium text-[#1d1d1f] xl:hidden"
        >
          <span>{menuOpen ? (locale === "en" ? "Close" : "Fermer") : "Menu"}</span>
          <span className="relative block h-3 w-5" aria-hidden>
            <span
              className={`absolute left-0 top-0 h-[1.5px] w-full rounded-full bg-current transition-transform duration-300 ${
                menuOpen ? "translate-y-[5.25px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute bottom-0 left-0 h-[1.5px] w-full rounded-full bg-current transition-transform duration-300 ${
                menuOpen ? "-translate-y-[5.25px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      {/* Menu mobile plein écran clair. */}
      <nav
        id="mobile-nav"
        aria-label={locale === "en" ? "Mobile navigation" : "Navigation mobile"}
        className={`fixed inset-x-0 bottom-0 top-[var(--header-h)] z-40 flex flex-col overflow-y-auto bg-white transition-[opacity,visibility] duration-250 xl:hidden ${
          menuOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <ul className="container-x flex-1 pt-4">
          {navItems.map((item, i) => (
            <li key={item.href} className="border-t border-black/[0.08]">
              {item.href.startsWith("http") ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-baseline justify-between py-4 no-underline"
                >
                  <span className="text-[1.4rem] font-semibold tracking-[-0.02em] text-[#1d1d1f]">{item.label}</span>
                  <span className="text-[12px] font-medium text-[#6e6e73] tabular">0{i + 1}</span>
                </a>
              ) : (
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-baseline justify-between py-4 no-underline"
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  <span className={`text-[1.4rem] font-semibold tracking-[-0.02em] ${isActive(item.href) ? "text-[#0a48c8]" : "text-[#1d1d1f]"}`}>
                    {item.label}
                  </span>
                  <span className="text-[12px] font-medium text-[#6e6e73] tabular">0{i + 1}</span>
                </Link>
              )}
            </li>
          ))}
          <li className="border-t border-black/[0.08] py-5">
            <LanguageSwitcher enBlogSlugs={enBlogSlugs} onNavigate={() => setMenuOpen(false)} />
          </li>
        </ul>
        <div className="container-x border-t border-black/[0.08] bg-[#f8f7f5] py-5">
          <Link
            href={ctaHref}
            {...ctaExternal}
            onClick={() => setMenuOpen(false)}
            className="btn btn-primary btn-lg w-full"
          >
            <span>{ctaLabel}</span>
            <Arrow />
          </Link>
        </div>
      </nav>
    </header>
  );
}
