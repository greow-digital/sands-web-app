import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LeadForm from "@/components/LeadForm";
import TjanstHero from "@/components/tjanst/TjanstHero";
import Bocklista from "@/components/tjanst/Bocklista";
import Tabell from "@/components/sektioner/Tabell";
import Stegkort from "@/components/sektioner/Stegkort";
import FaqSektion from "@/components/sektioner/FaqSektion";
import AvslutCta from "@/components/sektioner/AvslutCta";
import SectionHeader from "@/components/ui/SectionHeader";
import Etikett from "@/components/ui/Etikett";
import Pilbricka from "@/components/ui/Pilbricka";
import { ArrowLink, ButtonLink } from "@/components/ui/Button";
import { getTjanst } from "@/lib/tjanster";
import OmdomenInline from "@/components/OmdomenInline";
import { takTestimonials } from "@/lib/testimonials";
import OmradenInline from "@/components/OmradenInline";
import {
  prisEfterRot,
  omlaggningPrisEfterRot,
  FLAGGSKEPP_PRIS,
  RIKTPRIS_NOT,
} from "@/lib/material";
import RelateradeProjekt from "@/components/RelateradeProjekt";
import TaktestCta from "@/components/TaktestCta";
import { client } from "@/sanity/lib/client";
import { ALL_PROJEKT_QUERY } from "@/sanity/lib/queries";
import type { ProjektCard } from "@/sanity/lib/types";
import { pageMeta } from "@/lib/seo";
import {
  FAQ_BYGGLOV,
  FAQ_MATERIAL,
  FAQ_MONIER,
  FAQ_ROT,
  FAQ_SNORAS,
} from "@/lib/faq-snippets";
import SourcesFooter from "@/components/SourcesFooter";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = pageMeta({
  path: "/tjanster/taklaggning",
  title: "Takbyte & takomläggning Stockholm | fast pris | Sands",
  description:
    "Takbyte och takomläggning i Stockholm med fast pris och upp till 30 års Monier-garanti. Slipp bygglov sedan dec 2025. Prisförslag inom 72 h efter besöket.",
});

// Pris-formel matchar Takräknaren (inkl 25 % moms, ROT-cap 50 000 kr).
// MaterialFactor: betong = 1.0, tegel ≈ 1.25, plåt ≈ 1.5 (baseline från
// "från X kr/m²"-priserna på startsidan).
function formatKr(n: number) {
  // Avrunda till närmaste tusental
  const rounded = Math.round(n / 1000) * 1000;
  return rounded.toLocaleString("sv-SE") + " kr";
}

// SEO.md §4: prispunkter prefixas alltid med "från", aldrig ett naket belopp
// som kan läsas som ett slutpris.
function franKr(n: number) {
  return `Från ${formatKr(n)}`;
}

// Sidan har en fokuserad introduktions-FAQ + de delade snippets för
// regler/garantier (FAQ_ROT, FAQ_BYGGLOV, FAQ_MONIER, FAQ_SNORAS).
const faqIntro = [
  {
    q: "Vad är skillnaden mellan takbyte, takomläggning och takrenovering?",
    a: "Takbyte innebär att hela taket rivs och ersätts med nytt material (pannor, papp, läkt). Takomläggning innebär att vi behåller befintliga pannor men byter underlagspapp och läkt, du sparar 25-35 % mot fullt byte om pannorna är hela. Takrenovering är riktade punktinsatser (laga läckage, byta enstaka pannor, nya hängrännor) utan att hela taket görs om.",
  },
  {
    q: "Hur vet jag vilket alternativ jag behöver?",
    a: "Boka kostnadsfri takkontroll så bedömer vi tillsammans. Som tumregel: tak under 30 år med hela pannor klarar omläggning, tak över 35 år eller med läckage på flera ställen behöver byte, isolerade problem klarar renovering.",
  },
  {
    q: "Hur länge tar ett takbyte?",
    a: "5-10 arbetsdagar för en normalstor villa, beroende på storlek, material och komplexitet. Omläggning tar oftast 4-7 dagar. Vi täcker alltid taket med presenningar varje kväll.",
  },
  {
    q: "Vilket material ska jag välja?",
    a: "Betongpannor är prisvärt och håller 40-60 år. Tegel ger klassiskt utseende och håller 50-100 år. Plåttak (bandtäckt) håller 40-70 år och har lägst underhåll. Papp/asfalt 20-30 år. Vi går igenom valet på besöket utifrån din villa.",
  },
  {
    q: "Vad ingår i det fasta priset?",
    a: "Rivning, bortforsling, ny underlagspapp, ströläkt och bärläkt, nya pannor eller plåt, hängrännor och stuprör, vindskivor, plåtdetaljer, ställning och container. Slutkontroll ingår också. Inga dolda kostnader.",
  },
  {
    q: "Vad kan tillkomma i pris?",
    a: "Råspontbyte vid omfattande rötskador (vanligaste tillägget), eternitsanering om gammalt asbesttak finns, takkupor eller fönster utöver standard, samt extra ställning vid svår tillgänglighet. Allt kommuniceras innan arbete påbörjas.",
  },
  {
    q: "Behöver jag flytta saker eller bo någon annanstans?",
    a: "Nej. Dammbildning är minimal och du kan bo kvar hela tiden. Vi arbetar 07:00-17:00 vardagar. Eventuella känsliga föremål på vinden bör täckas över.",
  },
];

