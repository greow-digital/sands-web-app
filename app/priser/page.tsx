import AvslutCta from "@/components/sektioner/AvslutCta";
import type { Metadata } from "next";
import HeroBild from "@/components/ui/HeroBild";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Offertflode from "@/components/Offertflode";
import OmdomenInline from "@/components/OmdomenInline";
import { takTestimonials } from "@/lib/testimonials";
import OmradenInline from "@/components/OmradenInline";
import SourcesFooter from "@/components/SourcesFooter";
import SeasonBanner from "@/components/SeasonBanner";
import TrustBadgesRow from "@/components/TrustBadgesRow";
import FaqSektion from "@/components/sektioner/FaqSektion";
import Etikett from "@/components/ui/Etikett";
import Pilbricka from "@/components/ui/Pilbricka";
import { ButtonLink } from "@/components/ui/Button";
import { Bock, Stjarnor } from "@/components/Byggblock";
import { AVG_RATING, TOTAL_REVIEWS } from "@/lib/testimonials";
import { FLAGGSKEPP_KVM, FLAGGSKEPP_PRIS, MATERIAL, RIKTPRIS_NOT, tusental, KR_M2 } from "@/lib/material";
import Tabell from "@/components/sektioner/Tabell";
import RaknaPaYta from "@/components/RaknaPaYta";

import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  path: "/priser",
  title: "Vad kostar takbyte i Stockholm? Pris per m² 2026 | Sands",
  description:
    `Räkna på takbyte i Stockholm: pris per kvadratmeter för betongtak från ${KR_M2.betong}, tegeltak ${tusental(MATERIAL.tegel.prisM2)}, plåttak ${tusental(MATERIAL.plat.prisM2)}. Villa 140 m² från 169 000 kr efter ROT.`,
});

/** Formaterar heltal med tusentalsmellanrum: 120000 -> "120 000". */
const kr = (n: number) => n.toLocaleString("sv-SE").replace(/ /g, " ");

/* Kvadratmeterpriserna kommer från lib/material.ts (SEO.md §5), så att
   priskorten och FAQ-svaren följer med vid nästa prisjustering. Exemplet
   på 140 m² räknas ur samma siffror. Betongtakets exempel är det
   kanoniska flaggskeppspriset, avrundat uppåt till 169 000 kr. */
const ex140 = (krPerM2: number, flaggskepp = false) =>
  `Från ${kr(flaggskepp ? FLAGGSKEPP_PRIS : krPerM2 * FLAGGSKEPP_KVM)} kr`;

const priser = [
  {
    typ: "Betongtak",
    krPerM2: MATERIAL.betong.prisM2,
    ex140: ex140(MATERIAL.betong.prisM2, true),
    text: "Det vanligaste alternativet i Sverige. Robust, prisvärt och brett sortiment av kulörer.",
    slug: "betongtak",
    bild: "/images/taktyp-betongtak.jpg",
  },
  {
    typ: "Tegeltak",
    krPerM2: MATERIAL.tegel.prisM2,
    ex140: ex140(MATERIAL.tegel.prisM2),
    text: "Klassiskt naturmaterial med upp till 50 års livslängd. Håller sin kulör livet ut.",
    slug: "tegeltak",
    bild: "/images/taktyp-tegeltak.jpg",
  },
  {
    typ: "Plåttak",
    krPerM2: MATERIAL.plat.prisM2,
    ex140: ex140(MATERIAL.plat.prisM2),
    text: "Modernt och lättviktigt. Passar villor med flacka tak eller modern arkitektur.",
    slug: "plattak",
    bild: "/images/taktyp-plattak.jpg",
  },
  {
    typ: "Papptak",
    krPerM2: MATERIAL.papp.prisM2,
    ex140: ex140(MATERIAL.papp.prisM2),
    text: "Prisvärt val för platta tak och enklare konstruktioner med professionellt resultat.",
    slug: "papptak",
    bild: "/images/taktyp-papptak.jpg",
  },
];

const pris = (slug: string) =>
  priser.find((p) => p.slug === slug)!.krPerM2;

/** Riktpris för en yta och ett material, härlett ur krPerM2. */
const yta = (slug: string, m2: number) => kr(pris(slug) * m2);

