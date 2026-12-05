import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LeadForm from "@/components/LeadForm";
import TaktestInlineCta from "@/components/TaktestInlineCta";
import TakkontrollInlineCta from "@/components/TakkontrollInlineCta";
import Tabell from "@/components/sektioner/Tabell";
import SectionHeader from "@/components/ui/SectionHeader";
import Pilbricka from "@/components/ui/Pilbricka";
import { ButtonLink } from "@/components/ui/Button";
import { Fragor } from "@/components/Byggblock";
import { artiklar, getArtikel } from "@/lib/blogg";

export async function generateStaticParams() {
  return artiklar.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const a = getArtikel(slug);
  if (!a) return {};
  const titel = a.seoTitel ?? `${a.titel} | Sands`;
  return {
    alternates: { canonical: `/blogg/${slug}` },
    title: titel,
    description: a.ingress,
    openGraph: {
      title: titel,
      description: a.ingress,
      type: "article",
      publishedTime: a.datum,
    },
  };
}

export default async function ArtikelPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const a = getArtikel(slug);
  if (!a) notFound();

  // Nyast först, annars visas alltid de äldsta inläggen som "Fler artiklar".
  const relaterade = [...artiklar]
    .filter((x) => x.slug !== a.slug)
    .sort((x, y) => y.datum.localeCompare(x.datum))
    .slice(0, 3);

  const blogPostingLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: a.titel,
    description: a.ingress,
    datePublished: a.datum,
    dateModified: a.datum,
    author: {
      "@type": "Organization",
      name: "Sands Entreprenad Stockholm AB",
      url: "https://www.sandsab.se",
    },
    publisher: {
      "@type": "Organization",
      name: "Sands Entreprenad Stockholm AB",
      url: "https://www.sandsab.se",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://www.sandsab.se/blogg/${a.slug}`,
    },
    ...(a.image ? { image: `https://www.sandsab.se${a.image}` } : {}),
  };

  // FAQPage speglar FAQ-sektionen 1:1 när artikeln har en (SEO.md §10).
  const faqLd = a.faq?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: a.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }
    : null;

  const datum = new Date(a.datum).toLocaleDateString("sv-SE", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const fet = (t: string) => t.replace(/\*\*([^*]+)\*\*/g, '<strong class="font-bold text-ink">$1</strong>');

  // Uppmaningen till takkontroll ska komma tidigt, efter andra stycket.
  // Artiklar som själva placerar en [[takkontroll]] behåller sin egen.
  const blocken = a.innehåll.split("\n\n");
  const arStycke = (b: string) => !/^(## |\[\[|!\[|\| |- )/.test(b);
  const egenUppmaning = blocken.some((b) => b.startsWith("[[takkontroll"));
  const stycken = blocken.map((b, i) => (arStycke(b) ? i : -1)).filter((i) => i >= 0);
  const uppmaningEfter = egenUppmaning || stycken.length < 3 ? -1 : stycken[1];

  return (
    <>
      <Header overHero />
      {/*
        Artikelmallen, omgjord dec 2026 (fas G). Mörk hero med artikelns
        bild, text i läsbredd, uppmaning efter andra stycket och formuläret
        som följer med i högerkanten (sist på mobil). Innehåll, schema och
        formId "blogg" är oförändrade.
      */}
      <main className="bg-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingLd) }}
        />
        {faqLd && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
          />
        )}

        {/* Hero. Bilden är sidans LCP och laddas direkt. */}
        <section className="pa-morkt relative overflow-hidden bg-navy-deep text-white">
          {a.image && (
            <>
              <div className="absolute inset-0 lg:left-auto lg:w-[68%]">
                <Image
                  src={a.image}
                  alt={a.imageAlt ?? a.titel}
                  fill
                  loading="eager"
                  fetchPriority="high"
                  sizes="(min-width: 1024px) 68vw, 100vw"
                  className="object-cover opacity-40 lg:opacity-100"
                />
              </div>
              <div
                className="absolute inset-0 lg:hidden"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(6,18,42,0.55) 0%, rgba(6,18,42,0.82) 40%, #06122a 90%)",
                }}
                aria-hidden="true"
              />
              <div
                className="absolute inset-0 hidden lg:block"
                style={{
                  background:
                    "linear-gradient(90deg, #06122a 0%, #06122a 32%, rgba(6,18,42,0.88) 46%, rgba(6,18,42,0.35) 68%, rgba(6,18,42,0.1) 86%), linear-gradient(180deg, rgba(6,18,42,0.6) 0%, rgba(6,18,42,0) 22%, rgba(6,18,42,0) 70%, rgba(6,18,42,0.75) 100%)",
                }}
                aria-hidden="true"
              />
            </>
          )}
          <div className="relative ram pt-24 lg:pt-36 pb-12 lg:pb-24">
            <nav aria-label="Brödsmulor" className="flex flex-wrap items-center gap-2 type-caption text-white/60 mb-6 lg:mb-8">
              <Link href="/" className="transition-colors hover:text-white">Hem</Link>
              <span aria-hidden="true">/</span>
              <Link href="/blogg" className="transition-colors hover:text-white">Blogg</Link>
              <span aria-hidden="true">/</span>
              <span className="text-white/85">{a.kategori}</span>
            </nav>

            <p className="type-eyebrow flex items-center gap-2.5 text-sand mb-5">
              <span className="h-px w-8 bg-sand" aria-hidden="true" />
              {a.kategori}
            </p>

            <h1 className="type-h1 lg:text-[56px] xl:text-[64px] lg:leading-[1.03] lg:tracking-[-0.04em] text-white max-w-[18ch] lg:max-w-[15ch]">
              {a.titel}
            </h1>

            <p className="type-lead text-white/85 max-w-[600px] mt-5 lg:mt-7">{a.ingress}</p>

            <p className="mt-7 flex flex-wrap items-center gap-2.5 type-body-sm text-white/75">
              <span className="inline-flex h-9 items-center rounded-full border border-white/20 bg-white/10 px-4 backdrop-blur-md">
                {datum}
              </span>
              <span className="inline-flex h-9 items-center rounded-full border border-white/20 bg-white/10 px-4 backdrop-blur-md">
                {a.lästid}
              </span>
            </p>
          </div>
        </section>

        {/* Artikel + formulär */}
        <section className="py-14 lg:py-24">
          <div className="ram">
            <div className="grid lg:grid-cols-[minmax(0,1fr)_420px] gap-14 lg:gap-20 xl:gap-28 items-start">
              <article className="min-w-0 max-w-[720px]">
                {blocken.map((block, i) => {
                  if (block.startsWith("## ")) {
                    return (
                      <h2 key={i} className="type-h3 lg:text-[30px] lg:leading-[1.15] lg:tracking-[-0.02em] text-ink mt-12 lg:mt-16 mb-4 first:mt-0">
                        {block.replace("## ", "")}
                      </h2>
                    );
                  }
                  // Uppmaning mitt i texten: [[takkontroll]] eller
                  // [[takkontroll|rubrik|text]]. Knappen leder till
                  // formuläret i sidospalten (#formular).
                  const cta = block.match(
                    /^\[\[takkontroll(?:\|([^|\]]+)\|([^\]]+))?\]\]$/
                  );
                  if (cta) {
                    return (
                      <TakkontrollInlineCta
                        key={i}
                        className="my-9 lg:my-12"
                        heading={cta[1]}
                        text={cta[2]}
                      />
                    );
                  }
                  // Bild i texten: ![alt](/sökväg BREDDxHÖJD "bildtext").
                  // Måtten är bildens egna och reserverar platsen så att
                  // texten inte hoppar när bilden laddas (CLS, SEO.md §11.4).
                  // Bildtexten är valfri.
                  const bild = block.match(
                    /^!\[([^\]]+)\]\((\S+) (\d+)x(\d+)(?: "([^"]+)")?\)$/
                  );
                  if (bild) {
                    const [, alt, src, w, h, bildtext] = bild;
                    return (
                      <figure
                        key={i}
                        className="my-9 lg:my-12"
                        style={{ maxWidth: Number(w) }}
                      >
                        <Image
                          src={src}
                          alt={alt}
                          width={Number(w)}
                          height={Number(h)}
                          sizes={`(max-width: 640px) 100vw, ${w}px`}
                          className="w-full h-auto rounded-panel bg-cream"
                        />
                        {bildtext && (
                          <figcaption className="type-caption text-subtle mt-3 pl-4 border-l-2 border-sand">
                            {bildtext}
                          </figcaption>
                        )}
                      </figure>
                    );
                  }
                  if (block.startsWith("| ")) {
                    const rows = block.split("\n").filter((r) => r.trim());
                    const header = rows[0]
                      .split("|")
                      .map((c) => c.trim())
                      .filter(Boolean);
                    const dataRows = rows.slice(2).map((r) =>
                      r
                        .split("|")
                        .map((c) => c.trim())
                        .filter(Boolean)
                    );
                    return (
                      <Tabell
                        key={i}
                        className="my-8 lg:my-10"
                        kolumner={header.map((h) => ({ rubrik: h }))}
                        rader={dataRows}
                      />
                    );
                  }
                  if (block.startsWith("- ")) {
                    const items = block.split("\n").filter((l) => l.startsWith("- "));
                    return (
                      <ul key={i} className="space-y-3 my-6">
                        {items.map((item, j) => (
                          <li
                            key={j}
                            className="flex items-start gap-3.5 text-[17px] leading-[1.7] text-body"
                          >
                            <span className="w-2 h-2 rounded-full bg-sand shrink-0 mt-[11px]" aria-hidden="true" />
                            <span
                              dangerouslySetInnerHTML={{
                                __html: fet(item.replace("- ", "")),
                              }}
                            />
                          </li>
                        ))}
                      </ul>
                    );
                  }
                  return (
                    <div key={i}>
                      <p
                        className={
                          i === stycken[0]
                            ? "text-[19px] lg:text-[21px] leading-[1.6] text-ink mb-6"
                            : "text-[17px] leading-[1.75] text-body mb-5"
                        }
                        dangerouslySetInnerHTML={{ __html: fet(block) }}
                      />
                      {i === uppmaningEfter && <TakkontrollInlineCta className="my-9 lg:my-12" />}
                    </div>
                  );
                })}
                {a.faq?.length ? (
                  <section className="mt-14 lg:mt-20">
                    <h2 className="type-h3 lg:text-[30px] lg:leading-[1.15] lg:tracking-[-0.02em] text-ink mb-6">
                      Vanliga frågor
                    </h2>
                    <Fragor fragor={a.faq} oppen />
                  </section>
                ) : null}
                {slug === "nar-byta-tak" && (
                  <TaktestInlineCta
                    className="mt-10"
                    heading="Är det dags att byta tak hos dig?"
                    text="Gör vårt kostnadsfria taktest på en minut, så får du en personlig bedömning av takets skick baserat på ålder, material och synliga tecken."
                  />
                )}
              </article>

              {/* Egen formId så att leads från bloggen syns som egen
                  kanal i arket och i GA4 (lib/lead-source.ts). */}
              <aside id="formular" className="scroll-mt-24 lg:sticky lg:top-28">
                <LeadForm variant="section" formId="blogg" />
              </aside>
            </div>
          </div>
        </section>

        {/* Fler artiklar */}
        <section className="luft bg-cream">
          <div className="ram">
            <SectionHeader
              className="fram mb-8 lg:mb-12"
              rubrik="Fler artiklar"
              sidan={
                <Link
                  href="/blogg"
                  className="group/lank inline-flex items-center gap-1.5 py-2 text-base font-bold text-link hover:text-action-hover"
                >
                  <ArrowLeft
                    size={16}
                    aria-hidden="true"
                    className="transition-transform duration-150 ease-sands group-hover/lank:-translate-x-0.5"
                  />
                  <span className="underline-offset-4 group-hover/lank:underline">Alla artiklar</span>
                </Link>
              }
            />
            <div className="fram -mx-4 sm:-mx-6 lg:mx-0 px-4 sm:px-6 lg:px-0 flex gap-4 lg:gap-6 overflow-x-auto snap-x snap-mandatory scroll-px-4 sm:scroll-px-6 pb-2 lg:pb-0 lg:overflow-visible lg:grid lg:grid-cols-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {relaterade.map((r) => (
                <Link
                  key={r.slug}
                  href={`/blogg/${r.slug}`}
                  className="pa-morkt group relative block snap-start shrink-0 w-[80%] sm:w-[46%] lg:w-auto aspect-[4/5] overflow-hidden rounded-panel bg-navy"
                >
                  {r.image && (
                    <Image
                      src={r.image}
                      alt={r.imageAlt ?? r.titel}
                      fill
                      sizes="(max-width: 640px) 80vw, (max-width: 1024px) 46vw, 420px"
                      className="object-cover transition-transform duration-700 ease-sands group-hover:scale-105"
                    />
                  )}
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-navy-deep/95 via-navy-deep/45 to-transparent"
                    aria-hidden="true"
                  />
                  <Pilbricka className="absolute top-4 right-4 lg:top-5 lg:right-5" />
                  <div className="absolute inset-x-0 bottom-0 p-6 lg:p-7 text-white">
                    <span className="inline-flex items-center h-7 px-3 rounded-full border border-white/25 bg-white/10 backdrop-blur-md type-caption font-semibold">
                      {r.kategori}
                    </span>
                    <h3 className="type-h4 text-white mt-3">{r.titel}</h3>
                  </div>
                </Link>
              ))}
            </div>
            <div className="fram mt-10 lg:mt-14">
              <ButtonLink href="/offert" size="lg">
                Boka kostnadsfri takkontroll
              </ButtonLink>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
