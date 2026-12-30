import Link from "next/link";
import { getCategoryLabel } from "@/lib/site";

type Props = {
  category: string;
  locale?: "fr" | "en";
  href?: string;
  className?: string;
  /** Sans cadre : simple libellé (dans une ligne de métadonnées). */
  plain?: boolean;
};

export function Badge({ category, locale = "fr", href, className = "", plain = false }: Props) {
  const label = getCategoryLabel(category, locale);
  const base = plain ? "meta meta-strong hover:text-cream" : "badge";

  if (href) {
    return (
      <Link href={href} className={`${base} ${className}`}>
        {label}
      </Link>
    );
  }
  return <span className={`${base} ${className}`}>{label}</span>;
}
