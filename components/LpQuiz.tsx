"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  Calculator,
  Check,
  CheckCircle,
  ChevronRight,
  ClipboardCheck,
  Droplets,
  Hammer,
  Home,
  RefreshCw,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import LeadForm from "@/components/LeadForm";
import type { MaterialKey } from "@/lib/material";

/*
  Frågeflödet på annonslandningssidan /lp. Tre knapptryck, sedan
  kontaktuppgifter. Inget riktpris (beslut 20 okt 2026): ett prisspann
  besvarar frågan som offerten ska besvara och tar bort skälet att skicka
  in. Svaren följer med leaden, så Sands vet vad det gäller.

  - Varianten i URL:en kan förvälja första svaret (/lp/takbyte börjar på
    steg 2), så den som sökt något specifikt slipper ett steg.
  - Läckage och annat takarbete går direkt till kontakt med fritext.
  - Byte och omläggning har ett fjärde steg (beslut 2 nov 2026, Samuel):
    kostnadsfri takkontroll eller endast prisförslag. Valet följer med
    leaden och styr texten i formulärsteget.
  - Steget meddelas till den fasta knappen via "lp:steg", så att den kan
    säga "Fortsätt där du var".

  Samma flöde ligger i startsidans hero (beslut 1 nov 2026), med egen
  formId och källa så att leads och spårning går att skilja åt.

  Knappen säger "Få kostnadsfri offert" (beslut 1 nov 2026), eller "Få
  prisförslag" när besökaren valt endast prisförslag.
*/

export type Arende = "byta" | "lagga-om" | "lackage" | "annat";

/** Betyg och ett ordagrant kundcitat, hämtat ur lib/testimonials på servern. */
export type Fortroende = {
  betyg: string;
  antal: number;
  citat: { text: string; namn: string; ort?: string };
};

const ARENDEN: { value: Arende; label: string; sub: string; icon: typeof Home }[] = [
  { value: "byta", label: "Byta tak", sub: "Nytt tak med nya pannor", icon: Home },
  { value: "lagga-om", label: "Lägga om tak", sub: "Nytt underlag, befintliga pannor", icon: RefreshCw },
  { value: "lackage", label: "Läckage eller skada", sub: "Något behöver åtgärdas", icon: Droplets },
  { value: "annat", label: "Annat takarbete", sub: "Plåt, kupor, hängrännor", icon: Hammer },
];

const TAKTYPER: { value: MaterialKey | "eternit" | "vet-ej"; label: string }[] = [
  { value: "betong", label: "Betongpannor" },
  { value: "tegel", label: "Tegelpannor" },
  { value: "plat", label: "Plåt" },
  { value: "papp", label: "Papp" },
  { value: "eternit", label: "Eternit" },
  { value: "vet-ej", label: "Vet ej" },
];

// Boyta till takyta: boytan plus 20 %, samma antagande som kalkylatorn.
const STORLEKAR = [
  { value: "90", label: "Under 100 m²", boyta: 90 },
  { value: "125", label: "100–150 m²", boyta: 125 },
  { value: "175", label: "150–200 m²", boyta: 175 },
  { value: "225", label: "Över 200 m²", boyta: 225 },
];

export type Upplagg = "takkontroll" | "prisforslag";

const UPPLAGG: { value: Upplagg; label: string; sub: string; icon: typeof Home }[] = [
  {
    value: "takkontroll",
    label: "Kostnadsfri takkontroll",
    sub: "Vi tittar på taket på plats och ger ett fast pris",
    icon: ClipboardCheck,
  },
  { value: "prisforslag", label: "Endast prisförslag", sub: "Få ditt prisförslag utan hembesök", icon: Calculator },
];

// Det offerten innehåller, samma punkter som "Det här ingår" hade på sidan.
const I_OFFERTEN = [
  "Kostnadsfri takkontroll på plats",
  "Fast pris för hela jobbet, ROT-avdraget inräknat",
  "Rivning, material, ställning och bortforsling",
];

type GtagFn = (event: string, name: string, params: object) => void;

/** Var flödet ligger. Styr formId, källan i spårningen och meddelandet. */
export type Plats = "lp" | "startsida" | "offert" | "tjanst" | "taklaggning" | "omrade";

