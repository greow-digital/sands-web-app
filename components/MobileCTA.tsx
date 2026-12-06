"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { usePathname } from "next/navigation";
import { knappKlass } from "@/components/ui/Button";

type GtagFn = (event: string, name: string, params: object) => void;

function fireStickyClick(type: "form") {
  if (typeof window === "undefined" || !("gtag" in window)) return;
  (window as unknown as { gtag: GtagFn }).gtag("event", "sticky_cta_click", {
    event_category: "engagement",
    type,
  });
}

export default function MobileCTA() {
  const pathname = usePathname();
  const [ovanforFooter, setOvanforFooter] = useState(true);
  const [passeratHero, setPasseratHero] = useState(false);
  const [tystadAvSektion, setTystadAvSektion] = useState(false);

  // Sidor som själva är konverteringen får ingen bar. /priser hör dit sedan
  // takräknaren slutar i ett formulär: baren pekar på /offert och kastar
  // därmed bort taktypen och ytan användaren just matat in. Den fick 2 klick
  // på 82 dagar mot 586 sidvisningar, så den bar inte sin plats heller.
  // /taktest har samma offertflöde som /priser sedan 19 okt 2026.
  const hideOnPages = ["/offert", "/priser", "/taktest", "/tack"];
  // Landningssidorna under /lp har en egen fast knapp mot sitt formulär.
  const shouldHide = hideOnPages.includes(pathname) || pathname.startsWith("/lp/");

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;

    const observer = new IntersectionObserver(
      ([entry]) => setOvanforFooter(!entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  // Baren är hero-knappen som följer med när den skrollat ur bild. Så länge
  // den riktiga knappen syns behövs ingen kopia i botten.
  //
  // Saknar sidan en hero-CTA finns ingen knapp att ta över efter, och då
  // ligger baren framme direkt. Baren är global och ska se likadan ut
  // överallt, det enda som skiljer är om den har en knapp att avlösa.
  useEffect(() => {
    // data-hero-anchor är det block baren ska avlösa (formuläret på
    // startsidan). data-hero-cta finns kvar som fallback för sidor som
    // fortfarande har en hero-knapp.
    const heroCta = document.querySelector(
      "[data-hero-anchor], [data-hero-cta]"
    );

    if (!heroCta) {
      // I nästa bildruta, så att state inte sätts synkront i effekten.
      const bild = requestAnimationFrame(() => setPasseratHero(true));
      return () => cancelAnimationFrame(bild);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Bara när knappen lämnat uppåt, inte när man är ovanför den.
        const passerad =
          !entry.isIntersecting && entry.boundingClientRect.top < 0;
        setPasseratHero(passerad);
      },
      { threshold: 0 }
    );
    observer.observe(heroCta);
    return () => observer.disconnect();
  }, [pathname]);

  // En sektion kan begära att baren tystas. Ursprungligen för att den inte
  // skulle staplas på kalkylatorns egen sticky-bar, som numera är borta.
  // Kvarvarande användning: takräknarens kontaktsteg, där baren ligger över
  // formulärets nederkant och pekar på /offert, alltså en konkurrerande CTA
  // precis när användaren fyller i fälten.
  useEffect(() => {
    const handler = (e: Event) =>
      setTystadAvSektion(!!(e as CustomEvent).detail?.visible);
    window.addEventListener("sands:calc-sticky", handler);
    return () => window.removeEventListener("sands:calc-sticky", handler);
  }, []);

  if (shouldHide || tystadAvSektion) return null;

  const visible = ovanforFooter && passeratHero;

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-40 md:hidden transition-transform duration-300 ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      aria-hidden={!visible}
    >
      <div className="bg-white border-t border-line shadow-sticky px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        {/* Texten följer regeln för fasta ytor i CLAUDE.md: "Få
            prisförslag" (dec 2026). Tidigare stod "Boka kostnadsfri
            takkontroll" här. Röstknappen låg här ännu tidigare och
            konkurrerade om samma tumme.

            Har sidan ett eget formulär (#formular) leder knappen dit i
            stället för till /offert, så att den som börjat svara i
            frågeflödet kommer tillbaka till sina svar. */}
        <Link
          href="/offert"
          tabIndex={visible ? undefined : -1}
          onClick={(e) => {
            fireStickyClick("form");
            const formular = document.getElementById("formular");
            if (!formular) return;
            e.preventDefault();
            formular.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
          className={knappKlass({ size: "lg", full: true })}
        >
          Få prisförslag <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
