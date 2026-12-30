import Image from "next/image";
import Link from "next/link";
import { FORMATION_COPY, formationHref } from "@/lib/formation-promo";
import { Arrow } from "@/components/ui/Cta";

/** Photogramme de fond de l'encart (extrait de film IA de Frank). */
const BANNER_STILL = {
  src: "/images/home/hero-base.webp",
  alt: "",
};

/**
 * Encart inséré au milieu des articles (composant MDX <MiddleBanner />) :
 * photogramme plein cadre sous un dégradé noir progressif, offre à gauche,
 * un bouton plein. Texte dans la langue de l'article.
 */
export function MiddleBanner({ locale = "fr" }: { locale?: "fr" | "en" }) {
  const c = FORMATION_COPY[locale].mid;
  return (
    <aside
      className="not-prose relative my-12 overflow-hidden rounded-[18px] bg-[#0d0d10] shadow-[0_18px_40px_-22px_rgb(0_0_0/0.35)]"
      aria-label={c.label}
    >
      <Image
        src={BANNER_STILL.src}
        alt={BANNER_STILL.alt}
        fill
        sizes="(max-width: 768px) 100vw, 720px"
        className="object-cover object-[70%_center]"
      />
      <span
        className="absolute inset-0 bg-[linear-gradient(90deg,rgb(11_11_16/0.94)_0%,rgb(11_11_16/0.86)_42%,rgb(11_11_16/0.42)_74%,rgb(11_11_16/0.16)_100%),linear-gradient(180deg,rgb(11_11_16/0.2)_0%,rgb(11_11_16/0)_40%,rgb(11_11_16/0.72)_100%)]"
        aria-hidden
      />
      <div className="relative z-[3] max-w-md p-6 sm:p-8">
        <p className="text-[12px] font-semibold text-[#93c5fd]">{c.kicker}</p>
        <p className="mt-3 text-[clamp(1.45rem,2.5vw,1.9rem)] font-bold leading-[1.1] tracking-[-0.025em] text-white">
          {c.title}
        </p>
        <p className="mt-3.5 text-[15px] leading-relaxed text-white/80">{c.text}</p>
        <p className="mt-6">
          {locale === "en" ? (
            <a
              href="https://courses.frankhoubre.com/about?utm_source=frankhoubre-en&utm_medium=article-mid"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary w-full sm:w-auto"
            >
              <span>{c.button}</span>
              <Arrow />
            </a>
          ) : (
            <Link
              href={formationHref("article-mid")}
              className="btn btn-primary w-full sm:w-auto"
            >
              <span>{c.button}</span>
              <Arrow />
            </Link>
          )}
        </p>
        <p className="mt-4 text-xs text-white/65">{c.note}</p>
      </div>
      <span className="absolute bottom-4 right-5 z-[3] hidden text-[11px] font-medium text-white/65 sm:block">
        {c.caption}
      </span>
    </aside>
  );
}
