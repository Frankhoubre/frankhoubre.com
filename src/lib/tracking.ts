/**
 * Mesure analytique et publicitaire partagée avec formations.frankhoubre.com et courses.frankhoubre.com.
 * Chargée uniquement après acceptation via le bandeau de consentement (conforme CNIL).
 * Aucune donnée personnelle (email, nom) n'est envoyée.
 */
export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "776827824717151";
export const GA4_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "G-5SY6DFNDLS";
export const GOOGLE_TAG_ID = process.env.NEXT_PUBLIC_GOOGLE_TAG_ID ?? "AW-823058526";

export const CONSENT_COOKIE = "ff_consent";
/** Choix gardé 6 mois, comme le recommande la CNIL, puis redemandé. */
export const CONSENT_MAX_AGE = 60 * 60 * 24 * 182;
/** Événement navigateur qui rouvre le bandeau (lien « Gérer les cookies »). */
export const CONSENT_OPEN_EVENT = "ff:consent-open";

export function isUntrackedPath(pathname: string) {
  return ["/admin", "/api"].some((p) => pathname === p || pathname.startsWith(`${p}/`));
}
