/**
 * Données vérifiées partagées entre les pages d'accueil FR et EN.
 * Sources : FilmFreeway (relevé du 23 déc. 2026), Wikidata Q139094807
 * (articles presse vérifiés), /presse, /lib/ressources/links.ts et dossiers Vimeo des films.
 * Aucun prix, chiffre ou partenaire inventé.
 */

export type BiText = { fr: string; en: string };

export const HERO_AWARDS: readonly {
  festival: string;
  rank: BiText;
  film: string;
}[] = [
  { festival: "Chroma Awards", rank: { fr: "1re place", en: "1st place" }, film: "VOIDBORN" },
  { festival: "Seoul International AI Film Festival", rank: { fr: "Médaille d’argent", en: "Silver medal" }, film: "VOIDBORN" },
  { festival: "Australian AI Festival", rank: { fr: "Lauréat", en: "Winner" }, film: "VOIDBORN" },
  { festival: "Hollywood Indie Festival", rank: { fr: "Lauréat", en: "Winner" }, film: "VOIDBORN" },
  { festival: "Los Angeles Film Awards", rank: { fr: "Lauréat", en: "Winner" }, film: "VOIDBORN" },
  { festival: "Bangkok Movie Awards", rank: { fr: "Lauréat", en: "Winner" }, film: "VOIDBORN" },
  { festival: "Top Shorts", rank: { fr: "Lauréat", en: "Winner" }, film: "VOIDBORN" },
  { festival: "Red Movie Awards", rank: { fr: "Lauréat", en: "Winner" }, film: "VOIDBORN" },
  { festival: "Chroma Dreamina", rank: { fr: "2e place", en: "2nd place" }, film: "VOIDBORN" },
  { festival: "Shaike AI Film Festival", rank: { fr: "Top 3 animation", en: "Top 3 animation" }, film: "Lost Garden" },
  { festival: "AI London Film Festival", rank: { fr: "Finaliste", en: "Finalist" }, film: "Lost Garden" },
  { festival: "OMNI International AI Film Festival", rank: { fr: "Nommé", en: "Nominee" }, film: "Lost Garden" },
];

export type PartnerLogo = {
  id: string;
  name: string;
  subtitle?: BiText;
  href?: string;
};

export const SUPPORTED_BY_LOGOS: readonly PartnerLogo[] = [
  {
    id: "higgsfield",
    name: "Higgsfield Talent",
    subtitle: { fr: "Programme créateurs", en: "Creator program" },
    href: "https://higgsfield.ai/?fpr=frank70",
  },
  {
    id: "elevenlabs",
    name: "ElevenLabs",
    subtitle: { fr: "Voix & son IA", en: "AI Voice & Audio" },
    href: "https://try.elevenlabs.io/4zj8lv8ns556",
  },
  {
    id: "screenweaver",
    name: "ScreenWeaver",
    subtitle: { fr: "Studio fondé par Frank", en: "Founded by Frank" },
    href: "https://www.screenweaver.ai",
  },
  {
    id: "imaginode",
    name: "Imaginode",
    subtitle: { fr: "Canvas IA multi-modèles", en: "Multi-model AI canvas" },
    href: "https://imaginode.ai",
  },
  {
    id: "ai-studios",
    name: "AI Studios",
    subtitle: { fr: "Communauté & formations", en: "Community & courses" },
    href: "https://formations.frankhoubre.com",
  },
];