/* FAQ:n täcker kvm-klustret som i dag ligger på position 40 till 70 i
   Search Console: "kostnad byta tak 100 kvm" (77 visningar), 180 kvm och
   "takbyte pris kvm" (94 visningar). Frågorna är medvetet valda så att de
   inte dubblerar blogginläggets FAQ, som redan äger 150 kvm, råspont,
   offertskillnader och ställning/bortforsling.

   Vi stannar vid 180 m² med flit. Beloppen räknas linjärt ur krPerM2, och
   på riktigt stora tak sjunker kvadratmeterpriset eftersom etablering och
   ställning slås ut på fler kvadratmeter. Ett 250 m²-svar hade därför
   angett ett för högt riktpris på sidans största belopp. Lägg till fler
   ytor först när den faktiska rabattkurvan för stora tak är känd. */
/** Ytorna i tabellen "pris efter takyta". */
const YTOR = [100, 120, 150, 180];

const faq = [
  {
    q: "Vad kostar det att byta tak på 100 kvm?",
    a: `Med betongpannor landar ett tak på 100 m² från ${yta("betongtak", 100)} kr, med tegel från ${yta("tegeltak", 100)} kr och med plåt från ${yta("plattak", 100)} kr. Alla siffror är efter 30 % ROT-avdrag och förutsätter ett sadeltak utan större komplikationer och ett helt underlag. Bindande fast pris får du efter kostnadsfri takkontroll.`,
  },
  {
    q: "Vad kostar det att byta tak på 180 kvm?",
    a: `På 180 m² blir riktpriset från ${yta("betongtak", 180)} kr med betongpannor, från ${yta("tegeltak", 180)} kr med tegel och från ${yta("plattak", 180)} kr med plåt, efter ROT-avdrag. Större tak ger ofta något lägre kvadratmeterpris eftersom etablering och ställning slås ut på fler kvadratmeter. Räkna på din egen takyta i kalkylatorn högre upp på sidan.`,
  },
  {
    q: "Vad kostar takbyte per kvadratmeter?",
    a: `Priset per kvadratmeter beror på beläggningen: betongtak från ${kr(pris("betongtak"))} kr/m², tegeltak från ${kr(pris("tegeltak"))} kr/m², plåttak från ${kr(pris("plattak"))} kr/m² och papptak från ${kr(pris("papptak"))} kr/m². Priserna är efter ROT-avdrag och gäller en komplett omläggning med rivning, nytt underlag, plåt och taksäkerhet. Vad just ditt tak hamnar på beror på lutning, form och underlagets skick.`,
  },
  {
    q: "Hur mycket sjunker priset med ROT-avdraget?",
    a: "ROT-avdraget ger 30 % rabatt på arbetskostnaden, inte på materialet, och taket är 50 000 kr per person och år. Alla priser vi visar på den här sidan är redan efter avdraget, så du behöver inte räkna om dem. Vi sköter ansökan åt dig och drar avdraget direkt på fakturan.",
  },
];

const ingår = [
  "Upp till 30 års tätt tak-garanti (Moniers taksystem)",
  "Ny underlagspapp (Icopal Flexilight Prima)",
  "Ny ströläkt & bärläkt (25×48 mm)",
  "Nya takpannor från Monier",
  "Nytt regnvattensystem (hängrännor och stuprör)",
  "Ställning, container och bortforsling",
  "Takkontroll tillsammans med dig",
];

const påverkar = [
  "Takets storlek (m²)",
  "Materialval (betong, tegel, plåt, papp)",
  "Takets lutning och komplexitet",
  "Antal genomföringar (skorstenar, ventilation)",
  "Skick på underlag (råspont, läkt)",
  "Tillgänglighet (ställningsbehov)",
];