// Sammanslagen lista för JSON-LD + FAQ-rendering på sidan.
const faq = [
  ...faqIntro,
  ...FAQ_BYGGLOV,
  ...FAQ_ROT,
  ...FAQ_MONIER,
  ...FAQ_MATERIAL,
  ...FAQ_SNORAS,
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const serviceLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Takläggning",
  name: "Takbyte, takomläggning och takrenovering",
  provider: {
    "@type": "RoofingContractor",
    name: "Sands Entreprenad Stockholm AB",
    url: "https://www.sandsab.se",
    telephone: "+46-8-28-38-88",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      reviewCount: "54",
      bestRating: "5",
    },
  },
  areaServed: {
    "@type": "GeoCircle",
    geoMidpoint: {
      "@type": "GeoCoordinates",
      latitude: "59.33",
      longitude: "18.07",
    },
    geoRadius: "70000",
  },
  description:
    "Komplett takbyte, takomläggning och takrenovering i Stockholms län. Fast pris, 30 års Monier-garanti, ROT-avdrag tillämpas.",
};

const LANK = "font-semibold text-link hover:underline underline-offset-4";

// Frågan och knappen efter varje tjänsteblock. Tidigare slutade alla tre
// blocken i en pristabell utan väg vidare, och det var 7 600 px till
// nästa konverteringspunkt.
function Vidare({ children }: { children: ReactNode }) {
  return (
    <div className="pa-morkt relative overflow-hidden rounded-panel bg-navy text-white p-7 sm:p-9 mt-10">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(60% 90% at 100% 0%, rgba(43,116,252,0.32), transparent 70%)" }}
        aria-hidden="true"
      />
      <div className="relative flex flex-col xl:flex-row xl:items-center justify-between gap-6">
        <p className="type-h4 text-white max-w-md">{children}</p>
        <ButtonLink href="/offert" size="lg" className="self-start xl:self-auto shrink-0">
          Boka kostnadsfri takkontroll
        </ButtonLink>
      </div>
    </div>
  );
}

// Bild på förskjuten sandfärgad platta, som i startsidans läckagesektion.
function Plattbild({ src, alt, hoger = false }: { src: string; alt: string; hoger?: boolean }) {
  return (
    <div className="relative">
      <span
        className={`absolute -bottom-4 lg:-bottom-6 h-2/3 w-2/3 rounded-panel bg-sand ${
          hoger ? "-right-4 lg:-right-6" : "-left-4 lg:-left-6"
        }`}
        aria-hidden="true"
      />
      <div className="group relative aspect-[4/3] lg:aspect-[5/4] rounded-panel overflow-hidden bg-navy">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 ease-sands group-hover:scale-[1.04]"
        />
      </div>
    </div>
  );
}

