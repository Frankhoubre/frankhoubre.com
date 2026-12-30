/**
 * i18n léger et additif : le FR reste à la racine (inchangé), l'EN vit sous
 * /en. La langue se déduit du chemin (pas de rendu dynamique imposé), ce qui
 * garde le rendu statique du site intact.
 */
import { RESOURCE_LOCALE_PAIRS } from "./ressources/pairs";
export type Locale = "fr" | "en";

export const locales: Locale[] = ["fr", "en"];
export const defaultLocale: Locale = "fr";

/** Déduit la locale d'un pathname ("/en/..." => en, sinon fr). */
export function localeFromPathname(pathname: string): Locale {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "fr";
}

/** Retire le préfixe /en d'un pathname pour obtenir le chemin "logique". */
export function stripLocale(pathname: string): string {
  if (pathname === "/en") return "/";
  if (pathname.startsWith("/en/")) return pathname.slice(3);
  return pathname;
}

/** Préfixe un chemin avec la locale (fr = racine, en = /en). */
export function withLocale(path: string, locale: Locale): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (locale === "fr") return clean;
  return clean === "/" ? "/en" : `/en${clean}`;
}

/** Pages ayant un équivalent dans les deux langues : [chemin FR, chemin EN]. */
const LOCALE_PAIRS: ReadonlyArray<readonly [string, string]> = [
  ["/", "/en"],
  ["/blog", "/en/blog"],
  ["/a-propos", "/en/about"],
  ...RESOURCE_LOCALE_PAIRS,
];

/**
 * Cible du sélecteur de langue : l'équivalent de la page courante dans l'autre
 * langue s'il existe (y compris les paires d'articles /blog/[slug] <-> /en/blog/[slug]),
 * sinon l'accueil de l'autre langue.
 */
export function switchLocalePath(pathname: string, enBlogSlugs?: ReadonlySet<string>): string {
  const locale = localeFromPathname(pathname);
  for (const [fr, en] of LOCALE_PAIRS) {
    if (locale === "fr" && pathname === fr) return en;
    if (locale === "en" && pathname === en) return fr;
  }
  if (locale === "en" && pathname.startsWith("/en/blog/")) {
    const rest = pathname.slice("/en/blog/".length);
    if (rest && !rest.includes("/") && rest !== "page" && rest !== "categorie") {
      return `/blog/${rest}`;
    }
  }
  if (locale === "fr" && pathname.startsWith("/blog/")) {
    const rest = pathname.slice("/blog/".length);
    if (rest && !rest.includes("/") && (!enBlogSlugs || enBlogSlugs.has(rest))) {
      return `/en/blog/${rest}`;
    }
  }
  return locale === "fr" ? "/en" : "/";
}

/** URL de la page courante dans la locale cible (la page elle-même si déjà
 * dans cette langue, sinon son équivalent via switchLocalePath). */
export function localizedHref(pathname: string, target: Locale, enBlogSlugs?: ReadonlySet<string>): string {
  return target === localeFromPathname(pathname)
    ? pathname
    : switchLocalePath(pathname, enBlogSlugs);
}

type NavItem = { label: string; href: string };

type Dictionary = {
  nav: NavItem[];
  switchTo: { label: string; href: string }; // bascule vers l'autre langue
  footer: {
    tagline: string;
    nav: string;
    social: string;
    legalNotice: string;
    privacy: string;
    terms: string;
    rights: string;
  };
  langSwitcher: { fr: string; en: string };
};

/**
 * Routes EN livrées en v1 (Home, About, Blog). Les autres (outils, prestation,
 * liens, mentions) restent FR-only pour l'instant et arriveront en phase 2.
 */
export const dictionaries: Record<Locale, Dictionary> = {
  fr: {
    nav: [
      { label: "Blog", href: "/blog" },
      { label: "Formations", href: "https://formations.frankhoubre.com/catalogue?utm_source=frankhoubre&utm_medium=nav" },
      { label: "Communauté", href: "https://formations.frankhoubre.com/a-propos?utm_source=frankhoubre&utm_medium=nav" },
      { label: "Outils", href: "/outils" },
      { label: "À propos", href: "/a-propos" },
      { label: "Prestation", href: "/prestation" },
      { label: "Contact", href: "/contact" },
    ],
    switchTo: { label: "EN", href: "/en" },
    footer: {
      tagline:
        "Tutoriels, workflows et analyses pour créer des images, vidéos et films IA avec une exigence cinématographique.",
      nav: "Navigation",
      social: "Réseaux",
      legalNotice: "Mentions légales",
      privacy: "Politique de confidentialité",
      terms: "CGV",
      rights: "Tous droits réservés.",
    },
    langSwitcher: { fr: "Français", en: "English" },
  },
  en: {
    nav: [
      { label: "Blog", href: "/en/blog" },
      { label: "Courses", href: "https://courses.frankhoubre.com/catalog?utm_source=frankhoubre-en&utm_medium=nav" },
      { label: "Community", href: "https://courses.frankhoubre.com/about?utm_source=frankhoubre-en&utm_medium=nav" },
      { label: "Resources", href: "/en/resources" },
      { label: "About", href: "/en/about" },
    ],
    switchTo: { label: "FR", href: "/" },
    footer: {
      tagline:
        "Tutorials, workflows and analysis to create AI images, videos and films with a cinematic standard.",
      nav: "Navigation",
      social: "Social",
      legalNotice: "Legal notice",
      privacy: "Privacy policy",
      terms: "Terms of sale",
      rights: "All rights reserved.",
    },
    langSwitcher: { fr: "Français", en: "English" },
  },
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