// scrollMt: startsidan har en fast meny på 64/80 px som kortet annars
// hamnar under när det flyttas upp. /lp saknar meny.
const PLATSER: Record<Plats, { formId: string; etikett: string; fran: string; scrollMt: string }> = {
  lp: { formId: "lp_hero", etikett: "landningssida", fran: "Från landningssidan", scrollMt: "scroll-mt-3 lg:scroll-mt-8" },
  startsida: {
    formId: "home_hero",
    etikett: "startsida",
    fran: "Från startsidan",
    scrollMt: "scroll-mt-[76px] lg:scroll-mt-[92px]",
  },
  // Den som kommer direkt till /offert (menyn, annonser, länkar). Samma
  // formId som sidans tidigare formulär, så källan i Sheets och GA4 håller.
  offert: {
    formId: "offert",
    etikett: "offertsida",
    fran: "Från offertsidan",
    scrollMt: "scroll-mt-[76px] lg:scroll-mt-[92px]",
  },
  // Offertstarten i heron på tjänste- och områdessidor (fas A, dec 2026).
  // Samma formId som formulären som låg i deras hero tidigare.
  tjanst: {
    formId: "tjanst_hero",
    etikett: "tjanstesida",
    fran: "Från tjänstesidan",
    scrollMt: "scroll-mt-[76px] lg:scroll-mt-[92px]",
  },
  // /tjanster/taklaggning hade ett eget formId i heron (taklaggning_hero)
  // och behåller det, så att sidan går att skilja ut i GA4 som förut.
  taklaggning: {
    formId: "taklaggning_hero",
    etikett: "tjanstesida",
    fran: "Från tjänstesidan",
    scrollMt: "scroll-mt-[76px] lg:scroll-mt-[92px]",
  },
  omrade: {
    formId: "omrade_hero",
    etikett: "omradessida",
    fran: "Från områdessidan",
    scrollMt: "scroll-mt-[76px] lg:scroll-mt-[92px]",
  },
};

