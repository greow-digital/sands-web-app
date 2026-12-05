import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import LeadForm from "@/components/LeadForm";
import { omraden } from "@/lib/omraden";
import { client } from "@/sanity/lib/client";
import {
  PROJEKT_COUNT_QUERY,
  REFERENS_PROJEKT_QUERY,
} from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/image";
import type { ProjektReferens } from "@/sanity/lib/types";
import { stats as companyStats, garanti } from "@/lib/company";
import TaktestInlineCta from "@/components/TaktestInlineCta";
import Nyckeltal from "@/components/sektioner/Nyckeltal";
import Omdomeskort from "@/components/Omdomeskort";
import Etikett from "@/components/ui/Etikett";
import SectionHeader from "@/components/ui/SectionHeader";
import Svep from "@/components/ui/Svep";
import Pilbricka from "@/components/ui/Pilbricka";
import { ArrowLink, ButtonLink } from "@/components/ui/Button";
import { Bock, Fragor, Stjarnor } from "@/components/Byggblock";
import type { Testimonial } from "@/lib/testimonials";
import { KR_M2, MATERIAL, tusental } from "@/lib/material";

export const metadata: Metadata = {
  alternates: { canonical: "https://www.sandsab.se/basta-taklaggare-stockholm" },
  title: "Bästa takläggare i Stockholm 2026: 7 krav att ställa | Sands",
  description:
    "Hur hittar du en seriös takläggare i Stockholm? Checklista: F-skatt, försäkring, certifiering och garantitid. Fast pris och 4,8 på BraByggare.",
  openGraph: {
    title: "Bästa takläggare i Stockholm 2026: 7 krav att ställa",
    description:
      "Guide för att välja certifierad takläggare i Stockholm: checklista, vanliga misstag, FAQ och referensprojekt från Sands Entreprenad.",
    url: "https://www.sandsab.se/basta-taklaggare-stockholm",
  },
};

// ──────────────────────────────────────────────────────────
// Data
// ──────────────────────────────────────────────────────────

const stats = [
  { varde: `${companyStats.betyg}★`, etikett: "Snittbetyg BraByggare" },
  { varde: companyStats.omdomen, etikett: "Verifierade omdömen" },
  { varde: garanti.ar, etikett: "Tätt tak-garanti (upp till)" },
  { varde: companyStats.kommuner, etikett: "Kommuner i Stockholms län" },
];

