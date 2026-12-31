import Link from "next/link";
import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { HomeHero } from "@/components/home/HomeHero";
import { TrustLogosStrip } from "@/components/home/TrustLogosStrip";
import { RealisationsSection } from "@/components/home/RealisationsSection";
import { RevealObserver } from "@/components/motion/RevealObserver";
import { HomeLatestPostGrid } from "@/components/HomeLatestPostGrid";
import { Plus } from "@/components/FaqSection";
import { Cta } from "@/components/ui/Cta";
import { QuoteBlock } from "@/components/ui/QuoteBlock";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TechnicalDiagram } from "@/components/ui/TechnicalDiagram";
import { getAllEnPosts } from "@/lib/blog-en";
import { homeHeroImages } from "@/lib/home-hero";
import { HERO_AWARDS, REALISATIONS } from "@/lib/showcase";
import {
  ORGANIZATION_ID,
  PERSON_ID,
  WEBSITE_ID,
  buildPageMetadata,
} from "@/lib/metadata";
import { outilPages } from "@/lib/outils-metadata";
import { baseUrl, person, siteName } from "@/lib/site";

export const revalidate = 86400;

const enTitle = `${siteName} | Free AI Filmmaking Community, Courses & Director`;
const enDescription =
  "Join Frank Houbre's free AI filmmaking community and courses. Real workflows to direct believable AI short films, images and videos.";

export const metadata: Metadata = buildPageMetadata({
  title: "Free AI filmmaking community, courses & cinematic workflows",
  titleAbsolute: enTitle,
  description: enDescription,
  path: "/en",
  keywords: [
    "free AI filmmaking course",
    "AI filmmaking community",
    "AI video course",
    "learn AI filmmaking",
    "AI short film",
    "Frank Houbre",
    "ScreenWeaver",
  ],
  openGraph: { type: "website", title: enTitle, description: enDescription },
  twitter: { title: enTitle, description: enDescription },
  alternateLanguages: { en: "/en", fr: "/", "x-default": "/" },
});

const enFaq = [
  {
    question: "Who is Frank Houbre?",
    answer:
      "Frank Houbre is a French AI trainer, AI filmmaker and entrepreneur. He founded the AI Studios training program, the ScreenWeaver writing tool and the Business Dynamite platform. His AI films Ronces and VOIDBORN won awards at international festivals such as the Seoul International AI Film Festival and the Chroma Awards.",
  },
  {
    question: "What will I find on this site?",
    answer:
      "Tutorials on AI image and video, honest tool analysis, art direction methods, image-to-video workflows and free tools. The French site carries the full library; the English blog mirrors a growing selection.",
  },
  {
    question: "How can I join the free AI filmmaking community and courses?",
    answer:
      "Join the English AI filmmaking community at courses.frankhoubre.com/about. It opened on December 31, 2026 and is free for the first 1,000 members. The first module is free too, and you get feedback on your shots.",
  },
  {
    question: "Who is this for?",
    answer:
      "Creators, freelancers, agencies, brands and anyone who wants believable AI images and videos with a real method instead of keyword soup.",
  },
] as const;

const approach = [
  {
    n: "01",
    title: "Cinematic prompting",
    body: "Write prompts like a photo or video brief: lens, light, framing and intention, not keyword soup.",
  },
  {
    n: "02",
    title: "Real workflows",
    body: "Step-by-step pipelines for image, video and sound that hold up across multiple shots.",
  },
  {
    n: "03",
    title: "Honest analysis",
    body: "What actually works in 2026 across the fast-moving AI image and video models, tested in the trenches.",
  },
] as const;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      name: siteName,
      url: baseUrl,
      inLanguage: ["fr-FR", "en-US"],
      publisher: { "@id": ORGANIZATION_ID },
    },
    {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: siteName,
      url: baseUrl,
      logo: {
        "@type": "ImageObject",
        url: `${baseUrl}/images/frank-houbre-about.webp`,
        width: 1024,
        height: 1024,
      },
      sameAs: [...person.sameAs],
      founder: { "@id": PERSON_ID },
    },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: person.name,
      url: baseUrl,
      jobTitle: "AI trainer, AI filmmaker and image & video creator",
      description:
        "Frank Houbre is an AI video and image trainer, AI filmmaker and entrepreneur sharing workflows to create believable AI images, videos and films.",
      image: `${baseUrl}${person.image}`,
      nationality: { "@type": "Country", name: "France" },
      knowsLanguage: ["fr", "en"],
      award: HERO_AWARDS.map((a) => `${a.festival} (${a.rank.en}, ${a.film})`),
      sameAs: [...person.sameAs],
    },
    {
      "@type": "WebPage",
      "@id": `${baseUrl}/en#webpage`,
      url: `${baseUrl}/en`,
      name: enTitle,
      description: enDescription,
      inLanguage: "en-US",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": PERSON_ID },
    },
    {
      "@type": "Course",
      "@id": `${baseUrl}/en#free-course`,
      name: "Free AI Filmmaking Community & Starter Courses",
      description:
        "Join the free English AI filmmaking community, learn cinematic workflows, and start directing consistent AI short films.",
      url: "https://courses.frankhoubre.com/about",
      inLanguage: "en",
      provider: { "@id": ORGANIZATION_ID },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        category: "Free",
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${baseUrl}/en#faq`,
      mainEntity: enFaq.map((entry) => ({
        "@type": "Question",
        name: entry.question,
        acceptedAnswer: { "@type": "Answer", text: entry.answer },
      })),
    },
    {
      "@type": "ItemList",
      "@id": `${baseUrl}/en#filmography`,
      name: "AI films directed by Frank Houbre",
      itemListElement: REALISATIONS.map((film, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "VideoObject",
          name: `${film.title} (${film.kind.en})`,
          description: film.text.en,
          embedUrl: film.embedUrl,
          contentUrl: film.watchHref,
          thumbnailUrl: film.poster.startsWith("http") ? film.poster : `${baseUrl}${film.poster}`,
          uploadDate: `${film.year}-01-01T00:00:00Z`,
          ...(film.isoDuration ? { duration: film.isoDuration } : {}),
          director: { "@id": PERSON_ID },
        },
      })),
    },
  ],
};

