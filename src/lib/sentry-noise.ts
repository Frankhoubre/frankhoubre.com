// Bruit de navigateur que Sentry ne doit pas remonter : erreurs nées hors de
// nos bundles (extensions, scripts injectés). Branché dans ignoreErrors et
// beforeSend de src/instrumentation-client.ts.
//
// Ce module reste sans dépendance pour être testé par `node --test`
// (scripts/sentry-noise.test.mjs).

// Messages d'erreur à ignorer, tels que Sentry les compare (sous-chaîne).
// FRANKHOUBRE-1 (19 décembre 2026) : « Failed to connect to MetaMask »,
// levée par le script inpage.js de l'extension MetaMask, que le site
// n'utilise pas (aucun wallet, aucun domaine MetaMask dans la CSP).
export const SENTRY_IGNORE_ERRORS: (string | RegExp)[] = [
  /Failed to connect to MetaMask/i,
  /MetaMask extension not found/i,
];

// Fichiers injectés par des extensions : une pile qui ne passe que par eux
// ne vient pas de notre code.
const EXTENSION_FRAME =
  /^(chrome|moz|safari(-web)?)-extension:\/\/|^app:\/\/\/scripts\/inpage\.js$|\/inpage\.js$/i;

type Frame = { filename?: string };
type NoiseEvent = {
  exception?: {
    values?: { value?: string; stacktrace?: { frames?: Frame[] } }[];
  };
};

export function isBrowserNoise(event: NoiseEvent): boolean {
  const values = event.exception?.values ?? [];
  if (values.length === 0) return false;
  for (const v of values) {
    const message = v.value ?? "";
    if (SENTRY_IGNORE_ERRORS.some((p) => (typeof p === "string" ? message.includes(p) : p.test(message)))) {
      return true;
    }
  }
  const frames = values.flatMap((v) => v.stacktrace?.frames ?? []);
  return frames.length > 0 && frames.every((f) => EXTENSION_FRAME.test(f.filename ?? ""));
}
