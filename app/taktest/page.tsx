import AvslutCta from "@/components/sektioner/AvslutCta";
import type { Metadata } from "next";
import HeroBild from "@/components/ui/HeroBild";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Offertflode from "@/components/Offertflode";
import Stegkort from "@/components/sektioner/Stegkort";
import FaqSektion from "@/components/sektioner/FaqSektion";
import SectionHeader from "@/components/ui/SectionHeader";
import Etikett from "@/components/ui/Etikett";
import { Bock, Stjarnor } from "@/components/Byggblock";
import { AVG_RATING, TOTAL_REVIEWS } from "@/lib/testimonials";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  path: "/taktest",
  title: "Taktest, behöver ditt tak bytas? Testa på 1 minut | Sands",
  description:
    "Gör vårt kostnadsfria taktest på 1 minut. Frågor om ålder, material och skick ger en bedömning av om taket behöver bytas.",
});

const FAKTA = [
  {
    q: "Är taktestet verkligen gratis?",
    a: "Ja. Både taktestet och den takkontroll du kan boka efteråt är helt kostnadsfria och utan förpliktelser.",
  },
  {
    q: "Ersätter testet en besiktning?",
    a: "Nej. Testet ger en indikation utifrån dina svar. En fysisk takkontroll på plats är det enda sättet att få ett säkert besked, och den bokar du direkt efter testet.",
  },
  {
    q: "Vad händer efter att jag fyllt i testet?",
    a: "Du får en personlig bedömning direkt på skärmen. Vill du gå vidare lämnar du dina kontaktuppgifter, så hör en av våra takexperter av sig för att boka en kostnadsfri takkontroll.",
  },
];

const TECKEN = [
  "Taket är äldre än 25–30 år",
  "Mossa, alg eller spruckna pannor",
  "Fuktfläckar i innertak eller på vinden",
  "Taket har läckt någon gång de senaste åren",
  "Hängande partier eller svackor i takfallet",
  "Original underlagspapp på ett äldre hus",
];

const SA_FUNGERAR = [
  {
    rubrik: "Svara på frågorna",
    text: "Några snabba klick om takets ålder, material, byggår och skick. Inga uppgifter krävs för att göra själva testet.",
  },
  {
    rubrik: "Få din bedömning",
    text: "Du får direkt en personlig bedömning med angelägenhetsgrad och de punkter som sticker ut i dina svar.",
  },
  {
    rubrik: "Boka takkontroll",
    text: "Vill du ha säkert besked bokar du en kostnadsfri takkontroll på plats. Vi hör av oss inom 24 timmar.",
  },
];

const LAS_VIDARE = [
  { href: "/tjanster/taklaggning", label: "Takläggning och takbyte i Stockholm" },
  { href: "/priser", label: "Vad kostar ett takbyte?" },
  { href: "/blogg/nar-byta-tak", label: "Hur vet du att det är dags att byta tak?" },
  { href: "/projekt", label: "Se våra senaste takprojekt" },
];

