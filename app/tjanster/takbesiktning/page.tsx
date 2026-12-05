import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import PartnerLink from "@/components/PartnerLink";
import Footer from "@/components/Footer";
import TjanstHero from "@/components/tjanst/TjanstHero";
import Bocklista from "@/components/tjanst/Bocklista";
import Tvadelad from "@/components/sektioner/Tvadelad";
import Tabell from "@/components/sektioner/Tabell";
import FaqSektion from "@/components/sektioner/FaqSektion";
import AvslutCta from "@/components/sektioner/AvslutCta";
import InlineCta from "@/components/sektioner/InlineCta";
import SectionHeader from "@/components/ui/SectionHeader";
import Etikett from "@/components/ui/Etikett";
import { ButtonLink } from "@/components/ui/Button";
import OmdomenInline from "@/components/OmdomenInline";
import { takTestimonials } from "@/lib/testimonials";
import LeadForm from "@/components/LeadForm";
import ReviewCarousel from "@/components/ReviewCarousel";
import OmradenInline from "@/components/OmradenInline";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  path: "/tjanster/takbesiktning",
  // Titeln leder med "kostnadsfri takkontroll" eftersom GSC visar att sidan
  // rankar 6,0 på den frasen och 4,6 på "kostnadsfri takkontroll vad ingår",
  // men får noll klick. Tidigare title ledde med "Takbesiktning", vilket inte
  // matchade det användaren faktiskt sökte på. Description besvarar "vad ingår"
  // direkt i stället för att beskriva tjänsten allmänt.
  title: "Kostnadsfri takkontroll Stockholm, vad ingår | Sands",
  description:
    "Vad ingår i en kostnadsfri takkontroll? Vi går upp på taket, dokumenterar skicket och lämnar fast pris vid behov. Utan förbindelse, i hela Stockholms län.",
});

const faq = [
  {
    q: "Kostar takbesiktningen något?",
    a: "Nej. Takbesiktningen är kostnadsfri och utan förbindelse. Vi går upp på taket, bedömer skicket tillsammans med dig och lämnar ett fast pris om åtgärd behövs.",
  },
  {
    q: "Vad ingår i besiktningen?",
    a: "Vi inspekterar yttertaket (pannor, plåt, vittring), plåtdetaljer (vindskivor, nockplåt, anslutningar), hängrännor och stuprör, skorsten utvändigt, samt råspont från vinden där det är åtkomligt.",
  },
  {
    q: "Går ni upp på taket eller bara tittar nedifrån?",
    a: "Vi går upp på taket vid varje besiktning. En seriös bedömning kräver att vi inspekterar pannor, plåtdetaljer och anslutningar på nära håll.",
  },
  {
    q: "Är ni opartiska eller har ni egenintresse?",
    a: "Vi är takläggare, så om vi finner problem kan vi också åtgärda dem. Men vår ärlighet är garanterad genom BraByggare 4.8★ av 5 (54 omdömen). Vi rekommenderar aldrig arbete som inte behövs, det är så vi behåller vårt rykte.",
  },
  {
    q: "Hur lång tid tar besiktningen?",
    a: "Själva besöket tar oftast 30–60 minuter beroende på takets storlek och komplexitet. Vi går igenom resultatet direkt på plats.",
  },
  {
    q: "Vad händer om ni hittar problem?",
    a: "Vi förklarar vad vi sett, hur akut det är (kan vänta vs måste åtgärdas) och ger fast pris på åtgärd. Ingen press att välja oss, ingen extra-fakturering.",
  },
  {
    q: "Kan jag boka besiktning inför ett husköp?",
    a: "Ja, det är en av våra vanligaste anledningar att besikta. Vi prioriterar bostadsköp för snabbast möjliga tid, och du får dokumentation av takets skick som kan användas i förhandling med säljare.",
  },
  {
    q: "Vad är skillnaden mot en offert?",
    a: "Ingen, i praktiken. Vid besiktning får du både skickbedömning och fast pris i samma besök. Är taket i bra skick får du veta det, behöver det åtgärdas får du offert direkt.",
  },
  // Flyttad hit från startsidan: den här sidan äger frågan om akuta problem.
  {
    q: "Mitt tak läcker, vad gör jag?",
    a: "Kontakta oss för en kostnadsfri takkontroll. Vi inspekterar taket, identifierar orsaken till läckaget och ger dig ett fast pris på åtgärd, ofta samma dag.",
  },
  // Ligger sist och lämnar över till avsnittet om oberoende besiktning nedanför.
  {
    q: "Vad är skillnaden på er kostnadsfria takkontroll och en oberoende takbesiktning?",
    a: "Vår takkontroll är en kostnadsfri besiktning som ligger till grund för din offert. Den utförs av våra takläggare och du får en bedömning av takets skick samt fast pris på eventuella åtgärder. En oberoende takbesiktning utförs av en besiktningsman som inte säljer tak. Du betalar för den och får ett skriftligt protokoll som du kan använda för att jämföra offerter, vid husförsäljning eller som beställarens underlag i en entreprenad. De två utesluter inte varandra, många kombinerar dem.",
  },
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
  serviceType: "Takbesiktning",
  name: "Takbesiktning i Stockholm",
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
    "Kostnadsfri takbesiktning av certifierad takläggare. Vi går upp på taket, bedömer skicket och ger fast pris vid behov av åtgärd.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "SEK",
    description: "Kostnadsfri takkontroll utan förbindelse",
  },
};

