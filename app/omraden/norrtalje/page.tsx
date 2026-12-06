import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import OmdomenInline from "@/components/OmdomenInline";
import { takTestimonials } from "@/lib/testimonials";
import PageHero from "@/components/PageHero";
import LeadForm from "@/components/LeadForm";
import OffertStart from "@/components/OffertStart";
import BildText from "@/components/sektioner/BildText";
import FaqSektion from "@/components/sektioner/FaqSektion";
import AvslutCta from "@/components/sektioner/AvslutCta";
import Etikett from "@/components/ui/Etikett";
import { ArrowLink, ButtonLink } from "@/components/ui/Button";
import { Stjarnor } from "@/components/Byggblock";
import { Grannar, HeroFakta, Markesrad } from "@/components/omrade/Omradesdelar";
import { MATERIAL, FLAGGSKEPP_KVM, FLAGGSKEPP_PRIS, prisEfterRot, KR_M2 } from "@/lib/material";
import { pageMeta } from "@/lib/seo";
import { client } from "@/sanity/lib/client";
import { ALL_PROJEKT_QUERY } from "@/sanity/lib/queries";
import type { ProjektCard } from "@/sanity/lib/types";
import {
  matchProjektForOrt,
  matchProjektForGrannar,
} from "@/lib/projekt-matching";
import RelateradeProjekt from "@/components/RelateradeProjekt";

export const metadata: Metadata = pageMeta({
  path: "/omraden/norrtalje",
  title:
    "Takläggare i Norrtälje, fast pris & 30 års garanti | Sands",
  description:
    "Takläggare i Norrtälje och hela Roslagen. Takbyte och takomläggning för villor och fritidshus. Fast pris, ROT och 30 års garanti.",
});

// FAQ-texterna används både i den synliga FAQ-sektionen och i
// FAQPage-schemat nedan, så de är garanterat identiska.
const FAQ: { q: string; a: string }[] = [
  {
    q: "Vad kostar ett takbyte i Norrtälje?",
    a: `De flesta villatak på 120-160 m² landar mellan ca 150 000 och 250 000 kr beroende på material, som riktpris efter 30 % ROT-avdrag. Betongpannor från ca ${KR_M2.betong}, tegel från ca ${KR_M2.tegel}. Du får ett bindande fast pris efter en kostnadsfri takkontroll.`,
  },
  {
    q: "Byter ni tak på fritidshus och sommarstugor?",
    a: "Ja, fritidshus i Roslagen är en stor del av vår vardag. Papptak och plåttak är vanligast, och ROT-avdraget gäller även fritidshus du äger.",
  },
  {
    q: "Hur påverkar kustklimatet mitt tak?",
    a: "Salthaltig luft sliter snabbare på plåtdetaljer, infästningar och hängrännor, och vindutsatta lägen kräver extra noggrann montering. Bor du nära kusten rekommenderar vi takkontroll vart 3-5 år.",
  },
  {
    q: "Behöver jag bygglov för takbyte i Norrtälje?",
    a: "Byter du till samma material och kulör krävs normalt varken bygglov eller anmälan. Vid byte av material, kulör eller takform kan det krävas, reglerna beror på detaljplanen. Vi hjälper dig stämma av med Norrtälje kommun innan arbetet startar.",
  },
  {
    q: "Hur snabbt kan ni göra en takkontroll i Norrtälje?",
    a: "Hör av dig så återkommer vi inom 24 timmar och bokar in en kostnadsfri takkontroll. Efter kontrollen får du ett fast prisförslag inom 72 timmar.",
  },
  {
    q: "Vilka garantier lämnar ni?",
    a: "Som Monier-certifierad takpartner kan vi lämna upp till 30 års garanti. Vi har F-skattsedel, är fullförsäkrade och arbetar enligt ABT-06.",
  },
];

