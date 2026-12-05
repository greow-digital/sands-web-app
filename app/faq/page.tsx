import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import AvslutCta from "@/components/sektioner/AvslutCta";
import { Fragor } from "@/components/Byggblock";
import { pageMeta } from "@/lib/seo";
import { KR_M2 } from "@/lib/material";

export const metadata: Metadata = pageMeta({
  path: "/faq",
  title: "Vanliga frågor om takbyte i Stockholm | Sands",
  description:
    "Vad kostar ett takbyte? Hur länge håller olika taktyper? ROT-avdrag, garantier, försäkring: svar på vanliga frågor om takbyte i Stockholm.",
});

const kategorier = [
  {
    id: "process",
    titel: "Process & utförande",
    faq: [
      {
        q: "Hur går en takomläggning till hos Sands?",
        a: "Vi börjar med ett kostnadsfritt hembesök där vi inspekterar taket och går igenom dina behov. Du får sedan en detaljerad offert med fast pris. När du godkänt offerten utför vi arbetet och avslutar med en takkontroll tillsammans med dig.",
      },
      {
        q: "Hur lång tid tar en takomläggning?",
        a: "För en normalvilla på 120–160 m² tar ett komplett takbyte vanligtvis 1–2 veckor, beroende på väder och takets skick.",
      },
      {
        q: "Vad ingår i en komplett takomläggning?",
        a: "En komplett takomläggning inkluderar rivning av befintlig beläggning, ny underlagspapp, ny läkt, nytt takmaterial, nytt regnvattensystem, ställning, container och bortforsling. Allt ingår i det fasta priset. Taksäkerhetsprodukter som snörasskydd och takstegar offereras som en separat post utifrån vad ditt tak kräver.",
      },
      {
        q: "Vad händer när arbetet är klart?",
        a: "Vi avslutar med en noggrann takkontroll tillsammans med dig. Du får ett garantibevis och vi finns tillgängliga om du har frågor efteråt.",
      },
    ],
  },
  {
    id: "priser",
    titel: "Priser & ekonomi",
    faq: [
      {
        q: "Vad kostar en takomläggning i Stockholm?",
        a: `Priset varierar beroende på material och takets förutsättningar. Som riktlinje: betongtak från ca ${KR_M2.betong}, tegeltak från ca ${KR_M2.tegel}, plåttak från ca ${KR_M2.plat}, alla priser efter ROT-avdrag. Vi ger alltid fast pris efter takkontroll.`,
      },
      {
        q: "Kan jag använda ROT-avdrag?",
        a: "Ja. ROT-avdraget innebär att du får tillbaka 30% av arbetskostnaden direkt på fakturan. Vi hanterar ansökan åt dig.",
      },
      {
        q: "Vad är totalentreprenad?",
        a: "Totalentreprenad innebär att vi tar hela ansvaret för ditt projekt, från takkontroll till färdigt tak. Allt regleras i ett enda kontrakt med fast pris enligt ABT-06.",
      },
      // Flyttad hit från startsidan: ingen annan sida ägde frågan.
      {
        q: "Behöver jag betala i förskott?",
        a: "Nej. Vi fakturerar 100% av kostnaden när arbetet är slutfört och du har godkänt resultatet. Ingen förskottsbetalning eller delbetalning under byggtiden. Betalningstiden är 10 dagar netto.",
      },
    ],
  },
  {
    id: "garanti",
    titel: "Garanti & försäkring",
    faq: [
      {
        q: "Vad innebär garanti vid takomläggning med Monier?",
        a: "Med ett komplett Monier-taksystem omfattas ditt tak av Tätt tak-garanti i upp till 30 år, det innebär att hela taksystemets funktion och täthet garanteras. Exakta garantitider specificeras alltid i offerten.",
      },
      {
        q: "Arbetar ni med Monier taksystem?",
        a: "Ja, vi är certifierad Monier Takpartner. Moniers produkter är väl beprövade och utvecklade för nordiskt klimat, med höga krav på kvalitet och hållbarhet.",
      },
      {
        q: "Har ni försäkringar?",
        a: "Ja, vi är fullförsäkrade med ansvarsförsäkring och allriskförsäkring. Vi har F-skattsedel och all personal är certifierad.",
      },
      // Flyttad hit från startsidan: ingen annan sida ägde frågan.
      {
        q: "Vilka certifikat har Sands Entreprenad?",
        a: "Vi är certifierad Monier Takpartner, har F-skattsedel, är fullförsäkrade med ansvars- och allriskförsäkring, och all personal är certifierad inom de moment vi utför.",
      },
    ],
  },
  {
    id: "material",
    titel: "Material & taktyper",
    faq: [
      {
        q: "Hur vet jag om mitt tak behöver bytas?",
        a: "Tecken på att det kan vara dags är läckage, spruckna eller förskjutna takpannor, rost på plåtdetaljer, fuktproblem på vinden eller att taket närmar sig sin tekniska livslängd (ofta 25–40 år). Vi erbjuder kostnadsfri takkontroll.",
      },
      {
        q: "Behöver jag bygglov för att byta tak?",
        a: "För en- och tvåfamiljshus krävs inte längre bygglov för takbyte sedan 1 december 2025. Det gäller även om du byter taktyp (t.ex. betong till plåt) eller färg. För flerbostadshus och inom vissa kulturhistoriskt värdefulla områden kan andra regler gälla, så hör av dig om du är osäker.",
      },
      {
        q: "Kan ni byta eternittak?",
        a: "Ja. Eternittak innehåller asbest och kräver certifierad sanering. Vi samarbetar med certifierade saneringsföretag och hanterar hela processen, från rivning till färdigt tak med garanti.",
      },
      {
        q: "Erbjuder ni takfönster eller takkupor?",
        a: "Ja, vi installerar takfönster och bygger takkupor i samband med takomläggning.",
      },
    ],
  },
];

