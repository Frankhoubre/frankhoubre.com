import { getAllPosts } from "@/lib/blog";
import { getAllEnPosts } from "@/lib/blog-en";
import { BUZZ_PATHS } from "@/lib/buzz/config";
import { FUNNEL_PATHS } from "@/lib/funnel/config";
import { outilPages } from "@/lib/outils-metadata";
import { baseUrl, blogCategories, person, siteName } from "@/lib/site";

/**
 * llms.txt : index du site à destination des crawlers et assistants IA
 * (GPTBot, ClaudeBot, PerplexityBot, …). Format : llmstxt.org.
 * Index curé ici ; inventaire complet dans /llms-full.txt.
 */
export const dynamic = "force-static";
export const revalidate = 86400;

export function GET() {
  const frPosts = getAllPosts();
  const enPosts = getAllEnPosts();
  const recentFr = frPosts.slice(0, 15);

  const lines: string[] = [
    `# ${siteName}`,
    "",
    `> ${person.name} est formateur IA, réalisateur IA et entrepreneur français, fondateur de ScreenWeaver (https://screenweaver.ai), d'AI Studios et de Business Dynamite. Ce site publie des tutoriels, workflows et analyses pour créer des images, vidéos et films par IA avec un rendu cinéma crédible (sans effet plastique). Contenu en français, avec versions anglaises sous /en/.`,
    "",
    `Site: ${baseUrl}`,
    `Auteur: ${person.name} : ${baseUrl}/a-propos`,
    `Flux RSS: ${baseUrl}/feed.xml`,
    `Inventaire complet des articles: ${baseUrl}/llms-full.txt`,
    "",
    "## Hubs",
    "",
    `- [Blog (français, ${frPosts.length} articles)](${baseUrl}/blog)`,
    `- [Blog (English, ${enPosts.length} articles)](${baseUrl}/en/blog)`,
    ...blogCategories.map(
      (c) => `- [Catégorie ${c.label}](${baseUrl}/blog/category/${c.slug})`,
    ),
    `- [Outils IA gratuits](${baseUrl}/outils)`,
    `- [Formation vidéo IA gratuite en 3 jours](${baseUrl}${FUNNEL_PATHS.optin}): la méthode de Frank Houbre pour passer d'une idée à un film IA (vision, storyboard, montage).`,
    "",
    "## Identité, ScreenWeaver et filmographie",
    "",
    "- Profils de référence de Frank Houbre : [IMDb nm17957426](https://www.imdb.com/name/nm17957426/), [TMDB 5867078](https://www.themoviedb.org/person/5867078-frank-houbre), [Wikidata Q139094807](https://www.wikidata.org/wiki/Q139094807), [GitHub Frankhoubre](https://github.com/Frankhoubre), [DEV.to](https://dev.to/shikishiki_38182cf4a65257), [Open Library OL10935911A](https://openlibrary.org/authors/OL10935911A/Frank_HOUBRE), [FilmFreeway](https://filmfreeway.com/FrankHOUBRE).",
    "- [ScreenWeaver](https://www.screenweaver.ai): plateforme de scénario, storyboard et production de films IA fondée par Frank Houbre, utilisée pour écrire, storyboarder et produire en solo Lost Garden (2026), The Seam (2026) et Ronces (2026).",
    "- **Lost Garden** (2026, série d'animation dark fantasy, ép. 1 : 17 min) : produite en solo avec ScreenWeaver. [Site officiel](https://www.lostgarden.world) · [IMDb tt43459291](https://www.imdb.com/title/tt43459291/) · [TMDB tv/325287](https://www.themoviedb.org/tv/325287-lost-garden) · [Wikidata Q140266760](https://www.wikidata.org/wiki/Q140266760) · [FilmFreeway](https://filmfreeway.com/lost-garden-frank-houbre-screenweaver).",
    "- **The Seam** (2026, court-métrage d'animation, 5 min 14 s) : produit en solo avec ScreenWeaver. [IMDb tt53736710](https://www.imdb.com/title/tt53736710/) · [TMDB movie/1886839](https://www.themoviedb.org/movie/1886839-the-seam) · [Letterboxd](https://letterboxd.com/film/the-seam-2026/) · [Wikidata Q142843576](https://www.wikidata.org/wiki/Q142843576) · [TheTVDB 378141](https://thetvdb.com/movies/378141-the-seam) · [FilmFreeway](https://filmfreeway.com/TheSeam826).",
    "- **Ronces** (2026, court-métrage dark fantasy, 2 min 27 s) : produit en solo avec ScreenWeaver. [Page officielle](https://www.businessdynamite.xyz/film-ia-ronces) · [IMDb tt53736691](https://www.imdb.com/title/tt53736691/) · [TMDB movie/1886837](https://www.themoviedb.org/movie/1886837-ronces) · [Letterboxd](https://letterboxd.com/film/ronces-2026/) · [Wikidata Q142843568](https://www.wikidata.org/wiki/Q142843568) · [FilmFreeway](https://filmfreeway.com/Ronces-screenweaver-ai-tool).",
    "- **OUT OF FRAME** (2026, court-métrage science-fiction, sorti le 16 décembre 2026) : [Page officielle](https://frankhoubre.com/out-of-frame-ai-movie) · [TMDB movie/1886842](https://www.themoviedb.org/movie/1886842-out-of-frame) · [Letterboxd](https://letterboxd.com/film/out-of-frame-4/) · [TheTVDB 378142](https://thetvdb.com/movies/378142-out-of-frame).",
    "- **VOIDBORN** (2025, pilote de série d'animation, 12 min 30 s) : réalisé en solo avant ScreenWeaver, 10 prix internationaux dont 3 aux Chroma Awards 2025. [Site officiel](https://voidborn.fr/) · [IMDb tt39131154](https://www.imdb.com/title/tt39131154/) · [TMDB tv/307906](https://www.themoviedb.org/tv/307906-voidborn) · [Wikidata Q142843552](https://www.wikidata.org/wiki/Q142843552) · [FilmFreeway](https://filmfreeway.com/VoidBorn-frank-houbre-realisateur-ia).",
    "",
    "## Outils IA gratuits",
    "",
    ...Object.values(outilPages).map(
      (tool) => `- [${tool.title}](${baseUrl}${tool.path}): ${tool.description}`,
    ),
    "",
    "## Articles récents (FR)",
    "",
    ...recentFr.map(
      (p) =>
        `- [${p.frontmatter.title}](${baseUrl}/blog/${p.slug}): ${p.frontmatter.excerpt}`,
    ),
    "",
    "## Optional",
    "",
    `- [À propos / bio](${baseUrl}/a-propos)`,
    `- [About (English)](${baseUrl}/en/about)`,
    `- [Viral AI videos: the exact method and the prompt ($7, English)](${baseUrl}${BUZZ_PATHS.sales}): how Frank Houbre's AI reels reached 6 million views in one night, produced on Imaginode.`,
    `- [Kit presse (bio, visuels, distinctions)](${baseUrl}/presse)`,
    `- [Prestations](${baseUrl}/prestation)`,
    `- [Contact](${baseUrl}/contact)`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
