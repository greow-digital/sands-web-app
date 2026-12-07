"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Check, ChevronDown, RotateCcw } from "lucide-react";
import LeadForm from "@/components/LeadForm";
import RoofSvg from "@/components/RoofSvg";
import { Button } from "@/components/ui/Button";
import { Bock, Stjarnor } from "@/components/Byggblock";
import {
  ALDER,
  DETALJER,
  TAKFORM,
  TAKMATERIAL,
  TECKEN,
  TIDSPLAN,
  insikter,
  lageISpannet,
  riktpris,
  sammanfattning,
  skick,
  type Svar,
  type Val,
} from "@/lib/takkoll";
import type { MaterialKey } from "@/lib/material";
import { AVG_RATING, TOTAL_REVIEWS } from "@/lib/testimonials";

/*
  Offertflödet: priskalkylatorn och taktestet i ett (beslut 19 okt 2026).
  /priser och /taktest är två ingångar till samma flöde. Ingången styr
  bara introtexten och vilket formId leaden får, så att kanalen i arket och
  i GA4 fortfarande skiljer priskalkylator från taktest.

  Ordningen bygger commitment innan något efterfrågas: knappval, sedan pris
  (och skick via taktestet), sist offerten. /priser har fyra steg och
  /taktest sex, se STEG_FOR. Frågan om när kunden vill byta ligger i
  offertdelen i stället för som ett sjunde steg: den kvalificerar leaden
  utan att förlänga vägen till priset. Priset gömmer sig inte bakom formuläret,
  det är formuläret som erbjuder det priset inte kan ge: ett fast pris.

  Sedan dec 2026 slutar flödet i två steg: prisskärmen med två knappar
  ("Boka kostnadsfri takkontroll" och "Endast prisförslag") och därefter
  kontaktsteget. Flödets egen knapptext från 19 okt 2026 är därmed borta,
  flödet följer de vanliga CTA-reglerna i CLAUDE.md.
*/

type Ingang = "priser" | "taktest";

const STEG = [
  { id: "material", fraga: "Vilket tak vill du räkna på?" },
  { id: "yta", fraga: "Hur stort är taket?" },
  { id: "takform", fraga: "Vilken takform har huset?" },
  { id: "detaljer", fraga: "Finns något av det här på taket?" },
  { id: "alder", fraga: "Hur gammalt är taket?" },
  { id: "tecken", fraga: "Ser du något av det här?" },
] as const;

type StegId = (typeof STEG)[number]["id"];

// Ålder och synliga skador finns till för skicksbedömningen, som bara
// visas via taktestet. På /priser hoppas de över, så vägen till priset är
// fyra steg i stället för sex.
const STEG_FOR: Record<Ingang, readonly (typeof STEG)[number][]> = {
  taktest: STEG,
  priser: STEG.filter((s) => s.id !== "alder" && s.id !== "tecken"),
};

const INGAR = [
  "Rivning och bortforsling av gammalt tak",
  "Ny underlagspapp, ströläkt och bärläkt",
  "Nytt takmaterial",
  "Nya hängrännor och stuprör",
  "Ställning, container och transport",
];

const INTRO: Record<Ingang, string> = {
  priser:
    "Fyra snabba knappval, under en minut. Du får ditt riktpris direkt på skärmen.",
  taktest:
    "Sex snabba knappval, under en minut. Du får en bedömning av takets skick och vad ett takbyte skulle kosta.",
};

const FORM_ID: Record<Ingang, string> = {
  priser: "calc_bridge",
  taktest: "taktest",
};

type Onskan = "takkontroll" | "pris";