const LANK = "font-semibold text-link hover:underline underline-offset-4";

const skal = [
  {
    h: "Du planerar takbyte eller takomläggning",
    p: "Vi bedömer takets skick och lämnar fast pris i samma besök så du har underlag att jämföra med.",
  },
  {
    h: "Du ska köpa hus",
    p: "En takbesiktning av oberoende takläggare ger dig dokumentation och förhandlingsunderlag mot säljaren.",
  },
  {
    h: "Du har sett tecken på problem",
    p: "Fuktfläckar i innertaket, lösa pannor eller stopp i hängrännorna är värt att låta proffs kolla innan det blir dyrare.",
    lank: {
      href: "/blogg/taket-lacker",
      text: "Taket läcker? Så gör du de första timmarna",
    },
  },
  {
    h: "Det är 25+ år sedan senaste besiktningen",
    p: "Tak har en livslängd. En genomgång ger dig planeringsunderlag för när och vad som behöver göras.",
  },
];

const jamforelse = [
  {
    label: "Pris",
    sands: "0 kr",
    oberoende: "Enligt besiktningsbolagets prislista",
  },
  {
    label: "Utförs av",
    sands: "Sands takläggare",
    oberoende: "Oberoende besiktningsman",
  },
  {
    label: "Syfte",
    sands: "Underlag för offert",
    oberoende: "Opartiskt utlåtande",
  },
  {
    label: "Du får",
    sands: "Skickbedömning och fast pris på plats",
    oberoende: "Skriftligt protokoll med bilder och åtgärdslista",
  },
  {
    label: "Passar när",
    sands: "Du vill veta vad ett takbyte kostar",
    oberoende:
      "Du vill ha ett andra utlåtande, ska sälja huset eller upphandlar en entreprenad",
  },
];

