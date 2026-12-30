import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/ui/PageHeader";
import { CGV_FR, LEGAL_ENTITY } from "@/lib/legal";
import { buildBreadcrumbList, buildPageMetadata } from "@/lib/metadata";
import { siteName } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Conditions générales de vente",
  description: `CGV de ${siteName} (BUSINESSDYNAMITE SAS) : produits numériques, prestations B2B, IA, outils tiers, rétractation, médiation et droit applicable.`,
  path: "/cgv",
  openGraph: {
    title: `CGV | ${siteName}`,
  },
});

function renderLinkedText(text: string) {
  const email = LEGAL_ENTITY.email;
  const medUrl = LEGAL_ENTITY.mediator.url;
  const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const parts = text.split(new RegExp(`(${esc(email)}|${esc(medUrl)})`, "g"));
  return parts.map((part, i) => {
    if (part === email) {
      return <a key={i} href={`mailto:${email}`}>{part}</a>;
    }
    if (part === medUrl) {
      return (
        <a key={i} href={medUrl} target="_blank" rel="noopener noreferrer">
          {part}
        </a>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

export default function CgvPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbList([
          { name: "Accueil", path: "/" },
          { name: "Conditions générales de vente", path: "/cgv" },
        ])}
      />
      <PageHeader
        kicker={`Version ${CGV_FR.version}`}
        size="lg"
        title={CGV_FR.title}
        aside={
          <p className="meta">
            Mise à jour · {CGV_FR.updated} ·{" "}
            <Link href="/en/terms" className="underline underline-offset-4 hover:text-cream">
              English version
            </Link>
          </p>
        }
      />
      <div className="container-x section-sm">
        <p className="max-w-3xl text-[15px] leading-relaxed text-fog">{CGV_FR.intro}</p>
        <dl className="mt-10 max-w-4xl">
          {CGV_FR.sections.map((s, idx) => (
            <div key={s.h} className="grid-12 gap-y-3 border-t border-line py-8 last:border-b">
              <dt className="col-span-12 lg:col-span-4">
                <p className="meta">
                  <span className="meta-strong tabular">{String(idx).padStart(2, "0")}</span>
                </p>
                <h2 className="h-item mt-2 text-cream">{s.h}</h2>
              </dt>
              <dd className="prose-cinema col-span-12 space-y-3 text-[15px] lg:col-span-7 lg:col-start-6">
                {s.p.map((item, i) =>
                  Array.isArray(item) ? (
                    <ul key={i} className="list-disc space-y-1.5 pl-5">
                      {item.map((li) => (
                        <li key={li}>{li}</li>
                      ))}
                    </ul>
                  ) : (
                    <p key={i}>{renderLinkedText(item)}</p>
                  ),
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  );
}
