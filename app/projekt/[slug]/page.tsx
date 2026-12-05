import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "@/components/SanityImage";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LeadForm from "@/components/LeadForm";
import RelateradeProjekt from "@/components/RelateradeProjekt";
import AvslutCta from "@/components/sektioner/AvslutCta";
import Etikett from "@/components/ui/Etikett";
import { ArrowLink, ButtonLink } from "@/components/ui/Button";
import { client } from "@/sanity/lib/client";
import {
  ALL_PROJEKT_QUERY,
  PROJEKT_BY_SLUG_QUERY,
  PROJEKT_BY_ORT_QUERY,
} from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/image";
import type { ProjektCard, ProjektDetail } from "@/sanity/lib/types";
import { getTjanst } from "@/lib/tjanster";
import { pageMeta } from "@/lib/seo";
import { PROJEKT_VIDEOS } from "@/lib/projekt-videos";

const BASE_URL = "https://www.sandsab.se";

// Utförda tjänster, från Sanity-fältet `tjanster`. Etiketten hämtas ur
// lib/tjanster så taggen och sidan den länkar till aldrig säger olika.
function tjanstEtikett(slug: string): string {
  return getTjanst(slug)?.title ?? slug;
}

/**
 * Vad projektet ska kallas. Används både i rubriken på sidan och i
 * sidtiteln, så de två aldrig kan glida isär.
 *
 * Fallordningen finns för att `typ` bara beskriver taktyp och därför är
 * tom på alla projekt som inte är takprojekt. Tidigare byggde metadata
 * titeln som [typ, ort], vilket gav "Stockholm | Sands" på tre olika
 * sidor när typ rensades från renoverings- och fasadprojekten.
 */
function projektRubrik(p: {
  typ?: string | null;
  tjanster?: string[] | null;
  title?: string | null;
}): string {
  const primar = (p.tjanster ?? [])[0];
  return (
    p.typ ??
    (primar
      ? tjanstEtikett(primar)
      : (p.title ?? "").split(",")[0].trim() || "Projekt")
  );
}

const TYP_TO_TJANST: Record<string, { slug: string; label: string }> = {
  Tegeltak: { slug: "tegeltak", label: "tegeltak" },
  Betongtak: { slug: "betongtak", label: "betongtak" },
  "Plåttak": { slug: "plattak", label: "plåttak" },
  Papptak: { slug: "papptak", label: "papptak" },
  Fasadrenovering: { slug: "fasadrenovering", label: "fasadrenovering" },
  "Fasadmålning": { slug: "fasadrenovering", label: "fasadmålning" },
  Badrumsrenovering: { slug: "badrumsrenovering", label: "badrumsrenovering" },
  "Köksrenovering": { slug: "koksrenovering", label: "köksrenovering" },
};

const ORT_TO_OMRADE: Record<string, string> = {
  Stockholm: "stockholm", Bromma: "bromma", "Täby": "taby",
  "Järfälla": "jarfalla", Huddinge: "huddinge", Sollentuna: "sollentuna",
  Danderyd: "danderyd", "Hässelby": "hasselby", "Vällingby": "vallingby",
  "Spånga": "spanga", Enskede: "enskede", "Tyresö": "tyreso",
  "Norrtälje": "norrtalje", "Södertälje": "sodertalje", "Lidingö": "lidingo",
  Solna: "solna", Sundbyberg: "sundbyberg", "Ekerö": "ekero",
  Haninge: "haninge", Botkyrka: "botkyrka", "Nynäshamn": "nynashamn",
  Vallentuna: "vallentuna", Vaxholm: "vaxholm", "Värmdö": "varmdo",
  "Österåker": "osteraker", "Upplands Väsby": "upplands-vasby",
  "Upplands-Bro": "upplands-bro", Sigtuna: "sigtuna", Salem: "salem",
  Nykvarn: "nykvarn", Nacka: "nacka",
};