export const SEEN_ON_LOGOS: readonly PartnerLogo[] = [
  {
    id: "le-figaro",
    name: "Le Figaro",
    href: "https://www.lefigaro.fr/secteur/high-tech/2016/05/08/32001-20160508ARTFIG00085-le-concours-lepine-fait-la-part-belle-a-la-tech.php",
  },
  {
    id: "les-echos",
    name: "Les Échos",
    href: "https://www.lesechos.fr/2017/03/mymusicteacher-soriente-vers-la-coree-du-sud-155489",
  },
  {
    id: "france-bleu",
    name: "France Bleu",
    href: "https://www.radiofrance.fr/ici/podcasts/ils-font-bouger-la-lorraine/franck-houbre-et-antonin-kalk-de-my-music-teacher-3683170",
  },
  {
    id: "jde",
    name: "Le Journal des Entreprises",
    href: "https://www.lejournaldesentreprises.com/article/lorraine-my-music-teacher-leve-200000-eu-31321",
  },
  {
    id: "dna",
    name: "DNA",
    href: "https://www.dna.fr/edition-de-haguenau/2015/10/08/des-bancs-de-l-iut-au-concours-lepine",
  },
  {
    id: "republicain-lorrain",
    name: "Le Républicain Lorrain",
    href: "https://www.republicain-lorrain.fr/edition-de-sarrebourg-chateau-salins/2016/05/13/my-music-teacher-en-or-au-concours-lepine",
  },
  {
    id: "jds",
    name: "JDS",
    href: "https://www.jds.fr/strasbourg/actu/il-a-dessine-seul-chaque-personnage-a-la-main-et-cree-un-anime-dark-fantasy-de-17-minutes-grace-a-l-ia-depuis-strasbourg-1597120_A",
  },
  { id: "lepine", name: "Concours Lépine" },
  { id: "french-tech", name: "La French Tech Est" },
  { id: "01-summit", name: "0→1 Summit", href: "https://www.01summit.com/frank-houbre" },
  { id: "shaike", name: "Shaike", href: "https://shaike.ai/shaiker/frank-houbre/" },
  { id: "imdb", name: "IMDb", href: "https://www.imdb.com/name/nm17957426/" },
  { id: "tmdb", name: "TMDB", href: "https://www.themoviedb.org/person/5867078-frank-houbre" },
  { id: "filmfreeway", name: "FilmFreeway", href: "https://filmfreeway.com/FrankHOUBRE" },
  { id: "letterboxd", name: "Letterboxd", href: "https://letterboxd.com/film/ronces-2026/" },
  { id: "youtube", name: "YouTube", href: "https://www.youtube.com/@BusinessDynamite" },
];

export type FilmItem = {
  id: string;
  title: string;
  year: string;
  runtime?: string;
  isoDuration?: string;
  kind: BiText;
  badge: BiText;
  provider: "vimeo" | "youtube";
  videoId: string;
  poster: string;
  embedUrl: string;
  watchHref: string;
  watchLabel: BiText;
  extraLink?: { href: string; label: BiText };
  text: BiText;
  featured?: boolean;
};

