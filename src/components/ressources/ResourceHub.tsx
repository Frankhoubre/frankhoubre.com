import { Cta } from "@/components/ui/Cta";
import { PageHeader } from "@/components/ui/PageHeader";
import { resourcePath, resourcesFor, type ResourceLocale } from "@/lib/ressources";
import { IMG, SEAM_SCRIPT, SW_START_EN, SW_START_FR } from "@/lib/ressources/links";
import { LevelBadge } from "./LevelBadge";
import { ResourceHubGrid, type HubCardItem, type HubCategory } from "./ResourceHubGrid";
import { WorksStrip } from "./WorksStrip";

const UI = {
  fr: {
    kicker: "Ressources",
    titleBefore: "Un film,",
    titleAccent: "une méthode.",
    lede: "Dix guides courts pour passer de votre idée à un vrai résultat : un storyboard, un scénario, un pilote animé. Un avant/après concret et trois ou quatre étapes illustrées, dans l'ordre.",
    summary: "10 méthodes · 3 à 4 étapes",
    ctaKicker: "Passer à la pratique",
    ctaTitleBefore: "Toutes ces méthodes tournent",
    ctaTitleAccent: "au même endroit.",
    ctaLede:
      "Écrivez votre script, verrouillez vos personnages et générez vos plans\u00A0: tout est prêt dans ScreenWeaver.",
    ctaButton: "Ouvrir ScreenWeaver",
  },
  en: {
    kicker: "Resources",
    titleBefore: "One film,",
    titleAccent: "one method.",
    lede: "Ten short guides to take your idea to a real result: a storyboard, a screenplay, an animated pilot. A concrete before-and-after and three or four illustrated steps, in order.",
    summary: "10 methods · 3 to 4 steps",
    ctaKicker: "Start creating",
    ctaTitleBefore: "Every method here runs",
    ctaTitleAccent: "in one place.",
    ctaLede:
      "Write your script, lock your characters and generate your shots: everything is ready in ScreenWeaver.",
    ctaButton: "Open ScreenWeaver",
  },
} as const;

type VisualMeta = {
  category: HubCategory;
  src: string;
  alt: string;
  position?: string;
  fromTag: string;
  toTag: string;
};

const META_FR: Record<string, VisualMeta> = {
  storyboard: {
    category: "prep",
    src: IMG.storyboard40,
    alt: "Les 40 cases du storyboard de The Seam",
    fromTag: "Script",
    toTag: "Storyboard",
  },
  script: {
    category: "prep",
    src: IMG.stillCoeur,
    alt: "Photogramme de The Seam : le cœur de tissu",
    fromTag: "Idée",
    toTag: "Scénario",
  },
  film: {
    category: "formats",
    src: IMG.planPlaine,
    alt: "Plan du court métrage The Seam sur la plaine de tissu",
    fromTag: "Storyboard",
    toTag: "Film",
  },
  anime: {
    category: "formats",
    src: IMG.lgLanterne,
    alt: "Lanterne dans la série animée Lost Garden",
    fromTag: "Univers",
    toTag: "Animé",
  },
  webtoon: {
    category: "formats",
    src: IMG.webtoonPlanAnime,
    alt: "Lucy en version animée devant la plaine en feu",
    fromTag: "Planche",
    toTag: "Animé",
  },
  serie: {
    category: "formats",
    src: IMG.serieVerticale,
    alt: "Image verticale d'une série sous un parapluie jaune",
    position: "center 28%",
    fromTag: "Histoire",
    toTag: "Série 9:16",
  },
  personnage: {
    category: "prep",
    src: IMG.ficheStitcher,
    alt: "Fiche de référence du Stitcher sous plusieurs angles",
    position: "center 35%",
    fromTag: "Note",
    toTag: "Fiche perso",
  },
  camera: {
    category: "craft",
    src: IMG.caseInsert,
    alt: "Insert sur les mains du Stitcher avec l'aiguille et le fil rouge",
    fromTag: "Image",
    toTag: "Mise en scène",
  },
  mcp: {
    category: "craft",
    src: IMG.mcpPlan,
    alt: "Plan généré à partir d'un croquis via MCP",
    position: "center bottom",
    fromTag: "Croquis",
    toTag: "Film découpé",
  },
  outil: {
    category: "craft",
    src: "/images/blog/higgsfield-avis-realisateur/hero.webp",
    alt: "Comparaison de plans pour évaluer un modèle vidéo IA",
    fromTag: "Démo",
    toTag: "Votre verdict",
  },
};

