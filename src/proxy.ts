import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { detectAiCrawler } from "@/lib/ai-traffic";
import { OPTIN_AB, drawVariant, parseVariant } from "@/lib/funnel/ab";
import { FUNNEL_PATHS } from "@/lib/funnel/config";
import { looksLikeBot } from "@/lib/funnel/request";
import { cleanNonAsciiPath } from "@/lib/non-ascii-path";

/**
 * Test A/B de la page d'inscription : tirage à la première visite, gardé
 * 30 jours dans un cookie, version B servie sous l'URL de la page A. Les
 * robots voient toujours A. `?version=b` force une version (aperçu).
 */
function optInAbTest(request: NextRequest): NextResponse | null {
  if (!OPTIN_AB.active) return null;
  const { pathname, searchParams } = request.nextUrl;

  // La page B ne s'ouvre pas en direct : on repasse par l'URL publique.
  if (pathname === FUNNEL_PATHS.optinB) {
    const url = request.nextUrl.clone();
    url.pathname = FUNNEL_PATHS.optin;
    url.searchParams.set(OPTIN_AB.forceParam, "b");
    return NextResponse.redirect(url);
  }
  if (pathname !== FUNNEL_PATHS.optin) return null;

  const forced = parseVariant(searchParams.get(OPTIN_AB.forceParam));
  const ua = request.headers.get("user-agent");
  if (!forced && (looksLikeBot(ua) || detectAiCrawler(ua))) return null;

  const stored = parseVariant(request.cookies.get(OPTIN_AB.cookie)?.value);
  const variant = forced ?? stored ?? drawVariant();
  const response =
    variant === "b"
      ? NextResponse.rewrite(new URL(`${FUNNEL_PATHS.optinB}${request.nextUrl.search}`, request.url))
      : NextResponse.next();
  if (variant !== stored) {
    response.cookies.set({
      name: OPTIN_AB.cookie,
      value: variant,
      path: "/",
      maxAge: OPTIN_AB.maxAgeSeconds,
      sameSite: "lax",
      secure: request.nextUrl.protocol === "https:",
    });
  }
  return response;
}

/**
 * Redirige les chemins contenant des caractères non ASCII (FRANKHOUBRE-5) et
 * gère le test A/B de la page d'inscription. Le comptage par requête des
 * crawlers IA (ai_crawler) a été retiré pour éviter les écritures DB à chaque
 * passage de bot et limiter le coût Vercel.
 */
export function proxy(request: NextRequest) {
  // FRANKHOUBRE-5 (27 décembre 2026) : un caractère non ASCII dans l'URL fait
  // planter le rendu ISR (en-tête x-next-cache-tags), voir non-ascii-path.ts.
  const cleanPath = cleanNonAsciiPath(request.nextUrl.pathname);
  if (cleanPath !== null) {
    const url = request.nextUrl.clone();
    url.pathname = cleanPath;
    return NextResponse.redirect(url, 308);
  }
  return optInAbTest(request) ?? NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
