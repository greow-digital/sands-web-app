import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Bock, Omdomen, Stjarnor } from "@/components/Byggblock";
import Garantipanel from "@/components/sektioner/Garantipanel";
import LpQuiz from "@/components/LpQuiz";
import LpStickyCta from "@/components/LpStickyCta";
import ForeEfter from "@/components/ForeEfter";
import TrustBadgesRow from "@/components/TrustBadgesRow";
import Etikett from "@/components/ui/Etikett";
import Stegkort from "@/components/sektioner/Stegkort";
import BildText from "@/components/sektioner/BildText";
import SectionHeader from "@/components/ui/SectionHeader";
import Bocklista from "@/components/tjanst/Bocklista";
import RelateradeProjekt from "@/components/RelateradeProjekt";
import FaqSektion from "@/components/sektioner/FaqSektion";
import AvslutCta from "@/components/sektioner/AvslutCta";
import { AVG_RATING, TOTAL_REVIEWS, formularFortroende } from "@/lib/testimonials";
import { company, nap, stats, telefon } from "@/lib/company";
import { LP_VARIANTER } from "@/lib/lp-varianter";
import { client } from "@/sanity/lib/client";
import { ALL_PROJEKT_QUERY } from "@/sanity/lib/queries";
import type { ProjektCard } from "@/sanity/lib/types";

/*
  Annonslandningssida för kampanjen Takläggning Stockholm, för A/B-test mot
  startsidan (beslut 19 okt 2026). Noindex och inte i sitemap.

  Struktur, i den ordning besökarens frågor kommer:
  1. Är jag på rätt ställe? Rubriken speglar sökordet (varianten i URL:en).
  2. Hur får jag ett pris? Tre frågor, sedan fast pris efter en kostnadsfri
     takkontroll (Erik, 7 dec 2026: takkontrollen är erbjudandet, inte offerten).
     Inget riktpris på sidan (beslut 20 okt 2026): ett spann besvarar det
     offerten ska besvara och tar bort skälet att skicka in.
  3. Gör de det jag sökte efter? Variantens eget avsnitt och projekt
     (dec 2026, innehållet står i lib/lp-varianter.ts).
  4. Kan jag lita på dem? Betyg i första skärmen, sedan före och efter,
     omdömen och garantier.
  5. Hur går det till? Tidslinje och FAQ om det som brukar oroa.
  En enda konverteringspunkt, frågeflödet i heron. Enda länken ut är
  loggan (till startsidan) och integritetspolicyn. Allt längre ner leder
  tillbaka dit, och den fasta knappen på mobil minns var besökaren var.

  Dec 2026: samma uttryck som startsidan och /offert. Skymningsbilden med
  marinblå toning, frågorna som glasrutor och formuläret mörkt. Sidan har
  fortfarande ingen meny, och flödet ligger i första skärmen.
*/

const VARIANTER = LP_VARIANTER;

/*
  Projekten hämtas från Sanity när sidan byggs. Varianten anger vilka den
  helst vill visa (lib/lp-varianter.ts), och de tre första som finns och
  har en bild används. Går Sanity inte att nå faller sektionen bort, så att
  landningssidan aldrig står och faller med en annan tjänst.
*/
async function hamtaProjekt(slugs: string[]): Promise<ProjektCard[]> {
  try {
    const alla = (await client.fetch(ALL_PROJEKT_QUERY)) as ProjektCard[];
    const perSlug = new Map(alla.filter((p) => p.slug && p.huvudbild).map((p) => [p.slug as string, p]));
    return [...new Set(slugs)].flatMap((slug) => perSlug.get(slug) ?? []).slice(0, 3);
  } catch {
    return [];
  }
}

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
    title: { absolute: `${v.h1} | Kostnadsfri takkontroll | Sands` },
    description: `${v.h1} med fast pris efter kostnadsfri takkontroll. ${stats.tak} utförda tak och upp till 30 års garanti.`,
    robots: { index: false, follow: false },
  };
}

