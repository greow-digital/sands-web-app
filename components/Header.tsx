"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import { knappKlass } from "@/components/ui/Button";

// Speglar kategori-fältet i lib/tjanster.ts, men hålls hårdkodat här.
// Header är en klientkomponent och lib/tjanster.ts är 40 kB prosa som
// annars hade följt med i klientbundlen på varje sida. Ändras taxonomin
// där ska den speglas här.
//
// Taktyperna saknades tidigare helt i navigationen trots att de är de
// mest besökta tjänstesidorna på sajten. Shingeltak utelämnas tills
// sidan har en riktig hjältebild, se TODO i lib/tjanster.ts.
const taktyper = [
  { href: "/tjanster/tegeltak", label: "Tegeltak" },
  { href: "/tjanster/betongtak", label: "Betongtak" },
  { href: "/tjanster/plattak", label: "Plåttak" },
  { href: "/tjanster/papptak", label: "Papptak" },
  { href: "/tjanster/eternittak", label: "Eternittak" },
];

// Fasad-, badrums- och köksrenovering ligger under
// /tjanster/totalentreprenad i stället för i takmenyn. De tog tre av
// åtta platser här och hade 16 sidvisningar på fyra veckor tillsammans.
const tjänster = [
  { href: "/tjanster/taklaggning", label: "Takläggning" },
  { href: "/tjanster/takbesiktning", label: "Takbesiktning" },
  { href: "/tjanster/takfonsterkupor", label: "Takfönster & takkupor" },
  { href: "/tjanster/hangrannorstupror", label: "Hängrännor & vindskivor" },
  { href: "/tjanster/taksakerhet", label: "Taksäkerhet" },
  { href: "/tjanster/altantak", label: "Altantak" },
  { href: "/tjanster/totalentreprenad", label: "Totalentreprenad" },
];

const områden = [
  { href: "/omraden/stockholm", label: "Stockholm" },
  { href: "/omraden/taby", label: "Täby" },
  { href: "/omraden/nacka", label: "Nacka" },
  { href: "/omraden/jarfalla", label: "Järfälla" },
  { href: "/omraden/huddinge", label: "Huddinge" },
  { href: "/omraden/sollentuna", label: "Sollentuna" },
  { href: "/omraden/danderyd", label: "Danderyd" },
  { href: "/omraden/bromma", label: "Bromma" },
  { href: "/omraden/tyreso", label: "Tyresö" },
  { href: "/omraden/solna", label: "Solna" },
  { href: "/omraden/lidingo", label: "Lidingö" },
];

const NAVLANK_BAS =
  "inline-flex items-center gap-1 h-11 px-3 rounded-full text-[15px] font-semibold transition-colors";
const MENYRAD =
  "block rounded-field px-3 py-2.5 text-[15px] font-medium text-body hover:bg-surface-muted hover:text-ink transition-colors";
const MENYETIKETT = "px-3 pb-1.5 type-eyebrow text-subtle";