export default function FaqPage() {
  const allFaq = kategorier.flatMap((k) => k.faq);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: allFaq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <Header />
      {/*
        /faq, omgjord dec 2026 (fas G). Samma frågor och svar, öppna som
        förut. Kategorierna är numrerade och nås direkt från heron, och
        rubriken står kvar till vänster medan frågorna skrollar förbi.
      */}
      <main className="pt-16 lg:pt-20 bg-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <PageHero
          eyebrow="FAQ"
          title="Vanliga"
          titleAccent="frågor"
          description="Här hittar du svar på de vanligaste frågorna om takbyte, priser och vår process."
          breadcrumbs={[{ label: "Hem", href: "/" }, { label: "FAQ" }]}
          under={
            <nav aria-label="Kategorier" className="flex flex-wrap gap-2 sm:gap-2.5">
              {kategorier.map((kat, i) => (
                <a
                  key={kat.id}
                  href={`#${kat.id}`}
                  className="group inline-flex items-center gap-2.5 h-12 pl-4 pr-5 rounded-full bg-white border border-cream-strong text-[15px] font-semibold text-ink transition-[background-color,color,border-color,transform] duration-200 ease-sands hover:bg-navy hover:text-white hover:border-navy hover:-translate-y-0.5"
                >
                  <span className="type-caption font-bold tabular-nums text-sand group-hover:text-white/70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {kat.titel}
                </a>
              ))}
            </nav>
          }
        />

        {kategorier.map((kat, i) => (
          <section
            key={kat.id}
            id={kat.id}
            className={`luft scroll-mt-20 ${i % 2 === 0 ? "bg-white" : "bg-cream"}`}
          >
            <div className="ram">
              <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-8 lg:gap-24 items-start">
                <div className="fram lg:sticky lg:top-28">
                  <p
                    className="text-[64px] lg:text-[120px] leading-[0.8] font-extrabold tracking-[-0.05em] tabular-nums text-sand mb-5 lg:mb-8"
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h2 className="type-h2 text-ink">{kat.titel}</h2>
                </div>
                <div className="fram">
                  <Fragor fragor={kat.faq} oppen />
                </div>
              </div>
            </div>
          </section>
        ))}

        <AvslutCta
          etikett="Kostnadsfri takkontroll"
          rubrik="Fick du inte svar på din fråga?"
          ingress={
            <a href="tel:08283888" className="font-semibold text-white underline-offset-4 hover:underline">
              Eller ring 08-28 38 88
            </a>
          }
        />
      </main>
      <Footer />
    </>
  );
}