export default function EnHomePage() {
  const posts = getAllEnPosts();
  const latest = posts.slice(0, 6);
  const tools = Object.values(outilPages);

  return (
    <>
      <JsonLd data={jsonLd} />
      <RevealObserver />

      <HomeHero
        kicker="01 / AI filmmaker"
        name="Frank Houbre"
        roles="AI filmmaker, AI trainer and creative director."
        intro="I help creators, freelancers, agencies and brands make AI images, videos and films that look believable, with a real method for art direction and production."
        locale="en"
        primary={{
          label: "Join the free community",
          href: "https://courses.frankhoubre.com/about?utm_source=frankhoubre-en&utm_medium=hero",
          external: true,
        }}
        secondary={{ label: "Watch the films", href: "#projects" }}
        image={{ src: homeHeroImages.portrait.src, alt: "Frank Houbre, AI filmmaker, smiling in his control room, microphone in hand, reaching out to the camera" }}
      />

      <TrustLogosStrip locale="en" />

      {/* Studio Products & Training */}
      <section className="section border-b border-line" aria-labelledby="studio-offers-en">
        <div className="container-x">
          <p className="meta"><span className="meta-strong">01B</span> &nbsp;/&nbsp; Community &amp; training</p>
          <h2 id="studio-offers-en" className="h-section mt-4">
            learn AI filmmaking <span className="or">with real directors.</span>
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <article className="carte-noir flex flex-col border-[#0a48c8]/30 bg-[#f8faff] p-6 sm:p-7">
              <p className="meta meta-amber">Just launched, December 31</p>
              <h3 className="h-item mt-4 text-cream">AI Filmmaking Community</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-fog">
                Learn to make films, series and short dramas with AI. Make a one-minute film in the free first module, share your shots and get feedback. Free for the first 1,000 members.
              </p>
              <div className="mt-6">
                <a
                  href="https://courses.frankhoubre.com/about?utm_source=frankhoubre-en&utm_medium=home&utm_campaign=community"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary w-full justify-center"
                >
                  <span>Join for free</span>
                  <span aria-hidden>→</span>
                </a>
              </div>
            </article>
            <article className="carte-noir flex flex-col p-6 sm:p-7">
              <p className="meta meta-strong">Full course</p>
              <h3 className="h-item mt-4 text-cream">The MCP Drama Machine</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-fog">
                Make a vertical drama from the first idea to finished episodes, by talking to Claude.
              </p>
              <div className="mt-6 flex flex-col gap-2">
                <a
                  href="https://courses.frankhoubre.com/offers/mcp-drama-machine?utm_source=frankhoubre-en&utm_medium=home&utm_campaign=drama-machine"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn w-full justify-center"
                >
                  <span>See the course</span>
                  <span aria-hidden>→</span>
                </a>
                <a
                  href="https://courses.frankhoubre.com/catalog?utm_source=frankhoubre-en&utm_medium=home&utm_campaign=catalog"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-center text-xs font-medium text-[#424245] underline decoration-black/20 underline-offset-4 transition hover:text-[#0a48c8]"
                >
                  Browse full English catalog →
                </a>
              </div>
            </article>
            <article className="carte-noir flex flex-col p-6 sm:p-7">
              <p className="meta meta-strong">Studio tools</p>
              <h3 className="h-item mt-4 text-cream">Imaginode &amp; ScreenWeaver</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-fog">
                Compare top image and video models on one node canvas, or turn your screenplay into a shot-by-shot storyboard.
              </p>
              <div className="mt-6 flex flex-col gap-2">
                <a
                  href="https://imaginode.ai/go/bl-home-a/frankhoubre-en-home"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn w-full justify-center"
                >
                  <span>Try Imaginode</span>
                  <span aria-hidden>→</span>
                </a>
                <a
                  href="https://www.screenweaver.ai/go/bl-home-a/frankhoubre-en-home"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-center text-xs font-medium text-[#424245] underline decoration-black/20 underline-offset-4 transition hover:text-[#0a48c8]"
                >
                  Explore ScreenWeaver →
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 02 · The approach */}
      <section className="section" aria-labelledby="approach">
        <div className="container-x">
          <div className="grid-12 gap-y-12">
            <div className="col-span-12 lg:col-span-3">
              <p className="meta"><span className="meta-strong">02</span> &nbsp;/&nbsp; The approach</p>
            </div>
            <div className="col-span-12 lg:col-span-7">
              <h2 id="approach" className="h-section reveal">
                make AI images and videos <span className="or">that don&apos;t look like AI.</span>
              </h2>
              <p className="reveal mt-8 max-w-2xl text-[1.05rem] leading-relaxed text-fog" data-delay="0.1">
                I&apos;m Frank Houbre, an AI filmmaker and trainer. I share concrete workflows to
                direct AI like a real set: light, lens, framing, motion and continuity. The goal is
                simple, kill the plastic AI look and get believable, cinematic frames.
              </p>
            </div>
          </div>
          <div className="mt-14 grid gap-10 border-t border-line pt-10 md:grid-cols-3 md:gap-8">
            {approach.map((card, i) => (
              <article key={card.title} className="reveal" data-delay={(0.08 * i).toFixed(2)}>
                <p className="meta"><span className="meta-strong tabular">{card.n}</span></p>
                <h3 className="h-item mt-5 text-cream">{card.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-fog">{card.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 03 · Quote */}
      <section className="band band-navy grain border-t border-line" aria-labelledby="vision">
        <div className="container-x relative z-[4] section">
          <div className="grid-12 items-center gap-y-14">
            <div className="col-span-12 lg:col-span-7">
              <p className="meta"><span className="meta-strong">03</span> &nbsp;/&nbsp; Vision</p>
              <QuoteBlock className="reveal mt-8" cite="Frank Houbre" meta="AI filmmaker">
                <span id="vision">
                  A good result never comes from the prompt alone. It comes from the frame, the
                  light, the rhythm, and what you choose not to show.
                </span>
              </QuoteBlock>
            </div>
            <div className="col-span-8 col-start-3 text-stone/80 sm:col-span-6 sm:col-start-4 lg:col-span-3 lg:col-start-10">
              <TechnicalDiagram className="reveal mx-auto max-w-[280px]" labels={["Idea", "Image", "Film", "Edit"]} />
            </div>
          </div>
        </div>
      </section>

      {/* 04 · Tools and FAQ */}
      <section className="section border-t border-line" aria-labelledby="tools">
        <div className="container-x">
          <div className="grid-12 gap-y-14">
            <div className="col-span-12 lg:col-span-5">
              <p className="meta"><span className="meta-strong">04</span> &nbsp;/&nbsp; Free AI tools</p>
              <h2 id="tools" className="h-block mt-5 text-cream">tools to <span className="or">produce faster.</span></h2>
              <p className="mt-3 text-sm leading-relaxed text-fog">
                A cinematic prompt generator, a storyboard PDF builder, a production budget
                calculator and curated directories of free image and audio AI tools. The tool
                pages are in French, the tools themselves are self-explanatory.
              </p>
              <ul className="mt-8">
                {tools.map((tool, i) => (
                  <li key={tool.path} className="spec-row">
                    <Link href={tool.path} className="line-link tap text-[15px] text-cream" hrefLang="fr">
                      {tool.title}
                    </Link>
                    <span className="spec-label">0{i + 1} · Free</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-12 lg:col-span-6 lg:col-start-7">
              <p className="meta">FAQ</p>
              <h2 className="h-block mt-5 text-cream">quick <span className="or">answers.</span></h2>
              <div className="mt-8">
                {enFaq.map((entry, i) => (
                  <details key={entry.question} className="faq-item" open={i === 0}>
                    <summary>
                      <span className="flex gap-5">
                        <span className="meta tabular pt-1.5">0{i + 1}</span>
                        <span>{entry.question}</span>
                      </span>
                      <Plus />
                    </summary>
                    <p className="pl-[calc(2ch+1.25rem)] text-[15px] leading-relaxed text-fog">{entry.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05 · Filmography */}
      <RealisationsSection locale="en" id="projects" index="05" />

      {/* 06 · Journal */}
      <section className="section border-t border-line" aria-labelledby="latest">
        <div className="container-x">
          <SectionHeader
            index="06"
            kicker="Journal"
            id="latest"
            title={<>latest <span className="or">articles.</span></>}
            lede="Tutorials, workflows and honest tool analysis for AI filmmaking, image and video."
            aside={<Cta href="/en/blog" size="sm">All articles</Cta>}
          />
          {latest.length > 0 ? (
            <div className="mt-14">
              <HomeLatestPostGrid posts={latest} basePath="/en/blog" locale="en" />
            </div>
          ) : null}
          <p className="mt-12 border-t border-line pt-6 text-sm text-fog">
            Want the full library? The{" "}
            <Link href="/blog" className="link" hrefLang="fr">
              French blog
            </Link>{" "}
            has every article, and the{" "}
            <Link href="/en/about" className="link">
              about page
            </Link>{" "}
            tells the story.
          </p>
        </div>
      </section>
    </>
  );
}
