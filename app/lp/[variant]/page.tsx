import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Bock, Garantiband, Omdomen, Stjarnor } from "@/components/Byggblock";
import LpQuiz, { type Arende } from "@/components/LpQuiz";
import LpStickyCta from "@/components/LpStickyCta";
import ForeEfter from "@/components/ForeEfter";
import TrustBadgesRow from "@/components/TrustBadgesRow";
import { Plattformslogga } from "@/components/Omdomeskort";
import Etikett from "@/components/ui/Etikett";
import Stegkort from "@/components/sektioner/Stegkort";
import FaqSektion from "@/components/sektioner/FaqSektion";
import AvslutCta from "@/components/sektioner/AvslutCta";
import {
  AVG_RATING,
  PLATFORM_STATS,
  TOTAL_REVIEWS,
  formularFortroende,
  startsidaTestimonials,
} from "@/lib/testimonials";
import { company, nap, stats, telefon } from "@/lib/company";

/*
  Annonslandningssida för kampanjen Takläggning Stockholm, för A/B-test mot
  startsidan (beslut 19 okt 2026). Noindex och inte i sitemap.

  Struktur, i den ordning besökarens frågor kommer:
  1. Är jag på rätt ställe? Rubriken speglar sökordet (varianten i URL:en).
  2. Hur får jag ett pris? Tre frågor, sedan en gratis offert med fast pris.
     Inget riktpris på sidan (beslut 20 okt 2026): ett spann besvarar det
     offerten ska besvara och tar bort skälet att skicka in.
  3. Kan jag lita på dem? Betyg i första skärmen, sedan före och efter,
     omdömen och garantier.
  4. Hur går det till? Tidslinje och FAQ om det som brukar oroa.
  En enda konverteringspunkt, frågeflödet i heron. Enda länken ut är
  loggan (till startsidan) och integritetspolicyn. Allt längre ner leder
  tillbaka dit, och den fasta knappen på mobil minns var besökaren var.

  Dec 2026: samma uttryck som startsidan och /offert. Skymningsbilden med
  marinblå toning, frågorna som glasrutor och formuläret mörkt. Sidan har
  fortfarande ingen meny, och flödet ligger i första skärmen.
*/

type Variant = { sokord: string; h1: string; forval?: Arende };

const VARIANTER: Record<string, Variant> = {
  taklaggare: { sokord: "takläggare", h1: "Takläggare i Stockholm" },
  takfirma: { sokord: "takfirma", h1: "Takfirma i Stockholm" },
  takbyte: { sokord: "takbyte", h1: "Takbyte i Stockholm", forval: "byta" },
  "byta-tak": { sokord: "byta tak", h1: "Byta tak i Stockholm", forval: "byta" },
  "nytt-tak": { sokord: "nytt tak", h1: "Nytt tak i Stockholm", forval: "byta" },
  "lagga-om-tak": { sokord: "lägga om tak", h1: "Lägga om tak i Stockholm", forval: "lagga-om" },
  takomlaggning: { sokord: "takomläggning", h1: "Takomläggning i Stockholm", forval: "lagga-om" },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(VARIANTER).map((variant) => ({ variant }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ variant: string }>;
}): Promise<Metadata> {
  const v = VARIANTER[(await params).variant];
  if (!v) return {};
  return {
    title: { absolute: `${v.h1} | Gratis offert | Sands` },
    description:
      "Byta tak eller lägga om tak i Stockholm. Gratis offert med fast pris efter kostnadsfri takkontroll och upp till 30 års garanti.",
    robots: { index: false, follow: false },
  };
}

const TIDSLINJE: { rubrik: string; text: string }[] = [
  { rubrik: "Gratis offert", text: "Du svarar på tre frågor och lämnar namn och nummer. Vi hör av oss inom 24 timmar." },
  { rubrik: "Kostnadsfri takkontroll", text: "Vi går upp på taket och bedömer skicket tillsammans med dig." },
  { rubrik: "Fast pris i skriftlig offert", text: "ROT-avdraget är inräknat. Säger du nej kostar det ingenting." },
  { rubrik: "Nytt tak på 1–2 veckor", text: "För en normalvilla, beroende på väder och takets skick." },
];

const FAQ = [
  {
    q: "Kostar offerten eller takkontrollen något?",
    a: "Nej. Både offerten och takkontrollen är kostnadsfria och utan förpliktelser. Du bestämmer dig först när du har det fasta priset framför dig.",
  },
  {
    q: "Vad händer när jag har skickat in?",
    a: "Vi hör av oss inom 24 timmar och bokar en tid för en kostnadsfri takkontroll. Vi går upp på taket och ser skicket på underlaget, sedan får du en skriftlig offert med fast pris där ROT-avdraget är inräknat.",
  },
  {
    q: "Kan jag använda ROT-avdrag?",
    a: "Ja. ROT-avdraget är 30 % av arbetskostnaden, högst 50 000 kr per person och år, och dras direkt på fakturan. Vi sköter ansökan åt dig.",
  },
  {
    q: "Behöver jag bygglov för att byta tak?",
    a: "För en- och tvåfamiljshus krävs inte bygglov för takbyte sedan 1 december 2025, även om du byter taktyp eller färg. Vi kontrollerar alltid innan vi börjar.",
  },
  {
    q: "Vilken garanti får jag?",
    a: "Med ett komplett Monier-taksystem får du Moniers Tätt tak-garanti i upp till 30 år. Garantibeviset registreras digitalt och kan alltid tas fram med ditt offertnummer.",
  },
];

