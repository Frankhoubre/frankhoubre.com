import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Badge } from "@/components/Badge";
import { Breadcrumb } from "@/components/ui/PageHeader";

type Props = {
  title: string;
  excerpt: string;
  date: string;
  dateLabel: string;
  /** Date de mise à jour réelle (frontmatter `dateModified`), jamais calculée. */
  modifiedDate?: string;
  modifiedLabel?: string;
  author?: { prefix: string; name: string; href: string };
  minutesLabel: string;
  category: string;
  locale?: "fr" | "en";
  categoryHref?: string;
  thumb?: string;
  thumbAlt: string;
  breadcrumb: { label: string; href?: string }[];
  breadcrumbLabel?: string;
  /** Boutons de partage ou autre ligne d'action sous le chapô. */
  actions?: ReactNode;
  /** Légende sous le photogramme : « Fig. 01 · … ». */
  figureCaption?: string;
};

/**
 * Ouverture d'article : fil d'Ariane, ligne de métadonnées (catégorie, date
 * de publication, date de mise à jour quand elle existe, durée), titre, chapô
 * serif, auteur, puis le photogramme en 2:1 sur la largeur de la colonne.
 */
export function ArticleHeader({
  title,
  excerpt,
  date,
  dateLabel,
  modifiedDate,
  modifiedLabel,
  author,
  minutesLabel,
  category,
  locale = "fr",
  categoryHref,
  thumb,
  thumbAlt,
  breadcrumb,
  breadcrumbLabel,
  actions,
  figureCaption,
}: Props) {
  return (
    <header>
      <Breadcrumb items={breadcrumb} label={breadcrumbLabel} hideCurrentOnMobile />
      <div className="meta mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 sm:mt-8">
        <Badge category={category} locale={locale} href={categoryHref} plain className={categoryHref ? "tap" : ""} />
        <span className="text-fog/50" aria-hidden>/</span>
        <time dateTime={date}>{dateLabel}</time>
        {modifiedDate && modifiedLabel ? (
          <>
            <span className="text-fog/50" aria-hidden>/</span>
            <span className="meta-strong">
              <time dateTime={modifiedDate}>{modifiedLabel}</time>
            </span>
          </>
        ) : null}
        <span className="text-fog/50" aria-hidden>/</span>
        <span>{minutesLabel}</span>
      </div>
      <h1 className="article-title mt-4 text-[clamp(2.4rem,5.6vw,4.6rem)] text-cream sm:mt-6">
        {title}
      </h1>
      <p className="lede article-lede mt-5 sm:mt-6">{excerpt}</p>
      {author ? (
        <p className="meta mt-4 sm:mt-6">
          {author.prefix}{" "}
          <Link href={author.href} rel="author" className="line-link tap meta-strong hover:text-cream">
            {author.name}
          </Link>
        </p>
      ) : null}
      {actions ? <div className="mt-4 border-t border-line pt-2 sm:mt-8 sm:pt-5">{actions}</div> : null}

      {thumb ? (
        <figure className="mt-6 sm:mt-12">
          <div className="frame frame-grain frame-marks relative aspect-[2/1] w-full">
            {thumb.startsWith("http") ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={thumb} alt={thumbAlt} fetchPriority="high" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
            ) : (
              <Image
                src={thumb}
                alt={thumbAlt}
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 768px) 100vw, 720px"
                className="object-cover"
              />
            )}
          </div>
          {figureCaption ? <figcaption className="meta mt-3">{figureCaption}</figcaption> : null}
        </figure>
      ) : null}
    </header>
  );
}
