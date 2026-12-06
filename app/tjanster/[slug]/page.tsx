import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LeadForm from "@/components/LeadForm";
import TjanstHero from "@/components/tjanst/TjanstHero";
import Bocklista from "@/components/tjanst/Bocklista";
import Tvadelad from "@/components/sektioner/Tvadelad";
import Stegkort from "@/components/sektioner/Stegkort";
import FaqSektion from "@/components/sektioner/FaqSektion";
import AvslutCta from "@/components/sektioner/AvslutCta";
import Bildpaneler from "@/components/sektioner/Bildpaneler";
import SectionHeader from "@/components/ui/SectionHeader";
import Etikett from "@/components/ui/Etikett";
import { ArrowLink, ButtonLink } from "@/components/ui/Button";
import { tjanster, getTjanst } from "@/lib/tjanster";
import { pageMeta } from "@/lib/seo";
import { MATERIAL, KR_M2 } from "@/lib/material";
import OmradenInline from "@/components/OmradenInline";
import OmdomenInline from "@/components/OmdomenInline";
import { takTestimonials } from "@/lib/testimonials";

// Nyckelord per tjänst för att plocka relevanta omdömen.
// Sidor som inte handlar om tak ska välja ur hela omdömesbanken. Övriga
// begränsas till takTestimonials, annars kan ett välskrivet omdöme om
// fasadmålning ta platsen från ett om tak.
const ICKE_TAK_SLUGS = new Set([
  "fasadrenovering",
  "badrumsrenovering",
  "koksrenovering",
  "totalentreprenad",
  "ovriga",
]);

// Vilket ärende som är förvalt i heroens offertstart. Taktyperna och det
// som inte står här får "Byta tak".
const FORVAL: Record<string, "byta" | "lagga-om" | "lackage" | "annat"> = {
  takreparation: "lackage",
  hangrannorstupror: "annat",
  taksakerhet: "annat",
  takfonsterkupor: "annat",
  altantak: "annat",
};

const REVIEW_MATCH: Record<string, string[]> = {
  tegeltak: ["tegel"],
  betongtak: ["betong"],
  plattak: ["plåt"],
  papptak: ["papp"],
  eternittak: ["eternit"],
  taklaggning: ["takläggning", "takbyte", "takomläggning"],
  taksakerhet: ["vindskiv", "snöras", "säkerhet"],
  takbesiktning: ["besiktning", "inspektion"],
  fasadrenovering: ["fasad", "målning"],
  totalentreprenad: ["renovering", "entreprenad"],
  hangrannorstupror: ["hängränn", "stuprör", "vindskiv"],
  takfonsterkupor: ["fönster", "kupa"],
  shingeltak: ["shingel"],
};

// Per-slug SEO overrides. Only listed slugs get the hand-tuned copy
// below; everything else falls back to the generic `${title} i Stockholm`
// template further down.
const SEO_OVERRIDES: Record<string, { title: string; description: string }> = {
  takreparation: {
    title: "Takreparation Stockholm | laga läckande tak | Sands",
    description:
      "Takreparation i Stockholm: alla typer av reparationer, från läckage till trasiga pannor. Fast pris efter kostnadsfri takkontroll, eller takbyte vid behov.",
  },
  taklaggning: {
    title: "Takläggning Stockholm | fast pris, 30 års garanti | Sands",
    description:
      "Professionell takläggning i Stockholm av certifierade takläggare. Plåttak, tegeltak, papptak. Fast pris från start, ROT-avdrag, kostnadsfri offert.",
  },
  tegeltak: {
    title: `Tegeltak Stockholm | från ${KR_M2.tegel} | Sands`,
    description:
      `Tegeltak i Stockholm från ${MATERIAL.tegel.prisM2.toLocaleString("sv-SE")} kr/m². Tegelpannor med 30 års garanti och ROT-avdrag. Certifierade takläggare, offert inom 72 h efter takkontroll.`,
  },
  plattak: {
    title: `Plåttak Stockholm | från ${KR_M2.plat} | Sands`,
    description:
      `Plåttak i Stockholm från ${KR_M2.plat}. Bandtäckt, falsat eller klickfals. 30 års garanti, ROT-avdrag, certifierade takläggare i hela Stockholm.`,
  },
  papptak: {
    title: `Papptak Stockholm | från ${KR_M2.papp} | Sands`,
    description:
      `Papptak (takpapp) i Stockholm från ${MATERIAL.papp.prisM2.toLocaleString("sv-SE")} kr/m². Lång hållbarhet, fast pris och garanti på utförandet. ROT-avdrag, offert inom 72 h efter takkontroll.`,
  },
  betongtak: {
    title: `Betongtak Stockholm | från ${KR_M2.betong} | Sands`,
    description:
      `Betongtak och betongpannor i Stockholm från ${KR_M2.betong}. 30 års garanti, ROT-avdrag, BraByggare-certifierad takläggare. Få prisförslag idag.`,
  },
  taksakerhet: {
    title: "Taksäkerhet Stockholm | snörasskydd & gångbrygga | Sands",
    description:
      "Taksäkerhet enligt BBR i Stockholm: snörasskydd, gångbryggor, takstegar och räcken. Montering på befintligt tak eller i samband med takbyte.",
  },
  shingeltak: {
    title: "Shingeltak Stockholm | lätt tak, fast pris | Sands",
    description:
      "Shingeltak i Stockholm. Lätt taktäckning för tak med många ränndalar och kupor. Fast pris efter kostnadsfri takkontroll, ROT-avdrag tillämpas.",
  },
  altantak: {
    title: "Altantak Stockholm | bygglov, snölast och pris | Sands",
    description:
      "Altantak och skärmtak över uteplats i Stockholm. Dimensionerat för snölast, tätat mot fasaden. Bygglovsreglerna förklarade. Fast pris efter kontroll.",
  },
  takfonsterkupor: {
    title: "Takfönster & takkupor i Stockholm | Sands",
    description:
      "Montering av takfönster och takkupor i Stockholm. Erfarna takläggare, kvalitetsmaterial, 30 års garanti, ROT-avdrag tillämpas.",
  },
};

