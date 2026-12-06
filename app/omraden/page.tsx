import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import AvslutCta from "@/components/sektioner/AvslutCta";
import { HeroFakta } from "@/components/omrade/Omradesdelar";
import { omraden } from "@/lib/omraden";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  path: "/omraden",
  title: "Vi tar tak i hela Stockholm | områden vi servar | Sands",
  description:
    "Takbyte i hela Stockholmsregionen: Bromma, Nacka, Täby, Sollentuna, Norrtälje och 25+ områden. Fast pris inom 72 h efter kostnadsfri takkontroll.",
});

const regionOrder = [
  "Stockholm stad",
  "Norrort",
  "Söderort",
  "Västerort",
  "Övriga",
];

export default function OmradenPage() {
  const grouped = regionOrder.reduce<Record<string, typeof omraden>>(
    (acc, region) => {
      acc[region] = omraden.filter((o) => o.region === region);
      return acc;
    },
    {}
  );

  return (
    <>
      <Header overHero />
      {/*
        Översikten, omgjord dec 2026 (fas E). Skymningsbilden i heron och
        regionerna som rader: regionens namn och antal orter till vänster,
        orterna som stora länkar till höger. Avslutningen med knapp är ny.
      */}
      <main className="bg-white">
        <PageHero
          underMeny
          eyebrow="Stockholms län"
          title="Takläggare i hela"
          titleAccent="Stockholms län"
          description="Vi utför takbyten och takomläggningar i 27+ kommuner i Stockholms län. Boka kostnadsfri takkontroll, alltid fast pris."
          breadcrumbs={[
            { label: "Hem", href: "/" },
            { label: "Områden" },
          ]}
          backgroundImage="/images/hero-skymning-desktop.webp"
          fakta={<HeroFakta />}
        />

        <section className="luft">
          <div className="ram">
            {regionOrder.map((region) => (
              <div
                key={region}
                className="fram grid lg:grid-cols-[minmax(0,340px)_1fr] gap-x-20 gap-y-6 border-t border-line py-10 lg:py-14 first:border-t-0 first:pt-0 last:pb-0"
              >
                <div className="flex items-baseline justify-between gap-4 lg:block">
                  <h2 className="type-h3 lg:text-[34px] lg:leading-[1.1] text-ink lg:sticky lg:top-28">
                    {region}
                  </h2>
                  <p className="type-eyebrow tabular-nums text-sand lg:mt-3" aria-hidden="true">
                    {String(grouped[region]?.length ?? 0).padStart(2, "0")}
                  </p>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2.5 lg:gap-3">
                  {grouped[region]?.map((ort) => (
                    <li key={ort.slug}>
                      <Link
                        href={`/omraden/${ort.slug}`}
                        className="group flex items-center justify-between gap-4 rounded-card border border-cream-strong bg-cream pl-6 pr-4 h-16 lg:h-[76px] type-h5 lg:text-[19px] text-ink transition-[background-color,color,border-color,transform,box-shadow] duration-300 ease-sands hover:bg-navy hover:text-white hover:border-navy hover:-translate-y-1 hover:shadow-float"
                      >
                        {ort.name}
                        <span
                          aria-hidden="true"
                          className="flex h-9 w-9 lg:h-10 lg:w-10 shrink-0 items-center justify-center rounded-full bg-white text-ink transition-transform duration-300 ease-sands group-hover:rotate-45"
                        >
                          <ArrowUpRight size={17} />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <AvslutCta
          etikett="Stockholms län"
          rubrik="Boka kostnadsfri takkontroll"
          ingress="Vi inspekterar ditt tak kostnadsfritt och ger dig ett fast pris utan förbindelser."
        />
      </main>
      <Footer />
    </>
  );
}
