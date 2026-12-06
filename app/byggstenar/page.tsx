import type { Metadata } from "next";
import type { ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import OffertStart from "@/components/OffertStart";
import LeadForm from "@/components/LeadForm";
import OmdomenInline from "@/components/OmdomenInline";
import ReviewCarousel from "@/components/ReviewCarousel";
import OmradenInline from "@/components/OmradenInline";
import RelateradeProjekt from "@/components/RelateradeProjekt";
import FormPromise from "@/components/FormPromise";
import TakkontrollInlineCta from "@/components/TakkontrollInlineCta";
import TaktestInlineCta from "@/components/TaktestInlineCta";
import SeasonBanner from "@/components/SeasonBanner";
import SourcesFooter from "@/components/SourcesFooter";
import PartnerLink from "@/components/PartnerLink";
import Tabell from "@/components/sektioner/Tabell";
import Stegkort from "@/components/sektioner/Stegkort";
import BildText from "@/components/sektioner/BildText";
import FaqSektion from "@/components/sektioner/FaqSektion";
import AvslutCta from "@/components/sektioner/AvslutCta";
import Visning from "@/components/sektioner/Visning";
import { ArrowLink, ButtonLink } from "@/components/ui/Button";
import { Bock, Stjarnor } from "@/components/Byggblock";
import { AVG_RATING, TOTAL_REVIEWS, takTestimonials } from "@/lib/testimonials";
import { company, stats } from "@/lib/company";
import { MATERIAL_LIST, MATERIAL, RIKTPRIS_NOT } from "@/lib/material";
import { FAQ_MATERIAL, FAQ_ROT } from "@/lib/faq-snippets";
import { client } from "@/sanity/lib/client";
import { ALL_PROJEKT_QUERY } from "@/sanity/lib/queries";
import type { ProjektCard } from "@/sanity/lib/types";

/*
  Intern översikt över byggstenarna i fas A (dec 2026). Inte en del av
  sajten: noindex, inte i sitemap och inte länkad någonstans. Exempeltexten
  är lånad från befintliga sidor. Formulären här skickar ingenting.
*/
export const metadata: Metadata = {
  title: "Byggstenar (intern)",
  robots: { index: false, follow: false },
};

export const revalidate = 3600;

const kr = (n: number) => n.toLocaleString("sv-SE");

async function hamtaProjekt(): Promise<ProjektCard[]> {
  try {
    const svar = await Promise.race([
      client.fetch(ALL_PROJEKT_QUERY) as Promise<ProjektCard[]>,
      new Promise<never>((_, nej) => setTimeout(() => nej(new Error("tidsgräns")), 5000)),
    ]);
    return svar ?? [];
  } catch {
    return [];
  }
}

// Namnet på byggstenen ovanför varje exempel. Bara på den här sidan.
function Namn({ namn, om }: { namn: string; om: ReactNode }) {
  return (
    <div className="bg-ink text-white">
      <div className="ram py-3 flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <code className="font-mono text-[13px] font-bold text-sand">{namn}</code>
        <span className="type-caption text-white/70">{om}</span>
      </div>
    </div>
  );
}

const STEG = [
  {
    rubrik: "Vi hör av oss",
    text: "Vi ringer eller mailar dig inom 72 timmar för att boka tid för takkontroll.",
  },
  {
    rubrik: "Kostnadsfri takkontroll",
    text: "Din projektledare kommer hem och inspekterar taket tillsammans med dig.",
  },
  {
    rubrik: "Fast prisförslag",
    text: "Du får en komplett offert med fast pris efter ROT, inga dolda kostnader.",
  },
];

export default async function Byggstenar() {
  const projekt = await hamtaProjekt();

  return (
    <>
      <Header overHero />
      <main className="bg-white">
        <Visning>
          {/* ── HERO, MÖRK MED OFFERTSTART ───────────── */}
          <PageHero
            underMeny
            eyebrow="Betongtak"
            title="Byta betongtak i"
            titleAccent="Stockholm"
            description={
              <>
                Takbyte och takomläggning{" "}
                <span className="font-extrabold text-white">från {kr(MATERIAL.betong.prisM2)} kr/m² efter ROT.</span>{" "}
                Fast pris efter kostnadsfri takkontroll.
              </>
            }
            breadcrumbs={[
              { label: "Hem", href: "/" },
              { label: "Tjänster", href: "/tjanster" },
              { label: "Betongtak" },
            ]}
            backgroundImage="/images/hero-skymning-desktop.webp"
            under={<OffertStart fran="tjanst" sida="/tjanster/betongtak" />}
            fakta={
              <>
                <p className="flex items-center gap-2.5">
                  <Stjarnor storlek={15} />
                  <span>
                    <span className="font-bold text-white">{AVG_RATING} av 5</span> från {TOTAL_REVIEWS} omdömen
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <Bock ljus />
                  <span>
                    <span className="font-bold text-white">{stats.tak}</span> utförda tak sedan {company.grundades}
                  </span>
                </p>
              </>
            }
          />
          <Namn
            namn="PageHero (mörk) + OffertStart fran=tjanst"
            om="Bild ger mörkt läge. Knappen leder till /offert med formId tjanst_hero och sidans adress."
          />

          {/* ── HERO, KRÄMVIT ─────────────────────── */}
          <PageHero
            eyebrow="FAQ"
            title="Vanliga"
            titleAccent="frågor"
            description="Här hittar du svar på de vanligaste frågorna om takbyte, priser och vår process."
            breadcrumbs={[{ label: "Hem", href: "/" }, { label: "FAQ" }]}
          />
          <Namn namn="PageHero (krämvit)" om="Utan bild, för textsidor. Med underMeny tar den egen luft under den genomskinliga menyn." />

          {/* ── OFFERTSTART FÖR OMRÅDE ─────────────── */}
          <section className="pa-morkt bg-navy-deep text-white py-16 lg:py-20">
            <div className="ram">
              <OffertStart fran="omrade" sida="/omraden/bromma" forval="lagga-om" />
            </div>
          </section>
          <Namn namn='OffertStart fran="omrade" forval="lagga-om"' om="Förvalt ärende per sida. Ger formId omrade_hero." />

          {/* ── OMDÖMEN ───────────────────────────── */}
          <OmdomenInline heading="Vad våra kunder säger" pool={takTestimonials} ort="Bromma" match={["tak"]} />
          <Namn namn="OmdomenInline" om="Tre kort i rutnät på desktop, svepbar rad på mobil. background ger vit yta." />

          <ReviewCarousel />
          <Namn namn="ReviewCarousel" om="Hela takurvalet i en svepbar rad med pilknappar." />

          {/* ── OMRÅDEN ───────────────────────────── */}
          <OmradenInline />
          <Namn namn="OmradenInline" om="Marinblå sektion med orterna som etiketter." />

          {/* ── PROJEKT ───────────────────────────── */}
          {projekt.length > 0 ? (
            <RelateradeProjekt projekt={projekt} heading="Projekt vi har utfört i området" limit={3} />
          ) : (
            <section className="luft bg-white">
              <div className="ram type-body text-muted">Projekten hämtas från Sanity och syns i förhandsvisningen.</div>
            </section>
          )}
          <Namn namn="RelateradeProjekt" om="Höga bildkort med texten ovanpå och pilbricka." />

          {/* ── STEGKORT ──────────────────────────── */}
          <section className="luft bg-cream">
            <div className="ram">
              <Stegkort steg={STEG} />
            </div>
          </section>
          <Namn namn="Stegkort" om="Numrerade kort. Siffran blir sandfärgad och en linje växer fram vid hover." />

          <section className="pa-morkt luft bg-navy">
            <div className="ram">
              <Stegkort steg={STEG} ljus />
            </div>
          </section>
          <Namn namn="Stegkort ljus" om="Samma kort som glasrutor på marinblått." />

          {/* ── TABELL ────────────────────────────── */}
          <section className="luft bg-white">
            <div className="ram">
              <Tabell
                beskrivning="Pris och livslängd per takmaterial"
                kolumner={[
                  { rubrik: "Material" },
                  { rubrik: "Pris från", siffra: true },
                  { rubrik: "Livslängd", siffra: true },
                ]}
                rader={MATERIAL_LIST.map((m) => [
                  m.namn,
                  <>från {kr(m.prisM2)} kr/m²</>,
                  m.livslangd,
                ])}
                markerad={0}
                fotnot={RIKTPRIS_NOT}
              />
            </div>
          </section>
          <Namn namn="Tabell" om="Vanlig tabell på desktop, kort per rad under 640 px. markerad lyfter en rad." />

          {/* ── BILD OCH TEXT ─────────────────────── */}
          <BildText
            bild="/images/bromma-tak-fore.webp"
            alt="Slitet tegeltak med urblekta och skadade pannor, sett ovanifrån"
            rubrik="Läcker taket? Fuktskador, ruttna läkt eller trasiga pannor?"
            bildTillHoger
            yta="kram"
            handling={
              <>
                <ButtonLink href="/offert" size="lg">
                  Boka kostnadsfri takkontroll
                </ButtonLink>
                <ArrowLink href="/taktest">Osäker? Gör taktestet först</ArrowLink>
              </>
            }
          >
            <p>
              Ett läckande tak kan snabbt leda till mögel, röta och dyra
              följdskador på konstruktionen. Ju längre du väntar, desto
              dyrare blir det. Vi erbjuder kostnadsfri takkontroll i hela
              Stockholms län, ofta samma vecka.
            </p>
          </BildText>
          <Namn namn="BildText" om="Bild på sandfärgad platta, text bredvid. bildTillHoger byter sida på desktop." />

          {/* ── INLINE-UPPMANINGAR OCH SMÅDELAR ───── */}
          <section className="luft bg-white">
            <div className="ram max-w-[880px] space-y-6">
              <TakkontrollInlineCta href="/offert" />
              <TaktestInlineCta />
              <div className="grid sm:grid-cols-2 gap-6">
                <FormPromise />
                <div className="pa-morkt rounded-card bg-navy p-5">
                  <FormPromise theme="light" />
                </div>
              </div>
              <FormPromise variant="pills" />
              <div className="flex flex-wrap items-center gap-6">
                <SeasonBanner ljus className="" />
                <PartnerLink href="https://example.com" partner="exempel" location="byggstenar">
                  Partnerlänk
                </PartnerLink>
              </div>
              <div className="pa-morkt rounded-card bg-navy-deep p-6">
                <SeasonBanner className="" />
              </div>
            </div>
          </section>
          <Namn
            namn="TakkontrollInlineCta, TaktestInlineCta, FormPromise, SeasonBanner, PartnerLink"
            om="Uppmaningar mitt i text som marinblå paneler, löften med bockar, säsongsrad som glasruta."
          />

          {/* ── FORMULÄR ──────────────────────────── */}
          <section className="luft bg-cream">
            <div className="ram grid lg:grid-cols-2 gap-10 items-start">
              <LeadForm formId="byggstenar" fields="minimal" contact="phone-or-email" showMessage />
              <LeadForm variant="section" formId="byggstenar" fields="full" notBindingNote />
            </div>
          </section>
          <Namn namn="LeadForm (ljust läge)" om="Större fält, pillknapp med bricka. Formulären på den här sidan skickar ingenting." />

          {/* ── FAQ ───────────────────────────────── */}
          <FaqSektion rubrik="Vanliga frågor om takbyte" fragor={[...FAQ_ROT.slice(0, 2), ...FAQ_MATERIAL.slice(0, 2)]} />
          <Namn namn="FaqSektion" om="Hopfällda svar, rubrik och knapp står kvar till vänster på desktop. Schemat läggs av sidan." />

          {/* ── AVSLUTNING ────────────────────────── */}
          <AvslutCta
            rubrik="Boka kostnadsfri takkontroll"
            ingress="Vi inspekterar taket på plats och lämnar ett komplett fast pris inom 72 timmar. Helt utan förpliktelser."
          >
            <LeadForm
              mork
              variant="section"
              formId="byggstenar"
              fields="minimal"
              contact="phone-or-email"
              showMessage
              hideHeader
              notBindingNote
            />
          </AvslutCta>
          <Namn namn="AvslutCta + LeadForm mork" om="Bild i full bredd. Formuläret är glasfält i en glasruta, inte ett vitt kort." />

          <AvslutCta
            bild="/images/hero-priser.jpg"
            rubrik="Boka kostnadsfri takkontroll"
            ingress="Vi inspekterar taket på plats och lämnar ett komplett fast pris inom 72 timmar. Helt utan förpliktelser."
          />
          <Namn namn="AvslutCta (bara knapp)" om="Utan formulär blir det rubrik och en knapp." />

          <SourcesFooter />
          <Namn namn="SourcesFooter" om="Källorna på krämvitt med pil som visar att länken leder bort." />
        </Visning>
      </main>
      <Footer />
    </>
  );
}
