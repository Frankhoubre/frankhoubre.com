"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  CONSENT_COOKIE,
  CONSENT_MAX_AGE,
  CONSENT_OPEN_EVENT,
  GA4_MEASUREMENT_ID,
  GOOGLE_TAG_ID,
  META_PIXEL_ID,
  isUntrackedPath,
} from "@/lib/tracking";

type Choice = "granted" | "denied" | null;
const CHANGE_EVENT = "ff:consent-change";
const subscribe = (cb: () => void) => {
  window.addEventListener(CHANGE_EVENT, cb);
  return () => window.removeEventListener(CHANGE_EVENT, cb);
};

type W = Window & {
  fbq?: ((...args: unknown[]) => void) & { callMethod?: unknown; queue?: unknown[]; loaded?: boolean; version?: string; push?: unknown };
  _fbq?: unknown;
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

function readChoice(): Choice {
  const m = document.cookie.match(new RegExp(`(?:^|; )${CONSENT_COOKIE}=(granted|denied)`));
  return (m?.[1] as Choice) ?? null;
}

function writeChoice(choice: Exclude<Choice, null>) {
  const secure = location.protocol === "https:" ? "; Secure" : "";
  const host = location.hostname.toLowerCase();
  const domain =
    host === "frankhoubre.com" || host.endsWith(".frankhoubre.com")
      ? "; Domain=.frankhoubre.com"
      : "";
  document.cookie = `${CONSENT_COOKIE}=${choice}; Max-Age=${CONSENT_MAX_AGE}; Path=/; SameSite=Lax${secure}${domain}`;
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function clearTrackerCookies() {
  const host = location.hostname;
  const domains = ["", host, `.${host}`, `.${host.split(".").slice(-2).join(".")}`];
  for (const c of document.cookie.split("; ")) {
    const name = c.split("=")[0];
    if (/^(_fbp|_fbc|_gcl_\w+|_ga\w*|_gid)$/.test(name)) {
      for (const d of domains) {
        document.cookie = `${name}=; Max-Age=0; Path=/${d ? `; Domain=${d}` : ""}`;
      }
    }
  }
}

function loadScript(src: string) {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

function startTrackers() {
  const w = window as W;
  if (META_PIXEL_ID && !w.fbq) {
    const fbq = function (...args: unknown[]) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const f = fbq as any;
      if (f.callMethod) f.callMethod(...args);
      else f.queue.push(args);
    } as W["fbq"] & object;
    Object.assign(fbq, { push: fbq, loaded: true, version: "2.0", queue: [] });
    w.fbq = fbq;
    w._fbq = fbq;
    loadScript("https://connect.facebook.net/en_US/fbevents.js");
    w.fbq!("set", "autoConfig", false, META_PIXEL_ID);
    w.fbq!("init", META_PIXEL_ID);
  }

  const primaryGoogleId = GA4_MEASUREMENT_ID || GOOGLE_TAG_ID;
  if (primaryGoogleId && !w.gtag) {
    w.dataLayer = w.dataLayer ?? [];
    w.gtag = function () {
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer!.push(arguments);
    };
    w.gtag("consent", "default", {
      ad_storage: "granted",
      ad_user_data: "granted",
      ad_personalization: "granted",
      analytics_storage: "granted",
    });
    w.gtag("js", new Date());
    w.gtag("set", { allow_enhanced_conversions: false });
    if (GA4_MEASUREMENT_ID) {
      w.gtag("config", GA4_MEASUREMENT_ID, {
        send_page_view: false,
        allow_enhanced_conversions: false,
        cookie_domain: "auto",
      });
    }
    if (GOOGLE_TAG_ID) {
      w.gtag("config", GOOGLE_TAG_ID, {
        send_page_view: false,
        allow_enhanced_conversions: false,
      });
    }
    loadScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(primaryGoogleId)}`);
  }
}

function trackPageView() {
  const w = window as W;
  w.fbq?.("track", "PageView");
  const googleIds = [GA4_MEASUREMENT_ID, GOOGLE_TAG_ID].filter(Boolean);
  for (const id of googleIds) {
    w.gtag?.("event", "page_view", {
      send_to: id,
      page_location: location.origin + location.pathname,
      page_title: document.title,
    });
  }
}

export function ConsentBanner({ locale = "fr" }: { locale?: "fr" | "en" }) {
  const isEn = locale === "en";
  const pathname = usePathname();
  const choice = useSyncExternalStore<Choice | "unknown">(subscribe, readChoice, () => "unknown");
  const [reopened, setReopened] = useState(false);
  const started = useRef(false);

  useEffect(() => {
    const reopen = () => setReopened(true);
    window.addEventListener(CONSENT_OPEN_EVENT, reopen);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, reopen);
  }, []);

  useEffect(() => {
    if (choice !== "granted" || isUntrackedPath(pathname)) return;
    if (!started.current) {
      startTrackers();
      started.current = true;
    }
    trackPageView();
  }, [choice, pathname]);

  const decide = (c: Exclude<Choice, null>) => {
    const had = readChoice();
    writeChoice(c);
    setReopened(false);
    if (c === "denied") {
      clearTrackerCookies();
      if (had === "granted") location.reload();
    }
  };

  if (choice === "unknown" || (choice !== null && !reopened)) return null;
  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label={isEn ? "Analytics cookies" : "Cookies de mesure"}
      className="fixed inset-x-3 bottom-3 z-50 rounded-2xl bg-white/95 p-3.5 text-[#1d1d1f] shadow-xl ring-1 ring-black/10 backdrop-blur-2xl sm:inset-x-auto sm:bottom-5 sm:right-5 sm:max-w-[22.5rem] sm:p-4"
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-[13px] font-semibold text-[#1d1d1f]">Cookies</p>
        <Link
          href={isEn ? "/en/privacy" : "/politique-confidentialite"}
          className="text-[12px] text-[#6e6e73] underline decoration-black/25 underline-offset-2 hover:text-[#1d1d1f]"
        >
          {isEn ? "Learn more" : "En savoir plus"}
        </Link>
      </div>
      <p className="mt-1 text-[12px] leading-snug text-[#6e6e73]">
        {isEn
          ? "Optional audience analytics (Meta / Google). Declining does not affect your browsing."
          : "Mesure d'audience optionnelle (Meta / Google). Refuser ne change rien à votre navigation."}
      </p>
      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          onClick={() => decide("denied")}
          className="flex-1 cursor-pointer rounded-full bg-[#f5f5f7] px-3.5 py-2 text-[12.5px] font-semibold text-[#1d1d1f] transition hover:bg-[#e8e8ed]"
        >
          {isEn ? "Decline" : "Refuser"}
        </button>
        <button
          type="button"
          onClick={() => decide("granted")}
          className="flex-1 cursor-pointer rounded-full bg-[#0a48c8] px-3.5 py-2 text-[12.5px] font-semibold text-white transition hover:bg-[#0839a0]"
        >
          {isEn ? "Accept" : "Accepter"}
        </button>
      </div>
    </div>
  );
}

export function ManageCookies({ className = "", locale = "fr" }: { className?: string; locale?: "fr" | "en" }) {
  return (
    <button
      type="button"
      className={`cursor-pointer ${className}`}
      onClick={() => window.dispatchEvent(new Event(CONSENT_OPEN_EVENT))}
    >
      {locale === "en" ? "Cookie preferences" : "Gérer les cookies"}
    </button>
  );
}
