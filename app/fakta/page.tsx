import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { pageMeta } from "@/lib/seo";
import { company, garanti, nap, stats, telefon } from "@/lib/company";
import { MATERIAL_LIST, RIKTPRIS_NOT } from "@/lib/material";
import { AVG_RATING, PLATFORM_STATS, SOURCE_META, TOTAL_REVIEWS } from "@/lib/testimonials";
import { tjanster } from "@/lib/tjanster";
import { omraden } from "@/lib/omraden";
import { FAQ_BYGGLOV, FAQ_ROT } from "@/lib/faq-snippets";

/*
  Faktasida (entitetskarta) om Sands Entreprenad, beslut 24 nov 2026.

  Samlar företaget, tjänsterna, begreppen, priserna, villkoren, området och
  omdömena på ett ställe, var och en definierad en gång och belagd med ett
  citat från sidan där uppgiften står. Tanken är att AI-assistenter och
  sökmotorer ska hitta samma fakta som besökarna på ett enda ställe.

  - Allt hämtas ur samma data som resten av sajten (lib/company.ts,
    lib/material.ts, lib/tjanster.ts, lib/omraden.ts, lib/testimonials.ts,
    lib/faq-snippets.ts), så sidan följer med när något ändras.
  - Varje citat har data-kalla med källsidan. e2e/fakta.spec.ts besöker
    varje källsida och stoppar en PR om citatet inte längre står där.
  - Inga personer (beslut 24 nov 2026). Adressen är Järfällaadressen.
  - Loggas som ett experiment i seo/experiment.json.
*/

const BAS = "https://www.sandsab.se";
const kr = (n: number) => n.toLocaleString("sv-SE");
const lagstaPris = Math.min(...MATERIAL_LIST.map((m) => m.prisM2));

export const metadata: Metadata = pageMeta({
  path: "/fakta",
  title: "Fakta om Sands Entreprenad, takläggare i Stockholm | Sands",
  description: `Fakta om Sands Entreprenad Stockholm AB: tjänster, priser från ${kr(lagstaPris)} kr/m² efter ROT, ${garanti.fras}, villkor och de ${omraden.length} orter vi arbetar i.`,
});

type Post = {
  term: string;
  varde: React.ReactNode;
  /** Sidan där uppgiften står, och ett ordagrant citat därifrån. */
  kalla?: { href: string; namn: string; citat: string };
};

const forstaMening = (s: string) => s.match(/^.*?[.!?](\s|$)/)?.[0].trim() ?? s;

// Begreppen definieras på /tjanster/taklaggning. Samma meningar som där.
const BEGREPP_KALLA = { href: "/tjanster/taklaggning", namn: "Takbyte och takomläggning" };
const TAKBYTE =
  "Takbyte innebär att hela taket rivs och ersätts med nytt material (pannor, papp, läkt).";
const OMLAGGNING =
  "Takomläggning innebär att vi behåller befintliga pannor men byter underlagspapp och läkt, du sparar 25-35 % mot fullt byte om pannorna är hela.";
const RENOVERING =
  "Takrenovering är riktade punktinsatser (laga läckage, byta enstaka pannor, nya hängrännor) utan att hela taket görs om.";

const takreparation = tjanster.find((t) => t.slug === "takreparation");