const META_EN: Record<string, VisualMeta> = {
  storyboard: {
    category: "prep",
    src: IMG.storyboard40,
    alt: "The 40 panels of The Seam's storyboard",
    fromTag: "Script",
    toTag: "Storyboard",
  },
  script: {
    category: "prep",
    src: IMG.stillCoeur,
    alt: "Still from The Seam: the cloth heart",
    fromTag: "Idea",
    toTag: "Screenplay",
  },
  film: {
    category: "formats",
    src: IMG.planPlaine,
    alt: "Finished shot from The Seam on the fabric plain",
    fromTag: "Storyboard",
    toTag: "Short film",
  },
  anime: {
    category: "formats",
    src: IMG.lgLanterne,
    alt: "Lantern in the animated series Lost Garden",
    fromTag: "World",
    toTag: "Anime",
  },
  webtoon: {
    category: "formats",
    src: IMG.webtoonPlanAnime,
    alt: "Lucy as an anime shot in front of a burning plain",
    fromTag: "Panels",
    toTag: "Anime",
  },
  drama: {
    category: "formats",
    src: IMG.serieVerticale,
    alt: "Vertical frame from a short drama under a yellow umbrella",
    position: "center 28%",
    fromTag: "Story",
    toTag: "9:16 series",
  },
  character: {
    category: "prep",
    src: IMG.ficheStitcher,
    alt: "The Stitcher's reference sheet from multiple angles",
    position: "center 35%",
    fromTag: "Notes",
    toTag: "Sheet",
  },
  camera: {
    category: "craft",
    src: IMG.caseInsert,
    alt: "Insert shot of the Stitcher's hands with needle and red thread",
    fromTag: "Image",
    toTag: "Direction",
  },
  mcp: {
    category: "craft",
    src: IMG.mcpPlan,
    alt: "Shot generated from a pencil sketch through MCP",
    position: "center bottom",
    fromTag: "Sketch",
    toTag: "Shot list",
  },
  tool: {
    category: "craft",
    src: "/images/blog/higgsfield-avis-realisateur/hero.webp",
    alt: "Comparing shots to evaluate an AI video model",
    fromTag: "Demo",
    toTag: "Your verdict",
  },
};

export function ResourceHub({ locale }: { locale: ResourceLocale }) {
  const t = UI[locale];
  const metaMap = locale === "fr" ? META_FR : META_EN;

  const items: HubCardItem[] = resourcesFor(locale).map((r, i) => {
    const meta = metaMap[r.slug];
    if (!meta) {
      throw new Error(`Métadonnées visuelles manquantes pour la ressource : ${locale}/${r.slug}`);
    }
    return {
      slug: r.slug,
      index: String(i + 1).padStart(2, "0"),
      href: resourcePath(locale, r.slug),
      category: meta.category,
      label: r.label,
      title: r.title,
      titleGold: r.titleGold,
      outcome: r.to.title,
      lede: r.lede,
      stepsCount: r.visual?.steps.length ?? r.steps.length,
      fromTag: meta.fromTag,
      toTag: meta.toTag,
      image: {
        src: meta.src,
        alt: meta.alt,
        position: meta.position,
      },
      scriptPreview: r.slug === "storyboard" ? SEAM_SCRIPT : undefined,
    };
  });

  const ctaHref = locale === "fr" ? SW_START_FR : SW_START_EN;

  return (
    <>
      <PageHeader
        index="01"
        kicker={t.kicker}
        title={
          <>
            {t.titleBefore} <span className="or">{t.titleAccent}</span>
          </>
        }
        lede={t.lede}
        aside={
          <div className="flex flex-col items-start gap-2.5 lg:items-end">
            <LevelBadge locale={locale} />
            <p className="meta text-[11px] text-fog">{t.summary}</p>
          </div>
        }
      />

      <section className="py-10 sm:py-14">
        <div className="container-x">
          <ResourceHubGrid locale={locale} items={items} />
        </div>
      </section>

      <section className="band grain relative overflow-hidden border-t border-line" aria-labelledby="hub-cta">
        <div className="container-x relative z-[4] pb-14 pt-20 text-center sm:pb-16 sm:pt-28">
          <p className="meta text-[color:var(--gold-label)]">{t.ctaKicker}</p>
          <h2 id="hub-cta" className="display display-md mx-auto mt-4 max-w-3xl text-cream">
            {t.ctaTitleBefore} <span className="or">{t.ctaTitleAccent}</span>
          </h2>
          <p className="lede mx-auto mt-5 max-w-xl">{t.ctaLede}</p>
          <div className="mt-8 flex justify-center">
            <Cta href={ctaHref} variant="primary" size="lg">
              {t.ctaButton}
            </Cta>
          </div>
        </div>
        <WorksStrip fadeFrom="var(--bg)" />
      </section>
    </>
  );
}