export default function Header({
  overHero = false,
}: {
  /**
   * Menyn ligger genomskinlig ovanpå en mörk hero tills sidan skrollas
   * (startsidan). Övriga sidor har vit meny hela tiden.
   */
  overHero?: boolean;
} = {}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [tjänsterOpen, setTjänsterOpen] = useState(false);
  const [områdenOpen, setOmrådenOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Ljus text så länge menyn ligger över heron.
  const ljus = overHero && !scrolled && !mobileOpen;
  const NAVLANK = `${NAVLANK_BAS} ${
    ljus
      ? "text-white hover:bg-white/15"
      : "text-body hover:text-ink hover:bg-surface-muted"
  }`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
        ljus
          ? "pa-morkt bg-transparent border-transparent"
          : `bg-white/95 backdrop-blur-md ${
              scrolled || mobileOpen ? "border-line shadow-hairline" : "border-transparent"
            }`
      }`}
    >
      <div className="ram">
        <div className="flex items-center justify-between gap-4 h-16 lg:h-20">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center shrink-0"
            aria-label="Sands Entreprenad, startsida"
          >
            {/* Hela loggan även på mobil (beslut 19 okt 2026), i stället för
                bara ikonen. Något lägre där, så att den ryms bredvid
                knappen och menyn på en 375 px skärm. */}
            <span className="relative block">
              <Image
                src="/images/logo-sandsentreprenad.svg"
                alt="Sands Entreprenad"
                width={337}
                height={44}
                priority
                className={`h-5 sm:h-6 lg:h-7 w-auto transition-opacity duration-300 ${ljus ? "opacity-0" : ""}`}
              />
              {/* Egen vit fil över mörk hero (dec 2026). Tidigare vändes
                  den mörka loggan med ett filter, vilket gav en gråaktig
                  och suddig logga. */}
              {overHero && (
                <Image
                  src="/images/logo-sandsentreprenad-vit.svg"
                  alt=""
                  width={337}
                  height={44}
                  priority
                  className={`absolute inset-0 h-full w-auto transition-opacity duration-300 ${ljus ? "" : "opacity-0"}`}
                />
              )}
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center" aria-label="Huvudmeny">
            <div
              className="relative"
              onMouseEnter={() => setTjänsterOpen(true)}
              onMouseLeave={() => setTjänsterOpen(false)}
              onFocus={() => setTjänsterOpen(true)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) setTjänsterOpen(false);
              }}
            >
              <button type="button" aria-expanded={tjänsterOpen} className={NAVLANK}>
                Tjänster{" "}
                <ChevronDown
                  size={15}
                  aria-hidden="true"
                  className={`transition-transform duration-150 ${tjänsterOpen ? "rotate-180" : ""}`}
                />
              </button>
              {/* Alltid monterad, dold med visibility i stället för
                  villkorsrendering. Googlebot kör JavaScript men hovrar
                  inte, så en dropdown bakom `tjänsterOpen &&` finns aldrig
                  i den renderade sidan. Sex tjänstesidor med tillsammans
                  917 visningar på fyra veckor saknade därmed intern länk
                  från sajtens alla undersidor. `invisible` tar dem också
                  ur tabbordningen och tillgänglighetsträdet när menyn är
                  stängd, vilket `hidden` via opacity inte gör. */}
              <div
                className={`absolute top-full -left-3 w-[480px] bg-white shadow-float rounded-card p-3 border border-line transition-opacity duration-150 ${
                  tjänsterOpen
                    ? "visible opacity-100"
                    : "invisible opacity-0 pointer-events-none"
                }`}
              >
                  <div className="grid grid-cols-2 gap-x-2 pt-2">
                    <div>
                      <p className={MENYETIKETT}>Taktyper</p>
                      {taktyper.map((t) => (
                        <Link key={t.href} href={t.href} className={MENYRAD}>
                          {t.label}
                        </Link>
                      ))}
                    </div>
                    <div>
                      <p className={MENYETIKETT}>Tjänster</p>
                      {tjänster.map((t) => (
                        <Link key={t.href} href={t.href} className={MENYRAD}>
                          {t.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                  <Link
                    href="/tjanster"
                    className="mt-2 flex items-center gap-1.5 border-t border-line px-3 pt-4 pb-2 text-[15px] font-bold text-link hover:text-action-hover"
                  >
                    Se alla tjänster <ArrowRight size={15} aria-hidden="true" />
                  </Link>
              </div>
            </div>

            <div
              className="relative"
              onMouseEnter={() => setOmrådenOpen(true)}
              onMouseLeave={() => setOmrådenOpen(false)}
              onFocus={() => setOmrådenOpen(true)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) setOmrådenOpen(false);
              }}
            >
              <button type="button" aria-expanded={områdenOpen} className={NAVLANK}>
                Områden{" "}
                <ChevronDown
                  size={15}
                  aria-hidden="true"
                  className={`transition-transform duration-150 ${områdenOpen ? "rotate-180" : ""}`}
                />
              </button>
              {/* Samma skäl som takmenyn ovan. Vinsten är mindre här,
                  footern länkar redan tio orter, men beteendet ska vara
                  konsekvent mellan de två menyerna. */}
              <div
                className={`absolute top-full -left-3 w-[340px] bg-white shadow-float rounded-card p-3 border border-line transition-opacity duration-150 ${
                  områdenOpen
                    ? "visible opacity-100"
                    : "invisible opacity-0 pointer-events-none"
                }`}
              >
                <div className="grid grid-cols-2 gap-x-2">
                  {områden.map((o) => (
                    <Link key={o.href} href={o.href} className={MENYRAD}>
                      {o.label}
                    </Link>
                  ))}
                </div>
                <Link
                  href="/omraden"
                  className="mt-2 flex items-center gap-1.5 border-t border-line px-3 pt-4 pb-2 text-[15px] font-bold text-link hover:text-action-hover"
                >
                  Alla områden <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <Link href="/priser" className={NAVLANK}>
              Priser
            </Link>
            <Link href="/projekt" className={NAVLANK}>
              Projekt
            </Link>
            <Link href="/om-oss" className={NAVLANK}>
              Om oss
            </Link>
            <Link href="/blogg" className={NAVLANK}>
              Blogg
            </Link>
            {/* Taktestet är en länk bland de andra (dec 2026). Som knapp
                bredvid "Få prisförslag" tävlade den om samma blick. */}
            <Link href="/taktest" className={NAVLANK}>
              Taktest
            </Link>
          </nav>

          {/* Desktop right: phone + CTA */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <a
              href="tel:08283888"
              className={`inline-flex items-center gap-2 h-11 px-3 rounded-full text-[15px] font-bold transition-colors tabular-nums ${
                ljus ? "text-white hover:bg-white/15" : "text-ink hover:bg-surface-muted"
              }`}
            >
              <Phone size={16} aria-hidden="true" className={ljus ? "text-white" : "text-action"} />
              08-28 38 88
            </a>
            <Link href="/offert" className={knappKlass({ size: "md" })}>
              Få prisförslag
            </Link>
          </div>

          {/* Mobile: CTA + hamburger */}
          <div className="flex lg:hidden items-center gap-1">
            <Link href="/offert" className={knappKlass({ size: "sm", className: "shadow-none" })}>
              Få prisförslag
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`flex h-11 w-11 items-center justify-center rounded-full ${
                ljus ? "text-white hover:bg-white/15" : "text-ink hover:bg-surface-muted"
              }`}
              aria-label={mobileOpen ? "Stäng meny" : "Öppna meny"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        // Headern är `fixed`, så panelen ligger fast mot vyporten och det
        // som hamnar under skärmkanten går inte att nå. Med taktyperna
        // tillagda växte Tjänster-sektionen från 8 till 15 rader och
        // menyn slutade rymmas. Höjdtaket plus egen skroll löser det.
        // `dvh` i stället för `vh` eftersom Safari på iOS räknar `vh` mot
        // vyporten utan adressfältet, vilket ger ett tak som är för högt.
        // `overscroll-contain` hindrar att sidan bakom börjar skrolla när
        // man når slutet av menyn.
        <div className="lg:hidden border-t border-line bg-white h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain">
          <nav className="ram pb-8 pt-3" aria-label="Huvudmeny">
            <div className="border-b border-line">
              <button
                type="button"
                className="flex items-center justify-between w-full h-14 type-h5 text-ink"
                aria-expanded={tjänsterOpen}
                onClick={() => setTjänsterOpen(!tjänsterOpen)}
              >
                Tjänster
                <ChevronDown
                  size={20}
                  aria-hidden="true"
                  className={`text-subtle transition-transform duration-150 ${tjänsterOpen ? "rotate-180" : ""}`}
                />
              </button>
              {tjänsterOpen && (
                <div className="pb-4">
                  <p className="pt-1 pb-1 type-eyebrow text-subtle">Taktyper</p>
                  {taktyper.map((t) => (
                    <Link
                      key={t.href}
                      href={t.href}
                      className="flex items-center h-11 text-base text-body"
                      onClick={() => setMobileOpen(false)}
                    >
                      {t.label}
                    </Link>
                  ))}
                  <p className="pt-4 pb-1 type-eyebrow text-subtle">Tjänster</p>
                  {tjänster.map((t) => (
                    <Link
                      key={t.href}
                      href={t.href}
                      className="flex items-center h-11 text-base text-body"
                      onClick={() => setMobileOpen(false)}
                    >
                      {t.label}
                    </Link>
                  ))}
                  <Link
                    href="/tjanster"
                    className="flex items-center gap-1.5 h-11 text-base font-bold text-link"
                    onClick={() => setMobileOpen(false)}
                  >
                    Se alla tjänster <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              )}
            </div>

            <div className="border-b border-line">
              <button
                type="button"
                className="flex items-center justify-between w-full h-14 type-h5 text-ink"
                aria-expanded={områdenOpen}
                onClick={() => setOmrådenOpen(!områdenOpen)}
              >
                Områden
                <ChevronDown
                  size={20}
                  aria-hidden="true"
                  className={`text-subtle transition-transform duration-150 ${områdenOpen ? "rotate-180" : ""}`}
                />
              </button>
              {områdenOpen && (
                <div className="pb-4 grid grid-cols-2 gap-x-4">
                  {områden.map((o) => (
                    <Link
                      key={o.href}
                      href={o.href}
                      className="flex items-center h-11 text-base text-body"
                      onClick={() => setMobileOpen(false)}
                    >
                      {o.label}
                    </Link>
                  ))}
                  <Link
                    href="/omraden"
                    className="flex items-center gap-1.5 h-11 text-base font-bold text-link"
                    onClick={() => setMobileOpen(false)}
                  >
                    Alla områden <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              )}
            </div>

            {[
              { href: "/priser", label: "Priser" },
              { href: "/projekt", label: "Projekt" },
              { href: "/om-oss", label: "Om oss" },
              { href: "/blogg", label: "Blogg" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center h-14 border-b border-line type-h5 text-ink"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}

            <div className="mt-6 grid gap-3">
              <Link
                href="/taktest"
                className={knappKlass({ variant: "secondary", full: true })}
                onClick={() => setMobileOpen(false)}
              >
                Gör vårt taktest
              </Link>
              <a
                href="tel:08283888"
                className="flex items-center justify-center gap-2 h-12 type-h5 text-ink tabular-nums"
              >
                <Phone size={17} aria-hidden="true" className="text-action" />
                08-28 38 88
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