export async function generateStaticParams() {
  return tjanster.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const t = getTjanst(slug);
  if (!t) return {};
  const override = SEO_OVERRIDES[slug];
  return pageMeta({
    path: `/tjanster/${slug}`,
    title: override?.title ?? `${t.title} i Stockholm | Sands`,
    description: override?.description ?? t.intro,
  });
}

export default async function TjanstPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const t = getTjanst(slug);
  if (!t) notFound();

  const relaterade = t.relaterade
    ? tjanster.filter((x) => t.relaterade!.includes(x.slug))
    : [];

  // Hero-rubriken renderas tvåfärgad: PageHero skriver ut `title` följt av
  // `titleAccent`. Dela därför h1 på den geografiska svansen när den finns,
  // annars renderas hela rubriken i en färg. Tidigare klipptes t.title bort
  // ur h1 och lades tillbaka som accent, men den strängen finns sällan i h1
  // och resultatet blev ett dubblerat ord ("Papptak i Stockholm Papptak").
  const heroTitel = t.h1.match(/^(.+?)\s+(i Stockholm)$/);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: t.h1,
    provider: {
      "@type": "LocalBusiness",
      name: "Sands Entreprenad Stockholm AB",
      telephone: "08-28 38 88",
      url: "https://www.sandsab.se",
    },
    areaServed: "Stockholms län",
    description: t.intro,
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const sida = `/tjanster/${slug}`;
  const inteTak = ICKE_TAK_SLUGS.has(slug);
  const stycken = t.text.split("\n\n");

  return (
    <>
      <Header overHero />
      {/*
        Tjänstemallen, omgjord i fas D (dec 2026). Samma innehåll som
        tidigare i startsidans uttryck: hero med offertstart, omdömen,
        beskrivning, pris och vad som ingår på marinblått, frågor, vägar
        vidare och formuläret sist. Formuläret i sidospalten är borta:
        offertstarten i heron och formuläret i avslutningen är sidans två.
      */}
      <main className="bg-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />

        <TjanstHero
          etikett={t.title}
          rubrik={heroTitel ? heroTitel[1] : t.h1}
          rubrikAccent={heroTitel ? heroTitel[2] : undefined}
          ingress={t.intro}
          smulor={[
            { label: "Hem", href: "/" },
            { label: "Tjänster", href: "/tjanster" },
            { label: t.title },
          ]}
          bild={t.image}
          bildAlt={t.title}
          sida={sida}
          forval={FORVAL[slug] ?? "byta"}
          formular={
            inteTak ? (
              // Fasad, badrum, kök och totalentreprenad: frågan om
              // takärende passar inte, så det korta formuläret står kvar.
              <LeadForm
                variant="hero"
                mork
                formId="tjanst_hero"
                fields="minimal"
                contact="phone-or-email"
                showMessage
                rubrik="Få prisförslag"
                etikett="Kostnadsfritt och inte bindande"
                meddelandeExempel="Berätta kort om projektet"
              />
            ) : undefined
          }
        />

        {/* ── OMDÖMEN ─────────────────────────── */}
        <OmdomenInline
          heading={`Vad kunderna säger om ${t.title.toLowerCase()}`}
          match={REVIEW_MATCH[slug] ?? ["tak"]}
          pool={inteTak ? undefined : takTestimonials}
        />

        {/* ── BESKRIVNING ─────────────────────── */}
        <Tvadelad
          etikett={t.title}
          rubrik={`Om ${t.title.toLowerCase()}`}
          vanster={
            <span className="hidden lg:block">
              <ButtonLink href="/offert" size="lg">
                Boka kostnadsfri takkontroll
              </ButtonLink>
            </span>
          }
        >
          <div className="space-y-5">
            {stycken.map((para, i) => (
              <p key={i} className={i === 0 ? "type-lead text-ink" : "type-body-lg text-muted"}>
                {para}
              </p>
            ))}
          </div>

          {/* Uppåtlänk till huvudtjänsten. Materialsidorna är
              delmängder av ett takbyte, men skickade tidigare ingen
              intern signal dit. /tjanster/taklaggning ligger på
              position 18 för "takbyte" och 19 för "takomläggning"
              med 400 visningar i veckan och noll klick, alltså strax
              utanför sida ett på sina två största sökord. Raden gäller inte
              fasad, badrum, kök och totalentreprenad, som inte läggs i
              samband med ett takbyte. */}
          {t.slug !== "taklaggning" && !inteTak && (
            <p className="type-body text-body border-l-[3px] border-sand pl-5 mt-9">
              {t.title} läggs oftast i samband med ett{" "}
              <Link
                href="/tjanster/taklaggning"
                className="font-bold text-link underline underline-offset-4 hover:text-action-hover"
              >
                takbyte
              </Link>
              . Där går vi igenom hela arbetet, från rivning och ny
              underlagspapp till valet mellan komplett omläggning och
              riktade punktinsatser.
            </p>
          )}
        </Tvadelad>

        {/* ── PRIS OCH VAD SOM INGÅR ───────────────
            Marinblått med tjänstens bild i bakgrunden, som prissektionen
            på startsidan: riktpriset stort till vänster, listan som ett
            vitt kort till höger. */}
        {(t.prisIntervall || t.ingår) && (
          <section className="pa-morkt relative overflow-hidden bg-navy text-white luft">
            {t.image && (
              <Image src={t.image} alt="" fill sizes="100vw" className="object-cover opacity-25" />
            )}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, rgba(10,27,59,0.96) 0%, rgba(10,27,59,0.82) 50%, rgba(10,27,59,0.6) 100%), radial-gradient(60% 60% at 0% 0%, rgba(43,116,252,0.28), transparent 70%)",
              }}
            />
            <div className="relative ram">
              <div
                className={
                  t.ingår
                    ? "grid lg:grid-cols-[1fr_minmax(0,520px)] gap-10 lg:gap-20 items-center"
                    : "max-w-3xl"
                }
              >
                <div className="fram">
                  {t.prisIntervall ? (
                    <>
                      <Etikett ljus>Riktpris</Etikett>
                      <h2 className="font-extrabold tracking-[-0.035em] leading-[1.02] text-[38px] sm:text-[52px] lg:text-[64px] text-white">
                        {t.prisIntervall}
                      </h2>
                      <p className="type-lead text-white/85 mt-6">
                        Alltid fast pris efter kostnadsfri takkontroll.
                      </p>
                    </>
                  ) : (
                    <>
                      <Etikett ljus>{t.title}</Etikett>
                      <h2 className="type-h2 text-white">Vad ingår</h2>
                    </>
                  )}
                  <div className="mt-9">
                    <ButtonLink href="/offert" size="lg">
                      Boka kostnadsfri takkontroll
                    </ButtonLink>
                  </div>
                </div>

                {t.ingår && (
                  <div className="fram pa-ljust rounded-panel bg-white text-ink p-7 sm:p-9 lg:p-10 shadow-overlay">
                    {t.prisIntervall && <h3 className="type-h4 text-ink mb-6">Vad ingår</h3>}
                    <Bocklista punkter={t.ingår} />
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* ── KOMPONENTER (taksäkerhet) ───────────
            Bildkort i svepbar rad på mobil, fyra i bredd på desktop. */}
        {t.komponenter && (
          <section className="luft bg-cream overflow-hidden">
            <div className="ram">
              <SectionHeader className="fram mb-8 lg:mb-12" etikett={t.title} rubrik="Komponenter vi monterar" />
              <div className="fram -mx-4 sm:-mx-6 lg:mx-0 px-4 sm:px-6 lg:px-0 flex gap-4 lg:gap-5 overflow-x-auto snap-x snap-mandatory scroll-px-4 sm:scroll-px-6 pb-2 lg:pb-0 lg:overflow-visible lg:grid lg:grid-cols-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {t.komponenter.map((k) => (
                  <div
                    key={k.name}
                    className="group snap-start shrink-0 w-[78%] sm:w-[46%] lg:w-auto flex flex-col overflow-hidden rounded-panel bg-white border border-cream-strong transition-[transform,box-shadow] duration-300 ease-sands hover:-translate-y-1.5 hover:shadow-float"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-navy">
                      <Image
                        src={k.image}
                        alt={k.name}
                        fill
                        sizes="(max-width: 640px) 80vw, (max-width: 1024px) 46vw, 320px"
                        className="object-cover transition-transform duration-700 ease-sands group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="type-h5 text-ink">{k.name}</h3>
                      <p className="type-body-sm text-muted mt-2">{k.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="lg:hidden text-center type-caption text-subtle mt-3">Svep för fler</p>
            </div>
          </section>
        )}

        {/* ── SÅ GÅR DET TILL ─────────────────── */}
        {t.process && (
          <section className="luft bg-cream">
            <div className="ram">
              <SectionHeader className="fram mb-8 lg:mb-12" etikett={t.title} rubrik="Så går det till" />
              <Stegkort
                className="fram"
                kolumner={t.process.length === 4 ? 4 : 3}
                steg={t.process.map((p) => ({ rubrik: p.step, text: p.text }))}
              />
            </div>
          </section>
        )}

        {/* ── UTVALD PRODUKT ───────────────────────
            Bannern i full bredd överst, texten under med produktbilden
            som ett vitt, snedställt kort, som garantimärket på startsidan. */}
        {t.produkt && (
          <section className="luft bg-white">
            <div className="ram">
              <SectionHeader className="fram mb-8 lg:mb-12" etikett="Utvald panna" rubrik={t.produkt.namn} />

              {/* Bannern är 870x200 i original. Aspekten på desktop är
                  densamma, så den fyller bredden utan att beskäras sönder. */}
              <div className="fram relative aspect-[16/9] sm:aspect-[870/200] rounded-panel overflow-hidden bg-navy">
                <Image
                  src={t.produkt.bild}
                  alt={t.produkt.bildAlt}
                  fill
                  sizes="(max-width: 1320px) 100vw, 1320px"
                  className="object-cover"
                />
              </div>

              <div className="fram grid lg:grid-cols-[0.8fr_1.2fr] gap-8 lg:gap-24 items-start mt-10 lg:mt-16">
                <div className="group">
                  {t.produkt.thumb && (
                    // Produktbilden är liten i original (173 px bred), så den
                    // visas som mest i 150 px och skalas aldrig upp.
                    <div className="inline-block rounded-card bg-white p-4 border border-cream-strong shadow-float -rotate-3 transition-transform duration-500 ease-sands group-hover:rotate-0">
                      <Image
                        src={t.produkt.thumb}
                        alt={t.produkt.thumbAlt ?? t.produkt.namn}
                        width={173}
                        height={203}
                        className="w-[120px] sm:w-[150px] h-auto"
                      />
                    </div>
                  )}
                </div>
                <div>
                  <div className="space-y-5">
                    {t.produkt.text.split("\n\n").map((para, i) => (
                      <p key={i} className="type-body-lg text-muted">
                        {para}
                      </p>
                    ))}
                  </div>
                  {t.produkt.lank && (
                    <div className="mt-6">
                      <ArrowLink href={t.produkt.lank.href}>{t.produkt.lank.text}</ArrowLink>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ── FAQ ───────────────────────────────── */}
        <FaqSektion
          yta={t.produkt ? "kram" : "vit"}
          rubrik={`Frågor om ${t.title.toLowerCase()}`}
          fragor={t.faq}
        />

        {/* ── RELATERADE ─────────────────────────── */}
        {relaterade.length > 0 && (
          <section className={`luft ${t.produkt ? "bg-white" : "bg-cream"}`}>
            <div className="ram">
              <SectionHeader className="fram mb-8 lg:mb-12" rubrik="Relaterade tjänster" />
              <Bildpaneler
                className="fram"
                hojd="lg:h-[440px]"
                paneler={relaterade.map((r) => ({
                  href: `/tjanster/${r.slug}`,
                  rubrik: r.title,
                  text: r.intro,
                  bild: r.image,
                }))}
              />
            </div>
          </section>
        )}

        <OmradenInline />

        {/* ── AVSLUTNING ────────────────────────────
            Formuläret som låg i sidospalten, nu sist på sidan på bild. */}
        <AvslutCta
          etikett="Kostnadsfri takkontroll"
          rubrik="Redo att boka?"
          ingress={
            <>
              Boka en kostnadsfri takkontroll, vi inspekterar ditt tak och
              ger dig ett fast pris utan förbindelser.{" "}
              <a href="tel:08283888" className="font-bold text-white underline underline-offset-4 whitespace-nowrap">
                Eller ring 08-28 38 88
              </a>
            </>
          }
        >
          <LeadForm variant="section" mork hideHeader />
        </AvslutCta>
      </main>
      <Footer />
    </>
  );
}
