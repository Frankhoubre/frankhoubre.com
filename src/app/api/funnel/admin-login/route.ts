import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_COOKIE } from "@/lib/funnel/admin";
import { FUNNEL_PATHS } from "@/lib/funnel/config";
import { clientIp, isAllowedAdminOrigin } from "@/lib/funnel/request";
import { adminCookieValue, isAdminTokenValid } from "@/lib/funnel/security";
import { getFunnelStore } from "@/lib/funnel/store";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  if (!isAllowedAdminOrigin(req)) {
    return NextResponse.json({ error: "forbidden_origin" }, { status: 403 });
  }
  // Sentry FRANKHOUBRE-7 (1er janvier 2027) : un robot a posté ici un corps
  // qui n'était pas un formulaire, req.formData() levait une TypeError et la
  // route répondait 500. Un corps illisible est une requête invalide : 415.
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ error: "unsupported_media_type" }, { status: 415 });
  }
  const target = new URL(FUNNEL_PATHS.admin, req.nextUrl.origin);

  if (String(form.get("action") ?? "") === "logout") {
    const res = NextResponse.redirect(target, 303);
    res.cookies.set(ADMIN_COOKIE, "", { path: "/", maxAge: 0 });
    return res;
  }

  const token = String(form.get("token") ?? "");

  const ip = clientIp(req);
  const attempts = await getFunnelStore().bump(`admin:${ip}`, 15 * 60);
  if (attempts > 10) {
    target.searchParams.set("erreur", "trop-de-tentatives");
    return NextResponse.redirect(target, 303);
  }

  const cookieValue = adminCookieValue();
  if (!cookieValue || !isAdminTokenValid(token)) {
    target.searchParams.set("erreur", cookieValue ? "jeton" : "non-configure");
    return NextResponse.redirect(target, 303);
  }

  const res = NextResponse.redirect(target, 303);
  res.cookies.set(ADMIN_COOKIE, cookieValue, {
    path: "/",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 30,
  });
  return res;
}
