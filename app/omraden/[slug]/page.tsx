import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import LeadForm from "@/components/LeadForm";
import OffertStart from "@/components/OffertStart";
import Stegkort from "@/components/sektioner/Stegkort";
import AvslutCta from "@/components/sektioner/AvslutCta";
import SectionHeader from "@/components/ui/SectionHeader";
import Etikett from "@/components/ui/Etikett";
import { Grannar, HeroFakta, Markesrad } from "@/components/omrade/Omradesdelar";
import { omraden, getOrt } from "@/lib/omraden";
import { pageMeta } from "@/lib/seo";
import { client } from "@/sanity/lib/client";
import { ALL_PROJEKT_QUERY } from "@/sanity/lib/queries";
import type { ProjektCard } from "@/sanity/lib/types";
import {
  matchProjektForOrt,
  matchProjektForGrannar,
} from "@/lib/projekt-matching";
import RelateradeProjekt from "@/components/RelateradeProjekt";
import OmdomenInline from "@/components/OmdomenInline";
import { AVG_RATING, TOTAL_REVIEWS, takTestimonials } from "@/lib/testimonials";
import { MATERIAL, RIKTPRIS_NOT } from "@/lib/material";
import TaktestInlineCta from "@/components/TaktestInlineCta";

export async function generateStaticParams() {
  // norrtalje har en egen dedikerad route (app/omraden/norrtalje/page.tsx)
  // och exkluderas här för att undvika att två sidor löser samma path.
  return omraden
    .filter((o) => o.slug !== "norrtalje")
    .map((o) => ({ slug: o.slug }));
}

// Per-slug config. Only hasselby has a full bespoke override; all others
// use the shared template. Descriptions are otherwise auto-built from the
// ort's stadsdelar so each area page gets a specific, ~150-char meta
// description (thin/generic descriptions get overridden by Google with
// on-page text, see the Järfälla SERP where our old desc was ignored).
// shortTitle: true -> omit "30 års" from title to stay ≤60 chars (long slugs).
const OMRADE_CONFIG: Record<
  string,
  { customTitle?: string; customDesc?: string; shortTitle?: boolean }
> = {
  hasselby: {
    customTitle: "Takläggare i Hässelby, villaspecialist | Sands",
    customDesc:
      "Takläggare i Hässelby villastad, gård och strand. Specialist på 50-60-talsvillor. Fast pris, 30 års garanti och ROT på fakturan.",
  },
  // SEO-loopen F1 (8 nov 2026, seo/experiment.json E7): Spånga låg på plats
  // 6 med 167 visningar och 0 klick på mallens titel. Testet: betyget i
  // titeln och tjänsterna i beskrivningen. Övriga områdessidor behåller
  // mallen och är kontrollgrupp. Fungerar det blir det ny mall.
  spanga: {
    customTitle: `Takläggare i Spånga, ${AVG_RATING} av 5 i ${TOTAL_REVIEWS} omdömen | Sands`,
    customDesc: `Takbyte och takomläggning i Spånga, Sundby och Solhem från ${MATERIAL.betong.prisM2.toLocaleString("sv-SE")} kr/m² efter ROT. Fast pris efter kostnadsfri takkontroll, upp till 30 års garanti.`,
  },
  "upplands-vasby": { shortTitle: true },
  "upplands-bro": { shortTitle: true },
};