// Kontaktstegets texter per val på prisskärmen. Knapptexterna är sajtens
// två kanoniska (CLAUDE.md): takkontroll i sidan, prisförslag på submit.
const KONTAKT: Record<Onskan, { rubrik: string; text: string; knapp: string; onskar: string }> = {
  takkontroll: {
    rubrik: "Vart ska vi höra av oss?",
    text: "Vi hör av oss inom 24 timmar och bokar en takkontroll som passar dig.",
    knapp: "Boka kostnadsfri takkontroll",
    onskar: "Önskar: kostnadsfri takkontroll.",
  },
  pris: {
    rubrik: "Vart ska vi skicka prisförslaget?",
    text: "Vi räknar på dina svar och hör av oss inom 24 timmar.",
    knapp: "Få prisförslag",
    onskar: "Önskar: endast prisförslag.",
  },
};

type GtagFn = (event: string, name: string, params: object) => void;

const kr = (n: number) => Math.round(n).toLocaleString("sv-SE") + " kr";

// Glasrutor på mörk yta, som offertstarten och frågeflödet på /offert.
// Det valda blir vitt med blå bock.
const knappCls = (aktiv: boolean) =>
  `relative flex items-center justify-center gap-2 rounded-card border px-3 py-4 text-center transition-[border-color,background-color,color,box-shadow,transform] duration-200 ease-sands active:scale-[0.98] ${
    aktiv
      ? "border-white bg-white text-navy shadow-float"
      : "glasruta border-white/25 bg-white/[0.12] text-white hover:border-white/50 hover:bg-white/[0.18]"
  }`;

