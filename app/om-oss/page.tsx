import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import OmradenInline from "@/components/OmradenInline";
import BildText from "@/components/sektioner/BildText";
import Stegkort from "@/components/sektioner/Stegkort";
import AvslutCta from "@/components/sektioner/AvslutCta";
import Nyckeltal from "@/components/sektioner/Nyckeltal";
import SectionHeader from "@/components/ui/SectionHeader";
import { pageMeta } from "@/lib/seo";
import { stats as companyStats, garanti, company } from "@/lib/company";

export const metadata: Metadata = pageMeta({
  path: "/om-oss",
  title: "Om oss | Stockholms takläggare sedan 2016 | Sands",
  description:
    "Sands Entreprenad Stockholm AB. F-skattsedel, ansvarsförsäkring, Monier-certifierade takläggare. 2 500+ kunder, BraByggare 4,8 av 5 med 54 omdömen.",
});

const stats = [
  { varde: company.grundades, etikett: "Grundades" },
  { varde: companyStats.tak, etikett: "Takläggningar" },
  { varde: garanti.ar, etikett: garanti.label },
  { varde: company.anstallda, etikett: "Anställda" },
];

const värderingar = [
  {
    title: "Fast pris, alltid",
    text: "Vi lämnar aldrig en offert utan att ha besiktigat taket. Fast pris innebär inga överraskningar.",
  },
  {
    title: "Totalentreprenad",
    text: "Vi tar hela ansvaret, ett kontrakt, en kontaktperson, allt reglerat enligt ABT-06.",
  },
  {
    title: "Monier-certifierade",
    text: "Som certifierad Monier Takpartner kan vi erbjuda upp till 30 års Tätt tak-garanti.",
  },
  {
    title: "Lokal närvaro",
    text: "Vi är lokalt förankrade i Stockholmsregionen och förstår de lokala förutsättningarna.",
  },
];

export default function OmOssPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    mainEntity: {
      "@type": "LocalBusiness",
      name: "Sands Entreprenad Stockholm AB",
      foundingDate: "2016",
      numberOfEmployees: 6,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Spjutvägen 5A",
        postalCode: "175 61",
        addressLocality: "Järfälla",
        addressRegion: "Stockholms län",
        addressCountry: "SE",
      },
    },
  };

  return (
    <>
      <Header overHero />
      {/*
        /om-oss, omgjord dec 2026 (fas G). Samma innehåll som tidigare:
        nyckeltalen ligger nu som glasrutor i heron, historien står bredvid
        bilden, värderingarna är numrerade kort och kontaktuppgifterna en
        marinblå panel.
      */}
      <main className="bg-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <PageHero
          underMeny
          eyebrow="Om oss"
          title="Takläggare i Stockholm sedan"
          titleAccent="2016"
          description="Vi jobbar alltid med fast pris, tydlig offert och en trygg process från start till slut."
          breadcrumbs={[{ label: "Hem", href: "/" }, { label: "Om oss" }]}
          backgroundImage="/images/hero-sands-construction.webp"
          imageAlt="Sands Entreprenads bilar framför ett takbygge en frostig morgon"
          under={<Nyckeltal tal={stats} />}
        />

        <BildText
          bild="/images/solna-uteplats-skymning.webp"
          alt="Uteplats i Solna med pool, altan och belyst staket, byggd av Sands Entreprenad"
          etikett="Vår historia"
          rubrik="Trygg och smidig byggprocess"
          bildTillHoger
        >
          <p>
            Sands Entreprenad startades 2016 med idén att erbjuda våra kunder
            en trygg och smidig byggprocess. Vi utför våra jobb genom
            totalentreprenad, vilket innebär att vi alltid tar totalansvaret
            för hela ditt projekt.
          </p>
          <p>
            Vi har utvecklats och växt som företag tack vare våra kunder och
            våra medarbetare. Med Sands Entreprenad får du utbildad personal
            som är certifierade inom de moment vi utför, erforderliga
            försäkringar samt en gedigen erfarenhet.
          </p>
          <p>
            Våra kunder är allt ifrån privatpersoner, företag samt föreningar.
            Vi är certifierad Monier Takpartner och erbjuder upp till 30 års
            garanti på komplett takomläggning.
          </p>
        </BildText>

        <section className="luft bg-cream">
          <div className="ram">
            <SectionHeader rubrik="Det vi står för" className="fram mb-8 lg:mb-12" />
            <Stegkort
              className="fram"
              kolumner={4}
              steg={värderingar.map((v) => ({ rubrik: v.title, text: v.text }))}
            />
          </div>
        </section>

        {/* Kontaktuppgifter: marinblå panel på vit yta, numret störst. */}
        <section className="py-[72px] lg:py-28 bg-white">
          <div className="ram">
            <div className="fram pa-morkt relative overflow-hidden rounded-panel bg-navy text-white p-7 sm:p-10 lg:p-16">
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: "radial-gradient(55% 90% at 100% 0%, rgba(43,116,252,0.32), transparent 70%)" }}
                aria-hidden="true"
              />
              <div className="relative grid lg:grid-cols-[1fr_auto] gap-8 lg:gap-20 items-end">
                <div>
                  <h2 className="type-eyebrow flex items-center gap-2.5 text-white/80 mb-5">
                    <span className="h-2 w-2 rounded-full bg-sand" aria-hidden="true" />
                    Kontaktuppgifter
                  </h2>
                  <a
                    href="tel:08283888"
                    className="block text-[44px] sm:text-[64px] lg:text-[88px] leading-none font-extrabold tracking-[-0.045em] tabular-nums text-white transition-colors duration-200 hover:text-sand"
                  >
                    08-28 38 88
                  </a>
                  <a
                    href="mailto:info@sandsab.se"
                    className="inline-block mt-4 type-h3 text-brand-on-inverse underline-offset-4 hover:underline"
                  >
                    info@sandsab.se
                  </a>
                </div>
                <div className="type-body text-white/85 lg:text-right">
                  <p className="type-h5 text-white">Sands Entreprenad Stockholm AB</p>
                  <p className="mt-1">Spjutvägen 5A, 175 61 Järfälla</p>
                  <p className="type-caption text-white/60 mt-2">Org.nr: 559063-8135</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <OmradenInline />

        <AvslutCta
          etikett="Kostnadsfri takkontroll"
          rubrik="Redo att ta nästa steg?"
          ingress="Boka en kostnadsfri takkontroll, fast pris utan förbindelser."
        />
      </main>
      <Footer />
    </>
  );
}