export async function generateStaticParams() {
  const all = (await client.fetch(ALL_PROJEKT_QUERY)) as ProjektCard[];
  return all
    .filter((p): p is ProjektCard & { slug: string } => Boolean(p.slug))
    .map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = (await client.fetch(PROJEKT_BY_SLUG_QUERY, {
    slug,
  })) as ProjektDetail | null;
  if (!p) return {};
  const titleBase =
    [projektRubrik(p), p.ort].filter(Boolean).join(" i ") || "Projekt";
  return pageMeta({
    path: `/projekt/${slug}`,
    title: `${titleBase} | Sands`,
    description:
      p.beskrivning?.slice(0, 160) ??
      `Takprojekt i ${p.ort ?? "Stockholm"} utfört av Sands Entreprenad.`,
  });
}

export default async function ProjektDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = (await client.fetch(PROJEKT_BY_SLUG_QUERY, {
    slug,
  })) as ProjektDetail | null;
  if (!p || !p.huvudbild) notFound();

  const ortProjekt = (await client.fetch(PROJEKT_BY_ORT_QUERY, {
    ort: p.ort ?? "",
  })) as ProjektCard[];
  const tjanster = (p.tjanster ?? []).filter(Boolean);
  const primarTjanst = tjanster[0];
  // Rubrik: taktyp om projektet rör tak, annars primär tjänst, annars
  // titelns första led. Poolbygge och markarbete har varken taktyp eller
  // tjänstesida, och ska inte kallas "Projekt".
  const rubrik = projektRubrik(p);

  const relaterade = ortProjekt
    .filter(
      (x) =>
        x.slug !== p.slug &&
        (p.typ
          ? x.typ === p.typ
          : Boolean(primarTjanst) && (x.tjanster ?? []).includes(primarTjanst))
    )
    .slice(0, 3);

  const heroHuvudbild = urlFor(p.huvudbild)
    .width(1600)
    .height(2000)
    .fit("crop")
    .url();

  const tjanst = p.typ ? TYP_TO_TJANST[p.typ] : undefined;
  const omradeSlug = p.ort ? ORT_TO_OMRADE[p.ort] : undefined;
  const displayTitle = [rubrik, p.ort].filter(Boolean).join(", ");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Hem", item: BASE_URL },
              { "@type": "ListItem", position: 2, name: "Projekt", item: `${BASE_URL}/projekt` },
              { "@type": "ListItem", position: 3, name: displayTitle, item: `${BASE_URL}/projekt/${slug}` },
            ],
          }),
        }}
      />
      <Header overHero />
      {/*
        Projektsidan, omgjord dec 2026 (fas F). Samma innehåll som tidigare:
        rubrik, beskrivning, utförda tjänster och fakta i heron, sedan före
        och efter, bilder, video och faktarutan, och sist fler projekt.
        Formuläret har flyttat från sidokolumnen till avslutningen, så att
        bilderna får hela bredden.
      */}
      <main>
        {/* Hero: text till vänster, projektets huvudbild till höger. */}
        <section className="pa-morkt relative overflow-hidden bg-navy-deep text-white">
          <div className="ram pt-24 lg:pt-36 pb-12 lg:pb-20">
            <nav aria-label="Brödsmulor" className="flex flex-wrap items-center gap-2 type-caption text-white/60 mb-6 lg:mb-8">
              <Link href="/" className="transition-colors hover:text-white">
                Hem
              </Link>
              <span aria-hidden="true">/</span>
              <Link href="/projekt" className="transition-colors hover:text-white">
                Projekt
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-white/85">{p.ort}</span>
            </nav>

            <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] gap-8 lg:gap-16 items-center">
              {/* Bilden först på mobil, till höger på desktop. Sidans LCP. */}
              <div className="relative aspect-[4/3] lg:aspect-[4/5] lg:max-h-[720px] w-full rounded-panel overflow-hidden bg-navy order-first lg:order-last shadow-overlay">
                <Image
                  src={heroHuvudbild}
                  alt={p.huvudbild.alt || p.title || ""}
                  fill
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 660px"
                  className="object-cover"
                  placeholder={
                    p.huvudbild?.asset?.metadata?.lqip ? "blur" : "empty"
                  }
                  blurDataURL={
                    p.huvudbild?.asset?.metadata?.lqip ?? undefined
                  }
                />
              </div>

              <div className="lg:order-first min-w-0">
                {/*
                  Ingen villkoring. Etiketten hängde tidigare på att typ
                  eller en tjänst fanns, vilket dolde den helt på de fem
                  projekt som saknar båda. projektRubrik() faller alltid
                  tillbaka på titelns första del och i sista hand "Projekt",
                  så värdet kan inte bli tomt.
                */}
                <Etikett linje className="mb-5">
                  {rubrik}
                </Etikett>
                <h1 className="type-h1 lg:text-[56px] xl:text-[64px] lg:leading-[1.02] lg:tracking-[-0.04em] text-white">
                  {rubrik}
                  {p.ort && (
                    <>
                      , <span className="text-sand">{p.ort}</span>
                    </>
                  )}
                </h1>
                <p className="type-lead text-white/85 mt-5 lg:mt-7">
                  {p.beskrivning}
                </p>

                {/* Fakta som glasrutor i stället för ikoner. */}
                <dl className="grid grid-cols-3 gap-2.5 lg:gap-3 mt-7 max-w-[520px]">
                  {(
                    [
                      ["Plats", p.ort],
                      ["Yta", p.kvm ? `${p.kvm} kvm` : null],
                      ["År", p.ar],
                    ] as const
                  ).map(([etikett, varde]) =>
                    varde ? (
                      <div
                        key={etikett}
                        className="rounded-card border border-white/15 bg-white/[0.07] backdrop-blur-md px-4 py-3.5"
                      >
                        <dt className="type-caption text-white/65">{etikett}</dt>
                        <dd className="type-h5 text-white mt-0.5 tabular-nums">{varde}</dd>
                      </div>
                    ) : null
                  )}
                </dl>

                {/* Utförda tjänster som länkade taggar. Ger besökaren vägen
                    vidare till rätt tjänstesida, och projektsidorna blir de
                    kontextuella inlänkar tjänstesidorna saknat. */}
                {tjanster.length > 0 && (
                  <div className="mt-7">
                    <p className="type-eyebrow text-white/65 mb-3">
                      Utfört i projektet
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {tjanster.map((slug, i) => (
                        <Link
                          key={slug}
                          href={`/tjanster/${slug}`}
                          className={`inline-flex items-center h-11 px-5 rounded-full type-label transition-colors duration-200 ease-sands ${
                            i === 0
                              ? "bg-white text-navy hover:bg-cream"
                              : "border border-white/20 bg-white/10 backdrop-blur-md text-white hover:bg-white/20 hover:border-white/40"
                          }`}
                        >
                          {tjanstEtikett(slug)}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-8 lg:mt-10">
                  <ButtonLink href="/offert" size="lg">
                    Boka kostnadsfri takkontroll
                  </ButtonLink>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Före och efter, bilder, video och fakta */}
        <section className="luft bg-cream">
          <div className="ram space-y-12 lg:space-y-20">
            {/*
              Före och efter renderas bara när båda finns. En ensam
              förebild säger ingenting utan sin motsvarighet, och en
              ensam efterbild täcks redan av huvudbilden.

              Fälten har funnits i Sanity-schemat sedan tidigare men
              hämtades aldrig i GROQ och visades aldrig. Nio projekt
              hade redan en förebild inlagd som aldrig nått sajten.
            */}
            {p.foreImage?.asset && p.efterImage?.asset && (
              <div className="fram">
                <h2 className="type-h2 text-ink mb-6 lg:mb-10">Före och efter</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
                  {(
                    [
                      ["Före", p.foreImage],
                      ["Efter", p.efterImage],
                    ] as const
                  ).map(([etikett, img]) => (
                    <figure key={etikett} className="m-0">
                      <div className="relative aspect-[4/3] rounded-panel overflow-hidden bg-navy">
                        <Image
                          src={urlFor(img)
                            .width(1300)
                            .height(975)
                            .fit("crop")
                            .url()}
                          alt={
                            img.alt || `${p.title}, ${etikett.toLowerCase()}`
                          }
                          fill
                          sizes="(max-width: 640px) 100vw, 50vw"
                          className="object-cover"
                          placeholder={
                            img.asset?.metadata?.lqip ? "blur" : "empty"
                          }
                          blurDataURL={img.asset?.metadata?.lqip ?? undefined}
                        />
                        <span className="absolute top-4 left-4 inline-flex items-center h-8 px-3.5 rounded-full border border-white/25 bg-navy-deep/60 backdrop-blur-md type-caption font-bold text-white">
                          {etikett}
                        </span>
                      </div>
                    </figure>
                  ))}
                </div>
              </div>
            )}

            {p.bilder && p.bilder.length > 0 && (
              <div className="fram grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
                {p.bilder.map((img, idx) => {
                  if (!img.asset) return null;
                  const url = urlFor(img)
                    .width(900)
                    .height(675)
                    .fit("crop")
                    .url();
                  return (
                    <div
                      key={img._key}
                      className="group relative aspect-[4/3] rounded-card overflow-hidden bg-navy"
                    >
                      <Image
                        src={url}
                        alt={img.alt || `${p.title}, bild ${idx + 2}`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 ease-sands group-hover:scale-105"
                        placeholder={
                          img.asset?.metadata?.lqip ? "blur" : "empty"
                        }
                        blurDataURL={img.asset?.metadata?.lqip ?? undefined}
                      />
                    </div>
                  );
                })}
              </div>
            )}

            {p.slug && PROJEKT_VIDEOS[p.slug]?.length > 0 && (
              <div className="fram grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
                {PROJEKT_VIDEOS[p.slug].map((src) => (
                  <div
                    key={src}
                    className="relative aspect-video rounded-card overflow-hidden bg-navy-deep"
                  >
                    <video
                      src={src}
                      controls
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            )}

            <div className="fram">
              <dl className="rounded-panel bg-white border border-cream-strong p-7 lg:p-10 grid gap-6 sm:grid-cols-3 sm:gap-10">
                {(
                  [
                    ["Material", p.material],
                    ["Typ", p.typ],
                    ["Plats", p.ort],
                  ] as const
                ).map(([etikett, varde]) =>
                  varde ? (
                    <div key={etikett}>
                      <dt className="type-eyebrow text-sand">{etikett}</dt>
                      <dd className="type-body-lg text-ink mt-2">{varde}</dd>
                    </div>
                  ) : null
                )}
              </dl>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
                {(tjanst || omradeSlug) && (
                  <p className="type-body text-muted">
                    {tjanst && (
                      <>
                        Läs mer om{" "}
                        <Link
                          href={`/tjanster/${tjanst.slug}`}
                          className="font-semibold text-link underline underline-offset-4 hover:text-action-hover"
                        >
                          {tjanst.label} i Stockholm
                        </Link>
                      </>
                    )}
                    {tjanst && omradeSlug && " eller se "}
                    {!tjanst && omradeSlug && "Se "}
                    {omradeSlug && (
                      <>
                        <Link
                          href={`/omraden/${omradeSlug}`}
                          className="font-semibold text-link underline underline-offset-4 hover:text-action-hover"
                        >
                          fler projekt i {p.ort}
                        </Link>
                      </>
                    )}
                    {(tjanst || omradeSlug) && "."}
                  </p>
                )}
                <ArrowLink href="/projekt">Alla projekt</ArrowLink>
              </div>
            </div>
          </div>
        </section>

        {/* Relaterade */}
        <RelateradeProjekt
          projekt={relaterade}
          heading={p.typ ? `Fler ${p.typ.toLowerCase()}-projekt` : "Fler projekt"}
          limit={3}
        />

        <AvslutCta
          etikett="Kostnadsfri takkontroll"
          rubrik="Ditt tak kan vara nästa projekt"
          ingress="Boka kostnadsfri takkontroll, fast pris utan förbindelser."
        >
          <LeadForm mork variant="section" hideHeader />
        </AvslutCta>
      </main>
      <Footer />
    </>
  );
}
