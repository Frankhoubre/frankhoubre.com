// FRANKHOUBRE-5 (27 décembre 2026) : un robot a demandé
// /en/blog/parametrer-rythme-montage-ads-ia-15s-30s%EF%BC%89%E2%86%92, le slug
// d'un vrai article suivi de « ）→ » recopiés depuis un texte. Next.js rend ce
// slug inconnu à la demande (ISR) et met le chemin décodé dans l'en-tête
// x-next-cache-tags ; Node refuse un caractère hors Latin-1 dans un en-tête
// (TypeError: Invalid character in header content) et la page répond 500.
//
// Aucune URL du site ne contient de caractère non ASCII (slugs en kebab-case).
// Le proxy retire donc ces caractères et redirige vers le chemin nettoyé :
// l'article s'ouvre s'il existe, sinon le 404 normal du site s'affiche.
//
// Ce module reste sans dépendance pour être testé par `node --test`
// (scripts/non-ascii-path.test.mjs).

/**
 * Chemin nettoyé si `pathname` (tel que reçu, encodé en %XX) contient un
 * caractère non ASCII une fois décodé, sinon null (rien à faire).
 */
export function cleanNonAsciiPath(pathname: string): string | null {
  let decoded: string;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return null; // encodage % invalide : on laisse Next.js répondre
  }
  if (!/[^\x00-\x7F]/.test(decoded)) return null;
  const cleaned =
    decoded
      .replace(/[^\x00-\x7F]+/g, "")
      .replace(/\/{2,}/g, "/")
      .replace(/(.)\/+$/, "$1") || "/";
  return encodeURI(cleaned);
}
