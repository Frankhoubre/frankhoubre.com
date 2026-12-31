import { FUNNEL_PATHS } from "@/lib/funnel/config";

/** Page d'inscription à la formation gratuite (tunnel interne, ex-systeme.io). */
export const FORMATION_PROMO_URL = FUNNEL_PATHS.optin;

/**
 * Pages ressources FR (là où mènent les DM ManyChat d'Instagram) : depuis le
 * 17 déc. 2026, Frank n'y veut plus de demande d'email ni d'appel vers la
 * formation gratuite. Le pied de page y renvoie vers AI Studios sur Skool
 * (7 jours d'essai gratuits) et la fenêtre d'inscription ne s'y ouvre pas.
 */
export function isRessourcesPath(pathname: string | null): boolean {
  return pathname === "/ressources" || (pathname?.startsWith("/ressources/") ?? false);
}

/** Emplacements d'où part un lien vers la formation depuis le blog. */
export type FormationPlacement = "article-mid" | "article-end" | "listing" | "modal";

/**
 * Lien vers la page d'inscription. Volontairement SANS paramètre utm : un lien
 * interne garde l'URL canonique nue, pour que tout le maillage du blog pointe
 * sur une seule adresse (pas de variantes à explorer puis à canoniser).
 * `placement` reste dans la signature pour documenter l'emplacement et
 * permettre un suivi au clic plus tard, sans toucher aux URL.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars -- voir ci-dessus
export function formationHref(placement: FormationPlacement): string {
  return FORMATION_PROMO_URL;
}

type PromoCopy = {
  /** Encart au milieu de l'article. */
  mid: { label: string; kicker: string; title: string; text: string; button: string; note: string; caption: string };
  /** Bloc de fin d'article et bas des listes. */
  end: {
    kicker: string;
    title: string;
    titleAccent: string;
    text: string;
    days: readonly (readonly [string, string])[];
    button: string;
    note: string;
  };
};

/**
 * Textes des encarts « formation gratuite » du blog. Les faits (3 vidéos,
 * 24 min, le contenu des trois jours, Lost Garden) viennent de la page
 * d'inscription et de `src/lib/funnel/config.ts` : ne rien ajouter ici qui
 * n'y figure pas. La formation est en français, la version EN le dit.
 */
export const FORMATION_COPY: Record<"fr" | "en", PromoCopy> = {
  fr: {
    mid: {
      label: "Formation vidéo IA gratuite",
      kicker: "Méthode offerte · 3 vidéos · 24 min",
      title: "Le film que vous avez en tête peut enfin exister.",
      text: "Recevez gratuitement la méthode pour transformer une simple idée écrite en storyboard clair, puis en vidéo IA crédible. Séries, films ou publicités, dans tous les styles, même si vous débutez.",
      button: "Recevoir la méthode gratuite",
      note: "Accès immédiat · sans carte bancaire",
      caption: "Fig. · Extrait de film IA",
    },
    end: {
      kicker: "Formation gratuite · 3 vidéos · 24 min",
      title: "vous avez l'idée.",
      titleAccent: "voici la méthode pour en faire un film.",
      text: "Trois vidéos pour tenir votre idée en une phrase, valider chaque plan dans un storyboard, puis monter. C'est la méthode que j'utilise sur mes propres films, avec le vrai montage de Lost Garden.",
      days: [
        ["Jour 1", "La vision : votre idée en une phrase"],
        ["Jour 2", "Le storyboard : voir le film avant de générer"],
        ["Jour 3", "Le montage réel de Lost Garden"],
      ],
      button: "Recevoir les 3 vidéos",
      note: "Gratuit · accès immédiat · sans carte bancaire · désinscription en un clic",
    },
  },
  en: {
    mid: {
      label: "Free AI filmmaking community",
      kicker: "Free community & starter course · English",
      title: "Stop generating random clips. Learn to direct AI films.",
      text: "I just opened my English community, and it is free for the first 1,000 members. Make a one-minute film with me in the free first module, get feedback on your shots, and learn the workflow behind VOIDBORN and Lost Garden.",
      button: "Join the free community",
      note: "Free · instant access · no credit card",
      caption: "Fig. · AI film still",
    },
    end: {
      kicker: "Free AI filmmaking community · English",
      title: "you have the idea.",
      titleAccent: "join the community to build your first AI film.",
      text: "Connect with filmmakers, access the free starter lessons, and follow the step-by-step workflow to keep consistent characters, lighting and story across every shot.",
      days: [
        ["Community", "Peer feedback, shot breakdowns and weekly creator posts"],
        ["Free start", "The first module: make a one-minute film, step by step"],
        ["Next step", "The MCP Drama Machine, my full vertical drama course, when you are ready"],
      ],
      button: "Join for free",
      note: "Free English community · instant access · zero spam",
    },
  },
};

/** localStorage : date du dernier affichage (YYYY-MM-DD, fuseau local). */
export const FORMATION_PROMO_STORAGE_KEY = "fh-formation-promo-last-shown";

export function formationPromoTodayKey(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
