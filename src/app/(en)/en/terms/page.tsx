import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/ui/PageHeader";
import { CGV_EN, LEGAL_ENTITY } from "@/lib/legal";
import { buildBreadcrumbList, buildPageMetadata } from "@/lib/metadata";
import { siteName } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Sale",
  description: `${siteName} (BUSINESSDYNAMITE SAS) Terms of Sale: digital products, B2B consulting, AI limitations, third-party tools, refunds, mediation, and law.`,
  path: "/en/terms",
  openGraph: {
    title: `Terms of Sale | ${siteName}`,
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

export default function EnTermsPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbList([
          { name: "Home", path: "/en" },
          { name: "Terms of Sale", path: "/en/terms" },
        ])}
      />
      <PageHeader
        kicker={`Version ${CGV_EN.version}`}
        size="lg"
        title={CGV_EN.title}
        aside={
          <p className="meta">
            Updated · {CGV_EN.updated} ·{" "}
            <Link href="/cgv" className="underline underline-offset-4 hover:text-cream">
              Version française
            </Link>
          </p>
        }
      />
      <div className="container-x section-sm">
        <p className="max-w-3xl text-[15px] leading-relaxed text-fog">{CGV_EN.intro}</p>
        <dl className="mt-10 max-w-4xl">
          {CGV_EN.sections.map((s, idx) => (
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
