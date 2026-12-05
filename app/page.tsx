import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Svep from "@/components/ui/Svep";
import { ArrowLink, ButtonLink } from "@/components/ui/Button";
import SectionHeader from "@/components/ui/SectionHeader";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TrustBadgesRow from "@/components/TrustBadgesRow";
import LatestProjekt from "@/components/LatestProjekt";
import TaktestCta from "@/components/TaktestCta";
import HeroCtaTracker from "@/components/HeroCtaTracker";
import LeadForm from "@/components/LeadForm";
import OffertStart from "@/components/OffertStart";
import { Bock, Fragor, Stjarnor } from "@/components/Byggblock";
import {
  AVG_RATING,
  PLATFORM_STATS,
  SOURCE_META,
  type ReviewSource,
  TOTAL_REVIEWS,
  startsidaTestimonials,
} from "@/lib/testimonials";
import { company, stats } from "@/lib/company";
import {
  FLAGGSKEPP_KVM,
  FLAGGSKEPP_PRIS,
  MATERIAL,
  RIKTPRIS_NOT,
} from "@/lib/material";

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
    text: "Hela taket rivs och ersätts: nya pannor eller plåt, ny underlagspapp, ny läkt.",
    passar:
      "Passar tak över 35 år, läckage på flera ställen, vittrade pannor.",
  },
  {
    rubrik: "Takomläggning",
    text: "Befintliga pannor lyfts av, nytt undertak monteras (papp och läkt), pannorna läggs tillbaka. Du sparar 25 till 35 procent mot komplett takbyte och får ett tak som håller 25 till 30 år till.",
    passar:
      "Passar när pannorna är hela men underlagspappen är 25 år eller äldre.",
  },
  {
    rubrik: "Riktad reparation",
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

// Liten etikett ovanför rubriken: en tegelröd punkt och versaler.
function Etikett({ children, ljus = false }: { children: React.ReactNode; ljus?: boolean }) {
  return (
    <p className={`type-eyebrow flex items-center gap-2.5 mb-4 ${ljus ? "text-white/80" : "text-muted"}`}>
      <span className="h-2 w-2 rounded-full bg-tegel" aria-hidden="true" />
      {children}
    </p>
  );
}

// Plattformens egen logga i stället för en färgad punkt. BraByggare och
// Offerta har runda märken och får namnet utskrivet bredvid; Servicefinders
// logga är ett ordmärke och står för sig själv.
const LOGGOR: Record<ReviewSource, { src: string; w: number; h: number; ordmarke?: boolean }> = {
  brabyggare: { src: "/images/brabyggare-seal.png", w: 102, h: 102 },
  offerta: { src: "/images/kundfavorit-2025.png", w: 400, h: 420 },
  servicefinder: { src: "/images/servicefinder-ordmarke.png", w: 727, h: 110, ordmarke: true },
};

function Plattformslogga({ source, liten = false }: { source: ReviewSource; liten?: boolean }) {
  const l = LOGGOR[source];
  const namn = SOURCE_META[source].label;
  if (l.ordmarke) {
    return (
      <Image src={l.src} alt={namn} width={l.w} height={l.h} className={liten ? "h-[15px] w-auto" : "h-[19px] w-auto"} />
    );
  }
  return (
    <span className="inline-flex items-center gap-2.5">
      <Image src={l.src} alt="" width={l.w} height={l.h} className={liten ? "h-7 w-auto" : "h-9 w-auto"} />
      <span className={liten ? "type-caption font-semibold text-muted" : ""}>{namn}</span>
    </span>
  );
}

// ──────────────────────────────────────────────────────────
// Page
// ──────────────────────────────────────────────────────────

export default async function Home() {
  return (
    <>
      <Header overHero />
      <HeroCtaTracker />
      {/*
        Startsidan, omgjord dec 2026. Ordningen: förtroende, pris, vad vi
        gör, bevis, hur det går till, var vi finns, frågor, formulär.
        Rytmen bärs av tre ytor (vit, krämvit, marinblå) och av bilderna.
        Innehållet är detsamma som tidigare.
      */}
      <main className="bg-white">
        {/* ── HERO ─────────────────────────────────── */}
        <section className="pa-morkt relative overflow-hidden bg-navy-deep lg:min-h-[min(100svh,920px)] flex items-center">
          {/*
            Stillbild i stället för video sedan 16 sep. Videon laddade 4,4 MB
            efter page load på desktop utan att tillföra något mätbart.

            Bilden (dec 2026): huset i skymning med tända fönster i stället
            för det röda taket i dagsljus. Den mörka himlen går ihop med
            det marinblå, så rubriken och kortet får en lugn yta till
            vänster medan huset och taket står fritt till höger.

            Mobil: bilden nedtonad bakom innehållet, egen mindre fil via
            <picture> (69 KB) så att LCP inte väntar på den stora. Next
            avråder från preload när LCP-bilden skiljer sig mellan
            skärmstorlekar, så bilden laddas direkt med hög prioritet.
          */}
          <picture>
            {/* Bilderna serveras ooptimerade (next.config), så det finns
                ingen srcset att hämta via getImageProps. */}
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

          <div className="relative ram pt-20 pb-10 lg:pt-28 lg:pb-12">
            {/* En kolumn till vänster: rubrik, prisrad, offertkort, betyg.
                Huset får hela högersidan. Formuläret låg här fram till
                5 juni och togs bort för att mäta hero-flöde mot
                /offert-flöde. Det är tillbaka eftersom 96 procent av den
                betalda trafiken aldrig nådde /offert. */}
            <div className="text-white">
              <p className="hidden lg:flex items-center gap-2.5 type-eyebrow text-tegel mb-5">
                <span className="h-px w-8 bg-tegel" aria-hidden="true" />
                Sands Entreprenad · sedan {company.grundades}
              </p>

              <h1 className="type-display lg:!text-[60px] xl:!text-[68px]">
                Din takläggare i Stockholm,
                <br className="hidden lg:block" /> med fast pris och{" "}
                {/* Tegelrött mot marinblått i stället för blå toning: den
                    varma färgen bär rubrikens löfte. */}
                <span className="text-tegel whitespace-nowrap">30 års garanti</span>
              </h1>

              {/* En rad i stället för brödtext plus prisrad. Priset ligger
                  kvar ovanför vikningen: broad match på "takläggare" drar
                  in ett tjugotal prisvarianter, och SEO.md kräver pris i
                  heron. Takbyte och takomläggning bär synonymerna. */}
              <p className="type-lead text-white/85 lg:max-w-[640px] mt-4 lg:mt-6">
                Takbyte och takomläggning{" "}
                <span className="font-extrabold text-white">
                  från {MATERIAL.betong.prisM2.toLocaleString("sv-SE")} kr/m² efter ROT.
                </span>{" "}
                Fast pris efter kostnadsfri takkontroll.
              </p>

              {/* data-hero-anchor: mobilbaren i botten tar över när det här
                  blocket skrollat ur bild. Första frågan ur offertflödet
                  står här; knappen leder till /offert där resten ligger
                  (dec 2026). Dessförinnan låg hela flödet i heron (beslut
                  1 nov 2026, Samuel). Leaden får formId home_hero som
                  tidigare, så källan i Sheets och GA4 är densamma. */}
              <div id="formular" className="scroll-mt-20 mt-6 lg:mt-9" data-hero-anchor>
                <OffertStart />
              </div>

              {/* Betyget och nyckeltalen på en rad under kortet. */}
              <div className="mt-5 lg:mt-6 flex flex-wrap items-center gap-x-6 gap-y-2.5 type-body-sm text-white/85">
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
                <p className="hidden sm:flex items-center gap-2">
                  <Bock ljus />
                  Upp till 30 års garanti, Monier Tätt tak
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── MÄRKEN ─────────────────────────────────
            Rad direkt under heron i stället för vita piller ovanpå bilden. */}
        <section className="bg-white border-b border-line">
          <div className="ram py-7 lg:py-9">
            <TrustBadgesRow className="sm:!justify-center lg:gap-6" />
          </div>
        </section>

        {/* ── OMDÖMEN ───────────────────────────────
            Den som sökt "takläggare" väljer firma, inte taktyp. Betyget som
            stor siffra, omdömena som en rad att bläddra i. */}
        <section className="luft bg-cream overflow-hidden">
          <div className="ram">
            <div className="grid lg:grid-cols-[minmax(0,400px)_minmax(0,1fr)] gap-10 lg:gap-16 items-start">
              <div className="fram">
                <Etikett>{AVG_RATING} av 5 från {TOTAL_REVIEWS} omdömen</Etikett>
                <h2 className="type-h2 text-ink">Därför väljer villaägare oss som takläggare</h2>

                <div className="mt-8 flex items-end gap-4">
                  <p className="text-[88px] lg:text-[120px] font-extrabold leading-[0.85] tracking-[-0.05em] text-navy" aria-hidden="true">
                    {AVG_RATING}
                  </p>
                  <div className="pb-1.5">
                    <Stjarnor storlek={22} />
                  </div>
                </div>

                <ul className="mt-8 border-t border-cream-strong">
                  {PLATFORM_STATS.map((p) => (
                    <li key={p.source} className="flex items-center justify-between gap-4 py-3.5 border-b border-cream-strong">
                      <span className="flex items-center gap-2.5 type-label text-ink">
                        <Plattformslogga source={p.source} />
                      </span>
                      <span className="type-body-sm text-muted tabular-nums">
                        <span className="font-bold text-ink">{p.snitt}</span> · {p.antal} st
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6">
                  <ArrowLink href="/omdomen">Se alla omdömen</ArrowLink>
                </div>
              </div>

              {/* data-nosnippet: Google ska inte plocka omdömestext som snippet. */}
              <div className="fram -mx-4 sm:-mx-6 lg:mx-0 lg:-mr-[max(2rem,calc((100vw-1320px)/2+2rem))] min-w-0" data-nosnippet>
                <Svep etikett="Omdömen">
                  {startsidaTestimonials.map((o) => (
                    <figure
                      key={`${o.name}-${o.datumISO}`}
                      className="group snap-start shrink-0 w-[84%] sm:w-[46%] lg:w-[400px] rounded-panel bg-white p-7 lg:p-9 flex flex-col border border-cream-strong transition-[transform,box-shadow] duration-300 ease-sands hover:-translate-y-1.5 hover:shadow-float"
                    >
                      <span className="block text-[72px] leading-[0.6] font-extrabold text-tegel h-8" aria-hidden="true">
                        &rdquo;
                      </span>
                      <blockquote className="type-body-lg text-ink mt-5 flex-1">
                        {o.text}
                      </blockquote>
                      <figcaption className="mt-7 pt-5 border-t border-line flex items-end justify-between gap-3">
                        <span>
                          <span className="block type-h5 text-ink">{o.name}</span>
                          <span className="block type-caption text-subtle mt-0.5">
                            {[o.tjanst, o.ort].filter(Boolean).join(" · ")}
                          </span>
                        </span>
                        <span className="text-right">
                          <Stjarnor storlek={13} />
                          <span className="mt-2 flex justify-end">
                            <Plattformslogga source={o.source} liten />
                          </span>
                        </span>
                      </figcaption>
                    </figure>
                  ))}
                </Svep>
              </div>
            </div>
          </div>
        </section>

        {/* ── PRIS ────────────────────────────────────
            Siffrorna kommer från lib/material.ts, så de följer med vid nästa
            prisjustering. Marinblått band med takbilden i bakgrunden, så
            att priset är sidans tydligaste hållpunkt efter heron. */}
        <section className="pa-morkt relative overflow-hidden bg-navy text-white luft">
          <Image
            src="/images/hero-priser.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-30"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(10,27,59,0.96) 0%, rgba(10,27,59,0.8) 50%, rgba(10,27,59,0.55) 100%), radial-gradient(60% 60% at 0% 0%, rgba(43,116,252,0.28), transparent 70%)",
            }}
          />
          <div className="relative ram">
            <div className="grid lg:grid-cols-[1fr_minmax(0,520px)] gap-10 lg:gap-20 items-start">
              <div className="fram">
                <Etikett ljus>Villa {FLAGGSKEPP_KVM} m², betongpannor, efter ROT</Etikett>
                <h2 className="type-h2 text-white">Vad kostar det att byta tak?</h2>
                <p className="mt-7 lg:mt-9 font-extrabold tracking-[-0.045em] leading-[0.9] text-[52px] sm:text-[80px] lg:text-[104px] tabular-nums">
                  <span className="block text-[0.34em] tracking-[-0.02em] leading-tight text-white/75 mb-1">från</span>
                  {kr(FLAGGSKEPP_PRIS)} <span className="text-tegel">kr</span>
                </p>

                <ul className="mt-9 grid sm:grid-cols-3 gap-3">
                  {(["betong", "tegel", "plat"] as const).map((m) => (
                    <li
                      key={m}
                      className="flex items-baseline justify-between gap-3 sm:block rounded-card border border-white/15 bg-white/[0.07] backdrop-blur-sm px-5 py-3.5 sm:py-4 transition-[background-color,border-color,transform] duration-300 ease-sands hover:bg-white/[0.14] hover:border-white/35 hover:-translate-y-1"
                    >
                      <span className="block type-caption text-white/75">{MATERIAL[m].namn}</span>
                      <span className="block type-h4 text-white sm:mt-1 tabular-nums">
                        <span className="type-body-sm font-medium text-white/75">från </span>
                        {kr(MATERIAL[m].prisM2)}
                        <span className="type-body-sm font-medium text-white/75"> kr/m²</span>
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="type-body-sm text-white/75 mt-5 max-w-xl">{RIKTPRIS_NOT}</p>

                <div className="mt-9 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-7 gap-y-2">
                  <ButtonLink href="/offert" size="lg">
                    Boka kostnadsfri takkontroll
                  </ButtonLink>
                  <ArrowLink href="/priser#offertflode" ljus>
                    Räkna på ditt eget tak
                  </ArrowLink>
                </div>
              </div>

              <div className="fram rounded-panel bg-white text-ink p-7 sm:p-9 lg:p-10 shadow-overlay">
                <h3 className="type-h4 text-ink">Detta ingår i takpaketet</h3>
                <ul className="mt-6 space-y-3.5">
                  {takpaket.map((t) => (
                    <li key={t} className="flex items-start gap-3 text-[15px] leading-snug text-body">
                      <Bock />
                      {t}
                    </li>
                  ))}
                </ul>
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
              </div>
            </div>
          </div>
        </section>

        {/* ── GARANTI ─────────────────────────────────
            Ankaret #monier används av Ads-länktillägget "30 års garanti".
            Bara Moniers garanti: Sands lämnar ingen egen hantverksgaranti. */}
        <section id="monier" className="scroll-mt-24 bg-white pt-16 lg:pt-24">
          <div className="ram">
            {/* Marinblå panel i stället för ett blått band (dec 2026): texten
                till vänster, Moniers garantimärke som ett kort ovanpå en
                närbild av takpannor till höger. */}
            <div className="fram pa-morkt group relative overflow-hidden rounded-panel bg-navy text-white grid lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)]">
              <div className="p-7 sm:p-10 lg:p-16">
                <Etikett ljus>Trygghet</Etikett>
                <h2 className="type-h2 text-white">Garantier som håller lika länge som taket</h2>
                <p className="type-body-lg text-white/85 mt-5 max-w-xl">
                  Monier-certifierad takläggare. Garantibeviset registreras
                  digitalt och kan alltid tas fram med ditt offertnummer.
                </p>
                <p className="mt-8 lg:mt-10 pt-7 lg:pt-8 border-t border-white/15 flex items-end gap-4">
                  <span className="font-extrabold leading-[0.8] tracking-[-0.05em] text-[72px] lg:text-[104px] text-white">
                    30<span className="text-tegel text-[0.45em] tracking-[-0.02em] ml-1.5">år</span>
                  </span>
                  <span className="type-body-sm text-white/75 pb-1">upp till, Monier Tätt tak</span>
                </p>
              </div>

              <div className="relative min-h-[260px] lg:min-h-0 flex items-center justify-center overflow-hidden">
                <Image
                  src="/images/taktyp-tegeltak.jpg"
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover transition-transform duration-[900ms] ease-sands group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(90deg, #0a1b3b 0%, rgba(10,27,59,0.55) 35%, rgba(10,27,59,0.25) 100%)",
                  }}
                />
                {/* Märket är 170 px brett i original, så det visas litet. */}
                <div className="relative my-8 rounded-card bg-white p-4 shadow-overlay rotate-3 transition-transform duration-500 ease-sands group-hover:rotate-0 group-hover:scale-105">
                  <Image
                    src="/images/monier-tatt-tak.jpg"
                    alt="Monier Tätt tak-garanti"
                    width={170}
                    height={252}
                    className="h-[178px] lg:h-[210px] w-auto"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── TAKTYPER ─────────────────────────────
            Fyra höga bildpaneler. På desktop vidgas den man pekar på och
            visar texten, de andra krymper. På mobil ligger de två och två. */}
        <section className="luft bg-white">
          <div className="ram">
            <div className="fram">
              <SectionHeader rubrik="Taktyper vi jobbar med" />
            </div>

            <div className="fram grid grid-cols-2 gap-3 sm:gap-4 lg:flex lg:gap-4 lg:h-[560px] group/paneler">
              {taktyper.map((t, i) => (
                <Link
                  key={t.slug}
                  href={`/tjanster/${t.slug}`}
                  className={`group relative block overflow-hidden rounded-card lg:rounded-panel bg-navy aspect-[3/4] lg:aspect-auto lg:min-w-0 lg:flex-1 lg:transition-[flex-grow] lg:duration-500 lg:ease-sands lg:hover:flex-[2.6] lg:focus-visible:flex-[2.6] ${
                    i === 0 ? "lg:group-[:not(:hover):not(:focus-within)]/paneler:flex-[2.6]" : ""
                  }`}
                >
                  <Image
                    src={t.image}
                    alt={t.title}
                    fill
                    sizes="(max-width: 1024px) 50vw, 40vw"
                    className="object-cover transition-transform duration-700 ease-sands group-hover:scale-[1.05]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-navy-deep/95 via-navy-deep/25 to-transparent"
                    aria-hidden="true"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 lg:top-5 lg:right-5 flex h-10 w-10 lg:h-12 lg:w-12 items-center justify-center rounded-full bg-white/15 backdrop-blur-md text-white border border-white/25 transition-[background-color,color,transform] duration-300 ease-sands group-hover:bg-white group-hover:text-ink group-hover:rotate-45"
                  >
                    <ArrowUpRight size={20} />
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 lg:p-7 text-white">
                    <h3 className="type-h4 lg:text-[28px] lg:whitespace-nowrap">{t.title}</h3>
                    {/* Texten syns alltid på mobil. På desktop fälls den ut
                        i den panel som är vidgad. */}
                    <p
                      className={`type-body-sm text-white/85 mt-1.5 lg:w-[300px] lg:grid lg:transition-[grid-template-rows,opacity] lg:duration-500 lg:ease-sands lg:grid-rows-[0fr] lg:opacity-0 lg:group-hover:grid-rows-[1fr] lg:group-hover:opacity-100 lg:group-focus-visible:grid-rows-[1fr] lg:group-focus-visible:opacity-100 ${
                        i === 0
                          ? "lg:group-[:not(:hover):not(:focus-within)]/paneler:grid-rows-[1fr] lg:group-[:not(:hover):not(:focus-within)]/paneler:opacity-100"
                          : ""
                      }`}
                    >
                      <span className="lg:overflow-hidden">{t.text}</span>
                    </p>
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
            säger samma sak. Numrerade kort som byter till marinblått när
            man pekar på dem. */}
        <section className="luft bg-cream">
          <div className="ram">
            <div className="fram">
              <SectionHeader
                rubrik="Takbyte, takomläggning eller reparation?"
                sidan={
                  <span className="hidden md:block">
                    <ArrowLink href="/tjanster/taklaggning">
                      Läs mer om takomläggning och takbyte
                    </ArrowLink>
                  </span>
                }
              />
            </div>

            <div className="fram flex overflow-x-auto snap-x snap-mandatory scroll-px-4 -mx-4 px-4 pb-3 gap-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:px-0 md:pb-0 md:overflow-visible md:grid md:grid-cols-3 lg:gap-5">
              {takalternativ.map((a, i) => (
                <div
                  key={a.rubrik}
                  className="group snap-start shrink-0 w-[84%] sm:w-[46%] md:w-auto relative flex flex-col overflow-hidden rounded-panel bg-white border border-cream-strong p-7 lg:p-10 transition-[transform,box-shadow] duration-500 ease-sands hover:-translate-y-2 hover:shadow-float"
                >
                  {/* Marinblå fyllning som växer upp från botten vid hover. */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-navy origin-bottom scale-y-0 transition-transform duration-500 ease-sands group-hover:scale-y-100"
                  />
                  <div className="relative flex flex-1 flex-col">
                    <p className="font-extrabold tracking-[-0.05em] leading-none text-[64px] lg:text-[88px] text-cream-strong transition-colors duration-500 group-hover:text-tegel" aria-hidden="true">
                      0{i + 1}
                    </p>
                    <h3 className="type-h3 text-ink mt-6 mb-3 transition-colors duration-500 group-hover:text-white">
                      {a.rubrik}
                    </h3>
                    <p className="type-body text-muted flex-1 transition-colors duration-500 group-hover:text-white/85">
                      {a.text}
                    </p>
                    <p className="type-body-sm font-bold text-ink border-t border-line pt-5 mt-7 transition-colors duration-500 group-hover:text-white group-hover:border-white/20">
                      {a.passar}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <p className="md:hidden text-center type-caption text-subtle mt-2">Svep för fler alternativ</p>
            <p className="md:hidden mt-4">
              <ArrowLink href="/tjanster/taklaggning">
                Läs mer om takomläggning och takbyte
              </ArrowLink>
            </p>
          </div>
        </section>

        {/* ── SENASTE PROJEKT (dynamisk fr Sanity) ────── */}
        <LatestProjekt />

        {/* ── MID-PAGE CTA ────────────────────
            En bild i full bredd med knapp i stället för ett andra formulär
            (dec 2026). Sidan hade tre formulär, varav två likadana.
            Formuläret finns kvar i heron och sist på sidan. */}
        <section className="pa-morkt relative overflow-hidden bg-navy-deep text-white">
          <div className="absolute inset-0 overflow-hidden">
            <Image
              src="/images/hero-offert.jpg"
              alt=""
              fill
              sizes="100vw"
              className="glid object-cover"
            />
          </div>
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(6,18,42,0.92) 0%, rgba(6,18,42,0.7) 45%, rgba(6,18,42,0.15) 100%)",
            }}
          />
          <div className="relative ram py-20 lg:py-36">
            <div className="fram max-w-2xl">
              <h2 className="type-h2 text-white">Redo att få ditt prisförslag?</h2>
              <p className="type-lead text-white/90 mt-5">
                Kostnadsfri takkontroll, fast pris efter besiktning.
                Svar inom 24 timmar.
              </p>
              <div className="mt-9">
                <ButtonLink href="/offert" size="lg" variant="inverse">
                  Boka kostnadsfri takkontroll
                </ButtonLink>
              </div>
            </div>
          </div>
        </section>

        {/* ── VÅR PROCESS ──────────────────────────
            Bilden i brett format överst, stegen som fyra kolumner under.
            Linjen ovanför varje steg fylls i tegelrött när man pekar. */}
        <section className="luft bg-white">
          <div className="ram">
            <div className="fram">
              <SectionHeader
                etikett="Hur vi jobbar"
                rubrik="Så jobbar din takläggare, steg för steg"
              />
            </div>

            <div className="fram relative aspect-[4/3] sm:aspect-[21/9] rounded-panel overflow-hidden bg-surface-muted">
              <Image
                src="/images/process-takomlaggning-bromma.jpg"
                alt="Nylagt tegeltak på villa i Bromma, sett från ovan med Sands Entreprenads ställningsbanderoll på fasaden"
                fill
                sizes="(max-width: 1320px) 100vw, 1320px"
                className="glid object-cover"
              />
            </div>

            <ol className="fram grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-9 mt-10 lg:mt-14">
              {process.map((s, i) => (
                <li key={s.rubrik} className="group relative pt-6">
                  <span className="absolute inset-x-0 top-0 h-[3px] rounded-full bg-line overflow-hidden" aria-hidden="true">
                    <span className={`block h-full bg-tegel origin-left transition-transform duration-500 ease-sands group-hover:scale-x-100 ${i === 0 ? "scale-x-100" : "scale-x-0"}`} />
                  </span>
                  <p className="type-eyebrow text-muted tabular-nums" aria-hidden="true">
                    Steg 0{i + 1}
                  </p>
                  <h3 className="type-h3 text-ink mt-3">{s.rubrik}</h3>
                  <p className="type-body text-muted mt-3">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── LÄCKAGE / SKADOR ──────────────────── */}
        <section className="luft bg-cream overflow-hidden">
          <div className="ram">
            {/* Bilden till höger på desktop. order-klasser i stället för
                omkastad DOM, så mobil behåller bild före text. */}
            <div className="grid lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-20 items-center">
              <div className="fram relative lg:order-2">
                {/* Tegelröd platta bakom bilden, förskjuten nedåt höger. */}
                <span className="absolute -bottom-4 -right-4 lg:-bottom-6 lg:-right-6 h-2/3 w-2/3 rounded-panel bg-tegel" aria-hidden="true" />
                <div className="group relative aspect-[4/3] lg:aspect-[5/4] rounded-panel overflow-hidden bg-surface-muted">
                  <Image
                    src="/images/bromma-tak-fore.jpg"
                    alt="Slitet tegeltak med urblekta och skadade pannor, sett ovanifrån"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-sands group-hover:scale-[1.04]"
                  />
                </div>
              </div>
              <div className="fram lg:order-1">
                <h2 className="type-h2 text-ink mb-7">Läcker taket? Fuktskador, ruttna läkt eller trasiga pannor?</h2>
                <p className="type-body-lg text-muted mb-5">
                  Ett läckande tak kan snabbt leda till mögel, röta och dyra
                  följdskador på konstruktionen. Ju längre du väntar, desto
                  dyrare blir det. Vi erbjuder kostnadsfri takkontroll i hela
                  Stockholms län, ofta samma vecka.
                </p>
                <p className="type-body-lg text-muted mb-9">
                  Våra takläggare inspekterar taket på plats, identifierar
                  problemet och ger
                  dig ett fast pris på åtgärd. Totalentreprenad enligt ABT 06,
                  du slipper samordna och får ett enda kontrakt.
                </p>
                <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-7 gap-y-2">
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
        <section className="pa-morkt relative overflow-hidden luft bg-navy text-white">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(50% 70% at 100% 0%, rgba(43,116,252,0.3), transparent 65%)" }}
          />
          <div className="relative ram">
            <div className="grid lg:grid-cols-[minmax(0,460px)_1fr] gap-10 lg:gap-20 items-start">
              <div className="fram">
                <Etikett ljus>Stockholms län</Etikett>
                <h2 className="type-h2 text-white">Takläggare i hela Stockholms län</h2>
                {/* Enda stället på startsidan som nämner stadsdelarna, så att
                    sidan kopplas till Stockholms stad och inte bara länet. */}
                <p className="type-body-lg text-white/80 mt-6">
                  Vi lägger tak i hela Stockholms stad, från Bromma och
                  Hässelby i väster till Enskede och Farsta i söder, och i alla
                  kranskommuner runt om. Välj ditt område för priser, projekt
                  och omdömen nära dig.
                </p>
                <div className="mt-6">
                  <ArrowLink href="/omraden" ljus>Alla områden</ArrowLink>
                </div>
              </div>

              <div className="fram flex flex-wrap gap-2 sm:gap-2.5">
                {omraden.map((o) => (
                  <Link
                    key={o.slug}
                    href={`/omraden/${o.slug}`}
                    className="inline-flex items-center h-11 lg:h-12 px-4 sm:px-5 rounded-full border border-white/20 bg-white/[0.06] text-[15px] font-semibold text-white transition-[background-color,color,border-color,transform] duration-200 ease-sands hover:bg-white hover:text-ink hover:border-white hover:-translate-y-0.5"
                  >
                    {o.name}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/basta-taklaggare-stockholm"
              target="_blank"
              rel="noopener noreferrer"
              className="fram group mt-12 lg:mt-20 rounded-panel bg-white text-ink p-7 sm:p-9 lg:p-11 flex flex-col lg:flex-row lg:items-center justify-between gap-6 transition-[transform,box-shadow] duration-300 ease-sands hover:-translate-y-1 hover:shadow-overlay"
            >
              <div className="max-w-2xl">
                <h3 className="type-h3 text-ink mb-2.5">
                  Hur väljer du Stockholms bästa takläggare?
                </h3>
                <p className="type-body text-muted">
                  7 kriterier att gå igenom, 5 saker att vara extra noga med och 10 frågor som är bra att ställa innan du skriver kontrakt.
                </p>
              </div>
              <span className="shrink-0 inline-flex items-center gap-3 type-h5 text-ink">
                Läs köpguiden
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-white transition-[background-color,transform] duration-300 ease-sands group-hover:bg-tegel group-hover:text-ink group-hover:rotate-45" aria-hidden="true">
                  <ArrowUpRight size={20} />
                </span>
              </span>
            </Link>
          </div>
        </section>

        {/* ── FAQ ─────────────────────────────────── */}
        <section className="luft bg-white">
          <div className="ram">
            <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-8 lg:gap-24 items-start">
              <div className="fram lg:sticky lg:top-28">
                <Etikett>Vanliga frågor</Etikett>
                <h2 className="type-h2 text-ink">Vanliga frågor om takläggare i Stockholm</h2>
                <div className="hidden lg:block mt-9">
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
              <div className="fram">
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
            Sidans sista formulär ovanpå en bild i full bredd. */}
        <section className="pa-morkt relative overflow-hidden bg-navy-deep text-white luft">
          <Image
            src="/images/hero-start-desktop.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(6,18,42,0.94) 0%, rgba(6,18,42,0.78) 50%, rgba(6,18,42,0.5) 100%)",
            }}
          />
          <div className="relative ram">
            <div className="grid lg:grid-cols-[1fr_480px] gap-10 lg:gap-20 items-center">
              <div className="fram">
                <Etikett ljus>Sista steget</Etikett>
                <h2 className="type-display text-white">Boka kostnadsfri takkontroll</h2>
                <p className="type-lead text-white/90 max-w-xl mt-6">
                  Vi inspekterar taket på plats och lämnar ett komplett fast
                  pris inom 72 timmar. Helt utan förpliktelser.
                </p>
              </div>
              <div className="fram text-left">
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
