import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import AvslutCta from "@/components/sektioner/AvslutCta";
import Etikett from "@/components/ui/Etikett";
import { Bock } from "@/components/Byggblock";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  path: "/var-process",
  title: "Vår process | så funkar ett takbyte i 4 steg | Sands",
  description:
    "Så funkar ett takbyte med Sands Entreprenad: hembesök, offert, utförande, slutkontroll. Fast pris från start, 30 års garanti, ROT-avdrag tillämpas.",
});

const steg = [
  {
    num: "01",
    title: "Hembesök",
    subtitle: "Kostnadsfritt, utan förbindelser",
    text: "Vi bokar ett kostnadsfritt hembesök där din personliga projektledare inspekterar taket och går igenom dina behov. Du får en tydlig bedömning på plats, vad behöver göras, varför och i vilken ordning.",
    bullets: [
      "Noggrann inspektion av tak, nock, ventilation och genomföringar",
      "Bedömning av underlagets skick",
      "Dialog om materialval och önskemål",
      "Tidsuppskattning för projektet",
    ],
  },
  {
    num: "02",
    title: "Fast offert",
    subtitle: "Totalentreprenad enligt ABT-06",
    text: "Du får en detaljerad offert med fast pris enligt totalentreprenad (ABT-06). Allt i ett kontrakt, inga dolda avgifter, inga överraskningar. Vi specificerar exakt vilka material, arbetsmoment och garantier som ingår.",
    bullets: [
      "Fast pris, inga löpande kostnader",
      "Alla material och arbeten specificerade",
      "Garantivillkor tydliggjorda",
      "ROT-avdrag beräknat",
    ],
  },
  {
    num: "03",
    title: "Utförande",
    subtitle: "Professionellt och noggrant",
    text: "Vårt erfarna team utför arbetet effektivt, säkert och noggrant med fokus på kvalitet i varje detalj. Din projektledare är alltid tillgänglig för frågor under hela projektet.",
    bullets: [
      "Rivning och bortforsling av gammalt material",
      "Ny underlagspapp och ny läkt",
      "Läggning av takpannor/material",
      "Nytt regnvattensystem och taksäkerhet",
    ],
  },
  {
    num: "04",
    title: "Takkontroll",
    subtitle: "Garanti och trygghet",
    text: "Vi avslutar med en noggrann takkontroll tillsammans med dig för att säkerställa att allt är i perfekt skick. Du får ett garantibevis och vi finns tillgängliga om du har frågor efteråt.",
    bullets: [
      "Genomgång av allt utfört arbete",
      "Dokumentation och garantibevis",
      "Monier Tätt tak-garanti aktiveras",
      "Vi städar och lämnar tomten i ordning",
    ],
  },
];

const howToLd = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "Så går ett takbyte till med Sands Entreprenad",
  description:
    "Från första kontakt till färdigt tak i 4 steg. Fast pris, totalentreprenad och 30 års Monier-garanti.",
  step: steg.map((s, i) => ({
    "@type": "HowToStep",
    position: i + 1,
    name: s.title,
    text: s.text,
  })),
};

export default function VarProcessPage() {
  return (
    <>
      <Header overHero />
      {/*
        /var-process, omgjord dec 2026 (fas G). Stegen är desamma. De står
        som en numrerad följd med stora sandfärgade siffror, och bilden
        följer med i vänsterkanten medan man läser.
      */}
      <main className="bg-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(howToLd) }}
        />
        <PageHero
          underMeny
          eyebrow="Hur vi jobbar"
          title="Vår"
          titleAccent="process"
          description="Från första kontakt till färdigt tak, vi håller dig informerad i varje steg. Alltid fast pris, alltid totalentreprenad."
          breadcrumbs={[
            { label: "Hem", href: "/" },
            { label: "Vår process" },
          ]}
          backgroundImage="/images/process-takomlaggning-bromma.webp"
          imageAlt="Villa i Bromma med ställning runt huset under en takomläggning, sedd uppifrån"
        />

        <section className="luft bg-white">
          <div className="ram">
            <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-24 items-start">
              <div className="fram relative lg:sticky lg:top-28">
                <span
                  className="absolute -bottom-4 -left-4 lg:-bottom-6 lg:-left-6 h-2/3 w-2/3 rounded-panel bg-sand"
                  aria-hidden="true"
                />
                <div className="group relative aspect-[4/3] lg:aspect-[4/5] rounded-panel overflow-hidden bg-navy">
                  <Image
                    src="/images/hero-sands-construction.webp"
                    alt="Sands Entreprenad takläggare i arbete"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover transition-transform duration-700 ease-sands group-hover:scale-[1.04]"
                  />
                </div>
              </div>

              <ol>
                {steg.map((s) => (
                  <li
                    key={s.num}
                    className="fram lg:grid lg:grid-cols-[150px_1fr] lg:gap-x-6 py-10 lg:py-16 border-t border-line first:border-t-0 first:pt-0 last:pb-0"
                  >
                    <p
                      className="text-[64px] lg:text-[104px] leading-[0.8] font-extrabold tracking-[-0.05em] tabular-nums text-sand mb-6 lg:mb-0"
                      aria-hidden="true"
                    >
                      {s.num}
                    </p>
                    <div>
                      <h2 className="type-h2 text-ink">{s.title}</h2>
                      <Etikett className="mt-4 mb-5">{s.subtitle}</Etikett>
                      <p className="type-body-lg text-muted max-w-[60ch]">{s.text}</p>
                      <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3 mt-7">
                        {s.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-3 type-body-sm text-body">
                            <Bock />
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <AvslutCta
          etikett="Kostnadsfritt, utan förbindelser"
          rubrik="Redo att starta steg 1?"
          ingress="Boka ett kostnadsfritt hembesök, vi inspekterar ditt tak och ger dig ett fast pris utan förbindelser."
        />
      </main>
      <Footer />
    </>
  );
}