function Valbock({ aktiv }: { aktiv: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute right-2.5 top-2.5 flex h-5 w-5 items-center justify-center rounded-full transition-[background-color,border-color] duration-200 ${
        aktiv ? "bg-action text-white" : "border border-white/35 text-transparent"
      }`}
    >
      <Check size={12} strokeWidth={3.5} />
    </span>
  );
}

/** Knappval i rutnät. valda är de värden som är markerade. */
function ValLista({
  lista,
  valda,
  onVal,
}: {
  lista: Val[];
  valda: (string | undefined)[];
  onVal: (v: string) => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
      {lista.map((v) => {
        const aktiv = valda.includes(v.value);
        return (
          <button
            key={v.value}
            type="button"
            aria-pressed={aktiv}
            onClick={() => onVal(v.value)}
            className={`${knappCls(aktiv)} min-h-[60px] !justify-start pl-3.5 sm:pl-4 pr-8 sm:pr-9 text-left`}
          >
            <Valbock aktiv={aktiv} />
            <span className="text-[14px] sm:text-[15px] font-bold leading-tight">{v.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export default function Offertflode({ ingang }: { ingang: Ingang }) {
  const [steg, setSteg] = useState(0);
  const stegLista = STEG_FOR[ingang];
  const RESULTAT = stegLista.length;
  const [svar, setSvar] = useState<Svar>({ kvm: 140, detaljer: [], tecken: [] });
  const [boyta, setBoyta] = useState<number | null>(null);
  const [visaIngar, setVisaIngar] = useState(false);
  // Vad besökaren valt på prisskärmen. null = prisskärmen visas.
  const [kontakt, setKontakt] = useState<Onskan | null>(null);
  const sektionRef = useRef<HTMLElement>(null);
  const rubrikRef = useRef<HTMLHeadingElement>(null);
  const sedda = useRef(new Set<number>());
  const startad = useRef(false);

  function ga(namn: string, params: object = {}) {
    if (typeof window === "undefined" || !("gtag" in window)) return;
    (window as unknown as { gtag: GtagFn }).gtag("event", namn, {
      event_category: "engagement",
      event_label: "offertflode",
      ingang,
      ...params,
    });
  }

  /*
    Spårning. Varje steg har ett eget händelsenamn (offert_step_1 till
    offert_step_6, sedan offert_result och offert_submit), så att tappet per
    steg syns i GA4 utan anpassade dimensioner. Svaren skickas som
    parametrar (question, answer) och blir läsbara när dimensionerna är
    registrerade i GA4. ingang följer med alla händelser via ga().
    Konverteringen är oförändrad: form_submit på /tack.
  */

  // Flödet räknas som visat när minst 40 % av kortet syns, inte vid
  // sidladdning. Annars blandas de som aldrig skrollade dit in i tappet.
  useEffect(() => {
    const el = sektionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        ga("offert_view");
        ga("offert_step_1", { step: 1 });
        sedda.current.add(0);
        obs.disconnect();
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
    // ga är stabil i praktiken, den läser bara ingang.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function gaTill(nasta: number) {
    setSteg(nasta);
    if (!sedda.current.has(nasta)) {
      sedda.current.add(nasta);
      if (nasta === RESULTAT) {
        ga("offert_result", {
          material: svar.material,
          area: svar.kvm,
          skick: ingang === "taktest" ? skick(svar).key : "ej_bedomt",
          lage: Math.round(lageISpannet(svar).lage * 100),
        });
        // Samma händelse som kalkylatorn hade, så att historiken i GA4
        // hänger ihop för /priser.
        if (ingang === "priser") ga("calc_bridge_view", { material: svar.material, area: svar.kvm });
      } else {
        ga(`offert_step_${nasta + 1}`, { step: nasta + 1 });
      }
    }
    tillToppen();
  }

  function tillToppen() {
    requestAnimationFrame(() => {
      const topp = sektionRef.current?.getBoundingClientRect().top ?? 0;
      // Skrolla bara när kortets topp hamnat utanför bild. Annars hoppar
      // sidan vid varje knapptryck.
      if (topp < 0 || topp > window.innerHeight * 0.4) {
        sektionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      rubrikRef.current?.focus({ preventScroll: true });
    });
  }

  // Prisskärmens två knappar leder till kontaktsteget. Egen händelse, så
  // att steget från pris till kontakt går att följa i GA4.
  function valjKontakt(val: Onskan) {
    ga("offert_cta_click", { val });
    setKontakt(val);
    tillToppen();
  }

  // Tabellen "pris efter takyta" på /priser förinställer ytan och skickar
  // besökaren hit (components/RaknaPaYta.tsx).
  useEffect(() => {
    function onYta(e: Event) {
      const kvm = (e as CustomEvent<number>).detail;
      if (typeof kvm !== "number") return;
      setBoyta(null);
      setSvar((s) => ({ ...s, kvm }));
      sektionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    window.addEventListener("sands:takyta", onYta);
    return () => window.removeEventListener("sands:takyta", onYta);
  }, []);

  function starta() {
    if (startad.current) return;
    startad.current = true;
    ga("offert_start");
  }

  // Envalsfrågor går vidare av sig själva, efter en kort markering så att
  // valet syns.
  function valj<K extends keyof Svar>(nyckel: K, varde: Svar[K]) {
    starta();
    ga("offert_answer", { question: nyckel, answer: String(varde) });
    setSvar((s) => ({ ...s, [nyckel]: varde }));
    setTimeout(() => gaTill(steg + 1), 180);
  }

  // Flerval: "inget" utesluter de andra.
  function vaxla(nyckel: "detaljer" | "tecken", varde: string) {
    starta();
    setSvar((s) => {
      const nu = s[nyckel];
      let ny: string[];
      if (varde === "inget") ny = nu.includes("inget") ? [] : ["inget"];
      else
        ny = nu.includes(varde)
          ? nu.filter((v) => v !== varde)
          : [...nu.filter((v) => v !== "inget"), varde];
      return { ...s, [nyckel]: ny };
    });
  }

  const pris = svar.material ? riktpris(svar.material, svar.kvm) : null;
  const prisText = pris ? `${kr(pris.undre)} – ${kr(pris.ovre)}` : "";
  const lage = lageISpannet(svar);
  const niva = skick(svar);
  const forklaringar = insikter(svar);
  // Skicksbedömningen visas bara via taktestet. På /priser har besökaren
  // ofta redan bestämt sig, och "Verkar i skick" blir då ett skäl att låta
  // bli. Bedömningen följer ändå med leaden till Sands.
  const visaSkick = ingang === "taktest";
  const materialNamn =
    TAKMATERIAL.find((m) => m.key === svar.material)?.namn ?? "";

  const fortsatt = (aktiv: boolean, text = "Fortsätt") => (
    <Button
      size="lg"
      full
      pil
      disabled={!aktiv}
      onClick={() => {
        if (aktuellt === "yta")
          ga("offert_answer", { question: "kvm", answer: String(svar.kvm), boyta: boyta !== null });
        if (aktuellt === "detaljer") ga("offert_answer", { question: "detaljer", answer: svar.detaljer.join(",") });
        if (aktuellt === "tecken") ga("offert_answer", { question: "tecken", answer: svar.tecken.join(",") });
        gaTill(steg + 1);
      }}
      className="mt-6 justify-between pl-8 pr-2"
    >
      {text}
    </Button>
  );

  const pagaende = steg < RESULTAT;
  const aktuellt: StegId | undefined = stegLista[steg]?.id;

  /*
    Mörkt uttryck sedan dec 2026: flödet är en glasruta som ligger på
    sidans marinblå hero, med sandfärgad förloppslinje och svaren som
    glasrutor. Sidan sätter den mörka ytan runt omkring.
  */
  return (
    <section ref={sektionRef} id="offertflode" className="pa-morkt scroll-mt-20 lg:scroll-mt-24 text-white">
      <div className="rounded-panel border border-white/15 bg-navy-deep/55 backdrop-blur-xl overflow-hidden">
        {pagaende && (
          <div className="p-5 sm:p-7 lg:p-9">
            {/* Förloppet: klara steg fyllda, pågående tonat. Ingen räknare
                ("Fråga 1 av 7"): en siffra framhäver bara hur många frågor
                som är kvar. */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex flex-1 items-center gap-1.5">
                {stegLista.map((s, i) => (
                  <span
                    key={s.id}
                    className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
                      i < steg ? "bg-sand" : i === steg ? "bg-sand/45" : "bg-white/15"
                    }`}
                  />
                ))}
              </div>
              {steg > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    ga("offert_back", { step: steg + 1 });
                    gaTill(steg - 1);
                  }}
                  className="shrink-0 inline-flex items-center gap-1.5 type-caption text-white/70 hover:text-white"
                >
                  <ArrowLeft size={14} aria-hidden="true" /> Tillbaka
                </button>
              )}
            </div>

            <h2
              ref={rubrikRef}
              tabIndex={-1}
              className="type-h3 text-white outline-none mb-5"
            >
              {stegLista[steg].fraga}
            </h2>

            {aktuellt === "material" && (
              <>
                {/* Bara från sm: på mobil sköt texten ner materialknapparna
                    halvvägs under vikningen, och heron säger redan samma sak. */}
                <p className="hidden sm:block type-body-sm text-white/75 -mt-2 mb-5">
                  {INTRO[ingang]}
                </p>
                <ValLista
                  lista={TAKMATERIAL.map((m) => ({ value: m.key, label: m.namn }))}
                  valda={[svar.material]}
                  onVal={(v) => valj("material", v as MaterialKey)}
                />
                <button
                  type="button"
                  onClick={() => valj("material", "betong")}
                  className="mt-4 type-body-sm font-semibold text-white/80 underline underline-offset-4 decoration-white/35 hover:text-white"
                >
                  Osäker? Räkna på betongpannor
                </button>
              </>
            )}

            {aktuellt === "yta" && (
              <div>
                <div className="flex items-baseline justify-between mb-4">
                  <span className="type-body-sm text-white/70">Takyta</span>
                  <span className="type-stat text-white">
                    {svar.kvm} <span className="text-sand text-[0.5em]">m²</span>
                  </span>
                </div>
                <input
                  type="range"
                  min={60}
                  max={300}
                  step={5}
                  value={svar.kvm}
                  disabled={boyta !== null}
                  onChange={(e) => {
                    starta();
                    setSvar((s) => ({ ...s, kvm: Number(e.target.value) }));
                  }}
                  className="sands-slider w-full"
                  style={
                    { "--progress": `${((svar.kvm - 60) / 240) * 100}%` } as React.CSSProperties
                  }
                  aria-label="Takyta i kvadratmeter"
                />
                <div className="flex justify-between type-caption text-white/55 mt-1.5">
                  <span>60 m²</span>
                  <span>300 m²</span>
                </div>

                <label className="mt-6 flex items-center gap-3 rounded-option border border-white/15 bg-white/[0.06] p-4 cursor-pointer hover:border-white/35 transition-colors">
                  <input
                    type="checkbox"
                    checked={boyta !== null}
                    onChange={(e) => {
                      const b = e.target.checked ? 120 : null;
                      setBoyta(b);
                      if (b) setSvar((s) => ({ ...s, kvm: Math.round(b * 1.2) }));
                    }}
                    className="h-4 w-4 accent-action"
                  />
                  <span className="type-label text-white">Vet inte takytan, räkna på boytan</span>
                </label>
                {boyta !== null && (
                  <div className="mt-3 flex items-center gap-3 pl-1">
                    <span className="type-body-sm text-white/70">Boyta</span>
                    <input
                      type="number"
                      min={40}
                      max={250}
                      value={boyta}
                      onChange={(e) => {
                        const v = Number(e.target.value);
                        setBoyta(v);
                        if (v >= 40) setSvar((s) => ({ ...s, kvm: Math.round(v * 1.2) }));
                      }}
                      className="w-24 h-11 px-3 rounded-field border border-white/20 bg-white/10 text-white outline-none focus:border-white"
                    />
                    <span className="type-body-sm text-white/70">m² + 20 %</span>
                  </div>
                )}
                {fortsatt(true)}
              </div>
            )}

            {aktuellt === "takform" && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3">
                {TAKFORM.map((t) => {
                  const aktiv = svar.takform === t.value;
                  return (
                    <button
                      key={t.value}
                      type="button"
                      aria-pressed={aktiv}
                      onClick={() => valj("takform", t.value)}
                      className={`${knappCls(aktiv)} flex-col !py-5`}
                    >
                      <Valbock aktiv={aktiv} />
                      <span className={aktiv ? "text-action" : "text-white/85"}>
                        <RoofSvg shape={t.value} />
                      </span>
                      <span className="text-[15px] font-bold">{t.label}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {aktuellt === "detaljer" && (
              <>
                <ValLista lista={DETALJER} valda={svar.detaljer} onVal={(v) => vaxla("detaljer", v)} />
                {fortsatt(svar.detaljer.length > 0)}
              </>
            )}

            {aktuellt === "alder" &&
              <ValLista lista={ALDER} valda={[svar.alder]} onVal={(v) => valj("alder", v)} />}

            {aktuellt === "tecken" && (
              <>
                <p className="type-body-sm text-white/70 -mt-2 mb-4">Välj allt som stämmer.</p>
                <ValLista lista={TECKEN} valda={svar.tecken} onVal={(v) => vaxla("tecken", v)} />
                {fortsatt(svar.tecken.length > 0)}
              </>
            )}
          </div>
        )}

        {!pagaende && pris && !kontakt && (
          <div>
            {/*
              Prisskärmen (dec 2026). Bara priset, var i spannet taket
              hamnar och två knappar. Formuläret låg tidigare här, under
              priset: av cirka 190 betalda besökare som såg sitt riktpris i
              okt och nov började 2 fylla i det, medan fler tryckte på
              knapparna längre ner. Kontakten är därför ett eget steg efter
              ett knapptryck, och listorna som låg under är borta.

              K1 gäller fortfarande: priset och huvudknappen ryms i samma
              skärm på 375×667.
            */}
            <div className="px-5 pt-5 sm:px-7 sm:pt-7 lg:px-9 lg:pt-9">
              <div className="flex items-start justify-between gap-3">
                <p className="type-eyebrow flex items-center gap-2.5 text-white/75">
                  <span className="h-2 w-2 rounded-full bg-sand" aria-hidden="true" />
                  Ungefärligt pris efter ROT
                </p>
                {visaSkick && (
                  <span
                    className="shrink-0 text-[11px] font-bold px-2.5 py-1 rounded-full bg-white"
                    style={{ color: niva.color }}
                  >
                    {niva.label}
                  </span>
                )}
              </div>
              <p className="text-[26px] sm:text-[34px] lg:text-[40px] font-extrabold tracking-[-0.035em] text-white tabular-nums leading-tight mt-2">
                {prisText}
              </p>
              <p className="type-caption text-white/65 mt-1">
                En första uppskattning för {materialNamn.toLowerCase()} på {svar.kvm} m².
              </p>

              {/* Spannet som linje, med en markör där taket troligen hamnar. */}
              <div className="mt-4" aria-hidden="true">
                <div className="relative h-1.5 rounded-full bg-white/15">
                  <span
                    className="absolute inset-y-0 left-0 rounded-full bg-sand/55"
                    style={{ width: `${lage.lage * 100}%` }}
                  />
                  <span
                    className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-navy-deep bg-sand shadow-float"
                    style={{ left: `${lage.lage * 100}%` }}
                  />
                </div>
              </div>
              <p className="type-caption text-white/75 mt-3">{lage.text}</p>

              {/* Direkt under priset, hopfälld (Erik 7 dec 2026): det är
                  första frågan när siffran står på skärmen. */}
              <div className="mt-4 rounded-option border border-white/15 bg-white/[0.05]">
                <button
                  type="button"
                  onClick={() => {
                    if (!visaIngar) ga("offert_details_open");
                    setVisaIngar(!visaIngar);
                  }}
                  aria-expanded={visaIngar}
                  className="w-full flex items-center justify-between min-h-12 px-4 rounded-option hover:bg-white/[0.05] transition-colors"
                >
                  <span className="type-label text-white">Vad ingår i priset?</span>
                  <ChevronDown
                    size={18}
                    aria-hidden="true"
                    className={`text-white/60 transition-transform ${visaIngar ? "rotate-180" : ""}`}
                  />
                </button>
                {visaIngar && (
                  <div className="px-4 pb-4">
                    <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-2.5">
                      {INGAR.map((t) => (
                        <li key={t} className="flex items-start gap-2.5 type-body-sm text-white/85">
                          <Bock ljus />
                          {t}
                        </li>
                      ))}
                    </ul>
                    <p className="type-caption text-white/60 mt-4">
                      Före ROT: {kr(pris.undreForeRot)} – {kr(pris.ovreForeRot)}.
                      Riktpriset förutsätter frisk råspont och normal åtkomst för
                      ställning. Båda kontrolleras vid takkontrollen innan du får
                      ditt fasta pris. ROT-avdraget är 30 % av arbetskostnaden,
                      högst 50 000 kr per person och år, och vi sköter ansökan.
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="p-5 sm:p-7 lg:p-9 !pt-5">
              <h3 className="type-h4 text-white">Få fast pris på just ditt tak</h3>
              <p className="type-body-sm text-white/75 mt-1 mb-4">
                Underlaget avgör priset, och det syns först på plats. Säger du
                nej kostar det ingenting.
              </p>
              <Button size="lg" full pil onClick={() => valjKontakt("takkontroll")} className="justify-between pl-8 pr-2">
                Boka kostnadsfri takkontroll
              </Button>
              <Button variant="glas" size="lg" full onClick={() => valjKontakt("pris")} className="mt-2.5">
                Endast prisförslag
              </Button>

              <p className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 type-caption text-white/70">
                <span className="inline-flex items-center gap-1.5">
                  <Stjarnor storlek={11} />
                  {AVG_RATING} av 5 i {TOTAL_REVIEWS} omdömen
                </span>
                <span aria-hidden="true">·</span>
                <span>Upp till 30 års garanti</span>
                <span aria-hidden="true">·</span>
                <span>Svar inom 24 timmar</span>
              </p>

              {visaSkick && (
                <div className="mt-5 rounded-card border border-white/15 bg-white/[0.05] p-5">
                  <p className="type-eyebrow text-white/60 mb-2">Takets skick</p>
                  <p className="type-label text-white">{niva.rubrik}</p>
                  {forklaringar.length > 0 && (
                    <ul className="mt-2 space-y-1.5">
                      {forklaringar.map((f) => (
                        <li key={f} className="flex gap-2 type-body-sm text-white/80">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sand" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>


            <div className="px-5 sm:px-7 lg:px-9 py-4 border-t border-white/15">
              <button
                type="button"
                onClick={() => {
                  ga("offert_restart");
                  setSvar({ kvm: 140, detaljer: [], tecken: [] });
                  setBoyta(null);
                  setKontakt(null);
                  gaTill(0);
                }}
                className="inline-flex items-center gap-1.5 type-caption text-white/65 hover:text-white"
              >
                <RotateCcw size={12} aria-hidden="true" /> Börja om
              </button>
            </div>
          </div>
        )}

        {!pagaende && pris && kontakt && (
          <div className="p-5 sm:p-7 lg:p-9">
            {/* Kontaktsteget: bara fälten och knappen. Priset följer med som
                en rad överst, så att besökaren ser vad förfrågan gäller. */}
            <div className="flex items-center justify-between gap-3 mb-4">
              <p className="min-w-0 truncate rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-white/85 tabular-nums">
                {svar.kvm} m² · {prisText}
              </p>
              <button
                type="button"
                onClick={() => {
                  ga("offert_back", { step: "kontakt" });
                  setKontakt(null);
                  tillToppen();
                }}
                className="shrink-0 inline-flex items-center gap-1.5 type-caption text-white/70 hover:text-white"
              >
                <ArrowLeft size={14} aria-hidden="true" /> Tillbaka
              </button>
            </div>

            <h3 ref={rubrikRef} tabIndex={-1} className="type-h3 text-white outline-none">
              {KONTAKT[kontakt].rubrik}
            </h3>
            <p className="type-body-sm text-white/75 mt-1 mb-4">{KONTAKT[kontakt].text}</p>

            <LeadForm
              key={kontakt}
              variant="section"
              formId={FORM_ID[ingang]}
              fields="minimal"
              contact="phone-or-email"
              stapla
              flat
              mork
              kompakt
              hideHeader
              ctaText={KONTAKT[kontakt].knapp}
              extraPayload={{
                roofType: materialNamn,
                area: `${svar.kvm} m²`,
                message: `${sammanfattning(svar, prisText, visaSkick ? niva : undefined)} ${KONTAKT[kontakt].onskar}`,
              }}
              onSubmitSuccess={() => {
                ga("offert_submit", {
                  material: svar.material,
                  area: svar.kvm,
                  tidsplan: svar.tidsplan ?? "ej angiven",
                  skick: visaSkick ? niva.key : "ej_bedomt",
                  val: kontakt,
                });
                if (ingang === "priser")
                  ga("calc_bridge_submit", { material: svar.material, area: svar.kvm });
              }}
            />

            {/* Frivilligt. Ger Sands tidsplanen utan ett eget steg. */}
            <p className="type-label text-white mt-6 mb-2.5">
              När vill du byta tak? <span className="text-white/55 font-normal">(valfritt)</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {TIDSPLAN.map((t) => {
                const aktiv = svar.tidsplan === t.value;
                return (
                  <button
                    key={t.value}
                    type="button"
                    aria-pressed={aktiv}
                    onClick={() => {
                      if (!aktiv) ga("offert_timeline", { tidsplan: t.value });
                      setSvar((s) => ({ ...s, tidsplan: aktiv ? undefined : t.value }));
                    }}
                    className={`whitespace-nowrap rounded-full border h-10 px-4 text-[13px] font-semibold transition-colors duration-200 ${
                      aktiv
                        ? "border-white bg-white text-navy"
                        : "border-white/20 bg-white/[0.06] text-white hover:border-white/45"
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
