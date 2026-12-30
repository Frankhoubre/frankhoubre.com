import Link from "next/link";
import { Arrow } from "@/components/ui/Cta";
import {
  FORMATION_COPY,
  formationHref,
  type FormationPlacement,
} from "@/lib/formation-promo";

type Props = {
  locale?: "fr" | "en";
  /** Emplacement du bloc (identifiant du titre, suivi éventuel au clic). */
  placement: Extract<FormationPlacement, "article-end" | "listing">;
  className?: string;
};

/**
 * Bloc « formation gratuite » de fin d'article et de bas de liste : ce que
 * contient la formation jour par jour, un seul bouton plein, la ligne de
 * réassurance. Rendu serveur, aucun JavaScript.
 */
export function FormationCta({ locale = "fr", placement, className = "" }: Props) {
  const c = FORMATION_COPY[locale].end;
  const id = `formation-cta-${placement}`;

  return (
    <aside className={`not-prose carte-noir p-6 sm:p-9 ${className}`} aria-labelledby={id}>
      <div className="grid gap-8 md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] md:gap-10">
        <div className="min-w-0">
          <p className="meta meta-strong">{c.kicker}</p>
          <h2 id={id} className="h-block mt-4 text-cream">
            {c.title} <span className="or">{c.titleAccent}</span>
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-stone">{c.text}</p>
        </div>
        <div className="min-w-0">
          <ol>
            {c.days.map(([day, label]) => (
              <li
                key={day}
                className="grid grid-cols-[4.25rem_minmax(0,1fr)] items-baseline gap-4 border-t border-line py-3 last:border-b"
              >
                <span className="meta meta-strong">{day}</span>
                <span className="text-sm leading-snug text-stone">{label}</span>
              </li>
            ))}
          </ol>
          <p className="mt-6">
            {locale === "en" ? (
              <a
                href={`https://courses.frankhoubre.com/about?utm_source=frankhoubre-en&utm_medium=${placement}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-lg w-full"
              >
                <span>{c.button}</span>
                <Arrow />
              </a>
            ) : (
              <Link
                href={formationHref(placement)}
                className="btn btn-primary btn-lg w-full"
              >
                <span>{c.button}</span>
                <Arrow />
              </Link>
            )}
          </p>
          <p className="mt-4 text-xs leading-relaxed text-fog">{c.note}</p>
        </div>
      </div>
    </aside>
  );
}

/** Carte latérale compacte au-dessus du sommaire (articles FR). */
export function FormationSidebarCard() {
  return (
    <aside className="carte-noir mb-6 p-5" aria-label="Formation vidéo IA gratuite">
      <p className="meta meta-strong">Méthode offerte · 3 vidéos</p>
      <p className="mt-2.5 text-sm font-medium leading-snug text-cream">
        De l’idée écrite au film IA crédible.
      </p>
      <p className="mt-2 text-xs leading-relaxed text-fog">
        24 min pour poser le concept, le storyboard et le montage réel de Lost Garden.
      </p>
      <p className="mt-4">
        <Link href={formationHref("article-mid")} className="btn btn-primary w-full justify-center py-2.5 text-xs">
          <span>Recevoir la méthode</span>
          <Arrow />
        </Link>
      </p>
      <p className="mt-3 text-center">
        <a
          href="https://formations.frankhoubre.com/catalogue?utm_source=frankhoubre&utm_medium=sidebar"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-stone underline decoration-line-strong underline-offset-4 transition hover:text-cream"
        >
          Voir le catalogue & packs →
        </a>
      </p>
    </aside>
  );
}

function goSlug(slug: string): string {
  return slug.toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 80) || "article";
}

/** Passerelle vers les outils IA en anglais (Imaginode & ScreenWeaver) pour le trafic EN. */
export function EnStudioToolsCta({ slug, compact = false }: { slug: string; compact?: boolean }) {
  const cleanSlug = goSlug(slug);
  const imaginodeHref = `https://imaginode.ai/go/bl-home-a/${cleanSlug}`;
  const screenweaverHref = `https://www.screenweaver.ai/go/bl-home-a/${cleanSlug}`;

  if (compact) {
    return (
      <aside className="carte-noir mb-6 p-5" aria-label="AI Studio tools">
        <p className="meta meta-strong">Studio tools · English</p>
        <p className="mt-2.5 text-sm font-medium leading-snug text-cream">
          Run the workflow yourself.
        </p>
        <p className="mt-2 text-xs leading-relaxed text-fog">
          Compare top image & video AI models on one node canvas in Imaginode, or turn scripts into storyboards in ScreenWeaver.
        </p>
        <div className="mt-4 flex flex-col gap-2">
          <a
            href={imaginodeHref}
            target="_blank"
            rel="noopener"
            className="btn btn-primary w-full justify-center py-2.5 text-xs"
          >
            <span>Try Imaginode</span>
            <Arrow />
          </a>
          <a
            href={screenweaverHref}
            target="_blank"
            rel="noopener"
            className="btn w-full justify-center py-2 text-xs"
          >
            <span>Open ScreenWeaver</span>
            <Arrow />
          </a>
        </div>
      </aside>
    );
  }

  return (
    <aside className="not-prose carte-noir mt-12 p-6 sm:p-8" aria-label="AI Studio tools">
      <p className="meta meta-strong">Built by Frank Houbre · Available in English</p>
      <h2 className="h-block mt-3 text-cream">
        Put this workflow into practice <span className="or">today.</span>
      </h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="border border-line p-5">
          <p className="meta">Node Canvas · Multi-model</p>
          <p className="mt-2 font-medium text-cream">Imaginode</p>
          <p className="mt-1.5 text-sm leading-relaxed text-fog">
            Generate and compare images, videos and voices across leading models on one visual canvas.
          </p>
          <p className="mt-4">
            <a
              href={imaginodeHref}
              target="_blank"
              rel="noopener"
              className="btn btn-primary w-full justify-center py-2.5 text-xs"
            >
              <span>Try Imaginode</span>
              <Arrow />
            </a>
          </p>
        </div>
        <div className="border border-line p-5">
          <p className="meta">Script to Storyboard</p>
          <p className="mt-2 font-medium text-cream">ScreenWeaver</p>
          <p className="mt-1.5 text-sm leading-relaxed text-fog">
            Turn your script into shot lists, consistent characters and ready-to-render AI film scenes.
          </p>
          <p className="mt-4">
            <a
              href={screenweaverHref}
              target="_blank"
              rel="noopener"
              className="btn w-full justify-center py-2.5 text-xs"
            >
              <span>Explore ScreenWeaver</span>
              <Arrow />
            </a>
          </p>
        </div>
      </div>
    </aside>
  );
}
