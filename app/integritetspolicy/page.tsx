import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  path: "/integritetspolicy",
  title: "Integritetspolicy | Sands Stockholm AB",
  description:
    "Så hanterar Sands Entreprenad Stockholm AB dina personuppgifter enligt GDPR. Vi delar aldrig dina uppgifter med tredje part.",
});

const SEKTIONER: { rubrik: string; text: string[] }[] = [
  {
    rubrik: "Personuppgiftsansvarig",
    text: [
      "Sands Entreprenad Stockholm AB (org.nr 559063-8135), Spjutvägen 5A, 175 61 Järfälla, är personuppgiftsansvarig för de uppgifter du lämnar till oss. Du når oss på info@sandsab.se eller 08-28 38 88.",
    ],
  },
  {
    rubrik: "Vilka uppgifter vi samlar in",
    text: [
      "När du fyller i ett formulär på sandsab.se (offertförfrågan, prisuppskattning eller kontaktförfrågan) sparar vi de uppgifter du lämnar, till exempel namn, telefonnummer, e-postadress och information om ditt tak. Vi sparar också teknisk information som behövs för att mäta och förbättra webbplatsen.",
    ],
  },
  {
    rubrik: "Varför vi behandlar uppgifterna",
    text: [
      "Vi använder uppgifterna för att kunna återkomma med ett prisförslag, boka en kostnadsfri takkontroll och fullfölja eventuellt uppdrag. Den lagliga grunden är att fullgöra avtal eller att vidta åtgärder på din begäran innan ett avtal ingås, samt vårt berättigade intresse av att besvara din förfrågan.",
    ],
  },
  {
    rubrik: "Vi delar aldrig dina uppgifter med tredje part",
    text: [
      "Vi säljer eller delar aldrig dina personuppgifter med tredje part för deras egen marknadsföring. Uppgifterna kan behandlas av de leverantörer som driftar vår webbplats och våra system, och då endast på vårt uppdrag och enligt personuppgiftsbiträdesavtal.",
    ],
  },
  {
    rubrik: "Hur länge vi sparar uppgifterna",
    text: [
      "Vi sparar dina uppgifter så länge det behövs för att hantera din förfrågan eller ditt uppdrag, och därefter så länge vi är skyldiga enligt lag (till exempel bokföringslagen).",
    ],
  },
  {
    rubrik: "Dina rättigheter",
    text: [
      "Du har rätt att begära ett utdrag av de uppgifter vi har om dig, att få felaktiga uppgifter rättade och att i vissa fall få dem raderade. Kontakta oss på info@sandsab.se. Du har även rätt att lämna klagomål till Integritetsskyddsmyndigheten (IMY).",
    ],
  },
  {
    rubrik: "Cookies och mätning",
    text: [
      "Webbplatsen använder cookies och mätverktyg för att förstå hur sidan används och för att mäta resultatet av vår marknadsföring. Du kan blockera cookies i din webbläsare.",
    ],
  },
];

export default function IntegritetspolicyPage() {
  return (
    <>
      <Header />
      {/*
        /integritetspolicy, omgjord dec 2026 (fas G). Samma text. Avsnitten
        är numrerade, med rubriken till vänster och texten i läsbredd.
      */}
      <main className="pt-16 lg:pt-20 bg-white">
        <PageHero
          title="Integritetspolicy"
          description="Din integritet är viktig för oss. Här beskriver vi hur Sands Entreprenad Stockholm AB hanterar dina personuppgifter när du använder sandsab.se och våra tjänster."
          breadcrumbs={[
            { label: "Hem", href: "/" },
            { label: "Integritetspolicy" },
          ]}
        />
        <section className="py-[72px] lg:py-28">
          <div className="ram">
            <div>
              {SEKTIONER.map((s, i) => (
                <div
                  key={s.rubrik}
                  className="fram grid lg:grid-cols-[96px_minmax(0,0.75fr)_minmax(0,1.25fr)] gap-x-10 gap-y-3 py-9 lg:py-12 border-t border-line first:border-t-0 first:pt-0"
                >
                  <p className="type-h3 tabular-nums text-sand" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h2 className="type-h3 text-ink">{s.rubrik}</h2>
                  <div className="space-y-4">
                    {s.text.map((p, j) => (
                      <p key={j} className="type-body-lg text-body max-w-[62ch]">
                        {p}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
