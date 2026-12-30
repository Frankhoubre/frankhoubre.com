import { LOGO_STROKE, LOGO_VIEWBOX, LOGO_WORDS } from "./logo-paths";

/** Logo Frank Houbre : le nom seul, en Figtree fine. */
export function Brand({
  tone = "noir",
  className = "h-6",
}: {
  tone?: "noir" | "blanc";
  className?: string;
}) {
  const ink = tone === "blanc" ? "#fff" : "#1d1d1f";
  return (
    <svg
      viewBox={LOGO_VIEWBOX}
      role="img"
      aria-label="Frank Houbre"
      className={`w-auto shrink-0 ${className}`}
    >
      <path fill={ink} stroke={ink} strokeWidth={LOGO_STROKE} d={LOGO_WORDS} />
    </svg>
  );
}