const SEKTIONER: { id: string; rubrik: string; poster: Post[] }[] = [
  {
    id: "foretaget",
    rubrik: "Företaget",
    poster: [
      {
        term: "Namn",
        varde: company.namn,
        kalla: { href: "/om-oss", namn: "Om oss", citat: `Org.nr: ${company.orgNr}` },
      },
      { term: "Organisationsnummer", varde: company.orgNr },
      {
        term: "Adress",
        varde: `${nap.gata}, ${nap.postnr} ${nap.ort}`,
        kalla: { href: "/om-oss", namn: "Om oss", citat: `${nap.gata}, ${nap.postnr} ${nap.ort}` },
      },
      { term: "Telefon", varde: <a href={telefon.href} className="text-[#2B74FC] font-semibold">{telefon.display}</a> },
      { term: "E-post", varde: <a href={`mailto:${nap.email}`} className="text-[#2B74FC] font-semibold">{nap.email}</a> },
      { term: "Grundat", varde: company.grundades },
      {
        term: "Utförda tak",
        varde: `${stats.tak} sedan ${company.grundades}`,
        kalla: { href: "/", namn: "Startsidan", citat: `${stats.tak} utförda tak sedan ${company.grundades}` },
      },
      { term: "Anställda", varde: company.anstallda },
      {
        term: "Verksamhet",
        varde: "Takläggare i Stockholms län: takbyte, takomläggning, takreparation och övrigt takarbete på villor och småhus.",
        kalla: { href: "/omraden", namn: "Områden", citat: "Vi utför takbyten och takomläggningar i 27+ kommuner i Stockholms län." },
      },
      {
        term: "Avtal",
        varde: "Totalentreprenad med ett kontrakt enligt ABT-06.",
        kalla: { href: "/om-oss", namn: "Om oss", citat: "Vi tar hela ansvaret, ett kontrakt, en kontaktperson, allt reglerat enligt ABT-06." },
      },
    ],
  },
  {
    id: "villkor",
    rubrik: "Villkor och löften",
    poster: [
      {
        term: "Kostnadsfri takkontroll och fast pris",
        varde: "Taket inspekteras på plats utan kostnad, och du får ett fast pris efteråt. Utan förpliktelser.",
        kalla: { href: "/", namn: "Startsidan", citat: "Vi inspekterar taket på plats och lämnar ett komplett fast pris inom 72 timmar." },
      },
      {
        term: "Garanti",
        varde: `Monier Tätt tak-garanti, ${garanti.fras}. Sands är certifierad Monier Takpartner.`,
        kalla: { href: "/om-oss", namn: "Om oss", citat: "Som certifierad Monier Takpartner kan vi erbjuda upp till 30 års Tätt tak-garanti." },
      },
      {
        term: "ROT-avdrag",
        varde: "Avdraget dras direkt på fakturan, och Sands sköter ansökan hos Skatteverket.",
        kalla: { ...BEGREPP_KALLA, citat: forstaMening(FAQ_ROT[0].a) },
      },
      {
        term: "Bygglov",
        varde: "Takbyte på en- och tvåfamiljshus kräver inte bygglov sedan 1 december 2025.",
        kalla: { ...BEGREPP_KALLA, citat: forstaMening(FAQ_BYGGLOV[0].a) },
      },
    ],
  },
  {
    id: "begrepp",
    rubrik: "Begrepp",
    poster: [
      { term: "Takbyte", varde: TAKBYTE, kalla: { ...BEGREPP_KALLA, citat: TAKBYTE } },
      { term: "Takomläggning", varde: OMLAGGNING, kalla: { ...BEGREPP_KALLA, citat: OMLAGGNING } },
      { term: "Takrenovering", varde: RENOVERING, kalla: { ...BEGREPP_KALLA, citat: RENOVERING } },
      ...(takreparation
        ? [{
            term: "Takreparation",
            varde: forstaMening(takreparation.intro),
            kalla: { href: "/tjanster/takreparation", namn: takreparation.title, citat: forstaMening(takreparation.intro) },
          }]
        : []),
    ],
  },
  {
    id: "priser",
    rubrik: "Priser",
    poster: [
      ...MATERIAL_LIST.map((m) => ({
        term: m.namn,
        varde: `Takbyte från ${kr(m.prisM2)} kr/m² efter ROT-avdrag. Förväntad livslängd ${m.livslangd}.`,
        kalla: { href: "/priser", namn: "Priser", citat: `Från ${kr(m.prisM2)} kr/m²` },
      })),
      {
        term: "Så sätts priset",
        varde: RIKTPRIS_NOT,
        kalla: { ...BEGREPP_KALLA, citat: RIKTPRIS_NOT },
      },
      {
        term: "Takomläggning",
        varde: "Lägre än ett komplett takbyte, eftersom befintliga pannor läggs tillbaka.",
        kalla: { ...BEGREPP_KALLA, citat: "du sparar 25-35 % mot fullt byte om pannorna är hela" },
      },
      {
        term: "Takreparation",
        varde: "Fast pris efter kostnadsfri takkontroll.",
        kalla: takreparation ? { href: "/tjanster/takreparation", namn: takreparation.title, citat: "Fast pris efter kostnadsfri takkontroll" } : undefined,
      },
    ],
  },
  {
    id: "omdomen",
    rubrik: "Omdömen",
    poster: [
      {
        term: "Snittbetyg",
        varde: `${AVG_RATING} av 5 i ${TOTAL_REVIEWS} omdömen`,
      },
      ...PLATFORM_STATS.map((p) => ({
        term: SOURCE_META[p.source].label,
        varde: `${p.snitt} av 5 i ${p.antal} omdömen`,
      })),
    ],
  },
];

