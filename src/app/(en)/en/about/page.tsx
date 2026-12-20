import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/ui/PageHeader";
import { ArrowLink } from "@/components/ui/Cta";
import {
  ABOUT_OG_IMAGE,
  PERSON_ID,
  buildBreadcrumbList,
  buildGraphJsonLd,
  buildPageMetadata,
} from "@/lib/metadata";
import { baseUrl, person, socialLinks } from "@/lib/site";

const aboutDescription =
  "AI filmmaker, trainer and creative director. Frank Houbre helps creators produce believable, cinematic AI images, videos and films.";

export const metadata: Metadata = buildPageMetadata({
  title: "About Frank Houbre, AI filmmaker and trainer",
  titleAbsolute: "About Frank Houbre, AI filmmaker and trainer",
  description: aboutDescription,
  path: "/en/about",
  openGraph: {
    type: "profile",
    images: [
      {
        path: ABOUT_OG_IMAGE.path,
        width: ABOUT_OG_IMAGE.width,
        height: ABOUT_OG_IMAGE.height,
        alt: "Portrait of Frank Houbre",
      },
    ],
  },
  alternateLanguages: { en: "/en/about", fr: "/a-propos", "x-default": "/a-propos" },
});

// Même graphe que /a-propos : ProfilePage dont l'entité principale est le
// Person unique du site (@id partagé), plus le fil d'Ariane.
const jsonLd = buildGraphJsonLd(
  {
    "@type": "ProfilePage",
    "@id": `${baseUrl}/en/about#profile`,
    url: `${baseUrl}/en/about`,
    name: "About Frank Houbre",
    description: aboutDescription,
    inLanguage: "en-US",
    mainEntity: { "@id": PERSON_ID },
  },
  {
    "@type": "Person",
    "@id": PERSON_ID,
    name: person.name,
    url: baseUrl,
    jobTitle: "AI trainer, AI filmmaker and founder of ScreenWeaver",
    description:
      "Frank Houbre is a French AI filmmaker, trainer, and entrepreneur. After directing the award-winning 2025 animated pilot VOIDBORN, he founded ScreenWeaver (screenweaver.ai), used to write, storyboard, and produce Lost Garden, The Seam, and Ronces solo, alongside OUT OF FRAME.",
    image: `${baseUrl}${person.image}`,
    sameAs: [...person.sameAs],
  },
  {
    "@type": "SoftwareApplication",
    "@id": "https://screenweaver.ai/#software",
    name: "ScreenWeaver",
    url: "https://screenweaver.ai",
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Web",
    creator: { "@id": PERSON_ID },
    description:
      "AI filmmaking workspace connecting screenwriting, storyboarding, and visual production, founded by Frank Houbre and used to produce Lost Garden, The Seam, and Ronces solo.",
  },
  buildBreadcrumbList([
    { name: "Home", path: "/en" },
    { name: "About", path: "/en/about" },
  ]),
);

export default function EnAboutPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHeader
        index="03"
        kicker="About"
        title={person.name}
        lede="AI trainer, AI filmmaker and image & video creator."
        aside={
          <ul className="meta space-y-1 lg:text-right">
            <li>France · Paris / Strasbourg</li>
            <li>FR / EN</li>
            <li>Since 2014</li>
          </ul>
        }
      />
      <div className="container-x section-sm">
        <div className="grid-12 gap-y-12">
          <div className="col-span-12 sm:col-span-5 lg:col-span-4">
            <div className="frame frame-grain frame-marks relative aspect-[4/5]">
              <Image
                src={person.image}
                alt={`Portrait of ${person.name}`}
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                priority
              />
            </div>
            <p className="meta mt-3">Fig. 01 · Portrait</p>
          </div>
          <div className="prose-cinema col-span-12 sm:col-span-7 lg:col-span-6 lg:col-start-6">
            <p>
              I write on this site to share concrete workflows around generative
              AI: prompts structured like a photo or video brief, art direction,
              the mistakes that produce a plastic look, and how to keep visual
              consistency across multiple shots.
            </p>
            <p>
              My goal is to help creators produce more believable AI images,
              videos and films, using a real language of filmmaking: light,
              framing, motion, editing and visual continuity. I reject generic,
              plastic, Midjourney-style output, and I teach from the trenches.
            </p>
            <p>
              After directing the 2025 animated pilot <em>VOIDBORN</em> (winner
              of 10 international awards including three at the 2025 Chroma
              Awards), I built{" "}
              <a
                href="https://screenweaver.ai"
                target="_blank"
                rel="noopener noreferrer"
              >
                ScreenWeaver
              </a>{" "}
              to connect screenwriting, storyboarding, and visual AI production
              in one workspace. I used it to produce{" "}
              <a
                href="https://www.lostgarden.world"
                target="_blank"
                rel="noopener noreferrer"
              >
                Lost Garden
              </a>
              , <em>The Seam</em>, and <em>Ronces</em> solo. Full credits and
              database links are listed in the{" "}
              <Link href="/presse">press kit</Link>.
            </p>
            <p>
              New here? Start with{" "}
              <Link href="/en/blog">the blog</Link>, or read the French version of
              this site for the full library of articles.
            </p>
            <div className="not-prose mt-10 border-t border-line pt-6">
              <p className="meta">Elsewhere</p>
              <ul className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                {socialLinks.map((item) => (
                  <li key={item.href}>
                    <ArrowLink href={item.href} className="text-fog hover:text-cream">
                      {item.label}
                    </ArrowLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
