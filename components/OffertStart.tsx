"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

/*
  Offertstarten i startsidans hero (dec 2026).

  Första frågan ur offertflödet som fyra glasrutor direkt på herobilden.
  "Byta tak" är förvalt eftersom det är det vanligaste ärendet. Knappen
  leder till /offert, där resten av flödet ligger på en egen sida utan
  annat som drar i uppmärksamheten. Valet följer med i adressen, så att
  flödet börjar på steg två.

  fran=startsida gör att leaden behåller formId home_hero, så att källan
  i Sheets och GA4 är densamma som när hela flödet låg i heron.

  Undersidor (fas A, dec 2026): tjänste- och områdessidor har samma start
  i sin hero, med ett förvalt ärende per sida. fran=tjanst ger formId
  tjanst_hero och fran=omrade ger omrade_hero, samma som formulären som
  låg i deras hero tidigare (lib/lead-source.ts). sida bär sidans adress,
  så att leaden visar vilken tjänst eller ort den kom från.
*/

type Arende = "byta" | "lagga-om" | "lackage" | "annat";

/** Var starten ligger. Styr formId och källa när flödet skickas på /offert. */
export type OffertStartFran = "startsida" | "tjanst" | "omrade";

const FORM_ID: Record<OffertStartFran, string> = {
  startsida: "home_hero",
  tjanst: "tjanst_hero",
  omrade: "omrade_hero",
};

const ARENDEN: { value: Arende; label: string; sub: string }[] = [
  { value: "byta", label: "Byta tak", sub: "Nytt tak med nya pannor" },
  { value: "lagga-om", label: "Lägga om tak", sub: "Nytt underlag, befintliga pannor" },
  { value: "lackage", label: "Läckage eller skada", sub: "Något behöver åtgärdas" },
  { value: "annat", label: "Annat takarbete", sub: "Plåt, kupor, hängrännor" },
];

type GtagFn = (event: string, name: string, params: object) => void;

export default function OffertStart({
  fran = "startsida",
  sida,
  forval = "byta",
}: {
  fran?: OffertStartFran;
  /** Sidans adress, t.ex. /tjanster/betongtak. Bara för tjanst och omrade. */
  sida?: string;
  /** Det ärende som är förvalt. Byta tak om inget annat passar sidan bättre. */
  forval?: Arende;
} = {}) {
  const [markerat, setMarkerat] = useState<Arende>(forval);
  const formId = FORM_ID[fran];
  const href = `/offert?arende=${markerat}&fran=${fran}${
    sida && fran !== "startsida" ? `&sida=${encodeURIComponent(sida)}` : ""
  }`;

  // Samma händelse som flödet skickar när ärendet väljs.
  function sparaVal() {
    if (typeof window === "undefined" || !("gtag" in window)) return;
    (window as unknown as { gtag: GtagFn }).gtag("event", "lp_answer", {
      event_category: "engagement",
      event_label: fran === "startsida" ? "startsida" : (sida ?? fran),
      form_id: formId,
      question: "arende",
      answer: markerat,
    });
  }

  return (
    <div className="lg:max-w-[800px]">
      <p id="offertstart-fraga" className="type-label text-white/85 mb-3">
        Vad behöver du hjälp med?
      </p>
      <div role="group" aria-labelledby="offertstart-fraga" className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
        {ARENDEN.map((a) => {
          const aktiv = markerat === a.value;
          return (
            <button
              key={a.value}
              type="button"
              aria-pressed={aktiv}
              onClick={() => setMarkerat(a.value)}
              className={`relative flex flex-col justify-start rounded-card border px-4 py-3.5 sm:py-4 text-left transition-[border-color,background-color,color,box-shadow,transform] duration-200 ease-sands active:scale-[0.98] ${
                aktiv
                  ? "border-white bg-white text-navy shadow-float"
                  : "border-white/15 bg-white/10 text-white backdrop-blur-md hover:border-white/40 hover:bg-white/15"
              }`}
            >
              {/* Bocken visar vilket val som gäller, även utan färg. */}
              <span
                aria-hidden="true"
                className={`absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full transition-[background-color,border-color] duration-200 ${
                  aktiv ? "bg-action text-white" : "border border-white/35 text-transparent"
                }`}
              >
                <Check size={12} strokeWidth={3.5} />
              </span>
              <span className="block pr-6 font-bold text-[15px] leading-5">{a.label}</span>
              <span className={`hidden sm:block text-[13px] leading-[18px] mt-1.5 ${aktiv ? "text-muted" : "text-white/70"}`}>
                {a.sub}
              </span>
            </button>
          );
        })}
      </div>
      <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row sm:items-center gap-x-6 gap-y-3">
        <ButtonLink
          href={href}
          size="lg"
          onClick={sparaVal}
          className="w-full sm:w-auto"
        >
          Få kostnadsfri offert
        </ButtonLink>
        <p className="type-body-sm text-white/75 text-center sm:text-left">Tar en minut · svar inom 24 h</p>
      </div>
    </div>
  );
}