const kriterier = [
  {
    titel: "1. F-skatt och korrekt företagsstatus",
    text: "Kontrollera alltid att takläggaren har F-skattsedel hos Skatteverket, registrerat momsnummer och är godkänd för F-skatt på allabolag.se. En seriös takfirma har redovisat resultat i flera år och tar inte betalt svart. Företag utan F-skatt får inte ge dig ROT-avdrag.",
    sands: "Sands Entreprenad Stockholm AB har F-skatt, är registrerad för moms och redovisar offentlig årsredovisning. Vi sköter ROT-ansökan åt dig direkt på fakturan.",
  },
  {
    titel: "2. Ansvarsförsäkring och allriskförsäkring",
    text: "Ett takbyte är ett känsligt moment där hela huset står utan tätskikt under flera dygn. Om det börjar regna kraftigt och vatten tar sig in: vem betalar för fuktskadade golv, möbler eller elektronik? En takläggare utan rätt försäkring kan inte ersätta dig om något går fel.",
    sands: "Vi har fullvärdig ansvarsförsäkring och allriskförsäkring som täcker både arbetsskador och egendomsskador hos dig som kund.",
  },
  {
    titel: "3. Garantitid och taksystemsgaranti",
    text: "Branschstandard i Sverige är 10 år enligt konsumenttjänstlagen, men på ett komplett taksystem kan du få upp till 30 år. Skillnaden är att en systemgaranti omfattar både material och funktion, inte bara enskilda komponenter. Be alltid om en specifik garantihandling, inte bara muntliga löften.",
    sands: "Som certifierad Monier Takpartner kan vi erbjuda Monier Tätt tak-garanti på upp till 30 år på hela taksystemet. Du får alltid ett skriftligt garantibevis när arbetet är slutbesiktigat.",
  },
  {
    titel: "4. Certifieringar och leverantörspartnerskap",
    text: "Auktorisationer som Monier Takpartner, BraByggare och medlemskap i Plåt & Ventföretagen visar att företaget granskats av en oberoende part. Certifieringar förnyas årligen och kräver att firman lever upp till specifika krav på kvalitet, utbildning och ekonomi.",
    sands: "Vi är certifierad Monier Takpartner, verifierad partner på BraByggare och har Offerta Kundfavorit-utmärkelse 2025. Alla våra takläggare är utbildade och har giltiga ID06-kort.",
  },
  {
    titel: "5. Fast pris i kontrakt, inte löpande räkning",
    text: "Den enskilt största risken vid takbyte är att priset glider. Be alltid om fast pris efter besiktning, dokumenterat i ett skriftligt entreprenadkontrakt enligt ABT-06 eller motsvarande. Ett seriöst företag har inga problem att binda priset, då vet de att de kalkylerat rätt.",
    sands: "Vi lämnar alltid fast pris efter kostnadsfri takkontroll. Allt regleras i ett ABT-06-kontrakt: omfattning, betalningsplan, garantier och tidplan. Det vi offererat är det du betalar.",
  },
  {
    titel: "6. Verifierbara referenser och recensioner",
    text: "En takläggare som varit verksam i 5+ år ska kunna visa minst 20-30 verifierade omdömen på externa plattformar som BraByggare, Offerta, Trustpilot eller Google. Skepsis är befogad om en firma bara visar utvalda citat på sin egen hemsida. Du vill se snittbetyget av alla, inte bara de bästa.",
    sands: "Vi har 4,8★ i snitt på BraByggare med 54 verifierade omdömen, ytterligare omdömen på Offerta och Google. Du kan ringa upp tidigare kunder. Fråga oss om referenser i ditt område.",
  },
  {
    titel: "7. Taksäkerhet och arbetsmiljöansvar",
    text: "Arbete på tak räknas som högrisk och kräver ställning, fallskydd och dokumenterad arbetsmiljöplan. En firma som hoppar över ställning för att 'spara pengar åt dig' bryter mot Arbetsmiljöverkets föreskrifter och riskerar både sina anställdas liv och din försäkring om något händer.",
    sands: "All vår produktion arbetar enligt AFS 2014:26: ställning monteras av certifierad ställningsbyggare, BAS-U och BAS-P utses skriftligen och takets befintliga taksäkerhet uppdateras alltid till nuvarande krav (snörasskydd, fästöglor, gångbryggor).",
  },
];

const inbyggdaRecensioner = [
  {
    text: "Riktigt bra att ha och göra med. Snabba, noggranna och gjort ett riktigt bra jobb som takbyte. Supernöjd och till ett bra pris dessutom. Kan starkt rekommendera.",
    namn: "Henrik",
    plats: "Tyresö",
    typ: "Takläggning 170 kvm",
    kalla: "BraByggare",
  },
  {
    text: "Väldigt professionellt och effektivt genomförande. Väldigt bra och detaljerad offert som också stämde exakt med slutfakturan. Rekommenderas varmt!",
    namn: "Pauli",
    plats: "Solna",
    typ: "Tegeltak 150 kvm",
    kalla: "Offerta",
  },
  {
    text: "Helt fantastiskt jobb! Nytt tegeltak på vårt 40-talshus. Grannarna har redan frågat efter kontaktuppgifter. Seriöst företag med hög kvalitet.",
    namn: "Lena",
    plats: "Danderyd",
    typ: "Tegeltak",
    kalla: "Offerta",
  },
  {
    text: "Mycket nöjd med hela processen från start till slut. Sands var alltid tillgängliga för frågor och höll tidplanen. Resultatet blev fantastiskt, taket ser helt nytt ut.",
    namn: "Maria",
    plats: "Nacka",
    typ: "Betongtak 140 kvm",
    kalla: "Offerta",
  },
  {
    text: "Anlitade Sands för eternitsanering och nytt tak. De skötte hela processen smidigt och professionellt. Mycket tryggt att de hanterar allt i ett kontrakt.",
    namn: "Sofie",
    plats: "Lidingö",
    typ: "Eternitbyte",
    kalla: "Offerta",
  },
];

