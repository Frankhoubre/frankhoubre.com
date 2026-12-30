import Link from "next/link";
import { VideoFacade } from "@/components/VideoFacade";
import { ArrowLink } from "@/components/ui/Cta";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { REALISATIONS, type FilmItem } from "@/lib/showcase";

function FilmMeta({ film, locale }: { film: FilmItem; locale: "fr" | "en" }) {
  return (
    <div className="mt-4 flex flex-1 flex-col">
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center rounded-full border border-[#0a48c8]/20 bg-[#f0f5ff] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#0a48c8]">
          {film.badge[locale]}
        </span>
        <span className="text-[12px] font-medium text-[#6e6e73] tabular">
          {film.year}
          {film.runtime ? ` · ${film.runtime}` : ""}
        </span>
      </div>
      <h3 className="mt-2.5 text-[1.15rem] font-semibold leading-[1.24] tracking-[-0.018em] text-[#1d1d1f]">
        {film.title}
      </h3>
      <p className="mt-1.5 flex-1 text-[14px] leading-relaxed text-[#6e6e73]">
        {film.text[locale]}
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-black/[0.06] pt-3">
        <ArrowLink href={film.watchHref}>{film.watchLabel[locale]}</ArrowLink>
        {film.extraLink ? (
          film.extraLink.href.startsWith("/") ? (
            <Link
              href={film.extraLink.href}
              className="text-[13px] font-medium text-[#424245] underline decoration-black/20 underline-offset-4 transition hover:text-[#0a48c8] hover:decoration-[#0a48c8]"
            >
              {film.extraLink.label[locale]}
            </Link>
          ) : (
            <a
              href={film.extraLink.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13px] font-medium text-[#424245] underline decoration-black/20 underline-offset-4 transition hover:text-[#0a48c8] hover:decoration-[#0a48c8]"
            >
              {film.extraLink.label[locale]}
            </a>
          )
        ) : null}
      </div>
    </div>
  );
}

/**
 * Filmographie complète : VOIDBORN en ouverture cinéma + les 5 autres œuvres
 * (Lost Garden Épisode 1 & 2, OUT OF FRAME, The Seam, Ronces).
 */
export function RealisationsSection({
  locale,
  id = "projets",
  index = "05",
}: {
  locale: "fr" | "en";
  id?: string;
  index?: string;
}) {
  const isEn = locale === "en";
  const [featured, ...rest] = REALISATIONS;

  return (
    <section className="section border-t border-line" id={id} aria-labelledby={`${id}-titre`}>
      <div className="container-x">
        <SectionHeader
          index={index}
          kicker={isEn ? "Filmography" : "Réalisations"}
          id={`${id}-titre`}
          title={
            isEn ? (
              <>
                AI films &amp; <span className="or">animated series.</span>
              </>
            ) : (
              <>
                toutes mes <span className="or">réalisations IA.</span>
              </>
            )
          }
          lede={
            isEn
              ? "Six works available on Vimeo and YouTube: VOIDBORN, both episodes of Lost Garden, OUT OF FRAME, The Seam and Ronces. The player loads only on click."
              : "Six œuvres disponibles sur Vimeo et YouTube : VOIDBORN, les deux épisodes de Lost Garden, OUT OF FRAME, The Seam et Ronces. Le lecteur vidéo ne se charge qu’au clic."
          }
          aside={
            <p className="meta">
              {REALISATIONS.length} {isEn ? "films · Vimeo & YouTube · 2025 / 2026" : "films · Vimeo & YouTube · 2025 / 2026"}
            </p>
          }
        />

        {/* Film phare */}
        <article className="mt-12 grid items-center gap-8 rounded-[22px] border border-black/[0.08] bg-[#f8f7f5] p-5 sm:p-7 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <VideoFacade
              provider={featured.provider}
              videoId={featured.videoId}
              title={`${featured.title} : ${featured.kind[locale]} de Frank Houbre`}
              poster={featured.poster}
              posterAlt={`${featured.title} - ${featured.kind[locale]}`}
              caption={featured.kind[locale]}
              meta={featured.runtime}
              playLabel={isEn ? "Play" : "Lire"}
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
          </div>
          <div className="flex flex-col lg:col-span-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full bg-[#0a48c8] px-3 py-1 text-[11.5px] font-semibold text-white">
                {featured.badge[locale]}
              </span>
              <span className="text-[12.5px] font-medium text-[#6e6e73] tabular">
                {featured.year} · {featured.runtime}
              </span>
            </div>
            <h3 className="mt-4 text-[clamp(1.65rem,2.8vw,2.2rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#1d1d1f]">
              {featured.title}
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-[#424245]">
              {featured.text[locale]}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={featured.watchHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <span>{featured.watchLabel[locale]}</span>
                <span aria-hidden>→</span>
              </a>
              {featured.extraLink ? (
                <a
                  href={featured.extraLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                >
                  <span>{featured.extraLink.label[locale]}</span>
                </a>
              ) : null}
            </div>
          </div>
        </article>

        {/* Grille des 5 autres œuvres */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((film) => (
            <article
              key={film.id}
              className="flex h-full flex-col rounded-2xl border border-black/[0.08] bg-white p-4 shadow-[0_1px_2px_rgb(0_0_0/0.04)] transition-[border-color,box-shadow] duration-200 hover:border-black/[0.16] hover:shadow-[0_14px_30px_-18px_rgb(0_0_0/0.16)]"
            >
              <VideoFacade
                provider={film.provider}
                videoId={film.videoId}
                title={`${film.title} : ${film.kind[locale]}`}
                poster={film.poster}
                posterAlt={`${film.title} - ${film.kind[locale]}`}
                caption={film.provider === "vimeo" ? "Vimeo" : "YouTube"}
                meta={film.runtime}
                playLabel={isEn ? "Play" : "Lire"}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <FilmMeta film={film} locale={locale} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