// "Jakobsberg, Kallhäll, Barkarby, Viksjö" -> "Jakobsberg, Kallhäll och Barkarby"
function joinStadsdelar(stadsdelar: string | undefined, max: number): string {
  if (!stadsdelar) return "";
  const parts = stadsdelar
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, max);
  if (parts.length <= 1) return parts[0] ?? "";
  return `${parts.slice(0, -1).join(", ")} och ${parts[parts.length - 1]}`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const ort = getOrt(slug);
  if (!ort) return {};

  const cfg = OMRADE_CONFIG[slug] ?? {};

  // Komma i stället för tankstreck: projektets skrivregler tillåter inte
  // en-streck utanför sifferintervall.
  const title =
    cfg.customTitle ??
    (cfg.shortTitle
      ? `Takläggare i ${ort.name}, fast pris & garanti | Sands`
      : `Takläggare i ${ort.name}, fast pris & 30 års garanti | Sands`);

  const tail =
    "Fast pris, 30 års garanti och ROT på fakturan. Boka kostnadsfri takkontroll.";
  // Try 3 stadsdelar, fall back to 2, then none, to stay within 155 chars
  // (SEO.md §6 kräver meta description ≤155 tecken).
  const buildDesc = (): string => {
    for (const n of [3, 2]) {
      const hoods = joinStadsdelar(ort.stadsdelar, n);
      const candidate = `Takläggare i ${ort.name}, ${hoods}. ${tail}`;
      if (hoods && candidate.length <= 155) return candidate;
    }
    return `Takläggare i ${ort.name}. ${tail}`;
  };
  const description = cfg.customDesc ?? buildDesc();

  return pageMeta({
    path: `/omraden/${slug}`,
    title,
    description,
  });
}

