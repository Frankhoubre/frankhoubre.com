import { getAffiliateTool } from "@/lib/affiliate";

export type OfferAction = {
  id: "higgsfield" | "screenweaver";
  brand: string;
  label: string;
  pitch: string;
  disclosure: string;
  href: string;
  sponsored: boolean;
};

export type ContextualOffer = {
  mode: "higgsfield" | "screenweaver";
  slug: string;
  locale: "fr" | "en";
  kicker: string;
  title: string;
  popupTitle: string;
  popupIntro: string;
  primary: OfferAction;
  secondary?: OfferAction;
};

const HIGGSFIELD_FALLBACK = "https://higgsfield.ai/?fpr=frank70";

function safeGoSlug(slug: string): string {
  return slug.toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 80) || "article";
}

function screenWeaverUrl(slug: string, locale: "fr" | "en"): string {
  const dest = locale === "fr" ? "fr" : "home";
  return `https://www.screenweaver.ai/go/bl-${dest}-a/${safeGoSlug(slug)}`;
}

/**
 * Résout la recommandation contextuelle (Higgsfield et/ou ScreenWeaver) pour un article.
 * Retourne null si l'article ne concerne ni Higgsfield ni ScreenWeaver/storyboard/scénario.
 */
export function resolveContextualOffer({
  slug,
  content,
  locale,
}: {
  slug: string;
  content: string;
  locale: "fr" | "en";
}): ContextualOffer | null {
  const slugIsHiggsfield = /higgsfield/i.test(slug);
  const slugIsScreenWeaverTopic =
    /screenweaver|storyboard|scenario|scénario|alternatives-google-flow|alternatives-kling|alternatives-ltx/i.test(
      slug,
    );
  const slugIsComparison = /vs-|alternatives-|avis|pricing|prix|tarif|review|meilleurs-outils/i.test(slug);

  const hasHiggsfield =
    slugIsHiggsfield ||
    /aff:higgsfield|higgsfield\.ai|outil=["']higgsfield["']/i.test(content);
  const hasScreenWeaver =
    slugIsScreenWeaverTopic ||
    /screenweaver\.ai|CtaScreenWeaver|CtaScreenweaver|variant:\s*["']screenweaver["']/i.test(content);

  if (!hasHiggsfield && !hasScreenWeaver) return null;

  const hfUrl = getAffiliateTool("higgsfield")?.url ?? HIGGSFIELD_FALLBACK;
  const swUrl = screenWeaverUrl(slug, locale);

  const hfAction: OfferAction =
    locale === "fr"
      ? {
          id: "higgsfield",
          brand: "Higgsfield",
          label: "Tester Higgsfield",
          pitch: "Cinema Studio 4.0 · Seedance 2.6 · Kling 4.5",
          disclosure: "Lien affilié · sans surcoût",
          href: hfUrl,
          sponsored: true,
        }
      : {
          id: "higgsfield",
          brand: "Higgsfield",
          label: "Try Higgsfield",
          pitch: "Cinema Studio 4.0 · Seedance 2.6 · Kling 4.5",
          disclosure: "Affiliate link · no extra cost",
          href: hfUrl,
          sponsored: true,
        };

  const swAction: OfferAction =
    locale === "fr"
      ? {
          id: "screenweaver",
          brand: "ScreenWeaver",
          label: "ScreenWeaver (Gratuit)",
          pitch: "Film complet : scénario gratuit + storyboard lié",
          disclosure: "Cofondé par Frank",
          href: swUrl,
          sponsored: false,
        }
      : {
          id: "screenweaver",
          brand: "ScreenWeaver",
          label: "ScreenWeaver (Free)",
          pitch: "Full film: free script + linked storyboard",
          disclosure: "Co-founded by Frank",
          href: swUrl,
          sponsored: false,
        };

  const includeSwWithHf = hasScreenWeaver || slugIsComparison;

  if (slugIsHiggsfield || (!hasScreenWeaver && hasHiggsfield)) {
    return {
      mode: "higgsfield",
      slug,
      locale,
      kicker: locale === "fr" ? "Conseil de Frank" : "Frank's pick",
      title:
        locale === "fr"
          ? "Clips rapides ou film scénarisé ?"
          : "Fast clips or a full scripted film?",
      popupTitle:
        locale === "fr"
          ? "Quel outil lancer maintenant ?"
          : "Which tool should you start with?",
      popupIntro:
        locale === "fr"
          ? "Pour gagner du temps selon ton projet du moment :"
          : "Pick the right fit for the project you are building:",
      primary: hfAction,
      secondary: includeSwWithHf ? swAction : undefined,
    };
  }

  return {
    mode: "screenweaver",
    slug,
    locale,
    kicker: locale === "fr" ? "Conseil de Frank" : "Frank's pick",
    title:
      locale === "fr"
        ? "Construire ton film depuis le scénario"
        : "Build your film from the screenplay",
    popupTitle:
      locale === "fr"
        ? "Quel outil lancer maintenant ?"
        : "Which tool should you start with?",
    popupIntro:
      locale === "fr"
        ? "Pour structurer un film complet ou générer des clips vite :"
        : "Structure a full film or generate fast standalone clips:",
    primary: {
      ...swAction,
      label: locale === "fr" ? "Essayer ScreenWeaver" : "Try ScreenWeaver",
      pitch:
        locale === "fr"
          ? "Scénario gratuit à vie · Storyboard IA · Vidéo"
          : "Free screenplay forever · AI storyboard · Video",
    },
    secondary: hasHiggsfield ? hfAction : undefined,
  };
}