const SERVICE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Takläggning och takbyte",
  provider: {
    "@type": "RoofingContractor",
    name: "Sands Entreprenad Stockholm AB",
    telephone: "+468283888",
    url: "https://www.sandsab.se",
    identifier: "559063-8135",
  },
  areaServed: [
    { "@type": "Place", name: "Norrtälje" },
    { "@type": "Place", name: "Rimbo" },
    { "@type": "Place", name: "Hallstavik" },
    { "@type": "Place", name: "Älmsta" },
    { "@type": "Place", name: "Väddö" },
    { "@type": "Place", name: "Rådmansö" },
    { "@type": "Place", name: "Grisslehamn" },
    { "@type": "Place", name: "Bergshamra, Norrtälje" },
  ],
  url: "https://www.sandsab.se/omraden/norrtalje",
};

const FAQ_JSONLD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const OMRADEN: { namn: string; text: string }[] = [
  {
    namn: "Norrtälje stad",
    text: "villaområden som Grind, Solbacka och Görla, med blandning av äldre trävillor och nyare kataloghus. Betongpannor och tegel dominerar.",
  },
  {
    namn: "Rimbo",
    text: "växande villaort med många 70- och 80-talshus där taken nu når slutet av sin livslängd. Vanligaste jobbet: byte från äldre betongpannor till nya, med ny underlagspapp och läkt.",
  },
  {
    namn: "Hallstavik",
    text: "brukssamhälle med äldre villabestånd och en hel del eternittak som behöver säker rivning och ersättning.",
  },
  {
    namn: "Älmsta & Väddö",
    text: "fritidshustätt kustområde. Papptak, plåttak och vindexponerade lägen som kräver noggrann infästning.",
  },
  {
    namn: "Rådmansö & Grisslehamn",
    text: "skärgårds- och kustlägen där saltluften sliter extra på plåtdetaljer. Vi väljer material och detaljer därefter.",
  },
  {
    namn: "Bergshamra",
    text: "villor och fritidshus vid Norrtäljevikens södra sida.",
  },
];

const GRANNAR = [
  { slug: "osteraker", name: "Österåker" },
  { slug: "vallentuna", name: "Vallentuna" },
  { slug: "sigtuna", name: "Sigtuna" },
];

