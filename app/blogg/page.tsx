import AvslutCta from "@/components/sektioner/AvslutCta";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import Pilbricka from "@/components/ui/Pilbricka";
import { artiklar } from "@/lib/blogg";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  path: "/blogg",
  title: "Blogg | guider om takbyte och takläggning | Sands",
  description:
    "Guider och artiklar om takbyte, materialval, ROT-avdrag och underhåll. Läs vad det kostar, hur länge tak håller och vilket material som passar din villa.",
});

const datum = (d: string) =>
  new Date(d).toLocaleDateString("sv-SE", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

export default function BloggPage() {
  // Nyast först. Listan följde tidigare arrayordningen, vilket begravde
  // nypublicerade artiklar längst ned under flera år gamla inlägg.
  const [forst, ...ovriga] = [...artiklar].sort((a, b) => b.datum.localeCompare(a.datum));

  return (
    <>
      <Header />
      {/*
        /blogg, omgjord dec 2026 (fas G). Den senaste artikeln är en stor
        bildpanel med texten ovanpå. Övriga är bildkort som lyfter vid
        hover. Samma artiklar, samma ordning (nyast först).
      */}
      <main className="pt-16 lg:pt-20 bg-white">
        <PageHero
          eyebrow="Kunskapsbank"
          title="Blogg &"
          titleAccent="tips"
          description="Artiklar om takbyte, material, priser och underhåll från våra takexperter."
          breadcrumbs={[{ label: "Hem", href: "/" }, { label: "Blogg" }]}
        />

        <section className="py-[72px] lg:py-28 bg-cream border-t border-cream-strong">
          <div className="ram">
            {forst && (
              <Link
                href={`/blogg/${forst.slug}`}
                className="fram pa-morkt group relative flex min-h-[460px] lg:min-h-[560px] items-end overflow-hidden rounded-panel bg-navy text-white mb-5 lg:mb-8"
              >
                {forst.image && (
                  <Image
                    src={forst.image}
                    alt={forst.imageAlt ?? forst.titel}
                    fill
                    loading="eager"
                    fetchPriority="high"
                    sizes="(max-width: 1320px) 100vw, 1320px"
                    className="object-cover transition-transform duration-700 ease-sands group-hover:scale-[1.04]"
                  />
                )}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(0deg, rgba(6,18,42,0.96) 0%, rgba(6,18,42,0.72) 38%, rgba(6,18,42,0.12) 72%)",
                  }}
                  aria-hidden="true"
                />
                <Pilbricka className="absolute top-5 right-5 lg:top-7 lg:right-7" />
                <div className="relative p-6 sm:p-9 lg:p-14 max-w-4xl">
                  <p className="type-eyebrow flex flex-wrap items-center gap-x-2.5 gap-y-1 text-white/85 mb-4">
                    <span className="h-2 w-2 rounded-full bg-sand" aria-hidden="true" />
                    {forst.kategori}
                    <span className="text-white/45" aria-hidden="true">/</span>
                    <span className="text-white/70">{forst.lästid}</span>
                  </p>
                  <h2 className="type-h2 text-white">{forst.titel}</h2>
                  <p className="type-body-lg text-white/85 mt-4 max-w-2xl line-clamp-3">{forst.ingress}</p>
                  <p className="type-caption text-white/60 mt-5">{datum(forst.datum)}</p>
                </div>
              </Link>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-8">
              {ovriga.map((a) => (
                <Link
                  key={a.slug}
                  href={`/blogg/${a.slug}`}
                  className="fram group flex flex-col overflow-hidden rounded-panel bg-white border border-cream-strong transition-[transform,box-shadow] duration-300 ease-sands hover:-translate-y-1.5 hover:shadow-float"
                >
                  {a.image && (
                    <div className="relative aspect-[16/10] overflow-hidden bg-navy">
                      <Image
                        src={a.image}
                        alt={a.imageAlt ?? a.titel}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 420px"
                        className="object-cover transition-transform duration-700 ease-sands group-hover:scale-105"
                      />
                      <Pilbricka className="absolute top-4 right-4" />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-6 lg:p-8">
                    <p className="type-eyebrow flex flex-wrap items-center gap-x-2.5 gap-y-1 text-muted mb-4">
                      <span className="h-2 w-2 rounded-full bg-sand" aria-hidden="true" />
                      {a.kategori}
                      <span className="text-line-strong" aria-hidden="true">/</span>
                      <span className="text-subtle">{a.lästid}</span>
                    </p>
                    <h2 className="type-h3 text-ink">{a.titel}</h2>
                    <p className="type-body text-muted mt-3 line-clamp-3">{a.ingress}</p>
                    <p className="type-caption text-subtle mt-auto pt-6">{datum(a.datum)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── AVSLUTNING ──────────────────────────
            Samma avslutning på bild som resten av sajten. Rubrik och
            ingress är startsidans. */}
        <AvslutCta
          etikett="Kostnadsfri takkontroll"
          rubrik="Redo att få ditt prisförslag?"
          ingress="Kostnadsfri takkontroll, fast pris efter besiktning. Svar inom 72 timmar."
          knappHref="/offert"
        />
      </main>
      <Footer />
    </>
  );
}