export default async function OmradesPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ort = getOrt(slug);
  if (!ort) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Takläggare i ${ort.name}`,
    provider: {
      "@type": "LocalBusiness",
      name: "Sands Entreprenad Stockholm AB",
      telephone: "08-28 38 88",
      url: "https://www.sandsab.se",
    },
    areaServed: {
      "@type": "City",
      name: ort.name,
    },
    description: ort.beskrivning,
  };

  const allaProjekt = (await client.fetch(ALL_PROJEKT_QUERY)) as ProjektCard[];
  const ortProjekt = matchProjektForOrt(allaProjekt, slug, ort.name);
  // Saknas projekt i orten visar vi grannkommunernas i stället, men med en
  // rubrik som säger att de ligger i närheten, aldrig som "utfört i {ort}".
  const grannProjekt = matchProjektForGrannar(allaProjekt, ort.grannar);
  const visadeProjekt = ortProjekt.length > 0 ? ortProjekt : grannProjekt;
  const delomraden =
    ort.stadsdelar?.split(",").map((s) => s.trim()).filter(Boolean) ?? [];

  const lank = "font-semibold text-link underline underline-offset-4 decoration-line-strong hover:decoration-current";

  return (
    <>
      <Header overHero />
      {/*
        Områdesmallen, omgjord dec 2026 (fas E). Ordningen är densamma som
        tidigare: omdömen, tjänster och stadsdelar, pris, process, taktest,
        projekt, grannar, avslutning. Formuläret i heron är ersatt av
        offertstarten (beslut 2 i plan-resten.md), och det korta formuläret
        med formId omrade_hero ligger i avslutningen.
      */}
      <main className="bg-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <PageHero
          underMeny
          eyebrow={ort.region}
          title="Takläggare i"
          titleAccent={ort.name}
          description={ort.beskrivning}
          breadcrumbs={[
            { label: "Hem", href: "/" },
            { label: "Områden", href: "/omraden" },
            { label: ort.name },
          ]}
          backgroundImage="/images/bromma-tak-hero.webp"
          imageAlt={`Takläggning i ${ort.name}`}
          under={
            // data-hero-anchor: mobilbaren i botten tar över när
            // offertstarten skrollat ur bild.
            <div data-hero-anchor>
              <OffertStart fran="omrade" sida={`/omraden/${slug}`} />
            </div>
          }
          fakta={<HeroFakta />}
        />

        <Markesrad />

        {/* ── OMDÖMEN ─────────────────────────── */}
        <OmdomenInline
          heading="Vad våra kunder säger"
          pool={takTestimonials}
          ort={ort.name}
          delomraden={delomraden}
          narliggande={ort.grannar.map((g) => g.name)}
          match={["tak"]}
        />

        {/* ── TJÄNSTER OCH RIKTPRIS ───────────────── */}
        <section className="luft bg-white overflow-hidden">
          <div className="ram">
            <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,0.82fr)] gap-12 lg:gap-20 items-start">
              <div className="fram">
                <Etikett>{ort.region}</Etikett>
                <h2 className="type-h2 text-ink">
                  Takbyte och takomläggning i {ort.name}
                </h2>

                {/* Tier A får unik brödtext. Övriga faller tillbaka på
                    beskrivningen, som redan visas i heron. */}
                {ort.unikText && (
                  <div className="mt-7 space-y-5 type-body-lg text-muted max-w-[62ch]">
                    {ort.unikText.split("\n\n").map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                )}

                {/* Listan är medvetet renodlat takrelaterad. Tidigare stod
                    "Totalentreprenad enligt ABT-06" här, vilket drog in
                    generella byggqueries (bygghissar, golvavjämning,
                    byggstädning) som vi inte säljer. */}
                <ul className="mt-9 border-t border-line">
                  {[
                    "Takbyte med upp till 30 års Monier-garanti",
                    "Omläggning av tak med befintliga pannor",
                    "Betongtak, tegeltak, plåttak & papptak",
                    "Eternitsanering med certifierad partner",
                    "Takfönster, takkupor och taksäkerhet",
                    "Hängrännor, stuprör och vindskivor",
                  ].map((item, i) => (
                    <li
                      key={item}
                      className="group flex items-baseline gap-5 border-b border-line py-4 lg:py-5"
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
              </div>

              {/* Bilden med riktpriset som en marinblå panel ovanpå nederkanten. */}
              <div className="fram relative lg:sticky lg:top-28">
                <span
                  className="absolute -top-4 -right-4 lg:-top-6 lg:-right-6 h-1/2 w-2/3 rounded-panel bg-sand"
                  aria-hidden="true"
                />
                <div className="group relative aspect-[4/3] lg:aspect-[4/5] rounded-panel overflow-hidden bg-navy">
                  <Image
                    src="/images/hero-dannemora.webp"
                    alt="Vit trävilla med nylagt rött tegeltak"
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover transition-transform duration-700 ease-sands group-hover:scale-[1.04]"
                  />
                </div>
                <div className="pa-morkt relative -mt-16 lg:-mt-28 mx-4 lg:mx-7 rounded-panel bg-navy text-white p-7 lg:p-9 shadow-overlay">
                  <Etikett ljus className="mb-3">
                    Riktpris, {ort.name}
                  </Etikett>
                  <p className="font-extrabold tracking-[-0.04em] leading-none text-[40px] lg:text-[52px] tabular-nums">
                    <span className="block type-body-sm font-medium tracking-normal text-white/75 mb-2">Från ca</span>
                    {MATERIAL.betong.prisM2.toLocaleString("sv-SE")} <span className="text-sand">kr/m²</span>
                  </p>
                  <p className="type-body-sm text-white/75 mt-4">{RIKTPRIS_NOT}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── STADSDELAR ──────────────────────────
            Stadsdelarna renderas som eget innehåll när texter finns.
            Tidigare låg de bara som en kommaseparerad rad, vilket inte
            fångade svansen ("takfirma tumba", "tak djursholm"). */}
        <section className="luft bg-cream">
          <div className="ram">
            {ort.stadsdelsTexter?.length ? (
              <>
                <h3 className="fram type-h2 text-ink max-w-3xl mb-8 lg:mb-12">
                  Takarbeten i {ort.name}s olika delar
                </h3>
                <div className="fram grid sm:grid-cols-2 gap-4 lg:gap-6">
                  {ort.stadsdelsTexter.map((d, i) => (
                    <div
                      key={d.namn}
                      className="group relative overflow-hidden rounded-panel bg-white border border-cream-strong p-7 lg:p-9 transition-[transform,box-shadow] duration-300 ease-sands hover:-translate-y-1.5 hover:shadow-float"
                    >
                      <span
                        className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-sand transition-transform duration-500 ease-sands group-hover:scale-x-100"
                        aria-hidden="true"
                      />
                      <div className="flex items-baseline justify-between gap-4">
                        <h4 className="type-h3 text-ink">{d.namn}</h4>
                        <span
                          className="type-eyebrow tabular-nums text-subtle transition-colors duration-300 group-hover:text-sand"
                          aria-hidden="true"
                        >
                          0{i + 1}
                        </span>
                      </div>
                      <p className="type-body text-body mt-3">{d.text}</p>
                    </div>
                  ))}
                </div>
              </>
            ) : ort.stadsdelar ? (
              <div className="fram max-w-3xl">
                <h3 className="type-h2 text-ink mb-6">Stadsdelar & orter vi täcker</h3>
                <p className="type-body-lg text-muted">
                  Vi lägger tak i hela {ort.name}, bland annat i{" "}
                  {ort.stadsdelar}.
                </p>
              </div>
            ) : null}

            <p
              className={`fram type-body text-body max-w-3xl ${
                ort.stadsdelsTexter?.length || ort.stadsdelar
                  ? "mt-10 lg:mt-14 pt-8 border-t border-cream-strong"
                  : ""
              }`}
            >
              Letar du efter en{" "}
              <Link href="/" className={lank}>
                takläggare i Stockholm
              </Link>
              {" "}med verksamhet i {ort.name}? Läs hur ett{" "}
              <Link href="/tjanster/taklaggning" className={lank}>
                takbyte
              </Link>
              {" "}går till steg för steg, eller ta{" "}
              <Link href="/basta-taklaggare-stockholm" className={lank}>
                köpguiden
              </Link>
              : sju kriterier att gå igenom, fem saker att vara extra noga med och tio frågor som är bra att ställa innan du skriver kontrakt.
            </p>
          </div>
        </section>

        {/* ── PROCESS ───────────────────────────── */}
        <section className="pa-morkt relative overflow-hidden luft bg-navy text-white">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(50% 70% at 100% 0%, rgba(43,116,252,0.3), transparent 65%)" }}
            aria-hidden="true"
          />
          <div className="relative ram">
            <SectionHeader className="fram mb-8 lg:mb-12" ljus rubrik="Så går det till" />
            <Stegkort
              className="fram"
              ljus
              kolumner={4}
              steg={[
                { rubrik: "Hembesök", text: `Kostnadsfritt hembesök i ${ort.name}` },
                { rubrik: "Fast offert", text: "Fast pris utan förbindelser" },
                { rubrik: "Utförande", text: "Arbetet utförs effektivt och noggrant" },
                { rubrik: "Takkontroll", text: "Vi besiktigar tillsammans med dig" },
              ]}
            />
          </div>
        </section>

        {/* ── TAKTEST-CTA ──────────────────────── */}
        <section className="bg-white pt-16 lg:pt-24">
          <div className="ram">
            <TaktestInlineCta
              className="fram"
              heading={`Osäker på ditt tak i ${ort.name}?`}
              text="Gör vårt kostnadsfria taktest på en minut, så får du en personlig bedömning av takets skick, innan du bokar en takkontroll."
            />
          </div>
        </section>

        {/* ── PROJEKT I OMRÅDET ────────────────── */}
        <RelateradeProjekt
          projekt={visadeProjekt}
          heading={
            ortProjekt.length > 0
              ? `Projekt vi har utfört i ${ort.name}`
              : `Projekt vi har utfört nära ${ort.name}`
          }
          limit={6}
        />
        {/* Utan projekt behöver taktestpanelen egen luft nedåt. */}
        {visadeProjekt.length === 0 && <div className="h-16 lg:h-24" aria-hidden="true" />}

        {/* ── GRANNAR ───────────────────────────── */}
        <Grannar grannar={ort.grannar} />

        {/* ── AVSLUTNING ────────────────────────── */}
        <AvslutCta
          bild="/images/hero-priser.jpg"
          etikett={ort.name}
          rubrik={<>Boka takkontroll i {ort.name}</>}
          ingress={
            <>
              Vi inspekterar ditt tak kostnadsfritt och ger dig ett fast pris
              utan förbindelser.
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
