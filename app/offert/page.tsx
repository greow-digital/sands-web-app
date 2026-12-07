import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LpQuiz, { type Arende, type Plats } from "@/components/LpQuiz";
import OmdomenInline from "@/components/OmdomenInline";
import TrustBadgesRow from "@/components/TrustBadgesRow";
import { Bock, Stjarnor } from "@/components/Byggblock";
import SectionHeader from "@/components/ui/SectionHeader";
import { AVG_RATING, TOTAL_REVIEWS, takTestimonials } from "@/lib/testimonials";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  path: "/offert",
  title: "Få prisförslag på takbyte | svar inom 24 h | Sands",
  description:
    "Begär kostnadsfri offert på ditt takbyte. Hembesök, fast pris från 169 000 kr efter ROT, 30 års garanti. Svar inom 24 timmar.",
});

const TRUST_BULLETS = [
  "Kostnadsfritt",
  "Utan förpliktelser",
  "Svar inom 24 h",
  "2 500+ kunder",
  "BraByggare 4,8",
  "30 års Monier-garanti",
];

const STEPS = [
  {
    num: "01",
    title: "Vi hör av oss",
    text: "Vi ringer eller mailar dig inom 24 timmar för att boka tid för takkontroll.",
  },
  {
    num: "02",
    title: "Kostnadsfri takkontroll",
    text: "Din projektledare kommer hem och inspekterar taket tillsammans med dig.",
  },
  {
    num: "03",
    title: "Fast prisförslag",
    text: "Du får en komplett offert med fast pris efter ROT, inga dolda kostnader.",
  },
];

const ARENDEN: Arende[] = ["byta", "lackage", "annat"];