export default function LpQuiz({
  sokord,
  forval,
  fortroende,
  plats = "lp",
  sida,
  tema = "ljus",
}: {
  sokord?: string;
  forval?: Arende;
  fortroende?: Fortroende;
  plats?: Plats;
  /** Sidan där offertstarten låg, t.ex. /omraden/bromma. Följer med i meddelandet. */
  sida?: string;
  /** "mork": glasrutor direkt på en mörk yta (/offert och /lp). "ljus": vitt kort. */
  tema?: "ljus" | "mork";
}) {
  const { formId, etikett, scrollMt } = PLATSER[plats];
  const fran = sida ? `${PLATSER[plats].fran} ${sida}` : PLATSER[plats].fran;
  const [arende, setArende] = useState<Arende | undefined>(forval);
  const [taktyp, setTaktyp] = useState<string>();
  const [storlek, setStorlek] = useState<string>();
  const [upplagg, setUpplagg] = useState<Upplagg>();
  const [steg, setSteg] = useState(forval ? 2 : 1);
  // Landningssidans första fråga: ett val är markerat från början och
  // knappen går vidare, som i startsidans hero (Erik, 5 dec 2026).
  const [markerat, setMarkerat] = useState<Arende>(forval ?? "byta");
  const mork = tema === "mork";
  // Landningssidan: flödet står i samma hero som startsidans offertstart
  // och ska rymmas i första skärmen på en mobil, så rubriker, fält och
  // rutor är tätare och första frågan ser ut som på startsidan.
  const tat = mork && plats === "lp";
  const ref = useRef<HTMLDivElement>(null);
  const rubrikRef = useRef<HTMLParagraphElement>(null);
  const visad = useRef(false);
  // Sökordet som annonsen skickade med (?kw=), följer med leaden och i
  // spårningen så att Sands och vi ser vilket sökord leaden kom från.
  // Läses bara i webbläsaren och renderas aldrig, så servern och klienten
  // ger samma HTML.
  const [annonsSokord] = useState<string | null>(() =>
    typeof window === "undefined" ? null : new URLSearchParams(window.location.search).get("kw")
  );

  const offertSpar = arende === "byta" || arende === "lagga-om";
  // Innan ärendet är valt visas den längre vägen, annars hoppar raden från
  // två till fem steg efter första svaret.
  const antalSteg = offertSpar || !arende ? 5 : 2;
  const kontaktSteg = offertSpar ? 5 : 2;
  const baraPris = offertSpar && upplagg === "prisforslag";
  // Adressfältet visas bara för den som valt takkontroll på plats.
  const medAdress = offertSpar && upplagg === "takkontroll";

  function ga(namn: string, params: object = {}) {
    if (typeof window === "undefined" || !("gtag" in window)) return;
    (window as unknown as { gtag: GtagFn }).gtag("event", namn, {
      event_category: "engagement",
      event_label: etikett,
      form_id: formId,
      sokord,
      ...params,
    });
  }

  // Den fasta knappen behöver veta om flödet påbörjats.
  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent("lp:steg", {
        detail: { steg, antal: antalSteg, paborjad: steg > 1 || Boolean(arende && !forval) },
      })
    );
  }, [steg, antalSteg, arende, forval]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || visad.current) return;
        visad.current = true;
        ga("lp_view", { forval: forval ?? "inget" });
        obs.disconnect();
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
    // ga läser bara props som inte ändras under sidans livstid.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // tillFormular: formulärsteget är högre än frågorna, och på mobil hamnade
  // fälten och knappen under vikningen medan heron låg kvar ovanför kortet.
  // Ingen av de första sju som nådde formuläret tryckte i ett fält (22 okt
  // 2026). Därför flyttas kortet alltid upp när formuläret visas.
  function till(nasta: number, params: object = {}, tillFormular = false) {
    setSteg(nasta);
    ga(`lp_step_${nasta}`, params);
    requestAnimationFrame(() => {
      const el = ref.current;
      if (!el) return;
      // Under en fast meny räknas kortet som utanför bild.
      const meny = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
      if (el.getBoundingClientRect().top < meny || tillFormular) el.scrollIntoView({ behavior: "smooth", block: "start" });
      rubrikRef.current?.focus({ preventScroll: true });
    });
  }

  // Envalsfrågor går vidare av sig själva efter en kort markering.
  function valjArende(a: Arende) {
    setArende(a);
    ga("lp_answer", { question: "arende", answer: a });
    const direktKontakt = a === "lackage" || a === "annat";
    setTimeout(() => till(2, { arende: a }, direktKontakt), 170);
  }
  // Landningssidan: knappen under första frågan går vidare med det
  // markerade valet. Samma händelser som när valet självt gick vidare.
  function fortsattMedMarkerat() {
    setArende(markerat);
    ga("lp_answer", { question: "arende", answer: markerat });
    till(2, { arende: markerat }, markerat === "lackage" || markerat === "annat");
  }
  function valjTaktyp(t: string) {
    setTaktyp(t);
    ga("lp_answer", { question: "taktyp", answer: t });
    setTimeout(() => till(3), 170);
  }
  function valjStorlek(s: string) {
    setStorlek(s);
    ga("lp_answer", { question: "storlek", answer: s });
    setTimeout(() => till(4), 170);
  }
  function valjUpplagg(u: Upplagg) {
    setUpplagg(u);
    ga("lp_answer", { question: "upplagg", answer: u });
    setTimeout(() => {
      till(5, {}, true);
      ga("lp_form_view", { arende, taktyp, storlek, upplagg: u });
    }, 170);
  }

  const storlekLabel = STORLEKAR.find((s) => s.value === storlek)?.label;
  const boyta = STORLEKAR.find((s) => s.value === storlek)?.boyta;
  const kvm = boyta ? Math.round((boyta * 1.2) / 5) * 5 : undefined;

  const arendeLabel = ARENDEN.find((a) => a.value === arende)?.label ?? "";
  const taktypLabel = TAKTYPER.find((t) => t.value === taktyp)?.label ?? "";
  const upplaggLabel = UPPLAGG.find((u) => u.value === upplagg)?.label ?? "";

  const meddelande = [
    `${fran}: ${arendeLabel.toLowerCase()}`,
    offertSpar && upplaggLabel ? `önskar: ${upplaggLabel.toLowerCase()}` : "",
    taktyp ? `tak idag: ${taktypLabel.toLowerCase()}` : "",
    storlekLabel ? `boyta ${storlekLabel.toLowerCase()}` : "",
    sokord ? `sökord: ${sokord}` : "",
    annonsSokord ? `annonssökord: ${annonsSokord}` : "",
  ]
    .filter(Boolean)
    .join(", ");

  const tillbaka = () => {
    ga("lp_back", { step: steg });
    if (steg === kontaktSteg && !offertSpar) return till(1);
    till(Math.max(1, steg - 1));
  };

  const ruta = (aktiv: boolean) =>
    `group w-full flex items-center gap-3 rounded-option border px-4 py-3.5 text-left transition-[border-color,background-color,box-shadow,transform] duration-150 active:scale-[0.99] ${
      aktiv
        ? "border-action bg-brand-soft ring-1 ring-action"
        : "border-line-strong bg-white hover:border-control hover:shadow-raised"
    }`;

  const chip = (aktiv: boolean) =>
    `rounded-option border px-3 py-3.5 text-[15px] font-bold transition-[border-color,background-color,box-shadow,transform] duration-150 active:scale-[0.98] ${
      aktiv
        ? "border-action bg-brand-soft ring-1 ring-action"
        : "border-line-strong bg-white hover:border-control hover:shadow-raised"
    }`;

  // Mörkt tema: ett val som en glasruta. Det valda blir vitt med blå bock.
  const val = (nyckel: string, aktiv: boolean, label: string, sub: string | undefined, onClick: () => void) => (
    <button
      key={nyckel}
      type="button"
      aria-pressed={aktiv}
      onClick={onClick}
      className={`group relative flex w-full items-center gap-3 sm:gap-4 rounded-card border px-4 sm:px-5 text-left transition-[border-color,background-color,color,box-shadow,transform] duration-200 ease-sands active:scale-[0.98] ${
        sub ? "py-4 lg:py-5" : "py-4 min-h-[60px] lg:min-h-[68px]"
      } ${
        aktiv
          ? "border-white bg-white text-navy shadow-float"
          : "glasruta border-white/15 bg-white/10 text-white backdrop-blur-md hover:border-white/45 hover:bg-white/[0.16] hover:-translate-y-0.5"
      }`}
    >
      <span className="flex-1 min-w-0">
        <span className="block font-bold text-[16px] lg:text-[17px] leading-6">{label}</span>
        {sub && (
          <span className={`block text-[14px] leading-5 mt-0.5 ${aktiv ? "text-muted" : "text-white/70"}`}>{sub}</span>
        )}
      </span>
      <span
        aria-hidden="true"
        className={`${sub ? "flex" : "hidden sm:flex"} h-6 w-6 shrink-0 items-center justify-center rounded-full transition-[background-color,border-color,color] duration-200 ${
          aktiv
            ? "bg-action text-white"
            : "border border-white/35 text-transparent group-hover:border-white/70 group-hover:text-white/70"
        }`}
      >
        <Check size={13} strokeWidth={3.5} />
      </span>
    </button>
  );

  const rubrik = tat
    ? "text-[23px] leading-[1.15] lg:text-[34px] font-extrabold tracking-[-0.03em] text-white outline-none"
    : mork
      ? "text-[28px] leading-[1.1] lg:text-[40px] font-extrabold tracking-[-0.03em] text-white outline-none"
      : "type-h3 text-ink outline-none";
  const underrubrik = tat
    ? "text-[15px] leading-[22px] text-white/75 mt-1.5 mb-4"
    : mork
      ? "type-body text-white/75 mt-2 mb-5 lg:mb-6"
      : "type-body-sm text-muted mt-1.5 mb-4";
  // Rubrik utan underrad: avståndet ner till valen.
  const rubrikLuft = tat ? "mb-4" : "mb-5 lg:mb-6";
  const somKort = !mork;

  return (
    <div ref={ref} className={scrollMt}>
      {mork && !(tat && steg === 1) && (
        <div className={tat ? `mb-3 lg:mb-6 ${steg === kontaktSteg ? "lg:max-w-[540px]" : ""}` : "mb-6 lg:mb-8"}>
          <div className={`flex items-center justify-between gap-4 ${tat ? "min-h-9 mb-1.5" : "mb-3"}`}>
            <p className="type-eyebrow text-white/70">
              Steg {steg} av {antalSteg}
            </p>
            {steg > 1 && (
              <button
                type="button"
                onClick={tillbaka}
                className="inline-flex items-center gap-1.5 min-h-9 text-[14px] font-semibold text-white/80 hover:text-white"
              >
                <ArrowLeft size={14} /> Tillbaka
              </button>
            )}
          </div>
          <div className="flex gap-1.5" aria-hidden="true">
            {Array.from({ length: antalSteg }).map((_, i) => (
              <span key={i} className="relative h-1 flex-1 overflow-hidden rounded-full bg-white/15">
                <span
                  className={`absolute inset-0 origin-left rounded-full bg-sand transition-transform duration-500 ease-sands ${
                    i + 1 <= steg ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </span>
            ))}
          </div>
        </div>
      )}

      <div
        // key: varje steg tonar in när det byts.
        key={mork ? steg : undefined}
        className={
          somKort
            ? "rounded-panel bg-white shadow-overlay ring-1 ring-black/5 p-5 sm:p-7"
            : "animate-[fadeIn_0.35s_ease-out]"
        }
      >
      {/* Progress och tillbaka */}
      {!mork && (
      <div className="flex items-center gap-3 mb-3">
        <div className="flex flex-1 gap-1.5" aria-hidden="true">
          {Array.from({ length: antalSteg }).map((_, i) => (
            <span
              key={i}
              className="h-1.5 flex-1 rounded-full transition-colors duration-300"
              style={{
                backgroundColor:
                  i + 1 < steg ? "var(--color-blue-600)" : i + 1 === steg ? "var(--color-blue-300)" : "var(--color-line)",
              }}
            />
          ))}
        </div>
        {steg > 1 && (
          <button
            type="button"
            onClick={tillbaka}
            className="shrink-0 inline-flex items-center gap-1 text-[13px] font-semibold text-muted hover:text-action"
          >
            <ArrowLeft size={13} /> Tillbaka
          </button>
        )}
      </div>
      )}

      {steg === 1 && mork && !tat && (
        <>
          <p ref={rubrikRef} tabIndex={-1} className={rubrik}>
            Vad behöver du hjälp med?
          </p>
          <p className={underrubrik}>Tre snabba frågor, sedan får du en kostnadsfri offert.</p>
          <div className="grid sm:grid-cols-2 gap-2.5 lg:gap-3">
            {ARENDEN.map((a) => val(a.value, arende === a.value, a.label, a.sub, () => valjArende(a.value)))}
          </div>
        </>
      )}

      {/* Landningssidan: första frågan ser ut som offertstarten i
          startsidans hero. Byta tak och Lägga om tak tar störst plats,
          Byta tak är förvalt och knappen går vidare, här på samma sida. */}
      {steg === 1 && tat && (
        <>
          <p ref={rubrikRef} tabIndex={-1} className="type-label text-white/85 mb-3 outline-none">
            Vad behöver du hjälp med?
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-[1.35fr_1.35fr_1fr_1fr] gap-2 sm:gap-3">
            {ARENDEN.map((a) => {
              const aktiv = markerat === a.value;
              const stor = a.value === "byta" || a.value === "lagga-om";
              return (
                <button
                  key={a.value}
                  type="button"
                  aria-pressed={aktiv}
                  onClick={() => setMarkerat(a.value)}
                  className={`relative flex flex-col text-left border transition-[border-color,background-color,color,box-shadow,transform] duration-200 ease-sands active:scale-[0.98] ${
                    stor
                      ? "justify-start rounded-card px-4 pt-4 pb-4 min-h-[96px] sm:min-h-0 sm:py-4"
                      : "justify-center rounded-option sm:rounded-card pl-3 pr-7 h-12 sm:h-auto sm:pl-4 sm:pr-9"
                  } ${
                    aktiv
                      ? "border-white bg-white text-navy shadow-float"
                      : stor
                        ? "glasruta border-white/20 bg-white/[0.13] text-white backdrop-blur-md hover:border-white/45 hover:bg-white/[0.18]"
                        : "glasruta border-white/12 bg-white/[0.06] text-white/90 backdrop-blur-md hover:border-white/35 hover:bg-white/[0.12]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute flex items-center justify-center rounded-full transition-[background-color,border-color] duration-200 ${
                      stor ? "right-3 top-3 h-6 w-6 sm:h-5 sm:w-5" : "right-2 top-1/2 -translate-y-1/2 h-4 w-4 sm:right-3 sm:h-5 sm:w-5"
                    } ${aktiv ? "bg-action text-white" : "border border-white/35 text-transparent"}`}
                  >
                    <Check size={stor ? 13 : 10} strokeWidth={3.5} />
                  </span>
                  <span
                    className={`block font-bold ${
                      stor ? "pr-8 whitespace-nowrap text-[17px] leading-6 sm:pr-7" : "whitespace-nowrap text-[13px] leading-4 sm:whitespace-normal sm:text-[14px] sm:leading-5"
                    }`}
                  >
                    {a.label}
                  </span>
                  {stor && (
                    <span className={`block text-[13px] leading-[18px] mt-1.5 ${aktiv ? "text-muted" : "text-white/70"}`}>
                      {a.sub}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row sm:items-center gap-x-6 gap-y-3">
            <Button type="button" size="lg" pil onClick={fortsattMedMarkerat} className="w-full sm:w-auto">
              Få kostnadsfri offert
            </Button>
            <p className="type-body-sm text-white/75 text-center sm:text-left">Tar en minut · svar inom 72 h</p>
          </div>
        </>
      )}

      {steg === 1 && !mork && (
        <>
          <p
            ref={rubrikRef}
            tabIndex={-1}
            className="type-h3 text-ink outline-none"
          >
            Vad behöver du hjälp med?
          </p>
          <p className="type-body-sm text-muted mt-1.5 mb-4">Tre snabba frågor, sedan får du en kostnadsfri offert.</p>
          <div className="space-y-2.5">
            {ARENDEN.map((a) => {
              const Ikon = a.icon;
              const aktiv = arende === a.value;
              return (
                <button key={a.value} type="button" aria-pressed={aktiv} onClick={() => valjArende(a.value)} className={ruta(aktiv)}>
                  <span
                    className="h-10 w-10 shrink-0 rounded-field flex items-center justify-center bg-blue-100 text-action"
                  >
                    <Ikon size={19} />
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block font-bold text-[15px] text-ink">
                      {a.label}
                    </span>
                    <span className="block text-[13px] text-muted">{a.sub}</span>
                  </span>
                  <ChevronRight size={18} className="text-control group-hover:text-action" />
                </button>
              );
            })}
          </div>
        </>
      )}

      {steg === 2 && offertSpar && !mork && (
        <>
          {forval && (
            <p className="text-xs font-bold mb-1 text-action">
              {arendeLabel}
            </p>
          )}
          <p
            ref={rubrikRef}
            tabIndex={-1}
            className="type-h3 text-ink outline-none mb-4"
          >
            Vilket tak har du idag?
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            {TAKTYPER.map((t) => (
              <button
                key={t.value}
                type="button"
                aria-pressed={taktyp === t.value}
                onClick={() => valjTaktyp(t.value)}
                className={`${chip(taktyp === t.value)} text-ink`}
              >
                {t.label}
              </button>
            ))}
          </div>
          {forval && (
            <button
              type="button"
              onClick={() => till(1)}
              className="mt-4 text-[13px] font-medium text-muted underline underline-offset-2"
            >
              Gäller det något annat?
            </button>
          )}
        </>
      )}

      {steg === 3 && offertSpar && !mork && (
        <>
          <p
            ref={rubrikRef}
            tabIndex={-1}
            className="type-h3 text-ink outline-none"
          >
            Hur stort är huset?
          </p>
          <p className="type-body-sm text-muted mt-1.5 mb-4">Boytan räcker, vi räknar om till takyta.</p>
          <div className="grid grid-cols-2 gap-2.5">
            {STORLEKAR.map((s) => (
              <button
                key={s.value}
                type="button"
                aria-pressed={storlek === s.value}
                onClick={() => valjStorlek(s.value)}
                className={`${chip(storlek === s.value)} text-ink`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </>
      )}

      {steg === 4 && offertSpar && !mork && (
        <>
          <p
            ref={rubrikRef}
            tabIndex={-1}
            className="type-h3 text-ink outline-none mb-4"
          >
            Hur vill du gå vidare?
          </p>
          <div className="space-y-2.5">
            {UPPLAGG.map((u) => {
              const Ikon = u.icon;
              const aktiv = upplagg === u.value;
              return (
                <button key={u.value} type="button" aria-pressed={aktiv} onClick={() => valjUpplagg(u.value)} className={ruta(aktiv)}>
                  <span
                    className="h-10 w-10 shrink-0 rounded-field flex items-center justify-center bg-blue-100 text-action"
                  >
                    <Ikon size={19} />
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block font-bold text-[15px] text-ink">
                      {u.label}
                    </span>
                    <span className="block text-[13px] text-muted">{u.sub}</span>
                  </span>
                  <ChevronRight size={18} className="text-control group-hover:text-action" />
                </button>
              );
            })}
          </div>
        </>
      )}

      {steg === 2 && offertSpar && mork && (
        <>
          {/* Den som valde ärende i startsidans hero ser valet och kan ändra det. */}
          {forval && (
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 pl-3.5 pr-1.5 py-1 text-[13px] font-semibold text-white">
              {arendeLabel}
              <button
                type="button"
                onClick={() => till(1)}
                className="rounded-full bg-white/15 px-2.5 py-1 text-[12px] font-semibold text-white hover:bg-white/25"
              >
                Ändra
              </button>
            </p>
          )}
          <p ref={rubrikRef} tabIndex={-1} className={`${rubrik} ${rubrikLuft}`}>
            Vilket tak har du idag?
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 lg:gap-3">
            {TAKTYPER.map((x) => val(x.value, taktyp === x.value, x.label, undefined, () => valjTaktyp(x.value)))}
          </div>
        </>
      )}

      {steg === 3 && offertSpar && mork && (
        <>
          <p ref={rubrikRef} tabIndex={-1} className={rubrik}>
            Hur stort är huset?
          </p>
          <p className={underrubrik}>Boytan räcker, vi räknar om till takyta.</p>
          <div className="grid grid-cols-2 gap-2.5 lg:gap-3">
            {STORLEKAR.map((s) => val(s.value, storlek === s.value, s.label, undefined, () => valjStorlek(s.value)))}
          </div>
        </>
      )}

      {steg === 4 && offertSpar && mork && (
        <>
          <p ref={rubrikRef} tabIndex={-1} className={`${rubrik} ${rubrikLuft}`}>
            Hur vill du gå vidare?
          </p>
          <div className="grid sm:grid-cols-2 gap-2.5 lg:gap-3">
            {UPPLAGG.map((u) => val(u.value, upplagg === u.value, u.label, u.sub, () => valjUpplagg(u.value)))}
          </div>
        </>
      )}

      {steg === kontaktSteg && (
        <div className={tat ? "lg:max-w-[540px]" : undefined}>
          <p
            ref={rubrikRef}
            tabIndex={-1}
            className={rubrik}
          >
            {baraPris ? "Få ditt prisförslag" : offertSpar ? "Få din offert med fast pris" : "Vart når vi dig?"}
          </p>
          {/* 13 av 16 som nådde formuläret 19–25 okt rörde aldrig ett fält.
              Texten säger vad som händer efter knappen, så att ett
              telefonsamtal inte kommer som en överraskning. */}
          <p className={tat ? "text-sm leading-5 text-white/75 mt-1 mb-3" : mork ? "type-body text-white/75 mt-2 mb-4" : "text-sm leading-5 text-muted mt-1 mb-3"}>
            {baraPris
              ? "Vi hör av oss så snart vi har fått din förfrågan."
              : "Vi ringer upp så snart vi har fått din förfrågan och bokar en kostnadsfri takkontroll."}
          </p>

          {/* Svaren som en kort bekräftelse: förfrågan är redan halvvägs
              ifylld. Vad offerten innehåller står under knappen, så att
              fälten kommer upp direkt. */}
          {/* Med adressfältet (takkontroll) får etiketterna ge plats, så att
              knappen fortfarande syns utan scroll i 375×667. Rubriken och
              texten ovanför säger redan vad förfrågan gäller. */}
          {offertSpar && !medAdress && (
            <div className={`flex flex-wrap gap-1.5 ${mork && !tat ? "mb-6" : "mb-4"}`}>
              {[arendeLabel, taktypLabel, storlekLabel, upplaggLabel].filter(Boolean).map((t) => (
                <span
                  key={t}
                  className={
                    tat
                      ? "inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-xs font-semibold text-white"
                      : mork
                      ? "inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[13px] font-semibold text-white"
                      : "inline-flex items-center gap-1 rounded-full bg-brand-soft px-2.5 py-1 text-xs font-semibold text-ink"
                  }
                >
                  <CheckCircle size={mork ? 13 : 12} className={mork ? "text-sand" : "text-action"} />
                  {t}
                </span>
              ))}
            </div>
          )}

          <LeadForm
            variant="hero"
            formId={formId}
            fields="minimal"
            // Telefon och e-post krävs båda (beslut 27 okt 2026).
            contact="phone-and-email"
            stapla
            flat
            mork={mork}
            kompakt={!mork || tat}
            hideHeader
            // Fritext på alla vägar, inte bara läckage (beslut 19 okt 2026):
            // många leads vill skriva något själva, och svaren från flödet
            // slås ihop med texten i LeadForm.
            showMessage
            // Fritexten ligger bakom en länk under knappen. På /offert är
            // fältet öppet direkt och omdömet borta (dec 2026).
            meddelandeSomLank={!mork || tat}
            adress={medAdress}
            ovanforKnapp={
              fortroende && (!mork || tat) && (
                <div className={mork ? "rounded-option border border-white/15 bg-white/[0.07] px-4 py-2.5" : "rounded-field bg-brand-soft px-4 py-3"}>
                  <p className={`flex items-center gap-1.5 text-xs font-semibold ${mork ? "text-white" : "text-ink"}`}>
                    <span className="inline-flex gap-0.5" aria-hidden="true">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={12} className="fill-star text-star" />
                      ))}
                    </span>
                    {fortroende.betyg} av 5 · {fortroende.antal} omdömen
                  </p>
                  <p className={`text-[13px] leading-snug mt-1.5 ${mork ? "text-white/85" : "text-body"}`}>
                    &rdquo;{fortroende.citat.text}&rdquo;{" "}
                    <span className={mork ? "text-white/60" : "text-muted"}>
                      {fortroende.citat.namn}
                      {fortroende.citat.ort ? `, ${fortroende.citat.ort}` : ""}
                    </span>
                  </p>
                </div>
              )
            }
            // Den som valt endast prisförslag får sajtens vanliga knapptext,
            // så att knappen säger samma sak som rubriken.
            ctaText={baraPris ? "Få prisförslag" : "Få kostnadsfri offert"}
            extraPayload={{
              roofType: taktyp ? taktypLabel : undefined,
              area: kvm ? `${kvm} m²` : undefined,
              message: meddelande,
            }}
            onSubmitSuccess={() =>
              ga("lp_submit", {
                arende,
                taktyp: taktyp ?? "ej angiven",
                storlek: storlek ?? "ej angiven",
                upplagg: upplagg ?? "ej angiven",
                annonssokord: annonsSokord ?? "saknas",
              })
            }
          />
          <p className={tat ? "text-xs text-white/60 text-center mt-3" : mork ? "type-caption text-white/60 mt-4" : "text-xs text-muted text-center mt-3"}>
            Kostnadsfritt · Utan förpliktelser · Svar inom 72 timmar
          </p>

          {/* Listan beskriver offerten efter takkontrollen, så den visas
              inte för den som valt endast prisförslag. */}
          {offertSpar && !baraPris && (
            <div className={`mt-5 pt-4 border-t ${mork ? "border-white/15" : "border-line"}`}>
              <p className={`text-xs font-bold mb-2 ${mork ? "text-white" : "text-ink"}`}>
                Det här ingår i offerten
              </p>
              <ul className="space-y-1.5">
                {I_OFFERTEN.map((t) => (
                  <li key={t} className={`flex items-start gap-2 text-[13px] ${mork ? "text-white/85" : "text-body"}`}>
                    <CheckCircle size={15} className={`shrink-0 mt-0.5 ${mork ? "text-sand" : "text-action"}`} />
                    {t}
                  </li>
                ))}
              </ul>
              {taktyp === "eternit" && (
                <p className={`text-xs leading-relaxed mt-3 ${mork ? "text-white/70" : "text-muted"}`}>
                  Eternit saneras innan det nya taket läggs. Du får ett fast pris
                  för båda delarna efter takkontrollen.
                </p>
              )}
            </div>
          )}
        </div>
      )}
      </div>
    </div>
  );
}
