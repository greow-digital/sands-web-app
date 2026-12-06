"use client";

import { useRef, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

/*
  Vågrät rad som sveps på mobil och bläddras med pilar på desktop.
  Barnen sätter själva sin bredd och `snap-start`.
*/
export default function Svep({
  children,
  etikett,
  ljus = false,
  className = "",
}: {
  children: ReactNode;
  /** Vad raden innehåller, för skärmläsare: "Omdömen". */
  etikett: string;
  /** På mörk yta. */
  ljus?: boolean;
  className?: string;
}) {
  const rad = useRef<HTMLDivElement>(null);

  const bladdra = (riktning: 1 | -1) => {
    const el = rad.current;
    if (!el) return;
    const kort = el.firstElementChild as HTMLElement | null;
    const steg = kort ? kort.offsetWidth + 20 : el.clientWidth * 0.8;
    el.scrollBy({ left: riktning * steg, behavior: "smooth" });
  };

  const knapp = `flex h-12 w-12 items-center justify-center rounded-full border transition-colors duration-150 active:scale-95 ${
    ljus
      ? "border-white/30 text-white hover:bg-white hover:text-ink"
      : "border-line-strong bg-white text-ink hover:bg-ink hover:text-white hover:border-ink"
  }`;

  return (
    <div className={className}>
      <div
        ref={rad}
        role="region"
        aria-label={etikett}
        tabIndex={0}
        className="flex gap-4 lg:gap-5 overflow-x-auto snap-x snap-mandatory scroll-px-4 sm:scroll-px-6 lg:scroll-px-0 px-4 sm:px-6 lg:px-0 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>
      <div className="hidden lg:flex gap-2 mt-6">
        <button type="button" className={knapp} onClick={() => bladdra(-1)} aria-label="Föregående">
          <ArrowLeft size={19} aria-hidden="true" />
        </button>
        <button type="button" className={knapp} onClick={() => bladdra(1)} aria-label="Nästa">
          <ArrowRight size={19} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
