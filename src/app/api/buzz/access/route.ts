import { NextResponse, type NextRequest } from "next/server";
import { BUZZ_ACCESS_COOKIE, BUZZ_PATHS } from "@/lib/buzz/config";
import { fulfilBuzzSession } from "@/lib/buzz/fulfil";
import { isSessionPaid, retrieveCheckoutSession } from "@/lib/buzz/stripe";
import { clientIp } from "@/lib/funnel/request";
import { makeBuzzAccessToken } from "@/lib/funnel/security";
import { getFunnelStore } from "@/lib/funnel/store";
import { baseUrl } from "@/lib/site";

export const runtime = "nodejs";

const SESSION_ID_RE = /^cs_(live|test)_[a-zA-Z0-9]+$/;

/**
 * Retour de Stripe après paiement (success_url). Vérifie la session chez
 * Stripe, livre si le webhook n'est pas encore passé, pose le cookie d'accès
 * et ouvre la page de la méthode sans exposer le jeton dans l'URL.
 */
export async function GET(req: NextRequest) {
  const origin = process.env.VERCEL_ENV === "preview" ? req.nextUrl.origin : baseUrl;
  const sessionId = req.nextUrl.searchParams.get("session_id");
  const sales = new URL(BUZZ_PATHS.sales, origin);
  if (!sessionId || !SESSION_ID_RE.test(sessionId)) {
    return NextResponse.redirect(sales, 303);
  }

  const ip = clientIp(req);
  const hits = await getFunnelStore().bump(`buzz-access:${ip}`, 15 * 60);
  if (hits > 20) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  const session = await retrieveCheckoutSession(sessionId);
  if (!session || !isSessionPaid(session)) {
    sales.searchParams.set("checkout", "unpaid");
    return NextResponse.redirect(sales, 303);
  }

  const { purchase, fresh } = await fulfilBuzzSession(session);
  const token = makeBuzzAccessToken(purchase.email);
  const target = new URL(BUZZ_PATHS.access, origin);
  target.searchParams.set("welcome", fresh ? "1" : "back");

  const res = NextResponse.redirect(target, 303);
  res.cookies.set(BUZZ_ACCESS_COOKIE, token, {
    path: BUZZ_PATHS.access,
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 365,
  });
  return res;
}