export default function TaktestPage() {
  return (
    <>
      <Header overHero />
      <main className="bg-white">
        {/* Taktestet är samma flöde som priskalkylatorn på /priser sedan
            19 okt 2026, med en annan ingång. Båda slutar i pris, skick och
            valet mellan kostnadsfri takkontroll och prisförslag. Omgjord dec 2026 (fas B): rubriken till
            vänster och flödet som glasruta till höger på marinblått. */}
        <section className="pa-morkt relative overflow-hidden bg-navy-deep text-white">
          <div className="absolute inset-0 lg:left-auto lg:w-[70%]">
            <HeroBild src="/images/hero-offert.jpg" alt="" className="object-cover object-[70%_50%] opacity-35 lg:opacity-55" />
          </div>
          <div
            className="absolute inset-0 lg:hidden"
            style={{
              background:
                "linear-gradient(180deg, rgba(6,18,42,0.6) 0%, rgba(6,18,42,0.88) 30%, #06122a 60%)",
            }}
          />
          <div
            className="absolute inset-0 hidden lg:block"
            style={{
              background:
                "linear-gradient(90deg, #06122a 0%, #06122a 30%, rgba(6,18,42,0.82) 48%, rgba(6,18,42,0.55) 75%, rgba(6,18,42,0.7) 100%), linear-gradient(180deg, rgba(6,18,42,0.6) 0%, rgba(6,18,42,0) 25%, rgba(6,18,42,0) 70%, rgba(6,18,42,0.85) 100%)",
            }}
          />
          <div className="relative ram pt-20 pb-12 lg:pt-36 lg:pb-24">
            <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,600px)] gap-6 lg:gap-16 items-start">
              <div className="lg:pt-6">
                <Etikett linje className="hidden lg:flex mb-5">
                  Taktest
                </Etikett>
                <h1 className="type-h1 lg:text-[60px] xl:text-[68px] lg:leading-[1.02] lg:tracking-[-0.04em] text-white">
                  Är det dags för <span className="text-sand">takbyte?</span>
                </h1>
                <p className="type-body lg:type-lead text-white/85 max-w-[540px] mt-3 lg:mt-6">
                  Gör taktestet på en minut. Du får en bedömning av takets skick
                  och ett riktpris, och kan sedan boka en kostnadsfri takkontroll
                  utan förpliktelser.
                </p>
                <div className="hidden lg:flex mt-8 flex-wrap items-center gap-x-6 gap-y-2.5 type-body-sm text-white/85">
                  <p className="flex items-center gap-2.5">
                    <Stjarnor storlek={15} />
                    <span>
                      <span className="font-bold text-white">{AVG_RATING} av 5</span> från {TOTAL_REVIEWS} omdömen
                    </span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Bock ljus />
                    Kostnadsfritt och utan förpliktelser
                  </p>
                </div>
              </div>
              <div className="min-w-0">
                <Offertflode ingang="taktest" />
              </div>
            </div>
          </div>
        </section>

        {/* ── SÅ FUNGERAR DET ─────────────────── */}
        <section className="luft bg-cream">
          <div className="ram">
            <SectionHeader
              className="fram mb-10 lg:mb-14"
              etikett="Så fungerar taktestet"
              rubrik="Från fråga till svar på en minut"
            />
            <Stegkort steg={SA_FUNGERAR} className="fram" />
          </div>
        </section>

        {/* ── TECKEN + LÄNKAR ─────────────────── */}
        <section className="luft bg-white">
          <div className="ram grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-20 items-start">
            <div className="fram">
              <Etikett>Vanliga tecken</Etikett>
              <h2 className="type-h2 text-ink">Tecken på att taket behöver bytas</h2>
              <p className="type-body-lg text-muted mt-5">
                Känner du igen något av det här är det klokt att göra taktestet
                och boka en kostnadsfri takkontroll. Ju tidigare du fångar
                slitaget desto billigare blir åtgärden.
              </p>
              <ol className="mt-8 border-t border-line">
                {TECKEN.map((t, i) => (
                  <li key={t} className="group flex items-baseline gap-5 py-4 border-b border-line">
                    <span className="type-label text-sand tabular-nums" aria-hidden="true">
                      0{i + 1}
                    </span>
                    <span className="type-body-lg text-ink">{t}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="fram pa-morkt rounded-panel bg-navy text-white p-7 sm:p-9 lg:p-10 lg:mt-14">
              <h3 className="type-h4 text-white mb-5">Läs vidare</h3>
              <ul className="border-t border-white/15">
                {LAS_VIDARE.map((l) => (
                  <li key={l.href} className="border-b border-white/15">
                    <Link
                      href={l.href}
                      className="group flex items-center justify-between gap-4 py-4 type-body font-semibold text-white"
                    >
                      <span className="underline-offset-4 group-hover:underline">{l.label}</span>
                      <span
                        aria-hidden="true"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 transition-[background-color,color,transform] duration-300 ease-sands group-hover:bg-white group-hover:text-ink group-hover:translate-x-0.5"
                      >
                        <ArrowRight size={16} />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ── FAQ ─────────────────────────────── */}
        <FaqSektion
          rubrik="Frågor om taktestet"
          fragor={FAKTA}
          yta="kram"
          knappHref="#offertflode"
        />

        {/* ── AVSLUTNING ──────────────────────────
            Samma avslutning på bild som resten av sajten. Rubrik och
            ingress är startsidans. */}
        <AvslutCta
          etikett="Kostnadsfri takkontroll"
          rubrik="Redo att få ditt prisförslag?"
          ingress="Kostnadsfri takkontroll, fast pris efter besiktning. Svar inom 24 timmar."
          knappHref="#offertflode"
        />
      </main>
      <Footer />
    </>
  );
}
