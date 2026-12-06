import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LeadForm from "@/components/LeadForm";
import FormPromise from "@/components/FormPromise";
import TjanstHero from "@/components/tjanst/TjanstHero";
import Bocklista from "@/components/tjanst/Bocklista";
import Bildpaneler from "@/components/sektioner/Bildpaneler";
import SectionHeader from "@/components/ui/SectionHeader";
import Etikett from "@/components/ui/Etikett";
import Pilbricka from "@/components/ui/Pilbricka";
import { tjanster } from "@/lib/tjanster";

import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  path: "/tjanster",
  title: "Takläggning, takbyte & renovering i Stockholm | Sands",
  description:
    "Alla taktjänster i Stockholm: takbyte, takläggning, takrenovering. Plåttak, tegeltak, papptak. Fast pris, 30 års garanti, ROT-avdrag tillämpas.",
});

// Priority order, also drives the main nav. Update both together.
const TJANST_ORDER = [
  "taklaggning",
  "takbesiktning",
  // Stod inte i listan tidigare och hamnade därför först. Nu direkt efter
  // de två huvudtjänsterna (fas D, dec 2026).
  "takreparation",
  "fasadrenovering",
  "takfonsterkupor",
  "hangrannorstupror",
  "taksakerhet",
  "altantak",
  "badrumsrenovering",
  "koksrenovering",
  "totalentreprenad",
];

