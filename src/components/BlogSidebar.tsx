import Link from "next/link";
import { Arrow } from "@/components/ui/Cta";
import { blogCategories } from "@/lib/site";

type Props = {
  locale: "fr" | "en";
  activeCategory?: string;
  totalCount?: number;
  categoryCounts?: Record<string, number>;
};

/**
 * Menu latéral collant du blog (FR et EN) : navigation claire par catégorie,
 * accès rapide aux ressources gratuites et mise en avant des offres studio.
 */
export function BlogSidebar({
  locale,
  activeCategory,
  totalCount,
  categoryCounts = {},
}: Props) {
  const isEn = locale === "en";

  if (isEn) {
    const navItems = [
      { href: "/en/blog", label: "All English articles", active: true },
      { href: "/en/resources", label: "Visual AI methods", active: false },
      { href: "/en/viral-ai-videos", label: "Viral AI Videos", active: false },
      { href: "/outils", label: "Free AI tools (FR)", active: false },
      { href: "/en/about", label: "About Frank", active: false },
      { href: "/blog", label: "Full French archive", active: false },
    ];

    return (
      <aside className="space-y-5 lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]" aria-label="Blog navigation">
        <div className="rounded-2xl border border-black/[0.08] bg-white p-5 shadow-[0_1px_2px_rgb(0_0_0/0.04)]">
          <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#6e6e73]">
            Explore
          </p>
          <nav className="mt-3.5 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center justify-between rounded-xl px-3 py-2 text-[14px] font-medium no-underline transition-colors ${
                  item.active
                    ? "bg-[#f5f5f7] font-semibold text-[#0a48c8]"
                    : "text-[#424245] hover:bg-[#f5f5f7] hover:text-[#1d1d1f]"
                }`}
              >
                <span>{item.label}</span>
                {item.href === "/en/blog" && typeof totalCount === "number" ? (
                  <span className="rounded-full bg-white px-2 py-0.5 text-[11.5px] font-semibold text-[#1d1d1f] tabular ring-1 ring-black/[0.08]">
                    {totalCount}
                  </span>
                ) : null}
              </Link>
            ))}
          </nav>
        </div>

        <div className="rounded-2xl border border-[#0a48c8]/20 bg-[#f8faff] p-5">
          <p className="text-[12px] font-semibold text-[#0a48c8]">Just launched · English</p>
          <p className="mt-2 text-[15.5px] font-semibold leading-snug text-[#1d1d1f]">
            Free AI Filmmaking Community
          </p>
          <p className="mt-2 text-[13.5px] leading-relaxed text-[#424245]">
            Make a one-minute film with me in the free first module, share your shots and get feedback. Free for the first 1,000 members.
          </p>
          <div className="mt-4 flex flex-col gap-2">
            <a
              href="https://courses.frankhoubre.com/about?utm_source=frankhoubre-en&utm_medium=blog-sidebar"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary w-full justify-center"
            >
              <span>Join free community</span>
              <Arrow />
            </a>
            <a
              href="https://courses.frankhoubre.com/offers/mcp-drama-machine?utm_source=frankhoubre-en&utm_medium=blog-sidebar"
              target="_blank"
              rel="noopener noreferrer"
              className="btn w-full justify-center"
            >
              <span>The MCP Drama Machine</span>
              <Arrow />
            </a>
          </div>
        </div>
      </aside>
    );
  }

  return (
    <aside className="space-y-5 lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]" aria-label="Menu du blog">
      <div className="rounded-2xl border border-black/[0.08] bg-white p-5 shadow-[0_1px_2px_rgb(0_0_0/0.04)]">
        <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#6e6e73]">
          Catégories
        </p>
        <nav className="mt-3.5 space-y-1">
          <Link
            href="/blog"
            aria-current={!activeCategory ? "page" : undefined}
            className={`flex items-center justify-between rounded-xl px-3 py-2 text-[14px] no-underline transition-colors ${
              !activeCategory
                ? "bg-[#1d1d1f] font-semibold text-white"
                : "font-medium text-[#424245] hover:bg-[#f5f5f7] hover:text-[#1d1d1f]"
            }`}
          >
            <span>Tous les articles</span>
            {typeof totalCount === "number" ? (
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] font-semibold tabular ${
                  !activeCategory
                    ? "bg-white/20 text-white"
                    : "bg-[#f5f5f7] text-[#6e6e73]"
                }`}
              >
                {totalCount}
              </span>
            ) : null}
          </Link>
          {blogCategories.map((c) => {
            const active = activeCategory === c.slug;
            const count = categoryCounts[c.slug];
            return (
              <Link
                key={c.slug}
                href={`/blog/category/${c.slug}`}
                aria-current={active ? "page" : undefined}
                className={`flex items-center justify-between rounded-xl px-3 py-2 text-[14px] no-underline transition-colors ${
                  active
                    ? "bg-[#1d1d1f] font-semibold text-white"
                    : "font-medium text-[#424245] hover:bg-[#f5f5f7] hover:text-[#1d1d1f]"
                }`}
              >
                <span>{c.label}</span>
                {typeof count === "number" ? (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-semibold tabular ${
                      active
                        ? "bg-white/20 text-white"
                        : "bg-[#f5f5f7] text-[#6e6e73]"
                    }`}
                  >
                    {count}
                  </span>
                ) : null}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="rounded-2xl border border-[#0a48c8]/20 bg-[#f8faff] p-5">
        <p className="text-[12px] font-semibold text-[#0a48c8]">Communauté IA gratuite</p>
        <p className="mt-2 text-[15.5px] font-semibold leading-snug text-[#1d1d1f]">
          Progressez entouré d’autres créateurs IA.
        </p>
        <p className="mt-2 text-[13.5px] leading-relaxed text-[#424245]">
          Accès gratuit à la communauté, retours sur vos plans et premier cours offert.
        </p>
        <div className="mt-4">
          <a
            href="https://formations.frankhoubre.com/a-propos?utm_source=frankhoubre&utm_medium=blog-sidebar"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary w-full justify-center"
          >
            <span>Rejoindre gratuitement</span>
            <Arrow />
          </a>
        </div>
        <p className="mt-3 text-center">
          <a
            href="https://formations.frankhoubre.com/catalogue?utm_source=frankhoubre&utm_medium=blog-sidebar"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[12.5px] font-medium text-[#0a48c8] underline decoration-[#0a48c8]/30 underline-offset-4 transition hover:decoration-[#0a48c8]"
          >
            Voir le catalogue &amp; packs →
          </a>
        </p>
      </div>

      <div className="rounded-2xl border border-black/[0.08] bg-[#f8f7f5] p-5">
        <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#6e6e73]">
          Raccourcis
        </p>
        <ul className="mt-3 space-y-2 text-[13.5px] font-medium text-[#424245]">
          <li>
            <Link href="/ressources" className="block transition-colors hover:text-[#0a48c8]">
              10 méthodes visuelles →
            </Link>
          </li>
          <li>
            <Link href="/outils" className="block transition-colors hover:text-[#0a48c8]">
              Outils IA gratuits →
            </Link>
          </li>
          <li>
            <Link href="/prestation" className="block transition-colors hover:text-[#0a48c8]">
              Conseil production IA →
            </Link>
          </li>
          <li>
            <Link href="/feed.xml" className="block transition-colors hover:text-[#0a48c8]">
              Flux RSS →
            </Link>
          </li>
        </ul>
      </div>
    </aside>
  );
}
