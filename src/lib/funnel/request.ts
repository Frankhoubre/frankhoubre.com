import type { NextRequest } from "next/server";
import { detectAiEngine } from "@/lib/ai-traffic";

const BOT_UA =
  /bot|crawl|spider|slurp|headless|lighthouse|pagespeed|inspectiontool|google-read-aloud|mediapartners|iframely|preview|facebookexternalhit|embedly|quora|pinterest|vkshare|whatsapp|telegram|curl|wget|python-requests|httpclient/i;

export function looksLikeBot(userAgent: string | null): boolean {
  if (!userAgent) return true;
  return BOT_UA.test(userAgent);
}

export function clientIp(req: NextRequest): string {
  const vercelFwd = req.headers.get("x-vercel-forwarded-for");
  if (vercelFwd) return vercelFwd.split(",")[0].trim();
  const realIp = req.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return "0.0.0.0";
}

const DISPOSABLE_EMAIL_DOMAINS = new Set([
  "9k3r.com",
  "tanpony.com",
  "ripelane.com",
  "guerrillamail.com",
  "guerrillamail.org",
  "guerrillamail.net",
  "guerrillamail.biz",
  "guerrillamail.de",
  "guerrillamail.info",
  "guerrillamailblock.com",
  "grr.la",
  "pokemail.net",
  "spam4.me",
  "sharklasers.com",
  "mailinator.com",
  "mailinator.net",
  "mailinator2.com",
  "yopmail.com",
  "yopmail.fr",
  "yopmail.net",
  "10minutemail.com",
  "10minutemail.net",
  "10minutemail.org",
  "trashmail.com",
  "trashmail.me",
  "trashmail.net",
  "trashmail.org",
  "trashmail.io",
  "trashmail.at",
  "tempmail.com",
  "tempmail.net",
  "tempmail.org",
  "temp-mail.org",
  "temp-mail.io",
  "tempail.com",
  "throwaway.email",
  "throwawaymail.com",
  "getnada.com",
  "nada.email",
  "dispostable.com",
  "maildrop.cc",
  "mailnesia.com",
  "mohmal.com",
  "fakeinbox.com",
  "emailondeck.com",
  "mintemail.com",
  "mytemp.email",
  "mailcatch.com",
  "spamgourmet.com",
  "burnermail.io",
  "inboxbear.com",
  "crazymailing.com",
  "jetable.org",
  "courrieltemporaire.com",
  "ephemail.net",
  "binkmail.com",
  "spambox.us",
  "generator.email",
  "harakirimail.com",
  "mailnull.com",
  "meltmail.com",
  "spambog.com",
  "spambog.de",
  "spambog.ru",
  "wegwerfmail.de",
  "wegwerfmail.net",
  "wegwerfmail.org",
  "mailtemp.info",
  "tmpmail.org",
  "tmpmail.net",
  "internxt.com",
  "moakt.com",
  "moakt.ws",
  "emailfake.com",
  "dropmail.me",
]);

const DISPOSABLE_EMAIL_PATTERNS = [
  /^guerrillamail\./,
  /^yopmail\./,
  /^10minutemail\./,
  /^trashmail\./,
  /^tempmail\./,
  /^temp-mail\./,
  /\.invalid$/,
  /\.example$/,
  /\.test$/,
  /\.localhost$/,
];

export function isDisposableEmail(email: string): boolean {
  const at = email.lastIndexOf("@");
  if (at === -1) return true;
  const domain = email.slice(at + 1).trim().toLowerCase().replace(/\.$/, "");
  if (!domain || !domain.includes(".")) return true;
  if (DISPOSABLE_EMAIL_DOMAINS.has(domain)) return true;
  if (DISPOSABLE_EMAIL_PATTERNS.some((re) => re.test(domain))) return true;
  for (const blocked of DISPOSABLE_EMAIL_DOMAINS) {
    if (domain.endsWith(`.${blocked}`)) return true;
  }
  return false;
}

/**
 * Vérifie que l'en-tête Origin (s'il est présent) correspond à l'origine
 * attendue pour protéger les actions admin POST contre le CSRF.
 */
export function isAllowedAdminOrigin(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true;
  let parsed: string;
  try {
    parsed = new URL(origin).origin;
  } catch {
    return false;
  }
  const allowed = new Set<string>([
    req.nextUrl.origin,
    "https://frankhoubre.com",
    "https://www.frankhoubre.com",
  ]);
  return allowed.has(parsed);
}

export async function verifyTurnstileToken(
  token: string | undefined,
  remoteIp: string,
): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;
  try {
    const form = new URLSearchParams({ secret, response: token, remoteip: remoteIp });
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: form,
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return false;
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}

/**
 * Source d'acquisition lisible pour le tableau de bord : assistant IA
 * (ia:chatgpt, ia:perplexity...) en priorité, puis utm_source, puis le
 * domaine du referrer, sinon « direct ».
 */
export function resolveSource(input: {
  utmSource?: string | null;
  referrer?: string | null;
  ownHost?: string;
}): string {
  // Les assistants IA passent avant tout : ChatGPT ajoute utm_source=chatgpt.com,
  // les autres se reconnaissent au referrer.
  const ai = detectAiEngine({ referrer: input.referrer, utmSource: input.utmSource });
  if (ai) return `ia:${ai}`;
  const utm = input.utmSource?.trim().toLowerCase();
  if (utm) return utm.slice(0, 40);
  const ref = input.referrer?.trim();
  if (ref) {
    try {
      const host = new URL(ref).hostname.replace(/^www\./, "");
      if (host && host !== input.ownHost) return host.slice(0, 60);
      if (host === input.ownHost) return "site";
    } catch {
      /* referrer illisible */
    }
  }
  return "direct";
}

export function cleanShort(value: unknown, max = 80): string | undefined {
  if (typeof value !== "string") return undefined;
  const v = value.trim();
  return v ? v.slice(0, max) : undefined;
}