const besiktningsbolag = [
  {
    namn: "Svensk Takinspektion",
    text: "Oberoende takbesiktning för villa, BRF och företag. Du får en skriftlig rapport med bilder, skickbedömning och prioriterad åtgärdslista. Passar dig som vill veta takets skick innan du begär offerter.",
    href: "https://svensktakinspektion.se/",
    lankText: "Till svensktakinspektion.se",
    partner: "svensk_takinspektion",
    logo: "/images/partner-svensk-takinspektion.webp",
    logoBredd: 640,
    logoHojd: 334,
  },
  {
    namn: "Norrorts Besiktning",
    text: "SBR-godkänd besiktningsman specialiserad på yttertak. Utför förbesiktning, slutbesiktning, efterbesiktning och garantibesiktning enligt AB04 och ABT06. Passar BRF och fastighetsägare som upphandlar en entreprenad.",
    href: "https://www.norrortsbesiktning.se/",
    lankText: "Till norrortsbesiktning.se",
    partner: "norrorts_besiktning",
    logo: "/images/partner-norrorts-besiktning.png",
    logoBredd: 512,
    logoHojd: 512,
  },
];

export default function TakbesiktningPage() {
  return (
    <>
      <Header overHero />
      {/*
        Takkontrollens sida, omgjord i fas D (dec 2026). Samma innehåll
        och ordning som tidigare. Formuläret i sidospalten har flyttat
        till avslutningen, och heron har offertstarten.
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
          etikett="Takkontroll"
          rubrik="Kostnadsfri takkontroll i"
          rubrikAccent="Stockholm"
          ingress="Funderar du på att byta tak, ska köpa hus, eller är osäker på takets skick? Boka kostnadsfri takkontroll av certifierad takläggare. Vi går upp på taket och ger en ärlig bedömning."
          smulor={[
            { label: "Hem", href: "/" },
            { label: "Tjänster", href: "/tjanster" },
            { label: "Takbesiktning" },
          ]}
          bild="/images/bromma-tak-hero.jpg"
          bildAlt="Takbesiktning utförd av certifierad takläggare"
          sida="/tjanster/takbesiktning"
        />

        <OmdomenInline
          heading="Vad kunderna säger"
          pool={takTestimonials}
          match={["besiktning", "inspektion", "tak"]}
          limit={3}
        />

        {/* ── VAD BESIKTNINGEN ÄR ─────────────── */}
        <Tvadelad
          etikett="Vad är en takbesiktning?"
          rubrik="En ärlig genomgång av takets skick"
          vanster={
            <span className="hidden lg:block">
              <ButtonLink href="/offert" size="lg">
                Boka kostnadsfri takkontroll
              </ButtonLink>
            </span>
          }
        >
          <div className="space-y-5">
            <p className="type-lead text-ink">
              Vi kommer hem till dig, går upp på taket och bedömer skicket
              systematiskt. Du följer med på inspektionen om du vill. Efter
              genomgången går vi tillsammans igenom vad vi sett och vad
              som behöver göras, om något.
            </p>
            <p className="type-body-lg text-muted">
              Om taket behöver åtgärd lämnar vi fast pris direkt. Är det i
              bra skick får du veta det. Ingen säljpitch i efterhand, ingen
              förbindelse att välja oss.
            </p>
            {/* Takbesiktning har egen sida och missar därför uppåtlänken
                i [slug]-mallen. Samma länk läggs här. */}
            <p className="type-body-lg text-muted">
              Visar kontrollen att taket är uttjänt går vi vidare till ett{" "}
              <Link href="/tjanster/taklaggning" className={LANK}>
                takbyte
              </Link>
              , där vi går igenom hela arbetet från rivning och ny
              underlagspapp till färdigt tak.
            </p>
          </div>

          <InlineCta
            className="mt-10"
            etikett="Taktest"
            rubrik="Osäker på om taket behöver ses över?"
            text="Gör vårt kostnadsfria taktest på en minut, så får du en första bedömning direkt."
            href="/taktest"
            knapp="Gör taktestet"
          />
        </Tvadelad>

        {/* ── DETTA INSPEKTERAR VI ────────────────
            Marinblå panel med takbilden till höger. */}
        <section className="bg-white pb-[72px] lg:pb-32">
          <div className="ram">
            <div className="fram pa-morkt group relative overflow-hidden rounded-panel bg-navy text-white grid lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
              <div className="p-7 sm:p-10 lg:p-16">
                <Etikett ljus>Takkontroll</Etikett>
                <h2 className="type-h2 text-white">Detta inspekterar vi</h2>
                <Bocklista
                  ljus
                  kolumner={2}
                  className="mt-8 lg:mt-10"
                  punkter={[
                    "Yttertaket: pannor, plåt, sprickor och vittring",
                    "Plåtdetaljer: vindskivor, nockplåt, anslutningar",
                    "Hängrännor, stuprör och lövsilar",
                    "Skorstenens yttre skick",
                    "Ventilation: huvor och genomföringar",
                    "Råspont från vinden där det är åtkomligt",
                    "Befintliga snörasskydd och taksäkerhet",
                    "Tecken på tidigare läckage",
                  ]}
                />
              </div>
              <div className="relative min-h-[220px] lg:min-h-0 overflow-hidden">
                <Image
                  src="/images/taktyp-tegeltak.jpg"
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover transition-transform duration-[900ms] ease-sands group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(90deg, #0a1b3b 0%, rgba(10,27,59,0.5) 35%, rgba(10,27,59,0.15) 100%)",
                  }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── VANLIGA SKÄL ───────────────────────
            Fyra numrerade kort på krämvitt. */}
        <section className="luft bg-cream">
          <div className="ram">
            <SectionHeader className="fram mb-8 lg:mb-12" rubrik="Vanliga skäl att boka takbesiktning" />
            <ol className="fram grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
              {skal.map((reason, i) => (
                <li
                  key={reason.h}
                  className="group relative flex flex-col overflow-hidden rounded-panel bg-white border border-cream-strong p-7 lg:p-8 transition-[transform,box-shadow] duration-300 ease-sands hover:-translate-y-1.5 hover:shadow-float"
                >
                  <span
                    className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-sand transition-transform duration-500 ease-sands group-hover:scale-x-100"
                    aria-hidden="true"
                  />
                  <p
                    className="text-[56px] leading-none font-extrabold tracking-[-0.04em] tabular-nums text-navy/15 transition-colors duration-300 group-hover:text-sand"
                    aria-hidden="true"
                  >
                    0{i + 1}
                  </p>
                  <h3 className="type-h4 text-ink mt-6">{reason.h}</h3>
                  <p className="type-body text-body mt-2 flex-1">{reason.p}</p>
                  {reason.lank && (
                    <div className="mt-3">
                      <Link href={reason.lank.href} className={`type-body-sm ${LANK}`}>
                        {reason.lank.text}
                      </Link>
                    </div>
                  )}
                </li>
              ))}
            </ol>

            {/* Priset: noll kronor, stort. */}
            <div className="fram pa-morkt relative overflow-hidden rounded-panel bg-navy text-white p-7 sm:p-10 lg:p-14 mt-4 lg:mt-5">
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: "radial-gradient(50% 90% at 100% 0%, rgba(43,116,252,0.3), transparent 65%)" }}
                aria-hidden="true"
              />
              <div className="relative grid lg:grid-cols-[auto_1fr_auto] gap-6 lg:gap-14 items-center">
                <div>
                  <Etikett ljus>Vad det kostar</Etikett>
                  <p className="font-extrabold tracking-[-0.045em] leading-[0.9] text-[72px] lg:text-[104px] tabular-nums">
                    0 <span className="text-sand">kr.</span>
                  </p>
                </div>
                <div>
                  <p className="type-h3 text-white">Kostnadsfri, alltid.</p>
                  <p className="type-body-lg text-white/85 mt-3 max-w-xl">
                    Takbesiktningen ingår alltid i vår offertprocess. Ingen
                    avgift, ingen förbindelse att välja oss för efterföljande
                    arbete.
                  </p>
                </div>
                <ButtonLink href="/offert" size="lg" className="self-start lg:self-center">
                  Boka kostnadsfri takkontroll
                </ButtonLink>
              </div>
            </div>
          </div>
        </section>

        {/* ── REVIEWS ─────────────────────────── */}
        <ReviewCarousel />

        {/* ── FAQ ─────────────────────────────────
            Öppna svar: SEO.md kräver att de syns utan klick. */}
        <FaqSektion rubrik="Det här undrar de flesta" fragor={faq} />

        {/* ── OBEROENDE BESIKTNING ───────────── */}
        {/* Medvetet nedtonat: krämvit yta utan bild och mindre rubrik än
            sidans övriga H2:or, så avsnittet inte konkurrerar med hero eller
            avslutande CTA. Syftet är att fånga upp den som söker ett opartiskt
            utlåtande, inte att sälja besiktning. */}
        <section className="py-16 lg:py-24 bg-cream">
          <div className="ram">
            <div className="max-w-[960px]">
              <h2 className="type-h3 lg:text-[34px] text-ink mb-4">Vill du ha en oberoende bedömning?</h2>
              <p className="type-body-lg text-muted mb-10 max-w-[70ch]">
                Vår takkontroll är kostnadsfri och utförs av oss som också skulle
                lägga taket. Den ligger till grund för din offert. Vill du
                istället ha ett opartiskt utlåtande från någon som inte säljer
                tak, rekommenderar vi en oberoende besiktning. Vi tar gärna emot
                ett besiktningsprotokoll som underlag när vi räknar på ditt tak.
              </p>

              {/* Tabellen blir kort per rad under sm, så sidan aldrig blir
                  bredare än skärmen. */}
              <Tabell
                className="mb-10"
                beskrivning="Kostnadsfri takkontroll jämförd med oberoende besiktning"
                kolumner={[
                  { rubrik: "Jämförelse" },
                  { rubrik: "Kostnadsfri takkontroll" },
                  { rubrik: "Oberoende besiktning" },
                ]}
                rader={jamforelse.map((row) => [row.label, row.sands, row.oberoende])}
              />

              <div className="grid sm:grid-cols-2 gap-4 lg:gap-5 mb-8">
                {besiktningsbolag.map((p) => (
                  <div key={p.namn} className="flex flex-col rounded-panel border border-cream-strong bg-white p-7">
                    {/* Båda logotyperna är vita på transparent botten och syns
                        inte mot kortets ljusa yta, därför den mörka plattan. */}
                    <div className="inline-flex items-center h-14 w-fit rounded-option bg-navy px-3 mb-5">
                      <Image
                        src={p.logo}
                        alt={`${p.namn} logotyp`}
                        width={p.logoBredd}
                        height={p.logoHojd}
                        className="h-9 w-auto"
                      />
                    </div>
                    <h3 className="type-h4 text-ink mb-2">{p.namn}</h3>
                    <p className="type-body-sm text-muted mb-5 flex-1">{p.text}</p>
                    <PartnerLink href={p.href} partner={p.partner} location="takbesiktning_page">
                      {p.lankText}
                    </PartnerLink>
                  </div>
                ))}
              </div>

              <p className="type-body-sm text-muted">
                Ett tak som är korrekt lagt tål att besiktas. Vi ställer gärna
                vårt arbete under granskning av tredje part.
              </p>
            </div>
          </div>
        </section>

        {/* ── OMRADEN INLINE ─────────────────── */}
        <OmradenInline heading="Vi besiktar tak i hela Stockholmsregionen" />

        {/* ── FINAL CTA ────────────────────────────
            Formuläret som låg i sidospalten, nu sist på sidan på bild. */}
        <AvslutCta
          etikett="Kostnadsfri takkontroll"
          rubrik="Boka kostnadsfri takbesiktning"
          ingress="Fyll i formuläret eller ring så bokar vi tid. Du kan följa med på taket om du vill, eller bara läsa rapporten efteråt."
        >
          <LeadForm variant="section" mork hideHeader />
        </AvslutCta>
      </main>
      <Footer />
    </>
  );
}
