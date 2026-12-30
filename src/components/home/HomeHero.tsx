import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/ui/Cta";
import { HERO_AWARDS } from "@/lib/showcase";

export type HomeHeroProps = {
  /** Repère au-dessus du nom : « 01 / Réalisateur de films IA ». */
  kicker: string;
  /** Nom affiché en première ligne du H1. */
  name: string;
  /** Rôles, deuxième ligne du H1. */
  roles: string;
  intro: string;
  /** Langue d'affichage des distinctions et libellés. */
  locale?: "fr" | "en";
  primary: { label: string; href: string; external?: boolean };
  secondary: { label: string; href: string; external?: boolean };
  /** Portrait en régie, présenté dans un cadre net à droite. */
  image: { src: string; alt: string };
};

function SmartLink({
  href,
  external,
  className,
  children,
}: {
  href: string;
  external?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  if (external || href.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

/** Branche de laurier dorée (issue de formations.frankhoubre.com). */
function Laurel({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 34 80"
      className={`h-9 w-auto shrink-0 text-[#d49600] ${flip ? "-scale-x-100" : ""}`}
      fill="currentColor"
      aria-hidden
    >
      <path d="M30 77C12 68 5 50 8 28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      {[
        [9, 20, 8],
        [6, 32, -28],
        [15, 33, 38],
        [6, 45, -44],
        [16, 45, 26],
        [10, 57, -58],
        [20, 56, 14],
        [17, 68, -70],
        [26, 66, 2],
      ].map(([x, y, a]) => (
        <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="3.1" ry="7" transform={`rotate(${a} ${x} ${y})`} />
      ))}
    </svg>
  );
}

/**
 * Hero d'accueil Apple Light Mode : fond blanc pur, typographie nette à gauche,
 * portrait studio encadré à droite et bandeau de distinctions internationales
 * (lauriers dorés) mis en avant proprement en pied de hero.
 */
export function HomeHero({
  kicker,
  name,
  roles,
  intro,
  locale = "fr",
  primary,
  secondary,
  image,
}: HomeHeroProps) {
  const [index, ...kickerRest] = kicker.split(" / ");
  const isEn = locale === "en";

  const renderAwardsRow = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-3 pr-3" aria-hidden={hidden || undefined}>
      {HERO_AWARDS.map((a) => (
        <li
          key={`${hidden ? "dup" : "orig"}-${a.festival}`}
          className="flex shrink-0 items-center gap-2 rounded-2xl border border-black/[0.08] bg-[#f8f7f5] px-3.5 py-2 shadow-[0_1px_2px_rgb(0_0_0/0.03)]"
        >
          <Laurel />
          <div className="min-w-[8.5rem] text-center">
            <p className="text-[12px] font-bold leading-tight text-[#1d1d1f]">
              {a.rank[locale]}
            </p>
            <p className="mt-0.5 whitespace-nowrap text-[11px] font-medium leading-tight text-[#424245]">
              {a.festival}
            </p>
            <p className="mt-0.5 text-[10.5px] font-semibold leading-tight text-[#0a48c8]">
              {a.film}
            </p>
          </div>
          <Laurel flip />
        </li>
      ))}
    </ul>
  );

  return (
    <section
      className="border-b border-black/[0.08] bg-white pt-[calc(var(--header-h)+clamp(1.75rem,4vw,3.5rem))] pb-[clamp(1.75rem,3vw,2.75rem)]"
      aria-labelledby="hero-title"
    >
      <div className="container-x">
        <div className="grid grid-cols-1 items-center gap-y-8 lg:grid-cols-12 lg:gap-x-12">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-[#f5f5f7] px-3.5 py-1.5 text-[12.5px] font-medium text-[#424245]">
              <span className="h-2 w-2 rounded-full bg-[#0a48c8]" aria-hidden />
              <span className="font-semibold text-[#1d1d1f] tabular">{index}</span>
              <span className="text-black/25" aria-hidden>
                /
              </span>
              <span>{kickerRest.join(" / ")}</span>
            </p>

            <h1 id="hero-title" className="mt-5">
              <span className="block text-[clamp(2.5rem,5.2vw,4.35rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#1d1d1f]">
                {name}
              </span>
              <span className="mt-3 block max-w-[30rem] text-[clamp(1.08rem,1.6vw,1.3rem)] font-medium leading-[1.38] tracking-[-0.015em] text-[#424245]">
                {roles}
              </span>
            </h1>

            <p className="mt-4 max-w-[34rem] text-[15.5px] leading-[1.62] text-[#6e6e73]">
              {intro}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <SmartLink
                href={primary.href}
                external={primary.external}
                className="btn btn-primary btn-lg"
              >
                <span>{primary.label}</span>
                <Arrow />
              </SmartLink>
              <SmartLink
                href={secondary.href}
                external={secondary.external}
                className="btn btn-lg"
              >
                <span>{secondary.label}</span>
                <Arrow />
              </SmartLink>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[22px] bg-[#0f172a] ring-1 ring-black/[0.08] shadow-[0_24px_60px_-24px_rgb(10_24_60/0.25)]">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority
                fetchPriority="high"
                quality={82}
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover object-[50%_18%]"
              />
            </div>
          </div>
        </div>

        {/* Palmarès & distinctions internationales */}
        <div className="mt-10 border-t border-black/[0.08] pt-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <p className="inline-flex items-center gap-2 text-[12.5px] font-semibold text-[#1d1d1f]">
              <span className="h-2 w-2 rounded-full bg-[#d49600]" aria-hidden />
              <span>
                {isEn
                  ? "30 international distinctions, 10 awards"
                  : "30 distinctions internationales, dont 10 prix"}
              </span>
            </p>
            <p className="text-[12px] font-medium text-[#6e6e73]">
              VOIDBORN · Lost Garden · The Seam · Ronces · OUT OF FRAME
            </p>
          </div>
          <div className="marquee" aria-label={isEn ? "Festival awards and distinctions" : "Prix et distinctions en festival"}>
            <div className="marquee-track marquee-left" style={{ animationDuration: "58s" }}>
              {renderAwardsRow(false)}
              {renderAwardsRow(true)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
