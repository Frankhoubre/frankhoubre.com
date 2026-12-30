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
  // FRANKHOUBRE-3 (19 décembre 2026) : message de l'API chrome.runtime quand
  // une extension ferme son canal avant de répondre. Pile limitée à
  // app:///injectedScript.bundle.js, script injecté par une extension, le
  // site n'envoie aucun message à une extension.
  /A listener indicated an asynchronous response by returning true, but the message channel closed/i,
];

// Fichiers injectés par des extensions : une pile qui ne passe que par eux
// ne vient pas de notre code.
const EXTENSION_FRAME =
  /^(chrome|moz|safari(-web)?)-extension:\/\/|^app:\/\/\/scripts\/inpage\.js$|\/inpage\.js$|\/injectedScript\.bundle\.js$/i;

// FRANKHOUBRE-2 (19 décembre 2026) : une extension wallet rejette une promesse
// avec un objet (code 4900, « The provider is disconnected from all chains »)
// sans pile côté page. Sentry le range dans extra.__serialized__, dont la pile
// ne cite que chrome-extension://. On ne garde l'événement que si cette pile
// passe aussi par autre chose qu'une extension.
const EXTENSION_URL = /(chrome|moz|safari(-web)?)-extension:\/\//i;

// FRANKHOUBRE-4 (21 décembre 2026) : objet rejeté sans pile ({ code: -32603,
// data, message: « Attempting to use a disconnected port object » }). Ce
// message est celui de l'API chrome.runtime.Port quand une extension (ici un
// wallet, code JSON-RPC -32603) écrit sur un port déjà fermé ; le site
// n'ouvre aucun port vers une extension. Le message vit dans
// extra.__serialized__, pas dans exception.value, d'où ce second filtre.
const EXTENSION_REJECTION_MESSAGES: RegExp[] = [/Attempting to use a disconnected port object/i];

function isExtensionRejection(event: NoiseEvent): boolean {
  const message = event.extra?.__serialized__?.message;
  if (typeof message === "string" && EXTENSION_REJECTION_MESSAGES.some((p) => p.test(message))) return true;
  const stack = event.extra?.__serialized__?.stack;
  if (typeof stack !== "string" || !EXTENSION_URL.test(stack)) return false;
  const locations = stack.split("\n").filter((line) => /^\s*at\s/.test(line));
  return locations.length > 0 && locations.every((line) => EXTENSION_URL.test(line));
}

type Frame = { filename?: string };
type NoiseEvent = {
  exception?: {
    values?: { value?: string; stacktrace?: { frames?: Frame[] } }[];
  };
  extra?: { __serialized__?: { stack?: unknown; message?: unknown } };
};

export function isBrowserNoise(event: NoiseEvent): boolean {
  const values = event.exception?.values ?? [];
  if (values.length === 0) return false;
  if (isExtensionRejection(event)) return true;
  for (const v of values) {
    const message = v.value ?? "";
    if (SENTRY_IGNORE_ERRORS.some((p) => (typeof p === "string" ? message.includes(p) : p.test(message)))) {
      return true;
    }
  }
  const frames = values.flatMap((v) => v.stacktrace?.frames ?? []);
  return frames.length > 0 && frames.every((f) => EXTENSION_FRAME.test(f.filename ?? ""));
}

// FRANKHOUBRE-6 (30 décembre 2026) : « FUNNEL_SECRET (ou FUNNEL_ADMIN_TOKEN)
// manquant » sur POST /api/buzz/event, levé par un `next start` lancé sur un
// poste de travail (http://localhost:3101, serveur macbook-pro-de-frank) sans
// .env.local complet. NODE_ENV vaut alors "production", donc Sentry est actif
// et range l'événement en production alors que le site public n'est pas
// concerné. Sur Vercel l'URL de la requête porte toujours le vrai domaine :
// une requête vers localhost ne vient que d'une machine locale. Branché dans
// beforeSend de src/sentry.server.config.ts et src/sentry.edge.config.ts.
const LOCAL_HOST = /^(localhost|127(\.\d{1,3}){3}|0\.0\.0\.0|\[::1\]|[\w-]+\.local)$/i;

type LocalEvent = { request?: { url?: string } };

export function isLocalRequest(event: LocalEvent): boolean {
  const url = event.request?.url;
  if (typeof url !== "string" || url === "") return false;
  try {
    return LOCAL_HOST.test(new URL(url).hostname);
  } catch {
    return false;
  }
}