export default async function NorrtaljePage() {
  const allaProjekt = (await client.fetch(ALL_PROJEKT_QUERY)) as ProjektCard[];
  const ortProjekt = matchProjektForOrt(allaProjekt, "norrtalje", "Norrtälje");
  const grannProjekt = matchProjektForGrannar(allaProjekt, GRANNAR);
  const visadeProjekt = ortProjekt.length > 0 ? ortProjekt : grannProjekt;
  const referens = ortProjekt[0];

  const lank = "font-semibold text-link underline underline-offset-4 decoration-line-strong hover:decoration-current";
  const kr = (n: number) => n.toLocaleString("sv-SE");
  // Samma riktvärden som tidigare stod som punktlista, nu ur lib/material.ts.
  const riktpriser = [
    { namn: MATERIAL.betong.namn, pris: MATERIAL.betong.prisM2, villa: FLAGGSKEPP_PRIS },
    { namn: MATERIAL.tegel.namn, pris: MATERIAL.tegel.prisM2, villa: prisEfterRot("tegel", FLAGGSKEPP_KVM) },
    { namn: MATERIAL.plat.namn, pris: MATERIAL.plat.prisM2 },
    { namn: `${MATERIAL.papp.namn} (vanligt på fritidshus)`, pris: MATERIAL.papp.prisM2 },
  ];

  return (
    <>
      <Header overHero />
      {/*
        Norrtälje, omgjord dec 2026 (fas E). Sidan konverterar bäst på
        sajten, så innehållet står i samma ordning som tidigare: omdömen,
        förtroenderad med knapp, de fem textavsnitten, frågor, grannar,
        projekt, avslutning. Formuläret i heron är ersatt av offertstarten
        (beslut 2 i plan-resten.md), och det korta formuläret med formId
        omrade_hero ligger i avslutningen.
      */}
      <main className="bg-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_JSONLD) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSONLD) }}
        />

        <PageHero
          underMeny
          eyebrow="Norrtälje kommun & Roslagen"
          title="Takläggare i"
          titleAccent="Norrtälje och hela Roslagen"
          description="Takbyte, takomläggning och takrenovering i Norrtälje kommun, från Rimbo till Grisslehamn. Fast pris efter kostnadsfri takkontroll, ROT-avdrag direkt på fakturan och upp till 30 års garanti."
          breadcrumbs={[
            { label: "Hem", href: "/" },
            { label: "Områden", href: "/omraden" },
            { label: "Norrtälje" },
          ]}
          backgroundImage="/images/hero-sands-construction.webp"
          imageAlt="Sands Entreprenads servicebilar vid ett pågående takbyte"
          under={
            // data-hero-anchor: mobilbaren i botten tar över när
            // offertstarten skrollat ur bild.
            <div data-hero-anchor>
              <OffertStart fran="omrade" sida="/omraden/norrtalje" />
            </div>
          }
          fakta={<HeroFakta />}
        />

        <Markesrad />

        <OmdomenInline
          heading="Vad våra kunder säger"
          pool={takTestimonials}
          ort="Norrtälje"
          delomraden={OMRADEN.flatMap((o) =>
            o.namn.split("&").map((n) => n.trim())
          )}
          narliggande={GRANNAR.map((g) => g.name)}
          match={["tak"]}
        />

        {/* ── FÖRTROENDERAD MED KNAPP ─────────────── */}
        <section className="bg-white border-b border-line">
          <div className="ram py-8 lg:py-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <ul className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-7 gap-y-2.5 type-label text-ink">
              <li className="flex items-center gap-2.5">
                <Stjarnor storlek={15} />
                4,8 på BraByggare
              </li>
              <li className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-sand" aria-hidden="true" />
                2 500+ tak sedan 2016
              </li>
              <li className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-sand" aria-hidden="true" />
                Monier-certifierad takpartner
              </li>
            </ul>
            <div className="flex flex-col sm:flex-row sm:items-center gap-x-6 gap-y-3 shrink-0">
              <ButtonLink href="/offert" size="lg" className="w-full sm:w-auto">
                Boka kostnadsfri takkontroll
              </ButtonLink>
              <a
                href="tel:08283888"
                className="hidden sm:inline type-label text-ink underline underline-offset-4 decoration-line-strong hover:decoration-current"
              >
                Eller ring 08-28 38 88
              </a>
            </div>
          </div>
        </section>

        {/* ── Sektion 1 ────────────────────────── */}
        <BildText
          bild="/images/hero-dannemora.webp"
          alt="Vit trävilla med nylagt rött tegeltak"
          etikett="Norrtälje kommun & Roslagen"
          rubrik="Din takläggare i Roslagen"
          bildTillHoger
        >
          <p>
            Norrtälje kommun är speciell för oss som lägger tak. Här möts
            två helt olika takvärldar: åretruntvillorna i Norrtälje stad,
            Rimbo och Hallstavik, och tiotusentals fritidshus längs
            kusten, från Väddö till Rådmansö. De ställer olika krav, och
            vi hanterar båda.
          </p>
          <p>
            Kustklimatet i Roslagen sliter mer på tak än inlandsklimat.
            Salthaltig luft påskyndar korrosion på plåtdetaljer,
            infästningar och hängrännor, och de öppna, vindutsatta lägena
            vid kusten ställer högre krav på korrekt montering av pannor
            och vindskivor. Vid en takkontroll i Norrtälje tittar vi
            därför extra noga på just plåtarbeten, nockpannor och
            infästningar, det är där kustklimatet syns först.
          </p>
          <p>
            Vi utför takbyte och takomläggning med betongpannor, tegel,
            plåt och papp, och tar hand om hela kedjan: besiktning,
            materialval, ROT-avdrag, ställning, läggning och
            slutkontroll enligt ABT-06. Som{" "}
            <Link href="/" className={lank}>
              takläggare i Stockholm
            </Link>
            {" "}servar vi hela Stockholms län, inklusive
            hela Norrtälje kommun och Roslagen.
          </p>
        </BildText>

        {/* ── Sektion 2 ────────────────────────── */}
        <section className="luft bg-cream">
          <div className="ram">
            <div className="grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] gap-8 lg:gap-24 items-start">
              <div className="fram lg:sticky lg:top-28">
                <h2 className="type-h2 text-ink">
                  Takbyte på fritidshus och sommarstugor
                </h2>
                <p className="type-body-lg text-muted mt-6">
                  Roslagen är ett av Sveriges tätaste fritidshusområden, och en
                  stor del av taken på sommarstugor lades för 40-60 år sedan. Vi
                  byter regelbundet tak på fritidshus och vet vad som skiljer
                  dem från villaprojekt:
                </p>
              </div>
              <div className="fram">
                <ul className="border-t border-cream-strong">
                  {[
                    "Papptak och plåttak är vanligast, snabbare byten och lägre kostnad per kvm",
                    "Enklare byggnader kräver ofta mindre ställning, vilket sänker totalpriset",
                    "Vi planerar gärna arbetet utanför högsäsong så taket är klart till sommaren",
                    "ROT-avdrag gäller även fritidshus, så länge du äger fastigheten",
                  ].map((item, i) => (
                    <li
                      key={item}
                      className="group flex items-baseline gap-5 border-b border-cream-strong py-5 lg:py-6"
                    >
                      <span
                        className="type-eyebrow tabular-nums text-subtle transition-colors duration-300 group-hover:text-sand"
                        aria-hidden="true"
                      >
                        0{i + 1}
                      </span>
                      <span className="type-h5 lg:text-[19px] text-ink">{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="type-body-lg text-muted mt-7">
                  Osäker på om stugans tak klarar fler säsonger? En kostnadsfri
                  takkontroll ger dig svar, och du får ett fast prisförslag om
                  något behöver göras.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Sektion 3 ────────────────────────── */}
        <section className="luft bg-white">
          <div className="ram">
            <div className="fram pa-morkt relative overflow-hidden rounded-panel bg-navy text-white p-7 sm:p-10 lg:p-16">
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: "radial-gradient(60% 90% at 100% 0%, rgba(43,116,252,0.32), transparent 70%)" }}
                aria-hidden="true"
              />
              <div className="relative grid lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] gap-8 lg:gap-20 items-end">
                <div>
                  <h2 className="type-h2 text-white">
                    Eternittak i Roslagen? Vi hanterar asbest säkert
                  </h2>
                  <p className="type-body-lg text-white/85 mt-6 max-w-xl">
                    På äldre hus och gårdar runt Norrtälje är eternittak
                    fortfarande vanliga. Eternit innehåller asbest och får inte
                    rivas hur som helst, det kräver behörighet, skyddsutrustning
                    och korrekt deponering. Vi är fullförsäkrade och hanterar hela
                    processen: säker rivning, borttransport och nytt tak.
                  </p>
                </div>
                <ul className="space-y-3">
                  {[
                    { href: "/blogg/eternittak-asbest", text: "Läs mer: Eternittak och asbest, det här gäller" },
                    { href: "/tjanster/eternittak", text: "Tjänst: Byte av eternittak" },
                  ].map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="group flex items-center justify-between gap-4 rounded-card border border-white/15 bg-white/[0.07] backdrop-blur-md px-6 py-5 type-h5 text-white transition-[background-color,color,border-color,transform] duration-300 ease-sands hover:bg-white hover:text-ink hover:border-white hover:-translate-y-1"
                      >
                        {l.text}
                        <span
                          aria-hidden="true"
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 transition-[background-color,color,transform] duration-300 ease-sands group-hover:bg-ink group-hover:text-white group-hover:rotate-45"
                        >
                          <ArrowUpRight size={17} />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ── Sektion 4 ────────────────────────── */}
        <section className="luft bg-cream">
          <div className="ram">
            <h2 className="fram type-h2 text-ink max-w-3xl mb-8 lg:mb-12">
              Här jobbar vi i Norrtälje kommun
            </h2>
            <div className="fram grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
              {OMRADEN.map((o, i) => (
                <div
                  key={o.namn}
                  className="group relative overflow-hidden rounded-panel bg-white border border-cream-strong p-7 lg:p-9 transition-[transform,box-shadow] duration-300 ease-sands hover:-translate-y-1.5 hover:shadow-float"
                >
                  <span
                    className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-sand transition-transform duration-500 ease-sands group-hover:scale-x-100"
                    aria-hidden="true"
                  />
                  <span
                    className="block type-eyebrow tabular-nums text-subtle transition-colors duration-300 group-hover:text-sand"
                    aria-hidden="true"
                  >
                    0{i + 1}
                  </span>
                  {/* Samma mening som förut ("Namn: text"), satt som
                      rubrik och stycke. */}
                  <p className="mt-5">
                    <strong className="block type-h3 text-ink">{o.namn}</strong>
                    <span className="sr-only">: </span>
                    <span className="block type-body text-body mt-3 first-letter:uppercase">{o.text}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Sektion 5 ────────────────────────── */}
        <section className="pa-morkt relative overflow-hidden bg-navy text-white luft">
          <Image src="/images/hero-priser.jpg" alt="" fill sizes="100vw" className="object-cover opacity-30" />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(10,27,59,0.96) 0%, rgba(10,27,59,0.8) 50%, rgba(10,27,59,0.55) 100%), radial-gradient(60% 60% at 0% 0%, rgba(43,116,252,0.28), transparent 70%)",
            }}
            aria-hidden="true"
          />
          <div className="relative ram">
            <div className="grid lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] gap-10 lg:gap-20 items-start">
              <div className="fram">
                <Etikett ljus>Riktpriser efter ROT</Etikett>
                <h2 className="type-h2 text-white">
                  Vad kostar ett takbyte i Norrtälje?
                </h2>
                <p className="type-body-lg text-white/85 mt-6">
                  Priset styrs av takyta, material och takets komplexitet, inte
                  av postnumret. Som riktvärden (samma priser som i hela
                  Stockholms län):
                </p>
                <div className="hidden lg:block mt-9">
                  <ButtonLink href="/offert" size="lg">
                    Boka kostnadsfri takkontroll
                  </ButtonLink>
                </div>
              </div>

              <div className="fram">
                <ul className="grid sm:grid-cols-2 gap-3 lg:gap-4">
                  {riktpriser.map((r) => (
                    <li
                      key={r.namn}
                      className="rounded-card border border-white/15 bg-white/[0.07] backdrop-blur-sm p-6 lg:p-7 transition-[background-color,border-color,transform] duration-300 ease-sands hover:bg-white/[0.14] hover:border-white/35 hover:-translate-y-1"
                    >
                      <span className="block type-label text-white/80">{r.namn}</span>
                      <span className="sr-only">: </span>
                      <span className="block mt-3 font-extrabold tracking-[-0.03em] leading-none text-[34px] lg:text-[40px] tabular-nums">
                        <span className="type-body-sm font-medium tracking-normal text-white/75">från ca </span>
                        {kr(r.pris)} <span className="text-sand text-[0.55em] tracking-normal">kr/m²</span>
                      </span>
                      {r.villa && (
                        <span className="block type-body-sm text-white/75 mt-3 pt-3 border-t border-white/15 tabular-nums">
                          <span className="sr-only">, </span>
                          villa {FLAGGSKEPP_KVM} m² från ca {kr(r.villa)} kr
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
                <p className="type-body text-white/80 mt-7">
                  Riktpriser efter 30 % ROT-avdrag, samma prislista som i hela
                  Stockholms län. Du får alltid ett bindande fast pris efter en
                  kostnadsfri takkontroll, inga dolda tillägg.
                </p>
                <p className="mt-5">
                  <ArrowLink href="/priser" ljus>
                    Se fullständiga prisexempel och räkna på ditt tak
                  </ArrowLink>
                </p>
                {/* Norrtälje har egen sida och missar därför länken som
                    ligger i [slug]-mallen. Samma uppåtlänk läggs här. */}
                <p className="type-body text-white/80 mt-5">
                  Läs hur ett{" "}
                  <Link
                    href="/tjanster/taklaggning"
                    className="font-semibold text-brand-on-inverse underline underline-offset-4"
                  >
                    takbyte
                  </Link>{" "}
                  går till steg för steg, från rivning och ny underlagspapp till
                  färdigt tak.
                </p>

                {/* Sektion 6: DOLD CASE-MALL (publiceras EJ) */}
                {/*
                H2: Senaste takprojekt i Norrtälje
                [FOTO: takbyte-{ort}-{år}.jpg, alt: "Takbyte i {ort}, Norrtälje kommun, {material} {yta} m²"]
                {Ort}, {år}, {material}, {yta} m²
                Utmaning: {1-2 meningar} / Lösning: {1-2 meningar} / Resultat: {1 mening + kundcitat}
                */}
                <p className="type-body text-white/80 mt-7 pt-6 border-t border-white/15">
                  Se exempel på vårt arbete:{" "}
                  <Link
                    href={
                      referens?.slug
                        ? `/projekt/${referens.slug}`
                        : "/projekt"
                    }
                    className="font-semibold text-brand-on-inverse underline underline-offset-4"
                  >
                    {referens?.title ?? "Alla våra takprojekt"}
                  </Link>
                </p>
                <div className="lg:hidden mt-8">
                  <ButtonLink href="/offert" size="lg" full>
                    Boka kostnadsfri takkontroll
                  </ButtonLink>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Sektion 7: FAQ ───────────────────── */}
        <FaqSektion
          rubrik="Vanliga frågor om takbyte i Norrtälje"
          fragor={FAQ}
        />

        {/* ── GRANNAR ──────────────────────────── */}
        <Grannar grannar={GRANNAR} />

        {/* ── PROJEKT ──────────────────────────── */}
        <RelateradeProjekt
          projekt={visadeProjekt}
          heading={
            ortProjekt.length > 0
              ? "Projekt vi har utfört i Norrtälje"
              : "Projekt vi har utfört nära Norrtälje"
          }
          limit={6}
        />

        {/* ── AVSLUTNING ───────────────────────── */}
        <AvslutCta
          bild="/images/hero-priser.jpg"
          etikett="Norrtälje"
          rubrik="Boka kostnadsfri takkontroll i Norrtälje"
          ingress={
            <>
              Vi inspekterar ditt tak kostnadsfritt och ger dig ett fast pris
              utan förbindelser. Svar inom 24 h, fast prisförslag inom 72 h efter kontrollen.
              <a
                href="tel:08283888"
                className="block mt-5 type-body font-bold text-white underline underline-offset-4 decoration-white/40 hover:decoration-white"
              >
                Eller ring 08-28 38 88
              </a>
            </>
          }
        >
          <LeadForm
            mork
            variant="section"
            formId="omrade_hero"
            fields="minimal"
            contact="phone-or-email"
            showMessage
            hideHeader
            ctaText="Få mitt prisförslag"
          />
        </AvslutCta>
      </main>
      <Footer />
    </>
  );
}