const fragor = [
  {
    q: "Hur hittar jag en bra takläggare?",
    a: "Börja med att kontrollera F-skatt på allabolag.se och be om bevis på ansvarsförsäkring. Titta sedan på externa omdömen på BraByggare, Offerta eller Google, inte bara citat på firmornas egna hemsidor. Hämta tre till fyra offerter på samma specifikation och jämföra garantitid, material och vad som ingår. En takläggare som ger fast pris utan fysisk besiktning eller inte kan visa certifieringar är en signal att gräva djupare.",
  },
  {
    q: "Vilket är det bästa takföretaget i Stockholm?",
    a: "Det finns ingen enda objektiv lista, men Sands Entreprenad Stockholm AB är ett av de mest välbetygsatta takföretagen i Stockholm med 4,8★ på BraByggare och 54 verifierade omdömen. Vi är certifierad Monier Takpartner och har utfört 2 500+ takbyten i Stockholms län. Det som avgör om ett företag är rätt för just dig är att de uppfyller kriterierna på F-skatt, försäkring, certifiering, fast pris och lång garantitid.",
  },
  {
    q: "Vilka företag erbjuder bäst takrenovering i Stockholm?",
    a: "Sands Entreprenad är specialister på takrenovering i Stockholm och erbjuder betongtak, tegeltak och plåttak med Monier Tätt tak-garanti på upp till 30 år. Vi täcker hela Stockholms län och arbetar med fast pris i ABT-06-kontrakt. Andra seriösa alternativ att jämföra med är företag som är listade på BraByggare eller är Monier Takpartner, vilket garanterar oberoende granskning av kvalitet och ekonomi.",
  },
  {
    q: "Hur vet jag att en takläggare är seriös?",
    a: "Sju tecken på en seriös takläggare: (1) F-skatt och redovisad ekonomi på allabolag.se, (2) dokumenterad ansvarsförsäkring, (3) skriftlig garantihandling på minst 10 år (gärna 25–30 år via taksystemsgaranti), (4) externa certifieringar som Monier Takpartner eller BraByggare, (5) fast pris i skriftligt kontrakt enligt ABT-06, (6) minst 20 verifierbara omdömen på externa portaler, (7) korrekt taksäkerhet med ställning och fallskydd enligt AFS 2014:26.",
  },
  {
    q: "Vad kostar det att anlita takläggare i Stockholm?",
    a: `Marknadspris för ett komplett takbyte i Stockholm 2026 ligger på ${tusental(MATERIAL.betong.prisM2)}–${KR_M2.plat} efter ROT-avdrag beroende på material. Betongtak är billigast, plåt och tegel dyrare. Misstänk offerter som ligger väsentligt under marknadspris, ofta saknas något i specifikationen.`,
    href: "/priser",
    hrefLabel: "Se riktpriser per taktyp",
  },
  {
    q: "Vad ska finnas med i en seriös takoffert?",
    a: "En komplett takoffert ska innehålla: specifikation av material (fabrikat och modell), uppmätt takyta i kvm, rivningsarbete, byte av underlagspapp och läkt, taksäkerhet, regnvattensystem, ställning, container och bortforsling. Den ska också ange totalpris före och efter ROT, betalningsplan, garantitid, sluttidpunkt och försäkringsskydd.",
  },
  {
    q: "Hur lång garanti kan jag förvänta mig?",
    a: "Enligt konsumenttjänstlagen gäller 10 års reklamationsrätt. Men på ett komplett Monier-taksystem som installeras av certifierad Monier Takpartner kan du få upp till 30 års Tätt tak-garanti. Garantin omfattar både material och funktion, och täcker hela taksystemet, inte bara enskilda pannor.",
  },
  {
    q: "Hur lång tid tar ett takbyte i Stockholm?",
    a: "För en normalvilla på 120–160 kvm tar ett komplett takbyte 1–2 veckor inklusive ställning och takkontroll. Vid eternitsanering tillkommer 2–3 dagar för saneringen som utförs av certifierad partner. Vintertid (november till februari) kan tidplanen påverkas av väder och kortare arbetsdagar.",
  },
];

