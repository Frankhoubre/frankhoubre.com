import { modifiedIso, publishedIso } from "@/lib/article-dates";
import { FormationCta } from "@/components/article/FormationCta";
import type { Metadata } from "next";
import Link from "next/link";
import { BlogList } from "@/components/BlogList";
import { BlogSidebar } from "@/components/BlogSidebar";
import {
  POSTS_PER_ARCHIVE_PAGE,
  blogPagePath,
} from "@/components/PaginatedBlogGrid";
import { getAllPosts } from "@/lib/blog";
import { POSTS_PER_PAGE, toPostSummary } from "@/lib/blog-thumbnail";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/ui/PageHeader";
import { buildBreadcrumbList, buildGraphJsonLd, buildPageMetadata } from "@/lib/metadata";
import { baseUrl, siteName } from "@/lib/site";

export const revalidate = 86400;

const blogDescription = `Tutoriels IA, workflows image et vidéo, analyses d’outils et méthodes de direction artistique par ${siteName}. Lisez le blog pour progresser vite.`;

export const metadata: Metadata = buildPageMetadata({
  title: "Blog IA vidéo et image",
  description: blogDescription,
  path: "/blog",
  alternateLanguages: { fr: "/blog", en: "/en/blog", "x-default": "/blog" },
  openGraph: {
    title: `Blog IA vidéo et image | ${siteName}`,
    description: blogDescription,
  },
});

export default function BlogIndexPage() {
  const posts = getAllPosts();
  const archivePages = Math.max(1, Math.ceil(posts.length / POSTS_PER_ARCHIVE_PAGE));
  const categoryCounts: Record<string, number> = {};
  for (const post of posts) {
    const c = post.frontmatter.category;
    categoryCounts[c] = (categoryCounts[c] ?? 0) + 1;
  }

  const blogJsonLd = buildGraphJsonLd(
    buildBreadcrumbList([
      { name: "Accueil", path: "/" },
      { name: "Blog", path: "/blog" },
    ]),
    {
      "@type": "Blog",
      name: `Blog ${siteName}`,
      url: `${baseUrl}/blog`,
      description: blogDescription,
      inLanguage: "fr-FR",
      blogPost: posts.slice(0, 24).map((post) => ({
        "@type": "BlogPosting",
        headline: post.frontmatter.title,
        url: `${baseUrl}/blog/${post.slug}`,
        datePublished: publishedIso(post.frontmatter),
        dateModified: modifiedIso(post.frontmatter),
      })),
    },
  );

  return (
    <>
      <JsonLd data={blogJsonLd} />
      <PageHeader
        index="02"
        kicker="Journal IA"
        title={
          <>
            blog
            <span className="or block">cinéma, IA et production</span>
          </>
        }
        lede={`Idées, tutoriels et actualités signés ${siteName}. Utilisez la recherche et les catégories pour parcourir les articles publiés.`}
        aside={
          <dl className="meta space-y-1">
            <div className="flex gap-3 lg:justify-end">
              <dt>Articles</dt>
              <dd className="meta-strong tabular">{posts.length}</dd>
            </div>
            <div className="flex gap-3 lg:justify-end">
              <dt>Pages</dt>
              <dd className="meta-strong tabular">{archivePages}</dd>
            </div>
            <div className="flex gap-3 lg:justify-end">
              <dt>Flux</dt>
              <dd>
                <Link href="/feed.xml" className="link-muted tap">
                  RSS
                </Link>
              </dd>
            </div>
          </dl>
        }
      />

      <div className="container-x section-sm pt-8 sm:pt-10">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_18.5rem] lg:items-start xl:grid-cols-[minmax(0,1fr)_20rem]">
          <div className="min-w-0">
            {/* PostSummary : ne jamais sérialiser le markdown complet vers le client. */}
            <BlogList
              posts={posts.slice(0, POSTS_PER_PAGE).map(toPostSummary)}
              total={posts.length}
              gridLayout
              columns={2}
            />

            {/* Archives statiques : la liste ci-dessus est un composant client qui ne
                rend que 9 cartes dans le HTML. Ces liens donnent aux moteurs un chemin
                réel vers chaque article ancien. */}
            {archivePages > 1 ? (
              <nav aria-label="Archives du blog par page" className="mt-20 border-t border-line pt-8">
                <div className="grid-12 gap-y-6">
                  <div className="col-span-12 lg:col-span-4">
                    <p className="meta">Archives</p>
                    <p className="mt-3 text-sm leading-relaxed text-fog">
                      {posts.length} articles répartis sur {archivePages} pages, du plus récent au plus
                      ancien.
                    </p>
                  </div>
                  <ul className="col-span-12 flex flex-wrap gap-2 lg:col-span-8">
                    {Array.from({ length: archivePages }, (_, i) => i + 1).map((n) => (
                      <li key={n}>
                        <Link
                          href={blogPagePath("fr", n)}
                          className="chip min-w-9 pointer-coarse:min-w-11 justify-center px-2"
                          aria-current={n === 1 ? "page" : undefined}
                        >
                          {n}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </nav>
            ) : null}

            <FormationCta locale="fr" placement="listing" className="mt-16" />
          </div>

          <BlogSidebar
            locale="fr"
            totalCount={posts.length}
            categoryCounts={categoryCounts}
          />
        </div>
      </div>
    </>
  );
}