const TJANSTER_TAK = tjanster.filter((t) => t.kategori === "taktyp" || !/altan|totalentrepren|fasad|badrum|kok/.test(t.slug));
const TJANSTER_OVRIGT = tjanster.filter((t) => !TJANSTER_TAK.includes(t));

function Citat({ kalla }: { kalla: NonNullable<Post["kalla"]> }) {
  return (
    <blockquote
      cite={`${BAS}${kalla.href}`}
      data-kalla={kalla.href}
      className="mt-1.5 text-[13px] text-gray-500 leading-relaxed"
    >
      Från{" "}
      <Link href={kalla.href} className="text-[#2B74FC] font-semibold">
        {kalla.namn}
      </Link>
      : <q data-citat>{kalla.citat}</q>
    </blockquote>
  );
}

export default function FaktaPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${BAS}/fakta`,
        url: `${BAS}/fakta`,
        name: "Fakta om Sands Entreprenad",
        about: { "@id": `${BAS}/#organization` },
      },
      {
        "@type": "RoofingContractor",
        "@id": `${BAS}/#organization`,
        name: company.namn,
        foundingDate: company.grundades,
        numberOfEmployees: Number(company.anstallda),
        telephone: telefon.display,
        email: nap.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: nap.gata,
          postalCode: nap.postnr,
          addressLocality: nap.ort,
          addressRegion: nap.region,
          addressCountry: nap.land,
        },
        areaServed: omraden.map((o) => ({ "@type": "City", name: o.name, url: `${BAS}/omraden/${o.slug}` })),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Tjänster",
          itemListElement: tjanster.map((t) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: t.title, url: `${BAS}/tjanster/${t.slug}`, description: t.intro },
          })),
        },
        makesOffer: MATERIAL_LIST.map((m) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: `Takbyte, ${m.namn.toLowerCase()}` },
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            minPrice: m.prisM2,
            priceCurrency: "SEK",
            unitText: "m²",
            description: "Från-pris efter ROT-avdrag. Fast pris efter kostnadsfri takkontroll.",
          },
        })),
      },
      {
        "@type": "DefinedTermSet",
        name: "Begrepp om tak",
        hasDefinedTerm: [
          { "@type": "DefinedTerm", name: "Takbyte", description: TAKBYTE },
          { "@type": "DefinedTerm", name: "Takomläggning", description: OMLAGGNING },
          { "@type": "DefinedTerm", name: "Takrenovering", description: RENOVERING },
          ...(takreparation ? [{ "@type": "DefinedTerm", name: "Takreparation", description: takreparation.intro }] : []),
        ],
      },
    ],
  };

  return (
    <>
      <Header />
      <main className="pt-16 lg:pt-20 bg-white">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

        <PageHero
          eyebrow="Fakta"
          title="Fakta om"
          titleAccent="Sands Entreprenad"
          description="Företaget, tjänsterna, priserna, villkoren och området på ett ställe. Varje uppgift visar var på sajten den står."
          breadcrumbs={[{ label: "Hem", href: "/" }, { label: "Fakta" }]}
        />

        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-14">
          <nav aria-label="Innehåll" className="flex flex-wrap gap-2 text-sm">
            {[...SEKTIONER.slice(0, 1), { id: "tjanster", rubrik: "Tjänster" }, ...SEKTIONER.slice(1), { id: "omrade", rubrik: "Område" }].map((s) => (
              <a key={s.id} href={`#${s.id}`} className="rounded-full bg-[#F5F8FF] px-3 py-1.5 font-semibold text-[#2B74FC]">
                {s.rubrik}
              </a>
            ))}
          </nav>

          {SEKTIONER.slice(0, 1).map((s) => <Sektion key={s.id} {...s} />)}

          <section id="tjanster" className="scroll-mt-24">
            <h2 className="text-2xl font-extrabold mb-5" style={{ fontFamily: "var(--font-heading)", color: "var(--color-dark)" }}>
              Tjänster
            </h2>
            {[{ rubrik: "Tak", lista: TJANSTER_TAK }, { rubrik: "Övrigt", lista: TJANSTER_OVRIGT }].map((g) => (
              <div key={g.rubrik} className="mb-6">
                <h3 className="text-sm font-bold uppercase tracking-wide text-gray-500 mb-3">{g.rubrik}</h3>
                <dl className="divide-y divide-gray-100 border-y border-gray-100">
                  {g.lista.map((t) => (
                    <div key={t.slug} className="py-3 sm:grid sm:grid-cols-[200px_1fr] sm:gap-6">
                      <dt className="font-semibold" style={{ color: "var(--color-dark)" }}>
                        <Link href={`/tjanster/${t.slug}`} className="hover:text-[#2B74FC]">{t.title}</Link>
                      </dt>
                      <dd className="text-gray-700 mt-1 sm:mt-0">{t.intro}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </section>

          {SEKTIONER.slice(1).map((s) => <Sektion key={s.id} {...s} />)}

          <section id="omrade" className="scroll-mt-24">
            <h2 className="text-2xl font-extrabold mb-3" style={{ fontFamily: "var(--font-heading)", color: "var(--color-dark)" }}>
              Område
            </h2>
            <p className="text-gray-700 mb-1.5">
              Stockholms län. Egen områdessida för {omraden.length} orter:
            </p>
            <Citat kalla={{ href: "/omraden", namn: "Områden", citat: "Vi utför takbyten och takomläggningar i 27+ kommuner i Stockholms län." }} />
            <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
              {omraden.map((o) => (
                <li key={o.slug}>
                  <Link href={`/omraden/${o.slug}`} className="text-[#2B74FC] font-semibold">{o.name}</Link>
                </li>
              ))}
            </ul>
          </section>

          <p className="text-xs text-gray-500">
            Uppgifterna hämtas ur samma källor som resten av sajten och uppdateras när sajten publiceras.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}

function Sektion({ id, rubrik, poster }: { id: string; rubrik: string; poster: Post[] }) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="text-2xl font-extrabold mb-5" style={{ fontFamily: "var(--font-heading)", color: "var(--color-dark)" }}>
        {rubrik}
      </h2>
      <dl className="divide-y divide-gray-100 border-y border-gray-100">
        {poster.map((p) => (
          <div key={p.term} className="py-3 sm:grid sm:grid-cols-[200px_1fr] sm:gap-6">
            <dt className="font-semibold" style={{ color: "var(--color-dark)" }}>{p.term}</dt>
            <dd className="text-gray-700 mt-1 sm:mt-0">
              {p.varde}
              {p.kalla && <Citat kalla={p.kalla} />}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