const misstag = [
  {
    titel: "Fast pris utan att taket har besiktigats på plats",
    text: "Be alltid om en fysisk besiktning innan ett fast pris lämnas. En siffra som ges direkt i ett samtal är i praktiken en uppskattning, antingen med säkerhetsmarginal uppåt eller med risk att justeras när arbetet startar.",
  },
  {
    titel: "Höga krav på handpenning",
    text: "Branschstandard är 10–20 % handpenning som blir aktuell när material beställs. Möts du av krav på betydligt mer i förskott, eller av kontantbetalning, är det rimligt att fråga om en alternativ betalningsplan och eventuellt jämföra med ett par andra offerter.",
  },
  {
    titel: "Inget skriftligt entreprenadkontrakt",
    text: "Ett skriftligt entreprenadkontrakt, till exempel enligt ABT-06, skyddar både dig och takläggaren och är en förutsättning för ROT-avdrag. Muntliga överenskommelser är svårare att luta sig mot om något skulle bli oklart längre fram.",
  },
  {
    titel: "Begränsat med externa omdömen att luta sig mot",
    text: "Utvalda citat på en firmas egen hemsida är ett bra komplement, men titta också på externa portaler som BraByggare, Offerta, Trustpilot och Google. Där ser du snittbetyget av alla omdömen och kan bilda dig en mer komplett uppfattning.",
  },
  {
    titel: "Mycket kort startdatum",
    text: "Seriösa takläggare i Stockholm har ofta 4–10 veckors framförhållning. Kan en firma börja redan imorgon kan det vara bra att fråga om de har kapacitet att slutföra arbetet på utlovad tid, eller om det finns risk att projektet pausas när nästa kund hör av sig.",
  },
];

// Omdömena ovan i den form som sajtens omdömeskort tar emot. Kortet visar
// namn, ort, typ av arbete, citatet och plattformens logga.
const omdomen: Testimonial[] = inbyggdaRecensioner.map((r) => ({
  name: r.namn,
  ort: r.plats,
  tjanst: r.typ,
  text: r.text,
  source: r.kalla === "BraByggare" ? "brabyggare" : "offerta",
  betyg: 5,
  datum: "",
  datumISO: "",
}));

const lank = "font-semibold text-link underline-offset-4 hover:underline";

// ──────────────────────────────────────────────────────────
// Component
// ──────────────────────────────────────────────────────────

