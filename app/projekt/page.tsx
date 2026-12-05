import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProjektKartaWrapper from "@/components/ProjektKartaWrapper";
import ProjektGalleri, { type GalleriProjekt } from "@/components/ProjektGalleri";
import Etikett from "@/components/ui/Etikett";
import AvslutCta from "@/components/sektioner/AvslutCta";
import { PROJEKT_VIDEOS } from "@/lib/projekt-videos";
import { client } from "@/sanity/lib/client";
import { ALL_PROJEKT_QUERY } from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/image";
import type { ProjektCard, SanityImageWithMeta } from "@/sanity/lib/types";
import { coordForProjekt } from "@/lib/ort-coords";
import type { ProjektPin } from "@/components/ProjektKarta";
import { getCustomerDensity } from "@/lib/customer-density";
import { pageMeta } from "@/lib/seo";

// On-demand ISR: vi revaliderar /projekt via Sanity-webhook när redaktörer
// publicerar i Studion (se app/api/revalidate-sanity/route.ts). Ingen
// `revalidate`-konstant här så vi slipper periodisk cache-invalidation.

export const metadata: Metadata = pageMeta({
  path: "/projekt",
  title: "Slutförda takprojekt i Stockholm | Sands",
  description:
    "Se våra senaste takbyten i Stockholm, bilder från färdiga projekt i Vaxholm, Lidingö, Norrtälje, Täby och Bromma. 2 500+ kunder sedan 2016.",
});

function imgSrc(img: SanityImageWithMeta, w: number, h: number) {
  return urlFor(img).width(w).height(h).fit("crop").url();
}

function imgAlt(img: SanityImageWithMeta | null | undefined, fallback: string) {
  return img?.alt || fallback;
}

export default async function ProjektPage() {
  const projekt = (await client.fetch(ALL_PROJEKT_QUERY)) as ProjektCard[];
  const density = getCustomerDensity();

  const pins: ProjektPin[] = projekt.flatMap((p) => {
    if (!p.slug || !p.ort || !p.title) return [];
    const coord = coordForProjekt(p.ort, p.slug);
    if (!coord) return [];
    return [
      {
        slug: p.slug,
        title: p.title,
        ort: p.ort,
        typ: p.typ,
        kvm: p.kvm,
        ar: p.ar,
        lat: coord.lat,
        lng: coord.lng,
      },
    ];
  });

  const totalProjekt = density.totalCustomers + pins.length;
  const trustVolym = Math.floor(totalProjekt / 500) * 500;

  // Korten görs om till ren data så att filtret kan ligga i en
  // klientkomponent utan att Sanity-klienten följer med till webbläsaren.
  const kort: GalleriProjekt[] = projekt.flatMap((p) => {
    if (!p.slug || !p.huvudbild) return [];
    return [
      {
        id: p._id,
        slug: p.slug,
        rubrik: [p.typ, p.ort].filter(Boolean).join(", "),
        typ: p.typ,
        fakta: [p.kvm ? `${p.kvm} kvm` : null, p.ar ?? null].filter(Boolean).join(" · "),
        alt: imgAlt(p.huvudbild, p.title ?? ""),
        bild: imgSrc(p.huvudbild, 900, 1125),
        bildStor: imgSrc(p.huvudbild, 1600, 1500),
        lqip: p.huvudbild.asset?.metadata?.lqip ?? null,
        video: PROJEKT_VIDEOS[p.slug]?.[0] ?? null,
      },
    ];
  });

  return (
    <>
      <Header overHero />
      {/*
        /projekt, omgjord dec 2026 (fas F). Samma innehåll som tidigare:
        rubrik och ingress med kartan bredvid, sedan projekten och en
        avslutande uppmaning. Nytt är filtret per taktyp och att listan
        fylls på stegvis (se ProjektGalleri).
      */}
      <main>
        {/* Hero: text till vänster, kartan till höger på marinblått. */}
        <section className="pa-morkt relative overflow-hidden bg-navy-deep text-white">
          <div className="ram pt-24 lg:pt-36 pb-12 lg:pb-20">
            <nav aria-label="Brödsmulor" className="flex items-center gap-2 type-caption text-white/60 mb-6 lg:mb-8">
              <Link href="/" className="transition-colors hover:text-white">
                Hem
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-white/85">Projekt</span>
            </nav>

            <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] gap-10 lg:gap-16 items-center">
              <div>
                <Etikett linje className="mb-5">
                  Referenser
                </Etikett>
                <h1 className="type-h1 lg:text-[60px] xl:text-[68px] lg:leading-[1.02] lg:tracking-[-0.04em] text-white">
                  Utförda <span className="text-sand">projekt</span>
                </h1>
                <p className="type-lead text-white/85 max-w-[560px] mt-5 lg:mt-7">
                  Sedan 2016 har vi lagt om över{" "}
                  <strong className="font-bold text-white">
                    {trustVolym.toLocaleString("sv-SE")} tak
                  </strong>{" "}
                  i Stockholmsregionen. Här visar vi{" "}
                  <strong className="font-bold text-white">{projekt.length}</strong>{" "}
                  av de projekt vi är mest stolta över, med bilder och detaljer
                  för varje takbyte.
                </p>
              </div>

              {pins.length > 0 ? (
                <div className="pa-ljust rounded-panel overflow-hidden border border-white/15 shadow-overlay">
                  <ProjektKartaWrapper pins={pins} densityCells={density.cells} />
                </div>
              ) : null}
            </div>
          </div>
        </section>

        {/* Projekten */}
        <section className="luft bg-white">
          <div className="ram">
            {kort.length === 0 ? (
              <p className="type-body text-muted text-center py-10">
                Inga projekt är publicerade ännu.
              </p>
            ) : (
              <ProjektGalleri projekt={kort} />
            )}
          </div>
        </section>

        <AvslutCta
          etikett="Kostnadsfri takkontroll"
          rubrik="Ditt tak kan vara nästa projekt"
          ingress="Boka kostnadsfri takkontroll, fast pris utan förbindelser."
        />
      </main>
      <Footer />
    </>
  );
}
