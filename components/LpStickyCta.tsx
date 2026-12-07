"use client";

import { useEffect, useState } from "react";
import { ArrowUp, Star } from "lucide-react";

/*
  Fast knapp längst ner på mobil för annonslandningssidan. Visas när
  frågeflödet i heron skrollat ur bild och leder alltid tillbaka dit. Har
  besökaren redan börjat svara säger den var de var, så att ingen tror att
  de måste börja om.
*/
export default function LpStickyCta({ betyg, antal }: { betyg: string; antal: number }) {
  const [forbi, setForbi] = useState(false);
  const [lage, setLage] = useState<{ steg: number; antal: number; paborjad: boolean }>();

  useEffect(() => {
    const quiz = document.getElementById("formular");
    if (!quiz) return;
    const obs = new IntersectionObserver(([e]) => setForbi(!e.isIntersecting));
    obs.observe(quiz);
    const lyssna = (e: Event) => setLage((e as CustomEvent).detail);
    window.addEventListener("lp:steg", lyssna);
    return () => {
      obs.disconnect();
      window.removeEventListener("lp:steg", lyssna);
    };
  }, []);

  const text = lage?.paborjad
    ? `Fortsätt där du var, steg ${lage.steg} av ${lage.antal}`
    : "Få kostnadsfri offert";

  return (
    <div
      className={`pa-morkt fixed bottom-0 inset-x-0 z-40 md:hidden px-4 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-navy-deep/95 backdrop-blur-md border-t border-white/15 shadow-[0_-10px_30px_rgba(6,18,42,0.35)] transition-transform duration-300 ease-sands ${
        forbi ? "translate-y-0" : "translate-y-full"
      }`}
      aria-hidden={!forbi}
    >
      <p className="flex items-center justify-center gap-1.5 text-[11px] text-white/70 mb-2">
        <Star size={11} className="fill-star text-star" />
        <span>
          <span className="font-bold text-white">{betyg}</span> av 5 i {antal} omdömen
        </span>
      </p>
      <a
        href="#formular"
        tabIndex={forbi ? 0 : -1}
        className="knapp-primar w-full h-12 pl-7 pr-1.5 inline-flex items-center justify-between gap-3 rounded-full bg-action text-[15px] font-bold text-white shadow-action active:scale-[0.99] transition-transform"
      >
        {text}
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-action" aria-hidden="true">
          <ArrowUp size={16} />
        </span>
      </a>
    </div>
  );
}