export const REALISATIONS: readonly FilmItem[] = [
  {
    id: "voidborn",
    title: "VOIDBORN",
    year: "2025",
    runtime: "12 min 30 s",
    isoDuration: "PT12M30S",
    kind: { fr: "Pilote d’animé IA", en: "AI Anime Pilot" },
    badge: { fr: "10 prix internationaux", en: "10 international awards" },
    provider: "youtube",
    videoId: "TaoYARoU7Lc",
    poster: "https://i.ytimg.com/vi/TaoYARoU7Lc/maxresdefault.jpg",
    embedUrl: "https://www.youtube-nocookie.com/embed/TaoYARoU7Lc",
    watchHref: "https://youtu.be/TaoYARoU7Lc",
    watchLabel: { fr: "Voir sur YouTube", en: "Watch on YouTube" },
    extraLink: {
      href: "https://voidborn.fr/",
      label: { fr: "Site du film", en: "Film site" },
    },
    text: {
      fr: "Pilote de série animée de fiction primé à Séoul (SIAFF), aux Chroma Awards (1re place et 2e place Dreamina), à Hollywood et dans 6 autres festivals internationaux.",
      en: "Animated fiction pilot awarded in Seoul (SIAFF), Chroma Awards (1st place and 2nd place Dreamina), Hollywood, and 6 more international festivals.",
    },
    featured: true,
  },
  {
    id: "lost-garden-ep1",
    title: "Lost Garden · Épisode 1",
    year: "2026",
    runtime: "17 min",
    isoDuration: "PT17M",
    kind: { fr: "Série d’animation IA", en: "AI Animated Series" },
    badge: { fr: "Top 3 Shaike AI Festival", en: "Top 3 Shaike AI Festival" },
    provider: "youtube",
    videoId: "eZ_JlaLDJ-8",
    poster: "https://i.ytimg.com/vi/eZ_JlaLDJ-8/maxresdefault.jpg",
    embedUrl: "https://www.youtube-nocookie.com/embed/eZ_JlaLDJ-8",
    watchHref: "https://youtu.be/eZ_JlaLDJ-8",
    watchLabel: { fr: "Voir l’épisode 1", en: "Watch Episode 1" },
    extraLink: {
      href: "https://www.lostgarden.world",
      label: { fr: "Univers Lost Garden", en: "Lost Garden World" },
    },
    text: {
      fr: "Premier épisode de dark fantasy animée réalisé en solo avec ScreenWeaver. Finaliste à l’AI London Film Festival et nommé à l’OMNI International AI Film Festival.",
      en: "First episode of an original dark fantasy anime directed solo in ScreenWeaver. Finalist at AI London Film Festival and nominee at OMNI.",
    },
  },
  {
    id: "lost-garden-ep2",
    title: "Lost Garden · Épisode 2",
    year: "2026",
    runtime: "21 min",
    isoDuration: "PT21M",
    kind: { fr: "The King Beneath the Vault", en: "The King Beneath the Vault" },
    badge: { fr: "21 min · Produit en solo", en: "21 min · Solo production" },
    provider: "youtube",
    videoId: "z-YRrutXaFE",
    poster: "https://i.ytimg.com/vi/z-YRrutXaFE/maxresdefault.jpg",
    embedUrl: "https://www.youtube-nocookie.com/embed/z-YRrutXaFE",
    watchHref: "https://youtu.be/z-YRrutXaFE",
    watchLabel: { fr: "Voir l’épisode 2", en: "Watch Episode 2" },
    text: {
      fr: "Suite directe de Lost Garden en format long de 21 minutes, toujours produite en solo avec orchestration contextuelle et continuité de personnages.",
      en: "Direct 21-minute sequel in the Lost Garden series, built solo with contextual orchestration and character continuity across scenes.",
    },
  },
  {
    id: "out-of-frame",
    title: "OUT OF FRAME",
    year: "2026",
    kind: { fr: "Court-métrage sci-fi", en: "Sci-fi Short Film" },
    badge: { fr: "Vimeo · Expérience interactive", en: "Vimeo · Interactive" },
    provider: "vimeo",
    videoId: "1256186526",
    poster: "/out-of-frame/poster.jpg",
    embedUrl: "https://player.vimeo.com/video/1256186526",
    watchHref: "https://vimeo.com/1256186526",
    watchLabel: { fr: "Voir sur Vimeo", en: "Watch on Vimeo" },
    extraLink: {
      href: "/out-of-frame-ai-movie",
      label: { fr: "Vivre l’expérience", en: "Interactive page" },
    },
    text: {
      fr: "Adam est un personnage de jeu vidéo qui découvre soudain qu’il existe. Un court-métrage de science-fiction pensé avec sa propre expérience interactive.",
      en: "Adam is a video game character who realizes he exists. A sci-fi short film paired with its own interactive console experience.",
    },
  },
  {
    id: "the-seam",
    title: "The Seam",
    year: "2026",
    runtime: "5 min 14 s",
    isoDuration: "PT5M14S",
    kind: { fr: "Court-métrage d’animation", en: "Animated Short Film" },
    badge: { fr: "Higgsfield Talent · ScreenWeaver", en: "Higgsfield Talent · ScreenWeaver" },
    provider: "vimeo",
    videoId: "1242418559",
    poster: "/images/ressources/seam-plan-film.webp",
    embedUrl: "https://player.vimeo.com/video/1242418559",
    watchHref: "https://vimeo.com/1242418559",
    watchLabel: { fr: "Voir sur Vimeo", en: "Watch on Vimeo" },
    text: {
      fr: "Dans un monde entièrement fait de tissu, un couturier solitaire découvre une ouverture vers le ciel bleu. Réalisé intégralement dans ScreenWeaver.",
      en: "In a world crafted entirely from cloth, a solitary tailor discovers a tear opening onto a blue sky. Produced inside ScreenWeaver.",
    },
  },
  {
    id: "ronces",
    title: "Ronces",
    year: "2026",
    runtime: "2 min 27 s",
    isoDuration: "PT2M27S",
    kind: { fr: "Court-métrage dark fantasy", en: "Dark Fantasy Short" },
    badge: { fr: "Vimeo · ScreenWeaver", en: "Vimeo · ScreenWeaver" },
    provider: "vimeo",
    videoId: "1164434045",
    poster: "/images/ressources/ronces-plan-film.webp",
    embedUrl: "https://player.vimeo.com/video/1164434045",
    watchHref: "https://vimeo.com/1164434045",
    watchLabel: { fr: "Voir sur Vimeo", en: "Watch on Vimeo" },
    text: {
      fr: "Une reine envoie son chevalier chercher une rose gardée par une liche. Un court-métrage centré sur l’atmosphère, la lumière et la mise en scène.",
      en: "A queen sends her most beloved knight for a rose guarded by a lich. A short focused on mood, light, and staging.",
    },
  },
];