const LOFTEN = [
  "Upp till 30 års garanti",
  "ROT-avdrag direkt på fakturan",
  "Svar inom 24 timmar",
  `${stats.tak} tak sedan ${company.grundades}`,
];

export default async function Landningssida({
  params,
}: {
  params: Promise<{ variant: string }>;
}) {
  const v = VARIANTER[(await params).variant];
  if (!v) notFound();

  return (
    <>
      <main className="bg-white">
        {/* ── HERO ─────────────────────────────────── */}
        <section className="pa-morkt relative overflow-hidden bg-navy-deep text-white ">
          {/* Samma skymningsbild som startsidan. Bilden laddas direkt med
              hög prioritet, med en mindre fil på mobil. */}
          <picture>
            <source media="(min-width: 1024px)" srcSet="/images/hero-skymning-desktop.webp" width={1920} height={1071} />
            <img
              src="/images/hero-skymning.webp"
              width={960}
              height={765}
              alt=""
              loading="eager"
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover object-[70%_0%] opacity-50 lg:opacity-100 lg:object-[60%_50%]"
            />
          </picture>
          <div
            className="absolute inset-0 lg:hidden"
            style={{
              background:
                "linear-gradient(180deg, rgba(6,18,42,0.5) 0%, rgba(6,18,42,0.86) 30%, #06122a 62%)",
            }}
          />
          <div
            className="absolute inset-0 hidden lg:block"
            style={{
              background:
                "linear-gradient(90deg, #06122a 0%, rgba(6,18,42,0.94) 30%, rgba(6,18,42,0.6) 60%, rgba(6,18,42,0.35) 100%), linear-gradient(180deg, rgba(6,18,42,0.65) 0%, rgba(6,18,42,0) 22%, rgba(6,18,42,0) 70%, rgba(6,18,42,0.75) 100%)",
            }}
          />

          <div className="relative ram pt-4 pb-10 lg:pt-7 lg:pb-24">
            {/* Ingen meny: logga och betyg. Loggan länkar till startsidan
                (beslut 19 okt 2026), så att den som vill kontrollera vem
                som står bakom sidan kan göra det. */}
            <div className="flex items-center justify-between mb-5 lg:mb-14">
              <Link href="/" aria-label="Sands Entreprenad, till startsidan">
                <Image
                  src="/images/logo-sandsentreprenad-vit.svg"
                  alt="Sands Entreprenad"
                  width={337}
                  height={44}
                  className="h-5 sm:h-6 lg:h-7 w-auto"
                />
              </Link>
              <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-white/10 backdrop-blur-md px-2.5 sm:px-3 py-1.5 text-xs text-white">
                <Stjarnor storlek={10} />
                <span>
                  <span className="font-bold">{AVG_RATING}</span>
                  <span className="text-white/70"> · {TOTAL_REVIEWS} omdömen</span>
                </span>
              </span>
            </div>

            <div className="grid lg:grid-cols-[minmax(0,1fr)_500px] gap-5 lg:gap-20 items-start">
              <div className="lg:pt-4">
                {/* Samma etikett som i startsidans hero. */}
                <Etikett linje className="hidden lg:flex mb-6">
                  Sands Entreprenad · sedan {company.grundades}
                </Etikett>
                <h1 className="text-[33px] sm:text-[46px] lg:text-[68px] font-extrabold leading-[1.03] tracking-[-0.035em] text-white">
                  {v.h1} <span className="text-sand">med fast pris</span>
                </h1>
                <p className="text-[15px] leading-[23px] sm:text-lg lg:text-[20px] lg:leading-8 text-white/85 mt-3 lg:mt-6 max-w-xl">
                  Svara på tre frågor och få en gratis offert med fast pris,
                  helt utan förpliktelser.
                </p>

                <ul className="hidden lg:grid grid-cols-2 gap-x-8 gap-y-4 mt-10 max-w-xl">
                  {LOFTEN.map((text) => (
                    <li key={text} className="flex items-start gap-3 type-body-sm font-semibold text-white">
                      <Bock ljus />
                      {text}
                    </li>
                  ))}
                </ul>

                {/* Betygen per plattform som glasrutor, med plattformens
                    egen logga och stjärnor i stället för bara en siffra. */}
                <div className="hidden lg:grid grid-cols-3 gap-3 mt-10 max-w-[640px]">
                  {PLATFORM_STATS.map((p) => (
                    <div
                      key={p.source}
                      className="rounded-card border border-white/15 bg-white/[0.07] backdrop-blur-md px-5 py-4"
                    >
                      <div className="flex h-9 items-center">
                        <Plattformslogga source={p.source} liten ljus />
                      </div>
                      <p className="mt-3 flex items-end gap-2.5">
                        <span className="text-[34px] leading-none font-extrabold tracking-[-0.03em] text-white tabular-nums">
                          {p.snitt}
                        </span>
                        <span className="pb-1">
                          <Stjarnor storlek={12} />
                        </span>
                      </p>
                      <p className="type-caption text-white/65 mt-1.5">{p.antal} omdömen</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Flödet. På desktop i en glaspanel ovanpå bilden, på mobil
                  direkt på den marinblå ytan så att det ryms i första skärmen. */}
              <div
                id="formular"
                className="scroll-mt-3 lg:rounded-panel lg:border lg:border-white/15 lg:bg-navy-deep/60 lg:backdrop-blur-xl lg:p-9 lg:shadow-overlay"
              >
                <LpQuiz sokord={v.sokord} forval={v.forval} fortroende={formularFortroende} tema="mork" />
              </div>
            </div>

            {/* Mobil: löftena under flödet, så att flödet hamnar i första skärmen */}
            <ul className="lg:hidden grid grid-cols-3 gap-3 mt-7">
              {["ROT direkt på fakturan", "Svar inom 24 timmar", "Upp till 30 års garanti"].map((text) => (
                <li key={text} className="border-t border-sand/70 pt-2.5 text-[12px] leading-4 font-semibold text-white/85">
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── MÄRKEN ─────────────────────────────────
            Samma rad som under startsidans hero. */}
        <section className="bg-white border-b border-line">
          <div className="ram py-7 lg:py-9">
            <TrustBadgesRow className="sm:!justify-center lg:gap-6" />
          </div>
        </section>

        {/* ── FÖRE OCH EFTER ─────────────────────────── */}
        <section className="luft bg-cream">
          <div className="ram grid lg:grid-cols-[minmax(0,1fr)_640px] gap-8 lg:gap-20 items-center">
            <div className="fram">
              <Etikett>Före och efter</Etikett>
              <h2 className="type-h2 text-ink">Från slitet tak till nytt på 1–2 veckor</h2>
              <p className="type-body-lg text-body mt-5 max-w-md">
                Ett takbyte i Bromma, fotograferat med drönare före och efter.
                Dra i reglaget och jämför.
              </p>
            </div>
            <div className="fram">
              <ForeEfter
                fore="/images/lp/bromma-fore.webp"
                efter="/images/lp/bromma-efter.webp"
                alt="Takbyte i Bromma sett från ovan"
                bredd={640}
                hojd={480}
              />
            </div>
          </div>
        </section>

        {/* ── OMDÖMEN ─────────────────────────────────── */}
        <Omdomen urval={startsidaTestimonials} />

        {/* ── GARANTI ─────────────────────────────────── */}
        <Garantiband />

        {/* ── SÅ GÅR DET TILL ─────────────────────────── */}
        <section className="luft bg-cream">
          <div className="ram">
            <div className="fram max-w-2xl">
              <Etikett>Så går det till</Etikett>
              <h2 className="type-h2 text-ink">Från offert till nytt tak, utan krångel</h2>
            </div>
            <Stegkort steg={TIDSLINJE} kolumner={4} className="mt-10 lg:mt-14" />
          </div>
        </section>

        {/* ── FAQ ───────────────────────────────────
            Svaren är hopfällda: sidan är noindex och ska vara kort på mobil. */}
        <FaqSektion fragor={FAQ} rubrik="Vanliga frågor" etikett="Frågor och svar" knapp="" hopfalld />

        {/* ── SLUT ─────────────────────────────────── */}
        <AvslutCta
          bild="/images/hero-skymning-desktop.webp"
          etikett="Tre frågor, 30 sekunder"
          rubrik="Få din gratis offert"
          ingress="Fast pris efter kostnadsfri takkontroll, helt utan förpliktelser."
          knapp="Starta här"
          knappHref="#formular"
        />
      </main>

      {/* Avsändare i stället för sajtens footer: tydligt vem som står bakom
          sidan, men inga länkar ut utöver integritetspolicyn. */}
      <footer className="bg-navy-deep border-t border-white/10 py-9 pb-36 md:pb-9">
        <div className="ram text-xs text-white/60 leading-relaxed text-center">
          <p className="font-semibold text-white">{company.namn}</p>
          <p className="mt-1">
            Org.nr {company.orgNr} · {nap.gata}, {nap.postnr} {nap.ort} ·{" "}
            <a href={telefon.href} className="hover:text-white hover:underline">{telefon.display}</a> ·{" "}
            <a href={`mailto:${nap.email}`} className="hover:text-white hover:underline">{nap.email}</a>
          </p>
          <p className="mt-2">
            <Link href="/integritetspolicy" className="hover:text-white hover:underline">Integritetspolicy</Link>
          </p>
        </div>
      </footer>

      <LpStickyCta betyg={AVG_RATING} antal={TOTAL_REVIEWS} />
    </>
  );
}
