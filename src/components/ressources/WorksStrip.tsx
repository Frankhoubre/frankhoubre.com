import Image from "next/image";

/** Images réalisées dans ScreenWeaver (public/images/ressources/realisations). */
const WORKS: string[][] = [
  ["umbrella-s3", "neon-car", "garden-1", "elves", "lost-garden", "diner", "beetle", "red-coat"],
  ["anime-film", "street-night", "garden-3", "typewriter", "umbrella-s4", "garden-2", "neon-x", "workshop"],
];

/** Deux rangées de réalisations qui défilent en sens inverse, sous l'appel final. */
export function WorksStrip({ fadeFrom = "var(--bg)" }: { fadeFrom?: string }) {
  return (
    <div aria-hidden className="pointer-events-none relative z-[4] overflow-hidden pb-20 sm:pb-28">
      {WORKS.map((row, r) => (
        <div key={row[0]} className="marquee py-1.5">
          <div className={`marquee-track ${r === 0 ? "marquee-left" : "marquee-right"}`}>
            {[0, 1].map((copy) =>
              row.map((name) => (
                <div
                  key={`${copy}-${name}`}
                  className="relative h-28 w-[12.4rem] shrink-0 overflow-hidden rounded-[var(--r-1)] border border-line sm:h-44 sm:w-[19.5rem]"
                >
                  {/* Vignettes déjà à la bonne taille (560 px) : servies telles quelles. */}
                  <Image
                    src={`/images/ressources/realisations/${name}.webp`}
                    alt=""
                    fill
                    unoptimized
                    sizes="312px"
                    style={{ objectFit: "cover" }}
                  />
                </div>
              )),
            )}
          </div>
        </div>
      ))}
      <div
        className="absolute inset-y-0 left-0 w-16 sm:w-40"
        style={{ background: `linear-gradient(to right, ${fadeFrom}, transparent)` }}
      />
      <div
        className="absolute inset-y-0 right-0 w-16 sm:w-40"
        style={{ background: `linear-gradient(to left, ${fadeFrom}, transparent)` }}
      />
    </div>
  );
}