/*
  Offertsidan, omgjord dec 2026.

  Sidan hade ett kort formulär. Nu ligger hela offertflödet här, i samma
  uttryck som startsidan: frågorna som glasrutor på marinblått, formuläret
  som sista steg. Startsidans hero ställer första frågan och skickar hit
  med ?arende=…&fran=startsida, så att flödet börjar på steg två och
  leaden behåller formId home_hero. Tjänste- och områdessidornas
  offertstart skickar fran=tjanst eller fran=omrade och sida=<adress>,
  som ger tjanst_hero och omrade_hero. Den som kommer direkt (menyn,
  annonser, länkar) börjar på steg ett och får formId offert, samma som
  sidans tidigare formulär.

  searchParams gör sidan dynamisk. Alternativet, att läsa adressen i
  webbläsaren, hade visat steg ett en kort stund innan rätt steg kom fram.
*/
export default async function OffertPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const sp = await searchParams;
  // Äldre länkar med arende=lagga-om går till Byta tak, som nu rymmer båda.
  const forval = sp.arende === "lagga-om" ? "byta" : ARENDEN.find((a) => a === sp.arende);
  const plats: Plats =
    sp.fran === "startsida" || sp.fran === "tjanst" || sp.fran === "taklaggning" || sp.fran === "omrade"
      ? sp.fran
      : "offert";
  // Sidan offertstarten låg på (tjänste- och områdessidor). Bara en adress
  // av rätt form följer med i meddelandet.
  const sida =
    (plats === "tjanst" || plats === "taklaggning" || plats === "omrade") &&
    typeof sp.sida === "string" &&
    /^\/(tjanster|omraden)\/[a-z0-9-]+$/.test(sp.sida)
      ? sp.sida
      : undefined;

  return (
    <>
      <Header overHero />
      <main className="bg-white">
        {/* ── FLÖDET ───────────────────────────── */}
        <section className="pa-morkt relative overflow-hidden bg-navy-deep text-white lg:min-h-[min(100svh,900px)] lg:flex lg:items-center">
          {/* Bilden är dekor bakom flödet och syns bara på desktop, där den
              har plats. Rubriken är sidans LCP-element. */}
          <Image
            src="/images/hero-offert.jpg"
            alt=""
            fill
            sizes="(min-width: 1024px) 60vw, 0px"
            className="hidden lg:block object-cover object-[70%_50%] opacity-45 lg:left-auto lg:w-[62%]"
          />
          <div
            className="absolute inset-0 hidden lg:block"
            style={{
              background:
                "linear-gradient(90deg, #06122a 0%, #06122a 38%, rgba(6,18,42,0.82) 58%, rgba(6,18,42,0.55) 100%), linear-gradient(180deg, rgba(6,18,42,0.7) 0%, rgba(6,18,42,0) 30%, rgba(6,18,42,0) 70%, rgba(6,18,42,0.8) 100%)",
            }}
          />

          <div className="relative ram w-full pt-20 pb-12 lg:pt-32 lg:pb-20">
            <nav aria-label="Brödsmulor" className="hidden lg:flex items-center gap-2 type-caption text-white/60 mb-6">
              <Link href="/" className="hover:text-white">
                Hem
              </Link>
              <span aria-hidden="true">/</span>
              <span>Boka offert</span>
            </nav>

            {/* Rubriken är liten: frågan under den är det besökaren ska
                läsa. Den står ovanför båda spalterna, så att flödet och
                sidopanelen börjar på samma linje. */}
            <h1 className="flex items-center gap-2.5 type-eyebrow text-sand mb-5 lg:mb-8">
              <span className="h-px w-8 bg-sand" aria-hidden="true" />
              Boka din kostnadsfria takkontroll
            </h1>

            <div className="grid lg:grid-cols-[minmax(0,1fr)_380px] gap-10 lg:gap-20 items-start">
              <div className="min-w-0">
                <div id="formular">
                  <LpQuiz plats={plats} sida={sida} tema="mork" forval={forval} />
                </div>
              </div>

              {/* Sidospalt: varför, i glas. Under flödet på mobil. */}
              <aside className="rounded-panel border border-white/15 bg-white/[0.07] backdrop-blur-md p-6 lg:p-8">
                <p className="type-eyebrow text-white/70 mb-3">Kostnadsfri takkontroll</p>
                <p className="type-body text-white/85">
                  Vi kommer hem till dig, inspekterar taket och lämnar ett
                  fast prisförslag med ROT-avdrag. Inga förpliktelser.
                </p>
                <ul className="mt-6 space-y-3">
                  {TRUST_BULLETS.map((b) => (
                    <li key={b} className="flex items-start gap-3 type-body-sm font-semibold text-white">
                      <Bock ljus />
                      {b}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 pt-5 border-t border-white/15 flex items-center gap-2.5 type-body-sm text-white/85">
                  <Stjarnor storlek={15} />
                  <span>
                    <span className="font-bold text-white">{AVG_RATING} av 5</span> från {TOTAL_REVIEWS} omdömen
                  </span>
                </p>
              </aside>
            </div>
          </div>
        </section>

        {/* ── VAD HÄNDER HÄRNÄST ──────────────── */}
        <section className="luft bg-cream">
          <div className="ram">
            <SectionHeader etikett="Efter du skickat in" rubrik="Vad händer härnäst?" className="fram" />
            <ol className="grid sm:grid-cols-3 gap-4 lg:gap-6 mt-10 lg:mt-14">
              {STEPS.map((s) => (
                <li
                  key={s.num}
                  className="group relative overflow-hidden rounded-panel bg-white border border-cream-strong p-7 lg:p-9 transition-[transform,box-shadow] duration-300 ease-sands hover:-translate-y-1.5 hover:shadow-float"
                >
                  <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-sand transition-transform duration-500 ease-sands group-hover:scale-x-100" aria-hidden="true" />
                  <p className="text-[56px] leading-none font-extrabold tracking-[-0.04em] text-navy/15 transition-colors duration-300 group-hover:text-sand tabular-nums" aria-hidden="true">
                    {s.num}
                  </p>
                  <h3 className="type-h4 text-ink mt-6">{s.title}</h3>
                  <p className="type-body text-body mt-2">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── OMDÖMEN ─────────────────────────── */}
        <OmdomenInline
          heading="Trygg från offert till färdigt"
          pool={takTestimonials}
          match={[
            "offert",
            "tydlig",
            "kommunikation",
            "seriös",
            "professionell",
            "trygg",
          ]}
          limit={3}
        />

        {/* ── TRUST BADGES ────────────────────── */}
        <section className="py-10 border-t border-line bg-white">
          <div className="ram flex justify-center">
            <TrustBadgesRow className="sm:!justify-center lg:gap-6" />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
