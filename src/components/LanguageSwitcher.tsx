"use client";

import { useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeFromPathname, localizedHref, type Locale } from "@/lib/i18n";

const ITEMS: { code: Locale; label: string }[] = [
  { code: "fr", label: "FR" },
  { code: "en", label: "EN" },
];

/**
 * Bascule de langue FR / EN : relie directement les pages et articles jumeaux
 * quand la version traduite existe.
 */
export function LanguageSwitcher({
  onNavigate,
  enBlogSlugs,
}: {
  onNavigate?: () => void;
  enBlogSlugs?: readonly string[];
}) {
  const pathname = usePathname();
  const current = localeFromPathname(pathname);
  const slugSet = useMemo(
    () => (enBlogSlugs ? new Set(enBlogSlugs) : undefined),
    [enBlogSlugs],
  );

  return (
    <div
      className="inline-flex items-center rounded-full bg-[#f5f5f7] p-0.5 ring-1 ring-black/[0.08]"
      role="group"
      aria-label={current === "fr" ? "Choisir la langue" : "Choose language"}
    >
      {ITEMS.map((item) => {
        const isActive = item.code === current;
        return isActive ? (
          <span
            key={item.code}
            className="rounded-full bg-white px-2.5 py-1 text-[12px] font-semibold leading-none text-[#1d1d1f] shadow-[0_1px_2px_rgb(0_0_0/0.08)]"
            aria-current="true"
          >
            {item.label}
          </span>
        ) : (
          <Link
            key={item.code}
            href={localizedHref(pathname, item.code, slugSet)}
            onClick={onNavigate}
            className="rounded-full px-2.5 py-1 text-[12px] font-medium leading-none text-[#6e6e73] transition-colors hover:text-[#1d1d1f]"
            hrefLang={item.code}
          >
            {item.label}
          </Link>
        );
      })}
    </div>
  );
}