export default function TjansterPage() {
  const huvudtjanster = tjanster
    .filter((t) => t.kategori === "tjanst")
    .sort(
      (a, b) => TJANST_ORDER.indexOf(a.slug) - TJANST_ORDER.indexOf(b.slug)
    );
  const taktyper = tjanster.filter((t) => t.kategori === "taktyp");
  const [forst, ...ovriga] = huvudtjanster;

  return (
    <>
      <Header overHero />
      {/*
        Tjänsteöversikten, omgjord i fas D (dec 2026). Tjänsterna som
        bildkort med texten ovanpå, taktyperna som startsidans paneler
        och formuläret sist på bild. Den avslutande rutan "Redo att
        starta?" är struken: den upprepade formulärsektionen ovanför.
      */}
      <main className="bg-white">
        <TjanstHero
          etikett="Våra tjänster"
          rubrik="Allt vi kan hjälpa"
          rubrikAccent="dig med"
          ingress="Från komplett takomläggning och fasadrenovering till badrum och kök, alltid med fast pris och totalentreprenad enligt ABT-06."
          smulor={[{ label: "Hem", href: "/" }, { label: "Tjänster" }]}
          bild="/images/hero-offert.jpg"
          sida="/tjanster"
        />

        {/* ── TJÄNSTER ──────────────────────────────
            Takläggning först och störst, övriga som höga bildkort. */}
        <section className="luft bg-cream">
          <div className="ram">
            <SectionHeader className="fram mb-8 lg:mb-12" etikett="Tjänster" rubrik="Våra huvudtjänster" />

            {forst && (
              <Link
                href={`/tjanster/${forst.slug}`}
                className="fram pa-morkt group relative grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] overflow-hidden rounded-panel bg-navy text-white mb-4 lg:mb-5"
              >
                <div className="p-7 sm:p-10 lg:p-14 flex flex-col justify-center order-2 lg:order-1">
                  <h3 className="type-h2 text-white">{forst.title}</h3>
                  <p className="type-body-lg text-white/85 mt-5 max-w-xl">{forst.intro}</p>
                  {forst.prisIntervall && <p className="type-label text-sand mt-6">{forst.prisIntervall}</p>}
                </div>
                <div className="relative min-h-[220px] lg:min-h-[420px] overflow-hidden order-1 lg:order-2">
                  <Image
                    src={forst.image ?? "/images/bromma-tak-hero.webp"}
                    alt={forst.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover transition-transform duration-[900ms] ease-sands group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 hidden lg:block"
                    style={{ background: "linear-gradient(90deg, #0a1b3b 0%, rgba(10,27,59,0.35) 30%, rgba(10,27,59,0) 60%)" }}
                    aria-hidden="true"
                  />
                  <Pilbricka className="absolute top-4 right-4 lg:top-6 lg:right-6" />
                </div>
              </Link>
            )}

            {/* Tio kort: två breda först, sedan fyra i bredd. */}
            <div className="fram grid sm:grid-cols-2 lg:grid-cols-12 gap-4 lg:gap-5">
              {ovriga.map((t, i) => (
                <Link
                  key={t.slug}
                  href={`/tjanster/${t.slug}`}
                  className={`group relative flex min-h-[280px] sm:min-h-[380px] lg:min-h-[440px] flex-col justify-end overflow-hidden rounded-panel bg-navy text-white ${
                    i < 2 ? "lg:col-span-6" : "lg:col-span-3"
                  }`}
                >
                  {t.image && (
                    <Image
                      src={t.image}
                      alt={t.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 430px"
                      className="object-cover transition-transform duration-700 ease-sands group-hover:scale-105"
                    />
                  )}
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/75 to-navy-deep/5"
                    aria-hidden="true"
                  />
                  <Pilbricka className="absolute top-4 right-4 lg:top-5 lg:right-5" />
                  <div className="relative p-6 lg:p-7">
                    <h3 className="type-h3 text-white">{t.title}</h3>
                    <p className="type-body-sm text-white/85 mt-2.5">{t.intro}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── TAKTYPER ──────────────────────────────
            Samma paneler som på startsidan, med riktpriset under namnet. */}
        <section className="luft bg-white">
          <div className="ram">
            <SectionHeader
              className="fram mb-8 lg:mb-12"
              etikett="Taktyper"
              rubrik="Vilka tak vi lägger"
              ingress="Vi är specialister på alla vanliga taktyper, alltid med Monier-material och upp till 30 års garanti."
            />
            <Bildpaneler
              className="fram"
              paneler={taktyper.map((t) => ({
                href: `/tjanster/${t.slug}`,
                rubrik: t.title,
                rad: t.prisIntervall,
                text: t.intro,
                bild: t.image,
              }))}
            />
          </div>
        </section>

        {/* ── BOKA TAKKONTROLL ──────────────────────
            Texten och punkterna till vänster, formuläret i glas till
            höger, på bild som startsidans avslutning. */}
        <section className="pa-morkt relative overflow-hidden bg-navy-deep text-white luft">
          <Image src="/images/hero-start-desktop.webp" alt="" fill sizes="100vw" className="glid object-cover" />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(6,18,42,0.95) 0%, rgba(6,18,42,0.84) 50%, rgba(6,18,42,0.6) 100%)",
            }}
          />
          <div className="relative ram">
            <div className="grid lg:grid-cols-[1fr_480px] gap-10 lg:gap-20 items-start">
              <div className="fram">
                <Etikett ljus>Boka takkontroll</Etikett>
                <h2 className="type-h2 text-white">Få fast pris på din tjänst, oavsett tak</h2>
                <p className="type-lead text-white/90 max-w-xl mt-6">
                  Vi gör en kostnadsfri takkontroll på plats och lämnar ett
                  komplett fast pris inom 72 timmar. Inga dolda kostnader, inga
                  säljsamtal i efterhand.
                </p>
                <Bocklista
                  ljus
                  kolumner={2}
                  className="mt-9"
                  punkter={[
                    "BraByggare 4.8★ med 54 omdömen",
                    "2 500+ utförda projekt sedan 2016",
                    "Monier-certifierad takpartner",
                    "30 års tätt tak-garanti",
                    "F-skatt, ansvars- och allriskförsäkring",
                    "Fast pris i ABT-06-kontrakt",
                  ]}
                />
                <p className="type-body-sm text-white/75 mt-8">
                  Svar inom 72 timmar. Du kan även ringa{" "}
                  <a href="tel:08283888" className="font-bold text-white underline underline-offset-4">
                    08-28 38 88
                  </a>
                  .
                </p>
              </div>
              <div className="fram text-left">
                <LeadForm variant="section" mork />
                <FormPromise variant="checklist" theme="light" className="mt-4" />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
