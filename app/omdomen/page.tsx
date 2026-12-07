import type { Metadata } from "next";
import { Star } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import OmdomenLista from "@/components/OmdomenLista";
import { Plattformslogga } from "@/components/Omdomeskort";
import { Stjarnor } from "@/components/Byggblock";
import AvslutCta from "@/components/sektioner/AvslutCta";
import { pageMeta } from "@/lib/seo";
import {
  testimonials,
  PLATFORM_STATS,
  TOTAL_REVIEWS,
  AVG_RATING,
  PLATTFORMAR_TEXT,
  GOOGLE_PER,
} from "@/lib/testimonials";

export const metadata: Metadata = pageMeta({
  path: "/omdomen",
  title: `Kundomdömen | ${TOTAL_REVIEWS} omdömen, ${AVG_RATING} av 5 | Sands`,
  description:
    `Läs riktiga kundomdömen om Sands Entreprenad från ${PLATTFORMAR_TEXT}. 4,8 av 5 i snitt på takbyte och takomläggning.`,
});

const omdömen = testimonials;

export default function OmdömenPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Sands Entreprenad Stockholm AB",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: AVG_RATING.replace(",", "."),
      reviewCount: String(TOTAL_REVIEWS),
      bestRating: "5",
    },
    review: omdömen.slice(0, 8).map((o) => ({
      "@type": "Review",
      author: { "@type": "Person", name: o.name },
      reviewRating: { "@type": "Rating", ratingValue: o.betyg, bestRating: 5 },
      reviewBody: o.text,
      datePublished: o.datumISO,
    })),
  };

  return (
    <>
      <Header overHero />
      {/*
        /omdomen, omgjord dec 2026 (fas F). Samma innehåll som tidigare:
        rubrik, snittbetyg och betyg per plattform, alla omdömen och en
        avslutande uppmaning. Snittbetyget har flyttat upp i heron, och
        listan har fått filter per plattform (se OmdomenLista).
      */}
      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <PageHero
          underMeny
          backgroundImage="/images/solna-uteplats-skymning.webp"
          eyebrow="Kundomdömen"
          title="Vad våra"
          titleAccent="kunder säger"
          description={`Riktiga omdömen från ${PLATTFORMAR_TEXT}. Vi är stolta över att få göra skillnad för våra kunder.`}
          breadcrumbs={[{ label: "Hem", href: "/" }, { label: "Omdömen" }]}
          aside={
            /* Sammanfattning: totalt snitt och betyg per plattform. */
            <div className="rounded-panel border border-white/15 bg-navy-deep/60 backdrop-blur-xl p-6 lg:p-8 shadow-overlay">
              <Stjarnor storlek={20} />
              <p className="mt-3 flex items-baseline gap-2 text-white">
                <span className="text-[64px] lg:text-[76px] leading-none font-extrabold tracking-[-0.04em] tabular-nums">
                  {AVG_RATING}
                </span>
                <span className="type-h3 text-white/70">/ 5</span>
              </p>
              <p className="type-body-sm text-white/85 mt-3">
                Snittbetyg från <strong className="font-bold text-white">{TOTAL_REVIEWS} omdömen</strong> på{" "}
                {PLATTFORMAR_TEXT}
              </p>

              <ul className="mt-6 space-y-2.5">
                {PLATFORM_STATS.map((p) => (
                  <li
                    key={p.source}
                    className="flex items-center justify-between gap-4 rounded-card border border-white/15 bg-white/[0.07] px-4 py-3"
                  >
                    <Plattformslogga source={p.source} liten ljus />
                    <span className="flex items-center gap-3 type-body-sm text-white/75 whitespace-nowrap">
                      <span>
                        <strong className="font-bold text-white tabular-nums">{p.antal}</strong> omdömen
                      </span>
                      <span className="inline-flex items-center gap-1 font-bold text-white tabular-nums">
                        {/* Inga stjärnor intill Googles logga (Googles riktlinjer). */}
                        {p.source !== "google" && (
                          <Star size={13} className="fill-star text-star" aria-hidden="true" />
                        )}
                        {p.snitt}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
              <p className="type-caption text-white/60 mt-3">Betyget på Google gäller {GOOGLE_PER}.</p>
            </div>
          }
        />

        {/* Alla omdömen */}
        <section className="luft bg-cream">
          <div className="ram">
            <OmdomenLista omdomen={omdömen} />
          </div>
        </section>

        <AvslutCta
          etikett="Kostnadsfri takkontroll"
          rubrik="Bli nästa nöjda kund"
          ingress="Boka kostnadsfri takkontroll idag."
        />
      </main>
      <Footer />
    </>
  );
}
