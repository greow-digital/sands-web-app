import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Home as HomeIcon, RefreshCw, Wrench } from "lucide-react";
import { ArrowLink, ButtonLink } from "@/components/ui/Button";
import SectionHeader from "@/components/ui/SectionHeader";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TrustBadgesRow from "@/components/TrustBadgesRow";
import LatestProjekt from "@/components/LatestProjekt";
import TaktestCta from "@/components/TaktestCta";
import HeroCtaTracker from "@/components/HeroCtaTracker";
import LeadForm from "@/components/LeadForm";
import LpQuiz from "@/components/LpQuiz";
import {
  Bock,
  Etikett,
  Fragor,
  Garantiband,
  Omdomen,
  Priskort,
  Rubrik2,
  Stjarnor,
  Tidslinje,
} from "@/components/Byggblock";
import { AVG_RATING, TOTAL_REVIEWS, formularFortroende, startsidaTestimonials } from "@/lib/testimonials";
import { company, stats } from "@/lib/company";
import { FLAGGSKEPP_KVM, MATERIAL } from "@/lib/material";

const kr = (n: number) => n.toLocaleString("sv-SE");

// ──────────────────────────────────────────────────────────
// Data
// ──────────────────────────────────────────────────────────

const taktyper = [
  {
    title: "Betongtak",
    slug: "betongtak",
    text: "Robust och prisvärt med lång livslängd.",
    image: "/images/taktyp-betongtak.jpg",
  },
  {
    title: "Tegeltak",
    slug: "tegeltak",
    text: "Klassiskt naturmaterial som håller i generationer.",
    image: "/images/taktyp-tegeltak.jpg",
  },
  {
    title: "Plåttak",
    slug: "plattak",
    text: "Modernt och lättviktigt med minimalt underhåll.",
    image: "/images/taktyp-plattak.jpg",
  },
  {
    title: "Papptak",
    slug: "papptak",
    text: "Prisvärt alternativ för platta konstruktioner.",
    image: "/images/taktyp-papptak.jpg",
  },
];

const process = [
  {
    rubrik: "Hembesök",
    text: "Vi bokar ett kostnadsfritt hembesök där din personliga projektledare inspekterar taket och går igenom dina behov.",
  },
  {
    rubrik: "Offert",
    text: "Du får en detaljerad offert med fast pris enligt totalentreprenad (ABT-06). Allt i ett kontrakt, inga dolda avgifter.",
  },
  {
    rubrik: "Utförande",
    text: "Vårt erfarna team utför arbetet effektivt, säkert och noggrant med fokus på kvalitet i varje detalj.",
  },
  {
    rubrik: "Slutkontroll",
    text: "Vi avslutar med en noggrann takkontroll tillsammans med dig för att säkerställa att allt är i perfekt skick.",
  },
];

const takpaket = [
  "Upp till 30 års tätt tak-garanti genom Moniers taksystem",
  "Ny underlagspapp (Icopal Flexilight Prima)",
  "Ny strö- och bärläkt (25×48 mm)",
  "Nya takpannor från Monier",
  "Nytt regnvattensystem (hängrännor och stuprör)",
  "Ställning, container och bortforsling ingår",
  "Takkontroll tillsammans med dig",
  "Reservpannor (ca 8 st) lämnas kvar för framtida reparationer",
  "Läktsystem förberett för eventuella solpaneler",
  "Taket täcks med presseningar vid regn under byggtiden",
];

// Formuleringarna är hämtade från /tjanster/taklaggning så startsidan och
// tjänstesidan beskriver alternativen likadant.
const takalternativ = [
  {
    rubrik: "Komplett takbyte",
    ikon: HomeIcon,
    text: "Hela taket rivs och ersätts: nya pannor eller plåt, ny underlagspapp, ny läkt.",
    passar:
      "Passar tak över 35 år, läckage på flera ställen, vittrade pannor.",
  },
  {
    rubrik: "Takomläggning",
    ikon: RefreshCw,
    text: "Befintliga pannor lyfts av, nytt undertak monteras (papp och läkt), pannorna läggs tillbaka. Du sparar 25 till 35 procent mot komplett takbyte och får ett tak som håller 25 till 30 år till.",
    passar:
      "Passar när pannorna är hela men underlagspappen är 25 år eller äldre.",
  },
  {
    rubrik: "Riktad reparation",
    ikon: Wrench,
    text: "Punktinsats på det som faktiskt är trasigt. Vid kostnadsfri takkontroll rekommenderar vi det alternativ som löser problemet.",
    passar: "Du betalar bara för det du behöver.",
  },
];

