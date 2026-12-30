export const blogCategories = [
  { slug: "actualite", label: "Actualité", enLabel: "News" },
  { slug: "tutoriels", label: "Tutoriels", enLabel: "Tutorials" },
  { slug: "notes", label: "Notes", enLabel: "Notes" },
  { slug: "business", label: "Business", enLabel: "Business" },
  { slug: "comparatifs", label: "Comparatifs", enLabel: "Comparisons" },
  { slug: "postproduction", label: "Postproduction", enLabel: "Post-production" },
  { slug: "analyses", label: "Analyses", enLabel: "Analysis" },
  { slug: "guides", label: "Guides", enLabel: "Guides" },
] as const;

export type BlogCategorySlug = (typeof blogCategories)[number]["slug"];

const categorySlugSet = new Set<string>(
  blogCategories.map((c) => c.slug),
);

export function isBlogCategorySlug(s: string): s is BlogCategorySlug {
  return categorySlugSet.has(s);
}

export function getCategoryLabel(slug: string, locale: "fr" | "en" = "fr"): string {
  const found = blogCategories.find((c) => c.slug === slug);
  if (!found) return slug;
  return locale === "en" ? found.enLabel : found.label;
}

function trimTrailingSlash(url: string): string {
  return url.replace(/\/+$/, "");
}

/**
 * URL canonique de production en repli : garantit des canonicals, sitemap et
 * JSON-LD corrects même si NEXT_PUBLIC_SITE_URL n'est pas défini au build.
 */
export const baseUrl = trimTrailingSlash(
  process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.NODE_ENV === "development"
      ? "http://localhost:3000"
      : "https://frankhoubre.com"),
);

export const siteName = "Frank Houbre";

/** Profils et sites publics (accueil, JSON-LD `sameAs`). */
export const socialLinks = [
  { label: "TikTok", href: "https://www.tiktok.com/@frankhoubre" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/frank-houbre/" },
  { label: "Instagram", href: "https://www.instagram.com/frank.houbre/" },
  { label: "YouTube", href: "https://www.youtube.com/@BusinessDynamite" },
  { label: "IMDb", href: "https://www.imdb.com/name/nm17957426/" },
  { label: "TMDB", href: "https://www.themoviedb.org/person/5867078-frank-houbre" },
  { label: "FilmFreeway", href: "https://filmfreeway.com/FrankHOUBRE" },
  { label: "Wikidata", href: "https://www.wikidata.org/wiki/Q139094807" },
  { label: "GitHub", href: "https://github.com/Frankhoubre" },
  { label: "DEV.to", href: "https://dev.to/shikishiki_38182cf4a65257" },
  { label: "Open Library", href: "https://openlibrary.org/authors/OL10935911A/Frank_HOUBRE" },
  { label: "Lost Garden", href: "https://www.lostgarden.world" },
  { label: "Imaginode", href: "https://imaginode.ai" },
  { label: "AI Studios", href: "https://www.skool.com/ai-studios" },
  { label: "Formations FR", href: "https://formations.frankhoubre.com" },
  { label: "Courses EN", href: "https://courses.frankhoubre.com" },
  { label: "Business Dynamite", href: "https://businessdynamite.xyz/" },
  { label: "ScreenWeaver", href: "https://screenweaver.ai" },
] as const;

export const person = {
  name: "Frank Houbre",
  authorDisplayName: "Frank Houbre",
  jobTitle: "Formateur IA, réalisateur IA et créateur image & vidéo",
  /** Court résumé (SEO, JSON-LD, cartes de partage). */
  description:
    "Frank Houbre est formateur IA vidéo et image, réalisateur IA et entrepreneur. Il partage des tutoriels, workflows et analyses pour créer des images, vidéos et films IA avec une exigence cinématographique.",
  /** Paragraphes affichés dans la section auteur des articles. */
  bio: [
    "J’écris sur ce site pour partager des workflows concrets autour de l’IA générative : prompts structurés comme un brief photo ou vidéo, direction artistique, erreurs qui donnent un rendu « plastique », et pistes pour garder une cohérence visuelle sur plusieurs plans.",
    "Mon objectif est d’aider les créateurs à produire des images, vidéos et films IA plus crédibles, en s’appuyant sur un vrai langage de réalisation : lumière, cadre, mouvement, montage et continuité visuelle.",
  ] as const,
  url: baseUrl,
  image: "/images/frank-houbre-about.webp",
  sameAs: socialLinks.map((item) => item.href),
} as const;