const TIDSLINJE: { rubrik: string; text: string }[] = [
  { rubrik: "Tre frågor", text: "Du svarar på tre frågor och lämnar namn och nummer. Vi hör av oss inom 24 timmar." },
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

/*
  Betyg, antal tak och garanti. Under flödet som på startsidan, och på
  takläggarsidorna dessutom ovanför flödet på mobil (15 dec 2026): den som
  söker en takläggare jämför firmor och ska se vilka vi är före frågan.
*/
function Bevisrad({ className = "", alla = false }: { className?: string; alla?: boolean }) {
  return (
    <div className={`flex-wrap items-center gap-x-6 gap-y-2.5 type-body-sm text-white/85 ${className}`}>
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
      <p className={`${alla ? "flex" : "hidden sm:flex"} items-center gap-2`}>
        <Bock ljus />
        Upp till 30 års garanti, Monier Tätt tak
      </p>
    </div>
  );
}

export default async function Landningssida({
  params,
}: {
  params: Promise<{ variant: string }>;
}) {
  const v = VARIANTER[(await params).variant];
  if (!v) notFound();

  const projekt = await hamtaProjekt(v.projekt.slugs);
  const { innehall } = v;
  // Takläggar- och takfirmasidan (de med "Kontrollera oss") leder med
  // bevisen: betyget före frågan på mobil, omdömen och projekt direkt
  // under heron (Erik, 15 dec 2026: mer social proof, inga länkar ut).
  const bevisForst = Boolean(v.kontroll);

  return (
    <>
      <main className="bg-white">
        {/* ── HERO ─────────────────────────────────── */}
        <section className="pa-morkt relative overflow-hidden bg-navy-deep text-white lg:min-h-[min(100svh,920px)] flex items-center">
          {/* Samma hero som startsidan (Erik, 5 dec 2026): skymningsbilden
              med huset fritt till höger och allt innehåll i en kolumn till
              vänster. Skillnaden är att sidan saknar meny och att hela
              flödet går på plats i stället för att leda till /offert.
              Bilden laddas direkt med hög prioritet, med en mindre fil på
              mobil. */}
          <picture>
            <source media="(min-width: 1024px)" srcSet="/images/hero-skymning-desktop.webp" width={1920} height={1071} />
            <img
              src="/images/hero-skymning.webp"
              width={960}
              height={765}
              alt=""
              loading="eager"
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover object-[70%_0%] opacity-55 lg:opacity-100 lg:left-auto lg:right-0 lg:w-[72%] lg:object-[78%_50%]"
            />
          </picture>
          <div
            className="absolute inset-0 lg:hidden"
            style={{
              background:
                "linear-gradient(180deg, rgba(6,18,42,0.55) 0%, rgba(6,18,42,0.82) 38%, #06122a 78%)",
            }}
          />
          <div
            className="absolute inset-0 hidden lg:block"
            style={{
              background:
                "linear-gradient(90deg, #06122a 0%, #06122a 28%, rgba(6,18,42,0.86) 40%, rgba(6,18,42,0.25) 62%, rgba(6,18,42,0) 78%), linear-gradient(180deg, rgba(6,18,42,0.6) 0%, rgba(6,18,42,0) 20%, rgba(6,18,42,0) 72%, rgba(6,18,42,0.7) 100%)",
            }}
          />

          {/* Ingen meny: logga och betyg. Loggan länkar till startsidan
              (beslut 19 okt 2026), så att den som vill kontrollera vem
              som står bakom sidan kan göra det. */}
          <div className="absolute inset-x-0 top-0 z-10">
            <div className="ram flex items-center justify-between h-14 lg:h-20">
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
          </div>

          <div className="relative ram w-full pt-[68px] pb-10 lg:pt-28 lg:pb-12">
            <div className="text-white">
              <Etikett linje className="hidden lg:flex mb-5">
                Sands Entreprenad · sedan {company.grundades}
              </Etikett>

              <h1 className="type-display lg:!text-[60px] xl:!text-[68px]">
                {v.h1}
                <br className="hidden lg:block" /> <span className="text-sand whitespace-nowrap">med fast pris</span>
              </h1>

              <p className={`type-lead text-white/85 lg:max-w-[640px] mt-3 lg:mt-6 ${bevisForst ? "hidden lg:block" : ""}`}>
                {v.ingress}
              </p>
              {bevisForst && <Bevisrad alla className="flex lg:hidden mt-4" />}

              <div id="formular" className="scroll-mt-3 mt-5 lg:mt-9 lg:max-w-[800px]">
                <LpQuiz sokord={v.sokord} forval={v.forval} fortroende={formularFortroende} tema="mork" />
              </div>

              {/* Betyget och nyckeltalen på en rad under flödet, som på startsidan.
                  På takläggarsidorna ligger raden ovanför flödet på mobil. */}
              <Bevisrad className={`mt-6 ${bevisForst ? "hidden lg:flex" : "flex"}`} />
            </div>
          </div>
        </section>

        {/* ── MÄRKEN ─────────────────────────────────
            Samma rad som under startsidans hero. */}
        <section className="bg-white border-b border-line">
          <div className="ram py-7 lg:py-9">
            <TrustBadgesRow className="sm:!justify-center lg:gap-6" />
          </div>
        </section>

        {/* ── OMDÖMEN, takläggarsidorna: direkt under märkena ─────────────────────────────────── */}
        {bevisForst && <Omdomen urval={v.omdomen.urval} rubrik={v.omdomen.rubrik} />}

        {/* ── PROJEKT ───────────────────────────────────
            Riktiga jobb av det slag varianten handlar om. Korten är inte
            länkade: sidan har inga utgångar. */}
        {bevisForst && <RelateradeProjekt projekt={projekt} heading={v.projekt.rubrik} etikett="Utförda projekt" limit={3} utanLank mork />}

        {/* ── KONTROLLERA OSS ───────────────────────────
            Bara på takläggar- och takfirmasidan: den som söker så jämför
            firmor, och får här det en kund bör fråga om, med våra svar. */}
        {v.kontroll && (
          <section className="luft bg-cream">
            <div className="ram">
              <SectionHeader
                className="fram mb-8 lg:mb-12"
                etikett={v.kontroll.etikett}
                rubrik={v.kontroll.rubrik}
                ingress={v.kontroll.ingress}
              />
              <ul className="fram grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
                {v.kontroll.punkter.map((k) => (
                  <li key={k.rubrik} className="rounded-card sm:rounded-panel bg-white border border-cream-strong p-5 sm:p-7 lg:p-8">
                    <p className="flex items-center gap-3 type-h5 text-ink">
                      <Bock />
                      {k.rubrik}
                    </p>
                    <p className="text-[15px] leading-relaxed sm:text-base text-body mt-2.5 sm:mt-3">{k.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* ── VARIANTENS EGET AVSNITT ───────────────────
            Det som skiljer varianterna åt: texten svarar på just det
            sökordet, med en panel under som visar vad som ingår. */}
        <BildText
          bild={innehall.bild.src}
          alt={innehall.bild.alt}
          etikett={innehall.etikett}
          rubrik={innehall.rubrik}
          under={
            (
              <div className="rounded-panel bg-cream border border-cream-strong p-7 sm:p-9 lg:p-12">
                <div className={innehall.diagram ? "grid lg:grid-cols-[1fr_0.9fr] gap-8 lg:gap-14 items-center" : ""}>
                  <div>
                    <h3 className="type-h3 text-ink mb-6 lg:mb-8">{innehall.lista.rubrik}</h3>
                    <Bocklista kolumner={2} punkter={innehall.lista.punkter} />
                  </div>
                  {innehall.diagram && (
                    <Image
                      src="/images/takdiagram.jpg"
                      alt="Takets uppbyggnad: råspont, underlagspapp, ströläkt, bärläkt och takpannor"
                      width={900}
                      height={514}
                      sizes="(max-width: 1024px) 100vw, 520px"
                      className="w-full h-auto rounded-card"
                    />
                  )}
                </div>
                {innehall.omlaggning && (
                  <div className="mt-8 lg:mt-12 border-t border-cream-strong pt-8 lg:pt-10">
                    <h3 className="type-h3 text-ink mb-4">{innehall.omlaggning.rubrik}</h3>
                    <div className="grid gap-4 lg:grid-cols-2 lg:gap-x-14 type-body text-muted">
                      {innehall.omlaggning.stycken.map((stycke) => (
                        <p key={stycke}>{stycke}</p>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )
          }
        >
          {innehall.stycken.map((stycke) => (
            <p key={stycke}>{stycke}</p>
          ))}
          {innehall.prisrad && (
            <p className="rounded-card border-l-4 border-sand bg-cream px-5 py-4 type-body font-semibold text-ink">
              {innehall.prisrad}
            </p>
          )}
        </BildText>

        {!bevisForst && <RelateradeProjekt projekt={projekt} heading={v.projekt.rubrik} etikett="Utförda projekt" limit={3} utanLank mork />}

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
        {!bevisForst && <Omdomen urval={v.omdomen.urval} rubrik={v.omdomen.rubrik} />}

        {/* ── GARANTI ─────────────────────────────────── */}
        <Garantipanel className="bg-white pb-[72px] lg:pb-32" />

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
        <FaqSektion fragor={[...v.fragor, ...FAQ]} rubrik="Vanliga frågor" etikett="Frågor och svar" knapp="" hopfalld />

        {/* ── SLUT ─────────────────────────────────── */}
        <AvslutCta
          bild="/images/hero-skymning-desktop.webp"
          etikett="Tre frågor, 30 sekunder"
          rubrik="Boka kostnadsfri takkontroll"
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
            {/* Test på en variant (Erik, 7 dec 2026): tre vägar vidare för
                den som vill kontrollera företaget. Övriga varianter har
                bara integritetspolicyn. */}
            {v.sidfotslankar && (
              <>
                <Link href="/om-oss" className="hover:text-white hover:underline">Om oss</Link> ·{" "}
                <Link href="/omdomen" className="hover:text-white hover:underline">Omdömen</Link> ·{" "}
                <Link href="/projekt" className="hover:text-white hover:underline">Projekt</Link> ·{" "}
              </>
            )}
            <Link href="/integritetspolicy" className="hover:text-white hover:underline">Integritetspolicy</Link>
          </p>
        </div>
      </footer>

      <LpStickyCta betyg={AVG_RATING} antal={TOTAL_REVIEWS} />
    </>
  );
}