// Fem konverteringsinvändningar, inte en kunskapsbank. De 20 frågor som
// låg här genererade noll organiska klick och dubblerade /faq och
// tjänstesidorna, som äger respektive fråga. FAQPage-schemat ligger
// medvetet bara där, så sidorna inte konkurrerar om samma rich result.
const startsidaFaq = [
  {
    q: "Vad kostar ett takbyte i Stockholm?",
    a: `Betongtak från ca ${kr(MATERIAL.betong.prisM2)} kr/m², tegeltak från ca ${kr(MATERIAL.tegel.prisM2)} kr/m², plåttak från ca ${kr(MATERIAL.plat.prisM2)} kr/m², alla priser efter ROT-avdrag. Vi ger alltid fast pris efter kostnadsfri takkontroll.`,
  },
  {
    q: "Kan jag använda ROT-avdrag?",
    a: "Ja. ROT-avdraget innebär att du får tillbaka 30 % av arbetskostnaden direkt på fakturan, max 50 000 kr per person och år (kombinerat med RUT max 75 000 kr). Endast arbetskostnaden ger avdrag, inte material. Vi sköter ansökan åt dig.",
  },
  {
    q: "Behöver jag bygglov för takbyte?",
    a: "För en- och tvåfamiljshus krävs inte längre bygglov för takbyte sedan 1 december 2025, även om du byter taktyp eller färg. För flerbostadshus eller kulturhistoriskt skyddade byggnader kan bygglov fortfarande krävas. Vi kontrollerar alltid innan vi börjar.",
  },
  {
    q: "Vad är Sands Entreprenads garantitid?",
    a: "När vi lägger ett komplett Monier-taksystem får du Moniers Tätt tak-garanti i upp till 30 år. Garantibeviset är registrerat digitalt och kan alltid tas fram med ditt offertnummer.",
  },
  {
    q: "Hur lång tid tar ett takbyte?",
    a: "För en normalvilla på 120–160 m² tar ett komplett takbyte vanligtvis 1–2 veckor, beroende på väder och takets skick.",
  },
  {
    q: "Arbetar ni i hela Stockholm?",
    a: "Ja. Vi tar uppdrag i hela Stockholms län, från Norrtälje i norr till Södertälje och Nykvarn i söder. På områdessidorna ser du projekt och omdömen från ditt område.",
    lank: { href: "/omraden", text: "Se alla områden" },
  },
];

const omraden = [
  { name: "Stockholm", slug: "stockholm" },
  { name: "Bromma", slug: "bromma" },
  { name: "Täby", slug: "taby" },
  { name: "Sollentuna", slug: "sollentuna" },
  { name: "Danderyd", slug: "danderyd" },
  { name: "Lidingö", slug: "lidingo" },
  { name: "Vallentuna", slug: "vallentuna" },
  { name: "Vaxholm", slug: "vaxholm" },
  { name: "Värmdö", slug: "varmdo" },
  { name: "Österåker", slug: "osteraker" },
  { name: "Upplands Väsby", slug: "upplands-vasby" },
  { name: "Upplands-Bro", slug: "upplands-bro" },
  { name: "Sigtuna", slug: "sigtuna" },
  { name: "Nacka", slug: "nacka" },
  { name: "Huddinge", slug: "huddinge" },
  { name: "Tyresö", slug: "tyreso" },
  { name: "Haninge", slug: "haninge" },
  { name: "Botkyrka", slug: "botkyrka" },
  { name: "Nynäshamn", slug: "nynashamn" },
  { name: "Salem", slug: "salem" },
  { name: "Järfälla", slug: "jarfalla" },
  { name: "Solna", slug: "solna" },
  { name: "Sundbyberg", slug: "sundbyberg" },
  { name: "Ekerö", slug: "ekero" },
  { name: "Norrtälje", slug: "norrtalje" },
  { name: "Södertälje", slug: "sodertalje" },
  { name: "Nykvarn", slug: "nykvarn" },
];

// ──────────────────────────────────────────────────────────
// Page
// ──────────────────────────────────────────────────────────

