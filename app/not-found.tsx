import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Etikett from "@/components/ui/Etikett";
import Pilbricka from "@/components/ui/Pilbricka";
import { ButtonLink } from "@/components/ui/Button";
import { telefon } from "@/lib/company";

export const metadata: Metadata = {
  title: "Sidan finns inte | Sands",
  description:
    "Sidan du sökte finns inte längre. Här hittar du våra tjänster, områden och priser för takbyte i Stockholm.",
  robots: "noindex, follow",
};

// Vart en besökare (eller en crawler) rimligen ska ta vägen i stället.
const VAGAR = [
  {
    href: "/tjanster",
    rubrik: "Tjänster",
    text: "Takbyte, takomläggning, plåttak, tegeltak, papptak och taksäkerhet.",
  },
  {
    href: "/priser",
    rubrik: "Priser",
    text: "Prisintervall per taktyp och en räknare för ditt tak.",
  },
  {
    href: "/omraden",
    rubrik: "Områden",
    text: "31 orter i Stockholms län, från Norrtälje i norr till Nynäshamn i söder.",
  },
  {
    href: "/projekt",
    rubrik: "Utförda projekt",
    text: "Bilder och beskrivningar från tak vi lagt om.",
  },
  {
    href: "/blogg",
    rubrik: "Guider",
    text: "Vad ett takbyte kostar, när det är dags att byta och hur ROT-avdraget fungerar.",
  },
  {
    href: "/kontakt",
    rubrik: "Kontakt",
    text: "Telefon, e-post och formulär.",
  },
];

export default function NotFound() {
  return (
    <>
      <Header overHero />
      {/*
        404, omgjord dec 2026 (fas G). Hela sidan är en mörk yta på
        skymningsbilden: siffran stor i sand, vägarna vidare som glasrutor.
      */}
      <main className="pa-morkt relative overflow-hidden bg-navy-deep text-white">
        <Image
          src="/images/hero-house.webp"
          alt=""
          fill
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="object-cover opacity-60"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(6,18,42,0.92) 0%, rgba(6,18,42,0.6) 55%, rgba(6,18,42,0.35) 100%), linear-gradient(180deg, rgba(6,18,42,0.55) 0%, rgba(6,18,42,0.1) 30%, rgba(6,18,42,0.85) 62%, #06122a 100%)",
          }}
          aria-hidden="true"
        />
        <div className="relative ram pt-28 lg:pt-40 pb-16 lg:pb-28">
          <div className="grid lg:grid-cols-[1fr_auto] gap-x-16 items-end">
            <div>
              <Etikett linje className="mb-5">
                404
              </Etikett>
              <h1 className="type-display text-white">
                Sidan <span className="text-sand">finns inte</span>
              </h1>
              <p className="type-lead text-white/85 max-w-[620px] mt-6">
                Länken kan vara gammal eller felstavad. Sajten har fått ny
                struktur, så en del äldre adresser fungerar inte längre.
                Nedan finns vägarna vidare.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3">
                <ButtonLink href="/offert" size="lg">
                  Boka kostnadsfri takkontroll
                </ButtonLink>
                <a
                  href={telefon.href}
                  className="inline-flex h-14 items-center justify-center px-7 rounded-full border border-white/45 font-bold text-white tabular-nums transition-colors duration-150 hover:bg-white hover:text-ink"
                >
                  {telefon.display}
                </a>
              </div>
            </div>
            <p
              className="hidden lg:block text-[260px] xl:text-[320px] leading-[0.75] font-extrabold tracking-[-0.06em] tabular-nums text-sand/25 select-none"
              aria-hidden="true"
            >
              404
            </p>
          </div>

          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-4 mt-14 lg:mt-24">
            {VAGAR.map((v) => (
              <li key={v.href}>
                <Link
                  href={v.href}
                  className="group flex h-full items-start justify-between gap-5 rounded-card border border-white/15 bg-white/[0.07] backdrop-blur-md p-6 lg:p-7 transition-[background-color,border-color,transform] duration-300 ease-sands hover:-translate-y-1 hover:bg-white/[0.14] hover:border-white/35"
                >
                  <span>
                    <span className="block type-h4 text-white">{v.rubrik}</span>
                    <span className="block type-body-sm text-white/75 mt-2">{v.text}</span>
                  </span>
                  <Pilbricka className="shrink-0" />
                </Link>
              </li>
            ))}
          </ul>

          {/* Maskinläsbara ingångar. Hjälper crawlers och agenter att hitta
              vidare från en 404 i stället för att avbryta. */}
          <p className="mt-10 type-caption text-white/55">
            Maskinläsbart:{" "}
            <a href="/sitemap.xml" className="underline hover:text-white">
              /sitemap.xml
            </a>{" "}
            ·{" "}
            <a href="/llms.txt" className="underline hover:text-white">
              /llms.txt
            </a>{" "}
            ·{" "}
            <a href="/robots.txt" className="underline hover:text-white">
              /robots.txt
            </a>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