export default async function BastaTaklaggareStockholm() {
  const [projektCount, referensProjekt] = await Promise.all([
    client.fetch(PROJEKT_COUNT_QUERY).then((n) => (n as number) ?? 0),
    client.fetch(REFERENS_PROJEKT_QUERY) as Promise<ProjektReferens[]>,
  ]);
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: fragor.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "RoofingContractor",
    "@id": "https://www.sandsab.se/#organization",
    name: "Sands Entreprenad Stockholm AB",
    url: "https://www.sandsab.se",
    telephone: "08-28 38 88",
    email: "info@sandsab.se",
    image: "https://www.sandsab.se/og-image.jpg",
    priceRange: `från ${KR_M2.betong}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Spjutvägen 5A",
      postalCode: "175 61",
      addressLocality: "Stockholm",
      addressRegion: "Stockholms län",
      addressCountry: "SE",
    },
    areaServed: { "@type": "State", name: "Stockholms län" },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      reviewCount: "54",
      bestRating: "5",
    },
    award: [
      "Certifierad Monier Takpartner",
      "BraByggare verifierad partner",
      "Offerta Kundfavorit 2025",
    ],
  };

  return (
    <>
      <Header overHero />
      {/*
        Köpguiden, omgjord dec 2026 (fas G). Samma innehåll och samma
        ordning, utom att orterna står före frågorna. Nyckeltalen ligger
        som glasrutor i heron, kriterierna är numrerade med Sands rad som
        marinblå panel, misstagen står på marinblått och formuläret i
        avslutningen är glasfält på bild.
      */}
      <main className="bg-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />

        <PageHero
          underMeny
          eyebrow="Köpguide Stockholm · Senast uppdaterad oktober 2026"
          title="Bästa takläggare i Stockholm:"
          titleAccent="så väljer du rätt takfirma"
          description="Att välja takläggare är ett av de största enskilda inköp en villaägare gör. Här är de sju kriterier som skiljer ett seriöst takbyte från en kostsam felinvestering, plus hur du själv kan kontrollera varje punkt innan du skriver kontrakt."
          breadcrumbs={[
            { label: "Hem", href: "/" },
            { label: "Stockholms bästa takläggare" },
          ]}
          backgroundImage="/images/bromma-tak-hero.webp"
          imageAlt="Takläggning i Stockholm från Sands Entreprenad"
          under={<Nyckeltal tal={stats} />}
        />

        {/* ── TL;DR / SNABBSVARET ──────────────── */}
        <section className="luft bg-white">
          <div className="ram">
            <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-8 lg:gap-24 items-start">
              <div className="fram lg:sticky lg:top-28">
                <Etikett>Snabbsvaret</Etikett>
                <h2 className="type-h2 text-ink">
                  Vem är egentligen bästa takläggaren i Stockholm?
                </h2>
              </div>
              <div className="fram">
                <div className="space-y-6 type-body-lg text-body">
                  <p className="text-[19px] lg:text-[22px] leading-[1.55] text-ink">
                    Det finns inte ett enda &quot;bästa&quot;. Det finns rätt takläggare för ditt projekt. En firma som är fantastisk på{" "}
                    <Link href="/tjanster/plattak" className={lank}>plåttak</Link>{" "}
                    är inte nödvändigtvis bäst för dig som vill ha{" "}
                    <Link href="/tjanster/tegeltak" className={lank}>tegeltak</Link>{" "}
                    eller{" "}
                    <Link href="/tjanster/betongtak" className={lank}>betongtak</Link>.
                    Men vad alla seriösa{" "}
                    <Link href="/" className={lank}>takläggare i Stockholm</Link>{" "}
                    har gemensamt är att de uppfyller samma sju grundkriterier: dokumenterad ekonomi, rätt försäkringar, lång garantitid, externa certifieringar, fast pris i kontrakt, verifierbara omdömen och korrekt arbetsmiljöansvar. Vi går igenom hur du kontrollerar varje punkt själv i guiden om att anlita en{" "}
                    <Link href="/blogg/certifierad-taklaggare" className={lank}>certifierad takläggare</Link>.
                  </p>
                  <p>
                    <strong className="font-bold text-ink">Sands Entreprenad Stockholm AB</strong> är certifierad Monier Takpartner med 4,8★ snittbetyg på BraByggare och 54 verifierade omdömen. Vi har levererat 2 500+ kompletta{" "}
                    <Link href="/tjanster/taklaggning" className={lank}>takbyten i Stockholms län</Link>{" "}
                    sedan starten, från innerstadens K-märkta hus till skärgårdens 50-talsvillor. Vill du veta{" "}
                    <Link href="/priser" className={lank}>vad ett takbyte kostar</Link>?
                    På den här sidan visar vi hur vi mäter oss mot varje kriterium och hur du själv kan verifiera påståendena innan du tar beslut.
                  </p>
                </div>

                <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-x-7 gap-y-3">
                  <ButtonLink href="/offert" size="lg">
                    Boka kostnadsfri takkontroll
                  </ButtonLink>
                  <a href="tel:08283888" className="py-2 text-base font-bold text-link underline-offset-4 hover:underline">
                    Eller ring 08-28 38 88
                  </a>
                </div>

                {/* ── TAKTEST-CTA ──────────────────────── */}
                <TaktestInlineCta
                  className="mt-12 lg:mt-16"
                  heading="Vet du om ditt tak behöver bytas?"
                  text="Innan du jämför takläggare, gör vårt kostnadsfria taktest på en minut och få en första bedömning av takets skick."
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── 7 KRITERIER ──────────────────────── */}
        <section className="luft bg-cream">
          <div className="ram">
            <SectionHeader
              className="fram mb-10 lg:mb-16"
              etikett="Köpguide"
              rubrik="Så känner du igen en seriös takläggare"
              ingress="Ramverket nedan bygger på det branschorganisationer, Konsumentverket och försäkringsbolag brukar rekommendera villaägare att tänka igenom. Varje kriterium har en faktarad om vad det innebär, och en kort rad om hur vi på Sands arbetar med just den punkten."
            />

            <ol className="space-y-4 lg:space-y-5">
              {kriterier.map((k, i) => (
                <li
                  key={k.titel}
                  className="fram group grid lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] overflow-hidden rounded-panel bg-white border border-cream-strong transition-shadow duration-300 ease-sands hover:shadow-float"
                >
                  <div className="p-7 lg:p-10 lg:grid lg:grid-cols-[104px_1fr] lg:gap-x-4">
                    <p
                      className="text-[56px] lg:text-[72px] leading-[0.85] font-extrabold tracking-[-0.05em] tabular-nums text-navy/15 transition-colors duration-300 group-hover:text-sand mb-5 lg:mb-0"
                      aria-hidden="true"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <div>
                      {/* Siffran står stor till vänster. Den inledande
                          "1. " i titeln visas bara för skärmläsare. */}
                      <h3 className="type-h3 text-ink">
                        <span className="sr-only">{k.titel.slice(0, 3)}</span>
                        {k.titel.slice(3)}
                      </h3>
                      <p className="type-body text-body mt-3">{k.text}</p>
                    </div>
                  </div>
                  <div className="pa-morkt relative overflow-hidden bg-navy text-white p-7 lg:p-10 flex flex-col justify-center">
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{ background: "radial-gradient(70% 90% at 100% 0%, rgba(43,116,252,0.28), transparent 70%)" }}
                      aria-hidden="true"
                    />
                    <p className="relative type-eyebrow flex items-center gap-2.5 text-sand mb-3">
                      <span className="h-px w-8 bg-sand" aria-hidden="true" />
                      Sands:
                    </p>
                    <p className="relative type-body text-white/90">{k.sands}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── ATT VARA OBSERVANT PÅ ──────────── */}
        <section className="pa-morkt relative overflow-hidden luft bg-navy text-white">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(50% 60% at 0% 0%, rgba(43,116,252,0.28), transparent 65%)" }}
            aria-hidden="true"
          />
          <div className="relative ram">
            <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-8 lg:gap-24 items-start">
              <div className="fram lg:sticky lg:top-28">
                <Etikett ljus>Vanliga misstag</Etikett>
                <h2 className="type-h2 text-white">
                  Vanliga misstag när man väljer takläggare
                </h2>
                <p className="type-body-lg text-white/80 mt-5">
                  Det här är inte avgörande röda flaggor i sig, men de är värt att vara uppmärksam på och gärna ställa följdfrågor om innan du skriver kontrakt. Ofta finns det bra förklaringar, men ibland är det signaler om att du bör undersöka närmare.
                </p>
              </div>
              <ul className="space-y-3 lg:space-y-4">
                {misstag.map((v, i) => (
                  <li
                    key={i}
                    className="fram group grid grid-cols-[auto_1fr] gap-x-5 lg:gap-x-7 rounded-card border border-white/15 bg-white/[0.07] backdrop-blur-md p-6 lg:p-8 transition-[background-color,border-color] duration-300 ease-sands hover:bg-white/[0.12] hover:border-white/30"
                  >
                    <span
                      className="text-[28px] lg:text-[36px] leading-none font-extrabold tracking-[-0.04em] tabular-nums text-white/25 transition-colors duration-300 group-hover:text-sand"
                      aria-hidden="true"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="type-h4 text-white">{v.titel}</h3>
                      <p className="type-body text-white/80 mt-2">{v.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ── RECENSIONER ──────────────────────── */}
        <section className="luft bg-cream overflow-hidden">
          <div className="ram">
            <SectionHeader
              className="fram mb-6"
              etikett="Verifierade omdömen"
              rubrik="Vad våra kunder säger på externa portaler"
              sidan={<ArrowLink href="/omdomen">Se alla omdömen</ArrowLink>}
            />
            <p className="fram flex flex-wrap items-center gap-x-2.5 gap-y-1.5 type-body-sm text-muted mb-8 lg:mb-12">
              <Stjarnor storlek={16} />
              <span className="font-bold text-ink">4,8 / 5 på BraByggare</span>
              <span>· 54 omdömen ·</span>
              <span>Offerta Kundfavorit 2025</span>
            </p>
          </div>
          <div className="ram max-lg:px-0">
            <Svep etikett="Omdömen" className="fram">
              {omdomen.map((o) => (
                <Omdomeskort
                  key={o.name}
                  omdome={o}
                  className="snap-start shrink-0 w-[84%] sm:w-[46%] lg:w-[31.8%]"
                />
              ))}
            </Svep>
          </div>
        </section>

        {/* ── REFERENSPROJEKT ──────────────────── */}
        <section className="luft bg-white overflow-hidden">
          <div className="ram">
            <SectionHeader
              className="fram mb-8 lg:mb-12"
              etikett="Referensprojekt"
              rubrik="Tre nyligen färdigställda projekt"
              ingress="Vi delar adress, omfattning och materialval på tre färdigställda takbyten i Stockholmsområdet. Vill du prata direkt med kunden? Ring oss så förmedlar vi referenskontakten."
              sidan={<ArrowLink href="/projekt">{`Se alla ${projektCount} projekt`}</ArrowLink>}
            />

            <div className="grid md:grid-cols-3 gap-5 lg:gap-6">
              {referensProjekt.map((p) => (
                <Link key={p._id} href={`/projekt/${p.slug}`} className="fram group block">
                  <div className="pa-morkt relative aspect-[4/5] overflow-hidden rounded-panel bg-navy">
                    {p.huvudbild?.asset && (
                      <Image
                        src={urlFor(p.huvudbild)
                          .width(900)
                          .height(1125)
                          .fit("crop")
                          .url()}
                        alt={
                          p.huvudbild.alt ||
                          [p.title, p.typ, p.kvm && `${p.kvm} kvm`]
                            .filter(Boolean)
                            .join(", ")
                        }
                        fill
                        unoptimized
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-700 ease-sands group-hover:scale-105"
                        placeholder={
                          p.huvudbild.asset.metadata?.lqip ? "blur" : "empty"
                        }
                        blurDataURL={
                          p.huvudbild.asset.metadata?.lqip ?? undefined
                        }
                      />
                    )}
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-navy-deep/95 via-navy-deep/30 to-transparent"
                      aria-hidden="true"
                    />
                    <Pilbricka className="absolute top-4 right-4 lg:top-5 lg:right-5" />
                    <div className="absolute inset-x-0 bottom-0 p-6 lg:p-7 text-white">
                      {p.typ && (
                        <span className="inline-flex items-center h-7 px-3 rounded-full border border-white/25 bg-white/10 backdrop-blur-md type-caption font-semibold">
                          {p.typ}
                        </span>
                      )}
                      <h3 className="type-h4 text-white mt-3">{p.title}</h3>
                      <p className="type-body-sm text-white/75 mt-1 tabular-nums">
                        {[p.kvm && `${p.kvm} kvm`, p.ort].filter(Boolean).join(" · ")}
                      </p>
                    </div>
                  </div>
                  {p.beskrivning && (
                    <p className="type-body text-muted mt-5 line-clamp-4">{p.beskrivning}</p>
                  )}
                  <p className="mt-3 type-label text-link underline-offset-4 group-hover:underline">
                    Läs hela projektet
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── LOKALKÄNNEDOM ──────────────────────── */}
        <section className="luft bg-cream overflow-hidden">
          <div className="ram">
            <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-24 items-start">
              <div className="fram relative lg:sticky lg:top-28">
                <span
                  className="absolute -bottom-4 -left-4 lg:-bottom-6 lg:-left-6 h-2/3 w-2/3 rounded-panel bg-sand"
                  aria-hidden="true"
                />
                <div className="group relative aspect-[4/3] lg:aspect-[4/5] rounded-panel overflow-hidden bg-navy">
                  <Image
                    src="/images/hero-dannemora.webp"
                    alt="Äldre villa med nylagt tegeltak"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover transition-transform duration-700 ease-sands group-hover:scale-[1.04]"
                  />
                </div>
              </div>
              <div className="fram">
                <Etikett>Stockholms takbestånd</Etikett>
                <h2 className="type-h2 text-ink mb-7">
                  Varför lokalkännedom spelar roll i Stockholms län
                </h2>
                <div className="space-y-5 type-body-lg text-body [&_strong]:font-bold [&_strong]:text-ink">
                  <p>
                    Stockholms län är inte en homogen marknad. En takläggare som arbetar mycket i innerstadens 1900-tals stenhus möter helt andra förutsättningar än någon som lägger om plåttak på 80-talsradhus i Tyresö. <strong>Lokalkännedom</strong> handlar inte bara om att &quot;veta var Bromma ligger&quot;. Det handlar om att förstå byggnadsåldrar, vanliga konstruktionsfel och vilka bygglovsregler som faktiskt tillämpas i respektive kommun.
                  </p>
                  <p>
                    I <Link href="/omraden/bromma" className={lank}>Bromma</Link> och <Link href="/omraden/lidingo" className={lank}>Lidingö</Link> dominerar 1920–1950-talsvillor där underlagspappen ofta är original, vilket innebär att taket nästan alltid behöver totalrenovering snarare än bara byte av yttertaket. I <Link href="/omraden/taby" className={lank}>Täby</Link>, <Link href="/omraden/sollentuna" className={lank}>Sollentuna</Link> och <Link href="/omraden/danderyd" className={lank}>Danderyd</Link> är 60–70-talsvillor med betongtakpannor vanligast, och pannorna närmar sig nu sin tekniska livslängd. I <Link href="/omraden/nacka" className={lank}>Nacka</Link> och <Link href="/omraden/varmdo" className={lank}>Värmdö</Link> är fritidshus som omvandlas till permanentbostäder en stor del av marknaden, vilket ofta kräver uppgradering till modern isolering och taksäkerhet samtidigt som taket byts.
                  </p>
                  <p>
                    <strong>Eternittak</strong> är fortfarande mycket vanliga i 50- och 60-talsbestånd i hela länet, särskilt i ytterstaden, Nacka, Tyresö och delar av Lidingö. Eternit innehåller asbest och får bara hanteras av certifierade saneringsföretag.
                  </p>
                  <p>
                    Vi har varit aktiva i Stockholms län sedan starten och hanterar ungefär 50/50 mellan innerstad och kranskommuner. Vår produktionsledning känner till bygglovshanteringen i flertalet kommuner och vet exempelvis att <strong>Lidingö kommun</strong> har striktare estetiska krav på K-märkta hus än många andra, eller att <strong>Norrtälje</strong> ofta kräver lokaltransportlösningar på grund av smala vägar och ölandskap.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── OMRÅDEN-CLOUD ───────────────────── */}
        <section className="pa-morkt relative overflow-hidden luft bg-navy text-white">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(50% 70% at 100% 0%, rgba(43,116,252,0.3), transparent 65%)" }}
            aria-hidden="true"
          />
          <div className="relative ram">
            <div className="grid lg:grid-cols-[minmax(0,460px)_1fr] gap-8 lg:gap-20 items-start">
              <div className="fram">
                <Etikett ljus>Områden vi är takläggare i</Etikett>
                <h2 className="type-h2 text-white">Vi tar takbyten i 27+ kommuner</h2>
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
          </div>
        </section>

        {/* ── FRÅGOR ──────────────────────────── */}
        <section className="luft bg-white">
          <div className="ram">
            <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-8 lg:gap-24 items-start">
              <div className="fram lg:sticky lg:top-28">
                <Etikett>Vanliga frågor</Etikett>
                <h2 className="type-h2 text-ink">Frågor om att välja takläggare</h2>
                <div className="mt-6">
                  <ArrowLink href="/faq">Fler frågor i vår FAQ</ArrowLink>
                </div>
              </div>
              <div className="fram">
                <Fragor
                  oppen
                  fragor={fragor.map((f) => ({
                    q: f.q,
                    a: f.a,
                    lank: f.href && f.hrefLabel ? { href: f.href, text: f.hrefLabel } : undefined,
                  }))}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── FINAL CTA ──────────────────────── */}
        <section className="pa-morkt relative overflow-hidden bg-navy-deep text-white luft">
          <Image src="/images/hero-start-desktop.webp" alt="" fill sizes="100vw" className="glid object-cover" />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(6,18,42,0.94) 0%, rgba(6,18,42,0.8) 50%, rgba(6,18,42,0.55) 100%)",
            }}
            aria-hidden="true"
          />
          <div className="relative ram">
            <div className="grid lg:grid-cols-[1fr_480px] gap-10 lg:gap-20 items-center">
              <div className="fram">
                <Etikett ljus>Boka takkontroll</Etikett>
                <h2 className="type-h2 text-white">Redo att jämföra oss mot tre andra?</h2>
                <p className="type-lead text-white/90 max-w-xl mt-6">
                  Vi rekommenderar att du tar in 3–4 offerter innan du väljer takläggare. Boka en kostnadsfri takkontroll så får du en fast offert med specificerat material, garantitid och betalningsplan, på samma underlag du kan jämföra med andra.
                </p>
                <ul className="space-y-3 mt-7">
                  {[
                    "Kostnadsfri takkontroll på plats inom 1–2 veckor",
                    "Fast pris i ABT-06-kontrakt utan överraskningar",
                    "30 års Monier-garanti på komplett taksystem",
                    "Vi sköter ROT-avdraget åt dig",
                  ].map((b) => (
                    <li key={b} className="flex items-start gap-3 type-body text-white/90">
                      <Bock ljus />
                      {b}
                    </li>
                  ))}
                </ul>
                <a
                  href="tel:08283888"
                  className="inline-block mt-7 py-2 text-base font-bold text-brand-on-inverse underline-offset-4 hover:underline"
                >
                  Eller ring 08-28 38 88
                </a>
              </div>

              <div className="fram text-left">
                <LeadForm mork variant="section" />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