export default async function Home() {
  return (
    <>
      <Header />
      <HeroCtaTracker />
      {/*
        Sidans ordning (dec 2026): förtroende, pris, vad vi gör, bevis,
        hur det går till, var vi finns, frågor, formulär. Priset låg
        tidigare på plats sex, efter projekt och taktyper, trots att pris
        är det vanligaste skälet till besöket. Innehållet är detsamma.
      */}
      <main className="pt-16 lg:pt-20 bg-white">
        {/* ── HERO ─────────────────────────────────── */}
        {/*
          Lägre min-höjd än tidigare, så innehållet styr heron i stället för
          att centreras i en box som är högre än det. Med 820 px låg
          innehållet 18 px från mitten och luften mellan menyn och
          säsongspillret blev 114 px. Nu styr paddingen ensam.
        */}
        <section className="pa-morkt relative overflow-hidden min-h-[560px] lg:min-h-[640px] flex items-center bg-inverse">
          {/*
            Stillbild i stället för video sedan 16 sep. Videon laddade 4,4 MB
            efter page load på desktop utan att tillföra något mätbart, och
            hoppades ändå över helt på mobil, som är 77 procent av den
            betalda trafiken.
          */}
          {/*
            Mobil: samma behandling som annonslandningssidan (19 okt 2026),
            mörk botten, bilden nedtonad och lätt oskarp, en blå glöd i
            hörnet. Det röda tegeltaket med skorstenen hamnade annars rakt
            bakom rubriken, och den blå accenten syntes dåligt mot rött.
            Bilden är 61 KB, vilket hjälper LCP.

            Desktop (beslut 1 nov 2026): samma hus i full ljusstyrka och
            skärpa, mörkt bara bakom texten till vänster. Den nedtonade
            bilden blev för mörk och tråkig på en stor skärm. Egen fil via
            <picture>, så att mobilen inte laddar den större bilden. Next
            avråder från preload när LCP-bilden skiljer sig mellan
            skärmstorlekar, så bilden laddas direkt med hög prioritet.
          */}
          <picture>
            {/* Bilderna serveras ooptimerade (next.config), så det finns
                ingen srcset att hämta via getImageProps. */}
            <source media="(min-width: 1024px)" srcSet="/images/hero-start-desktop.webp" width={1440} height={1086} />
            <img
              src="/images/hero-start.webp"
              width={1280}
              height={965}
              alt=""
              loading="eager"
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover opacity-45 lg:opacity-100 lg:object-[center_30%]"
            />
          </picture>
          <div
            className="absolute inset-0 lg:hidden"
            style={{
              background:
                "radial-gradient(120% 70% at 85% 0%, rgba(43,116,252,0.35) 0%, rgba(7,9,13,0) 55%), linear-gradient(180deg, rgba(7,9,13,0.55) 0%, rgba(7,9,13,0.85) 70%, #07090D 100%)",
            }}
          />
          <div
            className="absolute inset-0 hidden lg:block"
            style={{
              background:
                "linear-gradient(90deg, rgba(7,9,13,0.88) 0%, rgba(7,9,13,0.74) 34%, rgba(7,9,13,0.25) 62%, rgba(7,9,13,0.05) 100%), linear-gradient(180deg, rgba(7,9,13,0) 70%, rgba(7,9,13,0.35) 100%)",
            }}
          />

          <div className="relative ram pt-7 pb-12 lg:py-16">
            {/* På mobil: titel → betyg → prisrad → form → badges. På desktop:
                2-kol-grid med formuläret till höger. Formuläret låg här fram
                till 5 juni och togs bort för att mäta hero-flöde mot
                /offert-flöde. Det är tillbaka eftersom 96 procent av den
                betalda trafiken aldrig nådde /offert. */}
            <div className="grid lg:grid-cols-[1fr_440px] gap-6 lg:gap-x-16 lg:gap-y-8 items-start">
            <div className="text-white max-w-3xl lg:col-start-1 lg:row-start-1 lg:pt-6">
              {/* Betyget under H1 och säsongspillret borttaget (19 okt 2026).
                  På mobil låg formulärets första fält 857 px ner mot en
                  synlig yta på ca 664 px. Rubriken ska läsas först, betyget
                  bekräftar den. */}
              <h1 className="type-display mb-5">
                Din takläggare i Stockholm, med fast pris och{" "}
                {/* Ljusblå toning mot mörk botten, samma som landningssidan.
                    Den läses tydligt, till skillnad från varumärkesblått mot
                    det röda taket som låg under kontrastkravet. */}
                <span className="bg-gradient-to-r from-blue-300 to-blue-500 bg-clip-text text-transparent">
                  30 års garanti
                </span>
              </h1>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-5 type-body-sm">
                {/* Samlat betyg från alla tre plattformarna, som på
                    landningssidan, i stället för bara BraByggare. */}
                <div className="flex items-center gap-2">
                  <Stjarnor storlek={16} />
                  <span className="font-bold">{AVG_RATING}</span>
                  <span className="text-white/80">· {TOTAL_REVIEWS} omdömen</span>
                </div>
                {/* Raden bryts på mobil, och då blev pricken hängande sist. */}
                <span className="hidden sm:inline text-white/50" aria-hidden="true">·</span>
                <span className="font-semibold">
                  {stats.tak} utförda tak sedan {company.grundades}
                </span>
              </div>

              {/* En rad i stället för brödtext plus prisrad, som tog sex
                  rader på mobil. Priset ligger kvar ovanför vikningen: broad
                  match på "takläggare" drar in ett tjugotal prisvarianter,
                  och SEO.md kräver pris i heron. Takbyte och takomläggning
                  bär synonymerna som brödtexten hade. */}
              <p className="type-lead text-white/85 max-w-xl">
                Takbyte och takomläggning{" "}
                <span className="font-extrabold text-white">
                  från {MATERIAL.betong.prisM2.toLocaleString("sv-SE")} kr/m² efter ROT.
                </span>{" "}
                Fast pris efter kostnadsfri takkontroll.
              </p>

              {/* Ingen CTA-knapp här: formuläret till höger ÄR handlingen,
                  och två uppmaningar bredvid varandra delar bara
                  uppmärksamheten. Utan knappen kommer stats och badges upp,
                  och på mobil hamnar formuläret högre. */}
            </div>

            {/* data-hero-anchor: mobilbaren i botten tar över när det här
                blocket skrollat ur bild. Tidigare satt ankaret på
                CTA-knappen som nu är borttagen.
                Frågeflödet från landningssidan i stället för det korta
                formuläret (beslut 1 nov 2026, Samuel). Leaden får formId
                home_hero som tidigare, så källan i Sheets och GA4 är
                densamma. */}
            <div
              id="formular"
              className="scroll-mt-20 lg:col-start-2 lg:row-start-1 lg:row-span-2"
              data-hero-anchor
            >
              <LpQuiz plats="startsida" fortroende={formularFortroende} />
            </div>
            </div>

            {/* Badges under grinden, så formuläret kommer före dem på mobil.
                StatsRow låg här tidigare men upprepade sig själv: 2 500+ tak
                står redan i trust-raden ovanför H1, och 30 år står i både
                H1 och garantibadgen. */}
            <div className="text-white max-w-3xl mt-8 lg:mt-0 lg:col-start-1 lg:row-start-2">
              <TrustBadgesRow />
            </div>
          </div>
        </section>

        {/* ── BEVISBAND ──────────────────────────────
            Den som sökt "takläggare" väljer firma, inte taktyp. Beviset för
            att vi går att lita på låg tidigare på plats 8 av 15. Alla sex
            omdömen i en svepbar rad på mobil, som på landningssidan. */}
        <Omdomen
          urval={startsidaTestimonials}
          rubrik="Därför väljer villaägare oss som takläggare"
          lank
          bred
        />

        {/* ── PRISSEKTION ──────────────────────────────
            Samma priskort som landningssidan (19 okt 2026). Siffrorna kommer
            från lib/material.ts, så de följer med vid nästa prisjustering.
            Trust-punkterna som låg här står nu i kortets fotnot och i
            garantibandet under. */}
        <section className="pt-16 lg:pt-28 pb-6 lg:pb-8 bg-white">
          <div className="ram">
            <Priskort
              rubrik={<Rubrik2>Vad kostar det att byta tak?</Rubrik2>}
              cta={
                <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-6 gap-y-2">
                  <ButtonLink href="/offert" size="lg">
                    Boka kostnadsfri takkontroll
                  </ButtonLink>
                  <ArrowLink href="/priser#offertflode">
                    Räkna på ditt eget tak
                  </ArrowLink>
                </div>
              }
              ingarRubrik="Detta ingår i takpaketet"
              ingar={takpaket}
              tvaKolumner={false}
              tillagg={
                <div className="space-y-3 type-body-sm text-muted border-t border-line pt-6 mt-7">
                  <p>
                    <strong className="text-ink">Om prisexemplet:</strong>{" "}
                    Baseras på standardtak (sadeltak) {FLAGGSKEPP_KVM} m² utan större
                    genomföringar. Slutpriset varierar beroende på materialval
                    och takets förutsättningar.
                  </p>
                  <p>
                    <strong className="text-ink">ROT-avdrag:</strong>{" "}
                    30% av arbetskostnaden dras direkt på fakturan. Vi sköter
                    all administration.
                  </p>
                  <p>
                    <strong className="text-ink">Betalning:</strong>{" "}
                    Vi fakturerar 100% när arbetet är klart och godkänt.
                    Ingen förskottsbetalning. Betalningstid 10 dagar.
                  </p>
                </div>
              }
            />
          </div>
        </section>

        {/* ── GARANTI ─────────────────────────────────
            Ersätter Monier-stycket i prisrutans fotnot. */}
        <Garantiband id="monier" bred className="pb-16 lg:pb-28 bg-white" />

        {/* ── TAKTYPER ───────────────────────────── */}
        <section className="luft bg-surface-subtle">
          <div className="ram">
            <SectionHeader rubrik="Taktyper vi jobbar med" />

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
              {taktyper.map((t) => (
                <Link
                  key={t.slug}
                  href={`/tjanster/${t.slug}`}
                  className="group flex flex-col rounded-card bg-white border border-line overflow-hidden shadow-hairline transition-shadow duration-200 hover:shadow-float"
                >
                  <div className="relative w-full aspect-[4/3] overflow-hidden bg-surface-muted">
                    <Image
                      src={t.image}
                      alt={t.title}
                      fill
                      sizes="(max-width: 640px) 45vw, 22vw"
                      className="object-cover transition-transform duration-500 ease-sands group-hover:scale-[1.05]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <h3 className="type-h5 sm:text-xl text-ink flex items-center justify-between gap-2">
                      {t.title}
                      <ArrowRight
                        size={18}
                        aria-hidden="true"
                        className="shrink-0 text-control transition-[color,transform] duration-150 group-hover:text-action group-hover:translate-x-0.5"
                      />
                    </h3>
                    <p className="type-body-sm text-muted mt-1.5">{t.text}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── TAKBYTE, OMLÄGGNING ELLER REPARATION ──
            Ordet "takomläggning" fanns tidigare bara i en FAQ-rubrik på
            startsidan trots att det är ett av tre kärnbegrepp. Copyn är
            hämtad från /tjanster/taklaggning, inte nyskriven, så sidorna
            säger samma sak. */}
        <section className="luft bg-white">
          <div className="ram">
            <SectionHeader rubrik="Takbyte, takomläggning eller reparation?" />

            {/* Svepbar rad på mobil, som omdömena. Staplade tog korten två
                skärmar. */}
            <div className="flex overflow-x-auto snap-x snap-mandatory scroll-px-4 -mx-4 px-4 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:px-0 md:pb-0 md:overflow-visible md:grid md:grid-cols-3 gap-4 lg:gap-6">
              {takalternativ.map((a) => {
                const Ikon = a.ikon;
                return (
                  <div
                    key={a.rubrik}
                    className="snap-start shrink-0 w-[84%] sm:w-[46%] md:w-auto flex flex-col rounded-card border border-line bg-white p-6 lg:p-8"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-option bg-blue-100 text-action mb-5">
                      <Ikon size={22} aria-hidden="true" />
                    </span>
                    <h3 className="type-h4 text-ink mb-2.5">{a.rubrik}</h3>
                    <p className="type-body text-muted flex-1">{a.text}</p>
                    <p className="type-body-sm font-semibold text-ink border-t border-line pt-4 mt-5">
                      {a.passar}
                    </p>
                  </div>
                );
              })}
            </div>

            <p className="md:hidden text-center type-caption text-subtle mt-2">Svep för fler alternativ</p>
            <p className="mt-4 md:mt-6 lg:mt-8">
              <ArrowLink href="/tjanster/taklaggning">
                Läs mer om takomläggning och takbyte
              </ArrowLink>
            </p>
          </div>
        </section>

        {/* ── SENASTE PROJEKT (dynamisk fr Sanity) ────── */}
        <LatestProjekt />

        {/* ── MID-PAGE CTA ────────────────────
            Ett band med knapp i stället för ett andra formulär (dec 2026).
            Sidan hade tre formulär, varav två likadana. Formuläret finns
            kvar i heron och sist på sidan. */}
        <section className="py-12 lg:py-16 bg-white">
          <div className="ram">
            <div className="rounded-panel bg-brand-soft border border-blue-100 px-6 py-9 sm:px-10 lg:px-14 lg:py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-12">
              <div>
                <Rubrik2>Redo att få ditt prisförslag?</Rubrik2>
                <p className="type-body-lg text-muted mt-3">
                  Kostnadsfri takkontroll, fast pris efter besiktning.
                  Svar inom 24 timmar.
                </p>
              </div>
              <ButtonLink href="/offert" size="lg" className="shrink-0 self-start lg:self-auto">
                Boka kostnadsfri takkontroll
              </ButtonLink>
            </div>
          </div>
        </section>

        {/* ── VÅR PROCESS ────────────────────────── */}
        <section className="luft bg-white">
          <div className="ram">
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">
              {/* Bilden är liggande på mobil, så stegen kommer upp snabbare.
                  Stående 4:5 tog en hel skärm innan första steget syntes. */}
              <div className="relative aspect-[4/3] lg:aspect-[4/5] rounded-panel overflow-hidden bg-surface-muted">
                <Image
                  src="/images/process-takomlaggning-bromma.jpg"
                  alt="Nylagt tegeltak på villa i Bromma, sett från ovan med Sands Entreprenads ställningsbanderoll på fasaden"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              {/* Höger, steg som tidslinje (samma som landningssidan) */}
              <div>
                <Etikett>Hur vi jobbar</Etikett>
                <div className="mb-9">
                  <Rubrik2>Så jobbar din takläggare, steg för steg</Rubrik2>
                </div>
                <Tidslinje steg={process} />
              </div>
            </div>
          </div>
        </section>

        {/* ── LÄCKAGE / SKADOR ──────────────────── */}
        <section className="luft bg-surface-subtle">
          <div className="ram">
            {/* Bilden till höger på desktop: sektionen ovanför har bild till
                vänster, och två likadana uppställningar i rad blev statiskt.
                order-klasser i stället för omkastad DOM, så mobil behåller
                bild före text. */}
            <div className="grid lg:grid-cols-[1.15fr_1fr] gap-10 lg:gap-20 items-center">
              <div className="relative aspect-[4/3] rounded-panel overflow-hidden bg-surface-muted lg:order-2">
                <Image
                  src="/images/bromma-tak-fore.jpg"
                  alt="Slitet tegeltak med urblekta och skadade pannor, sett ovanifrån"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
              <div className="lg:order-1">
                <div className="mb-6">
                  <Rubrik2>Läcker taket? Fuktskador, ruttna läkt eller trasiga pannor?</Rubrik2>
                </div>
                <p className="type-body-lg text-muted mb-5">
                  Ett läckande tak kan snabbt leda till mögel, röta och dyra
                  följdskador på konstruktionen. Ju längre du väntar, desto
                  dyrare blir det. Vi erbjuder kostnadsfri takkontroll i hela
                  Stockholms län, ofta samma vecka.
                </p>
                <p className="type-body-lg text-muted mb-8">
                  Våra takläggare inspekterar taket på plats, identifierar
                  problemet och ger
                  dig ett fast pris på åtgärd. Totalentreprenad enligt ABT 06,
                  du slipper samordna och får ett enda kontrakt.
                </p>
                <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-6 gap-y-2">
                  <ButtonLink href="/offert" size="lg">
                    Boka kostnadsfri takkontroll
                  </ButtonLink>
                  <ArrowLink href="/taktest">
                    Osäker? Gör taktestet först
                  </ArrowLink>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── OMRÅDEN ────────────────────────────── */}
        <section className="luft bg-white">
          <div className="ram">
            {/* Ingressen är enda stället på startsidan som nämner
                stadsdelarna, så att sidan kopplas till Stockholms stad och
                inte bara länet. */}
            <SectionHeader
              etikett="Stockholms län"
              rubrik="Takläggare i hela Stockholms län"
              ingress="Vi lägger tak i hela Stockholms stad, från Bromma och Hässelby i väster till Enskede och Farsta i söder, och i alla kranskommuner runt om. Välj ditt område för priser, projekt och omdömen nära dig."
              sidan={
                <span className="hidden sm:block">
                  <ArrowLink href="/omraden">Alla områden</ArrowLink>
                </span>
              }
            />

            <div className="flex flex-wrap gap-2 sm:gap-2.5">
              {omraden.map((o) => (
                <Link
                  key={o.slug}
                  href={`/omraden/${o.slug}`}
                  className="inline-flex items-center h-11 px-4 sm:px-5 rounded-full border border-line-strong bg-white text-[15px] font-semibold text-ink hover:border-action hover:text-action transition-colors"
                >
                  {o.name}
                </Link>
              ))}
            </div>
            <div className="sm:hidden mt-5">
              <ArrowLink href="/omraden">Alla områden</ArrowLink>
            </div>

            <div className="mt-12 lg:mt-16 rounded-panel border border-line bg-surface-subtle p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <h3 className="type-h3 text-ink mb-2.5">
                  Hur väljer du Stockholms bästa takläggare?
                </h3>
                <p className="type-body text-muted">
                  7 kriterier att gå igenom, 5 saker att vara extra noga med och 10 frågor som är bra att ställa innan du skriver kontrakt.
                </p>
              </div>
              <ButtonLink
                href="/basta-taklaggare-stockholm"
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                className="shrink-0 self-start lg:self-auto"
              >
                Läs köpguiden
              </ButtonLink>
            </div>
          </div>
        </section>

        {/* ── FAQ "HAR DU ETERNITTAK?" ───────────── */}
        <section className="luft bg-surface-subtle">
          <div className="ram">
            <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-8 lg:gap-20 items-start">
              <div className="lg:sticky lg:top-28">
                <Etikett>Vanliga frågor</Etikett>
                <Rubrik2>Vanliga frågor om takläggare i Stockholm</Rubrik2>
                <div className="hidden lg:block mt-8">
                  <ButtonLink href="/offert" size="lg">
                    Boka kostnadsfri takkontroll
                  </ButtonLink>
                </div>
              </div>

              {/* Inget FAQPage-schema här. Samma frågor har schema på /faq och
                  på tjänstesidorna, och flera sidor med samma schema
                  konkurrerar om samma rich result. LocalBusiness-schemat i
                  layouten är orört. */}

              {/* Öppna svar: SEO.md kräver att svaren syns utan klick på
                  indexerade sidor. */}
              <div>
                <Fragor fragor={startsidaFaq} oppen />
                <div className="lg:hidden mt-8">
                  <ButtonLink href="/offert" size="lg" full>
                    Boka kostnadsfri takkontroll
                  </ButtonLink>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── TAKTEST-CTA ──────────────────────────── */}
        <TaktestCta />

        {/* ── BOTTOM CTA ──────────────────────
            Sidans sista formulär på mörk botten, så att det skiljer sig
            från allt ovanför och hänger ihop med heron och footern. */}
        <section className="pa-morkt relative overflow-hidden bg-inverse text-white luft">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(55% 70% at 0% 0%, rgba(43,116,252,0.32), transparent 60%)" }}
          />
          <div className="relative ram">
            <div className="grid lg:grid-cols-[1fr_460px] gap-10 lg:gap-20 items-center">
              <div>
                <Etikett ljus>Sista steget</Etikett>
                <div className="mb-5">
                  <Rubrik2 ljus>Boka kostnadsfri takkontroll</Rubrik2>
                </div>
                <p className="type-lead text-on-inverse-muted max-w-xl">
                  Vi inspekterar taket på plats och lämnar ett komplett fast
                  pris inom 72 timmar. Helt utan förpliktelser.
                </p>
                <ul className="mt-8 space-y-3.5">
                  {takpaket.slice(0, 1).concat(takpaket[5], takpaket[6]).map((t) => (
                    <li key={t} className="flex items-start gap-3 type-body text-white">
                      <Bock ljus />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="text-left">
                {/* Knappen säger "Få prisförslag", regeln för formulär i
                    CLAUDE.md. Tidigare "Få mitt prisförslag". */}
                <LeadForm
                  variant="section"
                  formId="home_section"
                  fields="minimal"
                  contact="phone-or-email"
                  showMessage
                  hideHeader
                  notBindingNote
                />
              </div>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