export default async function TaklaggningPage() {
  const allaProjekt = (await client.fetch(ALL_PROJEKT_QUERY)) as ProjektCard[];
  const tjanstProjekt = allaProjekt
    .filter((p) => {
      const t = (p.typ ?? "").toLowerCase();
      return (
        t.includes("takbyte") ||
        t.includes("takomlägg") ||
        t.includes("takläggning") ||
        t.includes("takrenov")
      );
    })
    .slice(0, 6);

  // Hero-bild per service-sektion. Tre distinkta villa-bilder från
  // /public/images så varje sektion får sin egen visuella anchor.
  // (Tidigare Sanity-baserad logik tenderade att landa på samma fallback
  // för flera sektioner när typ-fältet inte matchade tydligt.)
  const serviceImages = {
    takbyte: {
      src: "/images/bromma-tak-takbyte.webp",
      alt: "Villa i Bromma med nytt tegeltak efter takbyte av Sands Entreprenad",
    },
    omlaggning: {
      src: "/images/bromma-tak-efter.webp",
      alt: "Nylagt tvåkupigt lertegel sett ovanifrån efter takomläggning",
    },
    renovering: {
      src: "/images/hero-sands-construction.webp",
      alt: "Takrenovering av Sands Entreprenad",
    },
  } as const;

  // Prismatris för jämförelsetabellen. Linjär modell från lib/material
  // (= /priser + kalkylatorn). Flaggskeppet (betong 140 m²) använder det
  // kanoniska 169 000 så exemplet matchar resten av sajten. Omläggnings-
  // raderna går via omlaggningPrisEfterRot, alltså samma modell som takbyte
  // med den gemensamma omläggningsfaktorn, inte en egen uträkning här.
  const priser = {
    takbyte: {
      betong140: FLAGGSKEPP_PRIS,
      betong120: prisEfterRot("betong", 120),
      tegel140: prisEfterRot("tegel", 140),
      plat165: prisEfterRot("plat", 165),
    },
    omlaggning: {
      betong140: omlaggningPrisEfterRot("betong", 140),
      betong120: omlaggningPrisEfterRot("betong", 120),
      tegel140: omlaggningPrisEfterRot("tegel", 140),
      betong165: omlaggningPrisEfterRot("betong", 165),
    },
  };

  const vagar = [
    {
      anchor: "takbyte",
      title: "Takbyte",
      desc: "Hela taket rivs och ersätts: nya pannor eller plåt, ny underlagspapp, ny läkt. När det är dags",
      when: "Tak över 35 år, läckage på flera ställen, vittrade pannor.",
      from: formatKr(priser.takbyte.betong140),
      fromLabel: "140 m² betong efter ROT",
    },
    {
      anchor: "takomlaggning",
      title: "Takomläggning",
      desc: "Befintliga pannor lyfts av, nytt undertak monteras (papp + läkt), pannorna läggs tillbaka.",
      when: "Tak under 30 år, pannor i bra skick men undertaket slutkört.",
      from: formatKr(priser.omlaggning.betong140),
      fromLabel: "140 m² betong efter ROT",
    },
    {
      anchor: "takrenovering",
      title: "Takrenovering",
      desc: "Riktade punktinsatser: laga läckage, byta enstaka pannor, nya hängrännor, plåtdetaljer.",
      when: "Isolerade problem, taket annars i bra skick, säljförberedelse.",
      from: "ca 5 000 kr",
      fromLabel: "Beror helt på arbetets omfattning",
    },
  ];

  const andra = [
    {
      href: "/tjanster/takbesiktning",
      id: "takbesiktning",
      title: "Takbesiktning",
      desc: "Kostnadsfri inspektion av takets skick av certifierad takläggare. Vi går upp på taket, ger ärlig bedömning och fast pris om åtgärd behövs.",
      cta: "Läs om takbesiktning",
    },
    {
      href: "/tjanster/taksakerhet",
      id: "taksakerhet",
      title: "Taksäkerhet",
      desc: "Snörasskydd, takstegar, gångbryggor och säkerhetsräcken enligt BBR och SS 831335. Lagkrav vid taklutning över 1:3 eller fasadhöjd över 8 m.",
      cta: "Läs om taksäkerhet",
    },
  ];

  return (
    <>
      <Header overHero />
      {/*
        Sajtens tyngsta sida, omgjord i fas D (dec 2026). Innehållet och
        ordningen är desamma. Tre formulär har blivit två: offertstarten i
        heron och formuläret i avslutningen. Sidospaltens formulär är
        borta, och varje tjänsteblock slutar i en knapp till /offert.
      */}
      <main className="bg-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />

        <TjanstHero
          etikett="Takläggning"
          rubrik="Takbyte, takomläggning &"
          rubrikAccent="takrenovering"
          ingress="Komplett takbyte, omläggning av befintliga pannor eller riktade punktinsatser i Stockholm och hela länet. Fast pris efter kostnadsfri takkontroll, 30 års Monier-garanti, ROT-avdrag direkt på fakturan. Sedan 1 dec 2025 krävs inget bygglov för takbyte på villa."
          smulor={[
            { label: "Hem", href: "/" },
            { label: "Tjänster", href: "/tjanster" },
            { label: "Takläggning" },
          ]}
          bild="/images/bromma-tak-hero.webp"
          bildAlt="Villa i Stockholm med nylagt tak"
          sida="/tjanster/taklaggning"
          fran="taklaggning"
        />

        {/* ── BEVISBAND ──────────────────────────── */}
        <OmdomenInline
          heading="Vad kunderna säger om vår takläggning"
          pool={takTestimonials}
          match={["takläggning", "takbyte", "takomläggning"]}
          limit={3}
        />

        {/* ── BESLUTSHJÄLP ─────────────────────────
            Tre numrerade kort som fylls med marinblått när man pekar på
            dem, som på startsidan. Varje kort leder till sitt avsnitt. */}
        <section className="luft bg-white">
          <div className="ram">
            <SectionHeader
              className="fram mb-8 lg:mb-12"
              etikett="Vilken tjänst behöver jag?"
              rubrik="Tre vägar, en kontakt"
              ingress={
                <>
                  Våra takläggare går igenom takets skick vid en kostnadsfri
                  takkontroll och rekommenderar det alternativ som faktiskt
                  löser ditt problem.
                  Du betalar bara för det du behöver. Osäker på vem du ska anlita?
                  Vår guide till att{" "}
                  <Link href="/basta-taklaggare-stockholm" className={LANK}>
                    välja bästa takläggare i Stockholm
                  </Link>{" "}
                  går igenom vad du bör kolla först, och vi listar de konkreta
                  kontrollerna i guiden om att anlita en{" "}
                  <Link href="/blogg/certifierad-taklaggare" className={LANK}>
                    certifierad takläggare
                  </Link>
                  .
                </>
              }
            />

            <div className="fram grid md:grid-cols-3 gap-4 lg:gap-5">
              {vagar.map((opt, i) => (
                <a
                  key={opt.anchor}
                  href={`#${opt.anchor}`}
                  className="group relative flex flex-col overflow-hidden rounded-panel bg-cream border border-cream-strong p-7 lg:p-10 transition-[transform,box-shadow] duration-500 ease-sands hover:-translate-y-2 hover:shadow-float"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-navy origin-bottom scale-y-0 transition-transform duration-500 ease-sands group-hover:scale-y-100"
                  />
                  <div className="relative flex flex-1 flex-col">
                    <p
                      className="font-extrabold tracking-[-0.05em] leading-none text-[64px] lg:text-[88px] text-navy/10 transition-colors duration-500 group-hover:text-sand"
                      aria-hidden="true"
                    >
                      0{i + 1}
                    </p>
                    <h3 className="type-h3 text-ink mt-6 mb-3 transition-colors duration-500 group-hover:text-white">
                      {opt.title}
                    </h3>
                    <p className="type-body text-muted transition-colors duration-500 group-hover:text-white/85">
                      {opt.desc}
                    </p>
                    <p className="type-body-sm text-muted mt-4 flex-1 transition-colors duration-500 group-hover:text-white/75">
                      <strong className="text-ink transition-colors duration-500 group-hover:text-white">Passar:</strong>{" "}
                      {opt.when}
                    </p>
                    <div className="border-t border-cream-strong pt-5 mt-7 transition-colors duration-500 group-hover:border-white/20">
                      {/* "Från" står på samma rad som priset. Tidigare låg det
                          i den grå raden under, vilket gjorde att siffran läste
                          som ett fast pris. SEO.md §4 kräver att prispunkter
                          alltid prefixas med "från". */}
                      <p className="type-h3 text-ink tabular-nums transition-colors duration-500 group-hover:text-white">
                        Från {opt.from}
                      </p>
                      <p className="type-caption text-subtle mt-1 transition-colors duration-500 group-hover:text-white/70">
                        {opt.fromLabel}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-3 type-label text-ink mt-6 transition-colors duration-500 group-hover:text-white">
                      Läs mer
                      <span
                        aria-hidden="true"
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-white transition-[background-color,color,transform] duration-300 ease-sands group-hover:bg-white group-hover:text-ink group-hover:rotate-90"
                      >
                        <ArrowRight size={16} />
                      </span>
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ── VAD INGÅR ALLTID ───────────────────
            Marinblå panel på vit yta, som garantisektionen på startsidan. */}
        <section className="bg-white pb-[72px] lg:pb-32">
          <div className="ram">
            <div className="fram pa-morkt relative overflow-hidden rounded-panel bg-navy text-white p-7 sm:p-10 lg:p-16">
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: "radial-gradient(50% 80% at 100% 0%, rgba(43,116,252,0.3), transparent 65%)" }}
                aria-hidden="true"
              />
              <div className="relative grid lg:grid-cols-[1fr_1.6fr] gap-8 lg:gap-16 items-start">
                <div>
                  <Etikett ljus>Trygghet</Etikett>
                  <h2 className="type-h2 text-white">Vad ingår alltid i vårt fasta pris</h2>
                </div>
                <Bocklista
                  ljus
                  kolumner={2}
                  className="lg:pt-2"
                  punkter={[
                    "Kostnadsfri takkontroll och uppmätning",
                    "Material i högsta kvalitetsklass (Monier-system)",
                    "Borttransport av gammalt material",
                    "Daglig presenningstäckning under arbetet",
                    "30 års Monier tätt-tak-garanti",
                    "ROT-avdrag direkt på fakturan (vi sköter ansökan)",
                    "Ansvars- och allriskförsäkring",
                    "F-skattsedel och ABT-06-kontrakt",
                  ]}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── DETALJER: TAKBYTE ───────────────────
            Bilden i brett format överst, rubriken står kvar till vänster
            medan text, listor och tabeller skrollar förbi till höger. */}
        <section id="takbyte" className="luft bg-cream scroll-mt-16 lg:scroll-mt-20">
          <div className="ram">
            <div className="fram relative aspect-[4/3] sm:aspect-[21/9] rounded-panel overflow-hidden bg-navy mb-10 lg:mb-16">
              <Image
                src={serviceImages.takbyte.src}
                alt={serviceImages.takbyte.alt}
                fill
                sizes="(max-width: 1320px) 100vw, 1320px"
                className="glid object-cover"
              />
            </div>

            <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-8 lg:gap-24 items-start">
              <div className="fram lg:sticky lg:top-28">
                <Etikett>Komplett takbyte</Etikett>
                <h2 className="type-h2 text-ink">Takbyte i Stockholm: fast pris, 30 års garanti</h2>
                <div className="hidden lg:block mt-9">
                  <ButtonLink href="/offert" size="lg">
                    Boka kostnadsfri takkontroll
                  </ButtonLink>
                </div>
              </div>

              <div className="fram min-w-0">
                <div className="type-body-lg text-muted space-y-5">
                  <p>
                    Vi river hela det gamla taket, byter råspont där det behövs,
                    lägger ny underlagspapp och tar på en helt ny taktäckning i{" "}
                    <Link href="/tjanster/betongtak" className={LANK}>
                      betong
                    </Link>
                    ,{" "}
                    <Link href="/tjanster/tegeltak" className={LANK}>
                      tegel
                    </Link>
                    ,{" "}
                    <Link href="/tjanster/plattak" className={LANK}>
                      plåt
                    </Link>{" "}
                    eller{" "}
                    <Link href="/tjanster/papptak" className={LANK}>
                      papp
                    </Link>
                    . Som certifierad Monier
                    Takpartner sedan 2016 ingår upp till 30 års tätt-tak-garanti
                    vid komplett byte med Moniers taksystem.
                  </p>
                  <p>
                    Fast pris efter besiktning, inga tillägg under vägen. Sedan
                    1 december 2025 krävs inte längre bygglov för takbyte på en-
                    och tvåfamiljshus, även vid byte av taktyp. Hela arbetet
                    regleras i ett ABT-06-kontrakt. Vi arbetar i första hand i
                    Stockholms län, från innerstaden till{" "}
                    <Link href="/omraden/norrtalje" className={LANK}>
                      takbyte i Norrtälje
                    </Link>{" "}
                    och Roslagen. Se{" "}
                    <Link href="/omraden" className={LANK}>
                      alla orter vi arbetar i
                    </Link>
                    .
                  </p>
                </div>

                <h3 className="type-h3 text-ink mt-12 mb-6">Detta ingår i ett komplett takbyte</h3>
                <div className="rounded-panel bg-white border border-cream-strong p-7 sm:p-9">
                  <Bocklista
                    kolumner={2}
                    punkter={[
                      "Rivning och bortforsling av gammalt tak",
                      "Byte av råspont där det behövs",
                      "Ny underlagspapp (Icopal Flexilight Prima)",
                      "Bär- och ströläkt 25×48 mm",
                      "Nya pannor eller plåt, ditt materialval",
                      "Hängrännor och stuprör",
                      "Vindskivor, nockplåt, ventilationshuvor",
                      "Plåtdetaljer kring skorsten",
                      "Ställning, container och bortforsling",
                      "Slutkontroll och dokumentation",
                    ]}
                  />
                  {/* Takets lager i genomskärning. Bilden hör till tjänsten
                      i lib/tjanster.ts och visades tidigare bara på
                      tjänsteöversikten. */}
                  <Image
                    src="/images/takdiagram.jpg"
                    alt="Takets uppbyggnad: råspont, underlagspapp, ströläkt, bärläkt och takpannor"
                    width={900}
                    height={514}
                    sizes="(max-width: 1024px) 100vw, 640px"
                    className="w-full h-auto rounded-card mt-8"
                  />
                </div>

                <h3 className="type-h3 text-ink mt-12 mb-4">Riktpriser takbyte (efter ROT)</h3>
                <Tabell
                  beskrivning="Riktpriser takbyte efter ROT"
                  kolumner={[{ rubrik: "Storlek" }, { rubrik: "Material" }, { rubrik: "Pris efter ROT", siffra: true }]}
                  rader={[
                    ["120 m²", "Betongpannor", franKr(priser.takbyte.betong120)],
                    ["140 m²", "Tegelpannor", franKr(priser.takbyte.tegel140)],
                    ["165 m²", "Plåttak (bandtäckt)", franKr(priser.takbyte.plat165)],
                  ]}
                  fotnot={<>{RIKTPRIS_NOT} Avser sadeltak utan större genomföringar.</>}
                />
                <div className="mt-4">
                  <ArrowLink href="/priser#takraknare">Räkna ut ditt pris i Takräknaren</ArrowLink>
                </div>

                <Vidare>&quot;Vill du veta vad ett komplett takbyte kostar på just ditt tak?&quot;</Vidare>

                <h3 className="type-h3 text-ink mt-12 mb-4">Hur länge håller olika takmaterial?</h3>
                {/* Varje material länkar till sin egen sida. Materialdjupet
                    ska ligga där, inte här: den här sidan äger takbyte och
                    omläggning, materialsidorna äger "tegeltak stockholm",
                    "betongtak stockholm" osv. */}
                <Tabell
                  beskrivning="Förväntad livslängd per takmaterial"
                  kolumner={[{ rubrik: "Material" }, { rubrik: "Förväntad livslängd", siffra: true }]}
                  rader={[
                    ["Betongpannor", "40-60 år", "/tjanster/betongtak"],
                    ["Tegelpannor", "50-100 år", "/tjanster/tegeltak"],
                    ["Plåttak (bandtäckt)", "40-70 år", "/tjanster/plattak"],
                    ["Papp / asfalt", "20-30 år", "/tjanster/papptak"],
                  ].map(([m, l, href]) => [
                    <Link key={href} href={href} className={LANK}>
                      {m}
                    </Link>,
                    l,
                  ])}
                  fotnot="Branschstandard. Faktisk livslängd beror på utförande, lutning och underhåll. Klicka på ett material för pris, för- och nackdelar och referensprojekt för just den taktypen."
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── DETALJER: TAKOMLÄGGNING ───────────── */}
        <section id="takomlaggning" className="luft bg-white overflow-hidden scroll-mt-16 lg:scroll-mt-20">
          <div className="ram">
            <div className="grid lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-20 items-center">
              <div className="fram lg:order-2">
                <Plattbild src={serviceImages.omlaggning.src} alt={serviceImages.omlaggning.alt} hoger />
              </div>
              <div className="fram lg:order-1">
                <Etikett>Takomläggning</Etikett>
                <h2 className="type-h2 text-ink mb-7">Behåll dina pannor, byt det som faktiskt är slut</h2>
                <p className="type-body-lg text-muted">
                  Är dina takpannor i bra skick men underlagspappen 25+ år gammal?
                  Då räcker det med takomläggning. Vi lyfter av pannorna, byter
                  underlagspapp och läkt, lägger tillbaka dina befintliga pannor och
                  ersätter eventuella trasiga. Du sparar 25–35 % mot komplett
                  takbyte och får ändå ett tak som håller 25–30 år till. 30 års
                  Monier-garanti gäller vid omläggning med Moniers taksystem.
                </p>
              </div>
            </div>

            <div className="fram grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-24 items-start mt-16 lg:mt-24">
              <div className="rounded-panel bg-cream border border-cream-strong p-7 sm:p-9">
                <h3 className="type-h4 text-ink mb-6">Detta ingår i omläggningen</h3>
                <Bocklista
                  punkter={[
                    "Av- och pålyft av befintliga pannor",
                    "Ny underlagspapp (Icopal Flexilight Prima)",
                    "Ny ströläkt och bärläkt",
                    "Ersättning av enstaka trasiga pannor",
                    "Hängrännor och stuprör vid behov",
                    "Plåtdetaljer kring skorsten och genomföringar",
                    "Ställning och container",
                    "Slutkontroll",
                  ]}
                />
              </div>

              <div className="min-w-0">
                <h3 className="type-h3 text-ink mb-4">Riktpriser omläggning (efter ROT)</h3>
                <Tabell
                  beskrivning="Riktpriser omläggning efter ROT"
                  kolumner={[{ rubrik: "Storlek" }, { rubrik: "Material" }, { rubrik: "Pris", siffra: true }]}
                  rader={[
                    ["120 m²", "Betong", franKr(priser.omlaggning.betong120)],
                    ["140 m²", "Tegel", franKr(priser.omlaggning.tegel140)],
                    ["165 m²", "Betong", franKr(priser.omlaggning.betong165)],
                  ]}
                  fotnot={
                    <>
                      {RIKTPRIS_NOT} Ligger 25–35 % under motsvarande komplett
                      takbyte, pannornas skick avgör i slutändan.
                    </>
                  }
                />
                <div className="mt-4">
                  <ArrowLink href="/priser">Se fullständig prislista för takbyte och omläggning</ArrowLink>
                </div>

                <Vidare>
                  &quot;Osäker på om pannorna håller för en omläggning? Vi bedömer dem på plats.&quot;
                </Vidare>
              </div>
            </div>
          </div>
        </section>

        {/* ── DETALJER: TAKRENOVERING ───────────── */}
        <section id="takrenovering" className="luft bg-cream overflow-hidden scroll-mt-16 lg:scroll-mt-20">
          <div className="ram">
            <div className="grid lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-20 items-center">
              <div className="fram">
                <Plattbild src={serviceImages.renovering.src} alt={serviceImages.renovering.alt} />
              </div>
              <div className="fram">
                <Etikett>Takrenovering</Etikett>
                <h2 className="type-h2 text-ink mb-7">Punktinsatser för det som faktiskt är trasigt</h2>
                <p className="type-body-lg text-muted">
                  Inte hela taket behöver göras om. Ibland räcker det med riktade
                  insatser, en{" "}
                  <Link href="/blogg/taket-lacker" className={LANK}>
                    lokal lagning när taket läcker
                  </Link>
                  , byte av enstaka pannor,
                  nya hängrännor eller plåtdetaljer. Vi gör en kostnadsfri
                  takkontroll, ger fast pris på det som behövs och du betalar bara
                  för det vi faktiskt utför.
                </p>
              </div>
            </div>

            <div className="fram grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-24 items-start mt-16 lg:mt-24">
              <div className="rounded-panel bg-white border border-cream-strong p-7 sm:p-9">
                <h3 className="type-h4 text-ink mb-6">Vad takrenovering omfattar</h3>
                <Bocklista
                  punkter={[
                    "Lokala lagningar vid läckage",
                    "Byte av enstaka skadade pannor",
                    "Förstärkning av råspont vid svaga partier",
                    "Nya hängrännor och stuprör",
                    "Nya plåtdetaljer (vindskivor, nockplåt)",
                    "Byte av takfönster",
                    "Snörasskydd och takstegar",
                    "Skorstensrenovering (yttre)",
                  ]}
                />
              </div>

              <div className="min-w-0">
                <h3 className="type-h3 text-ink mb-4">Riktpriser renovering</h3>
                <Tabell
                  beskrivning="Riktpriser renovering"
                  kolumner={[{ rubrik: "Åtgärd" }, { rubrik: "Riktpris", siffra: true }]}
                  rader={[
                        ["Byte av 20 trasiga betongpannor", "Från ca 8 000 kr"],
                        ["Lokal lagning vid läckage", "5 000–15 000 kr"],
                        ["Nya hängrännor villa (45 lpm)", "25 000–40 000 kr"],
                        ["Snörasskydd-installation", "Från 12 000 kr"],
                        [
                          "Byte av takfönster (standardstorlek)",
                          "Från 18 000 kr",
                        ],
                  ]}
                  fotnot={RIKTPRIS_NOT}
                />
                <p className="type-body text-body mt-5">
                  Vet du inte vad taket behöver? Börja med en{" "}
                  <Link href="/tjanster/takbesiktning" className={LANK}>
                    kostnadsfri takkontroll
                  </Link>
                  , så får du besked och fast pris utan förbindelse.
                </p>

                <Vidare>
                  &quot;Vet du inte vilken åtgärd taket behöver? Börja med en takkontroll.&quot;
                </Vidare>
              </div>
            </div>
          </div>
        </section>

        {/* ── PROCESS (4 STEG) ───────────────────
            Marinblått med stegen som glasrutor. */}
        <section className="pa-morkt relative overflow-hidden luft bg-navy text-white">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(50% 70% at 0% 0%, rgba(43,116,252,0.28), transparent 65%)" }}
            aria-hidden="true"
          />
          <div className="relative ram">
            <SectionHeader
              ljus
              className="fram mb-8 lg:mb-12"
              etikett="Vår process"
              rubrik="Från första kontakt till slutkontroll"
              ingress="Fyra tydliga steg. Inget rusas, inga överraskningar längs vägen."
              sidan={
                <ArrowLink href="/var-process" ljus>
                  Läs hela processen i detalj
                </ArrowLink>
              }
            />
            <Stegkort
              ljus
              kolumner={4}
              className="fram"
              steg={[
                {
                  rubrik: "Hembesök",
                  text: "Vi inspekterar taket på plats och går igenom dina behov. Kostnadsfritt, utan förpliktelser.",
                },
                {
                  rubrik: "Fast offert",
                  text: "Detaljerad offert med fast pris enligt ABT-06. Alla material och garantier specificerade.",
                },
                {
                  rubrik: "Utförande",
                  text: "Vårt team utför arbetet noggrant. Projektledare tillgänglig under hela tiden.",
                },
                {
                  rubrik: "Takkontroll",
                  text: "Slutkontroll tillsammans med dig. Du får garantibevis och dokumentation.",
                },
              ]}
            />
          </div>
        </section>

        {/* ── TAKTEST (samma block som startsidan) ─── */}
        <TaktestCta />

        {/* ── FAQ ─────────────────────────────────
            Öppna svar: SEO.md kräver att de syns utan klick. */}
        <FaqSektion id="faq" yta="kram" rubrik="Svar på det som hindrar dig" fragor={faq} />

        {/* ── RELATERADE PROJEKT ────────────────── */}
        <RelateradeProjekt
          projekt={tjanstProjekt}
          heading="Genomförda tak-projekt"
          limit={6}
        />

        {/* ── ANDRA TAKARBETEN (kort till egna sidor) ── */}
        <section className="luft bg-cream">
          <div className="ram">
            <SectionHeader
              className="fram mb-8 lg:mb-12"
              etikett="Andra tjänster"
              rubrik="Vi tar hela taket, inte bara takpannorna"
            />
            <div className="fram grid md:grid-cols-2 gap-4 lg:gap-5">
              {andra.map((card) => (
                <Link
                  key={card.href}
                  href={card.href}
                  className="pa-morkt group relative flex min-h-[400px] lg:min-h-[480px] flex-col justify-end overflow-hidden rounded-panel bg-navy text-white"
                >
                  <Image
                    src={getTjanst(card.id)?.image ?? "/images/bromma-tak-hero.webp"}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 650px"
                    className="object-cover transition-transform duration-700 ease-sands group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/70 to-navy-deep/5"
                    aria-hidden="true"
                  />
                  <Pilbricka className="absolute top-4 right-4 lg:top-6 lg:right-6" />
                  <div className="relative p-7 lg:p-10">
                    <h3 id={card.id} className="type-h3 lg:text-[34px] text-white scroll-mt-32">
                      {card.title}
                    </h3>
                    <p className="type-body text-white/85 mt-3 max-w-lg">{card.desc}</p>
                    <p className="type-label text-sand mt-5">{card.cta}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── OMRADEN INLINE ────────────────────── */}
        <OmradenInline heading="Vi lägger om tak i hela Stockholmsregionen" />

        {/* ── FINAL CTA ─────────────────────────── */}
        <AvslutCta
          rubrik="Redo att börja?"
          ingress="Boka kostnadsfri takkontroll så går vi tillsammans igenom vad just ditt tak behöver. Fast pris inom 72 timmar efter besöket."
        >
          <LeadForm
            variant="section"
            mork
            formId="taklaggning_section"
            fields="minimal"
            contact="phone-or-email"
            showMessage
            hideHeader
            notBindingNote
          />
        </AvslutCta>

        <SourcesFooter />
      </main>
      <Footer />
    </>
  );
}