export default function PriserPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Vad kostar takbyte i Stockholm?",
        acceptedAnswer: {
          "@type": "Answer",
          text: `Priset beror på material. Betongtak kostar från ca ${kr(pris("betongtak"))} kr/m², tegeltak från ca ${kr(pris("tegeltak"))} kr/m², plåttak från ca ${kr(pris("plattak"))} kr/m² och papptak från ca ${kr(pris("papptak"))} kr/m², alla priser efter ROT-avdrag.`,
        },
      },
      // Speglar FAQ-sektionen 1:1 enligt SEO.md §10.
      ...faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    ],
  };

  const lank = "font-semibold text-link underline-offset-4 hover:underline";

  return (
    <>
      <Header overHero />
      {/*
        /priser, omgjord dec 2026 (fas B). Samma innehåll och ordning som
        tidigare: offertflödet först, sedan priserna per material, omdömen,
        takpaketet, fördjupning, områden, FAQ och källor.
      */}
      <main className="bg-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {/* BreadcrumbList JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Hem",
                  item: "https://www.sandsab.se/",
                },
                { "@type": "ListItem", position: 2, name: "Priser" },
              ],
            }),
          }}
        />

        {/* ── HERO MED OFFERTFLÖDET ─────────────────
            Rubriken till vänster och flödet som glasruta till höger, på
            samma marinblå yta som startsidan och /offert. På mobil kommer
            flödet direkt under rubriken. */}
        <section className="pa-morkt relative overflow-hidden bg-navy-deep text-white">
          <div className="absolute inset-0 lg:left-auto lg:w-[70%]">
            <HeroBild src="/images/bromma-tak-efter.webp" alt="Villa i Stockholm med nytt tak" className="object-cover opacity-35 lg:opacity-60" />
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
            <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,600px)] gap-8 lg:gap-16 items-start">
              <div className="lg:pt-6">
                <nav aria-label="Brödsmulor" className="hidden sm:flex items-center gap-2 type-caption text-white/60 mb-6">
                  <Link href="/" className="hover:text-white">
                    Hem
                  </Link>
                  <span aria-hidden="true">/</span>
                  <span className="text-white/85">Priser</span>
                </nav>

                {/* Säsongsargumentet är den enda tidsdrivna anledningen att
                    agera, och prissidan är den sida där den gör mest nytta.
                    Bara på desktop: på mobil sköt den ner kalkylatorn under
                    den synliga ytan. */}
                <div className="hidden lg:block">
                  <SeasonBanner />
                </div>

                <Etikett linje className="mb-4 lg:mb-5">
                  Prisguide
                </Etikett>
                <h1 className="type-h1 lg:text-[60px] xl:text-[68px] lg:leading-[1.02] lg:tracking-[-0.04em] text-white">
                  Vad kostar takbyte i <span className="text-sand">Stockholm?</span>
                </h1>
                {/* Synonymklustret enligt SEO.md §3 vävs in här: takbyte,
                    byta tak, lägga om tak och pris per kvadratmeter. "Räkna"
                    är med avsiktligt, sidan rankar redan på "räkna på
                    takbyte" men sa aldrig ordet i synlig copy. */}
                <p className="type-body lg:type-lead text-white/85 max-w-[560px] mt-3 lg:mt-6">
                  Räkna ut vad det kostar att byta tak eller lägga om taket, efter
                  30 % ROT-avdrag. Betongtak från {KR_M2.betong}, och fast pris
                  efter kostnadsfri takkontroll.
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
                    Upp till 30 års garanti, Monier Tätt tak
                  </p>
                </div>
              </div>

              <div className="min-w-0">
                <Offertflode ingang="priser" />
              </div>
            </div>
          </div>
        </section>

        {/* ── MÄRKEN ─────────────────────────────── */}
        <section className="bg-white border-b border-line">
          <div className="ram py-7 lg:py-9">
            <TrustBadgesRow className="sm:!justify-center lg:gap-6" />
          </div>
        </section>

        {/* ── PRIS PER MATERIAL ───────────────────
            Svarar på "vad kostar det" för den som inte vill klicka sig
            igenom flödet. Höga bildkort med priset ovanpå, svepbara på
            mobil. */}
        <section className="luft bg-white overflow-hidden">
          <div className="ram">
            <Etikett className="fram mb-8 lg:mb-10">Pris per m² efter ROT</Etikett>
            <div className="fram -mx-4 sm:-mx-6 lg:mx-0 px-4 sm:px-6 lg:px-0 flex gap-3 lg:gap-4 overflow-x-auto snap-x snap-mandatory scroll-px-4 sm:scroll-px-6 pb-2 lg:pb-0 lg:overflow-visible lg:grid lg:grid-cols-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {priser.map((p) => (
                <Link
                  key={p.typ}
                  href={`/tjanster/${p.slug}`}
                  className="group relative flex flex-col justify-end snap-start shrink-0 w-[80%] sm:w-[46%] lg:w-auto min-h-[440px] lg:min-h-[520px] overflow-hidden rounded-panel bg-navy text-white"
                >
                  <Image
                    src={p.bild}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 80vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-sands group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/75 to-navy-deep/10"
                    aria-hidden="true"
                  />
                  <Pilbricka className="absolute top-4 right-4 lg:top-5 lg:right-5" />
                  <div className="relative p-6 lg:p-7">
                    <h3 className="type-h4 text-white">{p.typ}</h3>
                    <p className="mt-3 font-extrabold tracking-[-0.035em] leading-none text-[34px] lg:text-[38px] tabular-nums">
                      <span className="block text-[13px] tracking-normal font-semibold text-white/70 mb-1.5">Från</span>
                      {kr(p.krPerM2)} <span className="text-sand text-[0.55em] tracking-[-0.01em]">kr/m²</span>
                    </p>
                    <p className="type-caption text-white/70 mt-2">
                      {FLAGGSKEPP_KVM} m²: {p.ex140}*
                    </p>
                    <p className="type-body-sm text-white/85 mt-4 pt-4 border-t border-white/15">{p.text}</p>
                  </div>
                </Link>
              ))}
            </div>
            <div className="fram grid lg:grid-cols-2 gap-x-16 gap-y-4 mt-8 lg:mt-10">
              <p className="type-caption text-subtle">
                * Riktpris sadeltak {FLAGGSKEPP_KVM} m² inklusive moms, efter 30 % ROT-avdrag. ROT-avdraget
                gäller arbetskostnaden, högst 50 000 kr per person och år, och vi
                sköter ansökan. Bindande fast pris får du efter kostnadsfri
                takkontroll.
              </p>
              <p className="type-body text-muted">
                Priserna gäller en komplett{" "}
                <Link href="/tjanster/taklaggning" className={lank}>
                  takomläggning
                </Link>{" "}
                inklusive rivning, nytt underlag, plåt och taksäkerhet. Vill du
                veta hur du bedömer en offert och{" "}
                <Link href="/basta-taklaggare-stockholm" className={lank}>
                  jämför takläggare i Stockholm
                </Link>{" "}
                har vi samlat råden i vår köpguide.
              </p>
            </div>
          </div>
        </section>

        {/* ── PRIS EFTER TAKYTA ───────────────────
            De vanligaste sökningarna i priskampanjen gäller en viss yta
            ("kostnad byta tak 150 kvm", 100 kvm, 120 kvm). Tabellen svarar
            direkt och knappen på varje rad förinställer ytan i flödet.
            Beloppen räknas ur lib/material.ts. Vi stannar vid 180 m² av
            samma skäl som i FAQ:n nedan. */}
        <section className="luft bg-cream">
          <div className="ram">
            <div className="fram max-w-2xl">
              <Etikett>Pris efter takyta</Etikett>
              <h2 className="type-h2 text-ink">Vad kostar det att byta tak på 100, 120 eller 150 kvm?</h2>
              <p className="type-body-lg text-body mt-5">
                Riktpriser för ett komplett takbyte på sadeltak, efter ROT-avdrag.
                Välj din yta så räknar vi vidare på takform och detaljer.
              </p>
            </div>
            <Tabell
              className="fram mt-8 lg:mt-10"
              beskrivning="Riktpris för takbyte efter takyta och material"
              kolumner={[
                { rubrik: "Takyta" },
                { rubrik: "Betongtak", siffra: true },
                { rubrik: "Tegeltak", siffra: true },
                { rubrik: "Plåttak", siffra: true },
                { rubrik: "Räkna på ditt tak", siffra: true },
              ]}
              rader={YTOR.map((m2) => [
                `${m2} m²`,
                `Från ${yta("betongtak", m2)} kr`,
                `Från ${yta("tegeltak", m2)} kr`,
                `Från ${yta("plattak", m2)} kr`,
                <RaknaPaYta key={m2} kvm={m2} />,
              ])}
              fotnot={RIKTPRIS_NOT}
            />
          </div>
        </section>

        <OmdomenInline
          heading="Nöjda kunder om pris och offert"
          pool={takTestimonials}
          match={["offert", "faktura", "pris", "överenskomm", "konkurrensmässig"]}
        />

        {/* ── TAKPAKETET ──────────────────────────
            Formuläret som låg bredvid är borttaget: det konkurrerade med
            offertflödet, som ger Sands bättre leads. */}
        <section className="pa-morkt relative overflow-hidden bg-navy text-white luft">
          <Image src="/images/hero-priser.jpg" alt="" fill sizes="100vw" className="object-cover opacity-30" />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(10,27,59,0.96) 0%, rgba(10,27,59,0.82) 55%, rgba(10,27,59,0.6) 100%), radial-gradient(60% 60% at 0% 0%, rgba(43,116,252,0.28), transparent 70%)",
            }}
          />
          <div className="relative ram">
            <div className="grid lg:grid-cols-[1fr_minmax(0,460px)] gap-10 lg:gap-20 items-start">
              <div className="fram">
                <Etikett ljus>Takpaket från Sands</Etikett>
                <h2 className="type-h2 text-white">Vad ingår i priset?</h2>
                <p className="type-body-lg text-white/85 mt-5 max-w-xl">
                  Exempelpris{" "}
                  <strong className="text-white">{kr(FLAGGSKEPP_PRIS)} kr</strong>{" "}
                  för sadeltak {FLAGGSKEPP_KVM} m² med betongpannor efter ROT. Allt är
                  inkluderat, vi lämnar inga dolda notor.
                </p>
                <ul className="mt-9 grid sm:grid-cols-2 gap-3">
                  {ingår.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-card border border-white/15 bg-white/[0.07] backdrop-blur-sm px-5 py-4 type-body-sm font-semibold text-white transition-[background-color,border-color] duration-300 ease-sands hover:bg-white/[0.12] hover:border-white/30"
                    >
                      <Bock ljus />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="fram pa-ljust rounded-panel bg-white text-ink p-7 sm:p-9 lg:p-10 shadow-overlay">
                <h3 className="type-h4 text-ink">Vad påverkar priset?</h3>
                <ol className="mt-6">
                  {påverkar.map((item, i) => (
                    <li key={item} className="flex items-baseline gap-4 py-3 border-b border-line last:border-b-0">
                      <span className="type-label text-sand tabular-nums" aria-hidden="true">
                        0{i + 1}
                      </span>
                      <span className="type-body text-body">{item}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* ── FÖRDJUPNING ─────────────────────────
            Den här sidan äger det transaktionella intentet ("takbyte pris
            Stockholm"): tabell, kalkylator, boka. Blogginlägget
            vad-kostar-takbyte äger det informationella ("hur byggs priset
            upp", "varför skiljer offerterna sig"). De ska länka till
            varandra, inte upprepa varandra. Eternit saknas medvetet i
            pristabellen ovan eftersom saneringen inte går att prissätta per
            m² på förhand. */}
        <section className="luft bg-white">
          <div className="ram">
            <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-24 items-start">
              <div className="fram lg:sticky lg:top-28">
                <h2 className="type-h2 text-ink">Fördjupning om kostnaden</h2>
                <div className="mt-8 flex flex-col items-start gap-4">
                  <ButtonLink href="#offertflode" size="lg">
                    Boka kostnadsfri takkontroll
                  </ButtonLink>
                  <p className="type-body-sm text-muted">
                    Föredrar du telefon? Ring{" "}
                    <a href="tel:08283888" className={lank}>
                      08-28 38 88
                    </a>
                    .
                  </p>
                </div>
              </div>
              <ol className="fram border-t border-line">
                {[
                  <>
                    Undrar du varför två offerter på samma tak kan skilja
                    tiotusentals kronor? Vi bryter ner de fyra delarna i{" "}
                    <Link href="/blogg/vad-kostar-takbyte" className={lank}>
                      hur priset på ett takbyte byggs upp
                    </Link>
                    .
                  </>,
                  <>
                    Har du eternittak tillkommer asbestsanering utöver det nya
                    taket. Vi har räknat på det i guiden om att{" "}
                    <Link href="/blogg/byta-eternittak-kostnad" className={lank}>
                      byta eternittak
                    </Link>
                    .
                  </>,
                  <>
                    Underlagspapp, ströläkt och råspont är de poster som avgör
                    om taket blir tätt, och de som oftast skiljer två offerter
                    åt. Se{" "}
                    <Link href="/blogg/under-takpannorna-underlagspapp-strolakt" className={lank}>
                      vad som finns under takpannorna
                    </Link>
                    .
                  </>,
                  <>
                    Är pannorna hela räcker det ofta med omläggning i stället
                    för komplett byte, vilket sänker priset. Läs mer om{" "}
                    <Link href="/tjanster/taklaggning" className={lank}>
                      takbyte och omläggning av tak
                    </Link>
                    .
                  </>,
                ].map((text, i) => (
                  <li key={i} className="group flex gap-5 lg:gap-8 py-6 lg:py-7 border-b border-line">
                    <span
                      className="text-[32px] lg:text-[40px] leading-none font-extrabold tracking-[-0.04em] text-navy/15 tabular-nums transition-colors duration-300 group-hover:text-sand"
                      aria-hidden="true"
                    >
                      0{i + 1}
                    </span>
                    <p className="type-body-lg text-body">{text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <OmradenInline />

        {/* ── FAQ ─────────────────────────────────
            Öppen enligt SEO.md §6 punkt 9. Innehållet är sidans
            SEO-nyttolast mot kvm-klustret och ska synas utan klick.
            Schemat ligger överst på sidan. */}
        <FaqSektion
          rubrik="Vad kostar det för just ditt tak?"
          fragor={faq}
          knappHref="#offertflode"
        />

        <SourcesFooter show={["rot", "bygglov"]} />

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
