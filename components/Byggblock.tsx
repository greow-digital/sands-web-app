import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Check, Plus, Star } from "lucide-react";
import { ArrowLink } from "@/components/ui/Button";
import {
  AVG_RATING,
  PLATFORM_STATS,
  SOURCE_META,
  TOTAL_REVIEWS,
  type Testimonial,
} from "@/lib/testimonials";
import {
  FLAGGSKEPP_KVM,
  FLAGGSKEPP_PRIS,
  MATERIAL,
  RIKTPRIS_NOT,
} from "@/lib/material";

/*
  Gemensamma byggblock för startsidan och annonslandningssidorna under /lp
  (19 okt 2026). Landningssidan byggdes först och fick det uttryck vi vill
  ha, så blocken är lyfta därifrån. Sidan äger sina <section>-ramar och
  bakgrunder; blocken här är innehållet, utom omdömen och garantibandet
  som alltid ser likadana ut.
*/

const kr = (n: number) => n.toLocaleString("sv-SE");

export function Stjarnor({ storlek = 14 }: { storlek?: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={storlek} className="fill-star text-star" />
      ))}
    </span>
  );
}

export function Rubrik2({ children, ljus = false }: { children: ReactNode; ljus?: boolean }) {
  return <h2 className={`type-h2 ${ljus ? "text-white" : "text-ink"}`}>{children}</h2>;
}

export function Etikett({ children, ljus = false }: { children: ReactNode; ljus?: boolean }) {
  return (
    <p className={`type-eyebrow mb-3 ${ljus ? "text-brand-on-inverse" : "text-action"}`}>
      {children}
    </p>
  );
}

/** Bock i en rund bricka, för listor över vad som ingår. */
export function Bock({ ljus = false }: { ljus?: boolean }) {
  return (
    <span
      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
        ljus ? "bg-white/15 text-white" : "bg-blue-100 text-action"
      }`}
      aria-hidden="true"
    >
      <Check size={13} strokeWidth={3} />
    </span>
  );
}

/**
 * Omdömen som svepbar rad på mobil och rutnät på desktop. Utan `rubrik` blir
 * betyget självt rubriken, som på landningssidan. Med `rubrik` står betyget
 * som en rad ovanför, så att startsidan kan behålla sin sökordsrubrik.
 */
export function Omdomen({
  urval,
  rubrik,
  lank = false,
  bred = false,
}: {
  urval: Testimonial[];
  rubrik?: string;
  /** Länk till /omdomen. Av på landningssidorna, som saknar utgångar. */
  lank?: boolean;
  /** Startsidans bredd (1200 px) i stället för landningssidans (1120 px). */
  bred?: boolean;
}) {
  const maxW = bred ? "max-w-[1200px]" : "max-w-[1120px]";
  const betyg = `${AVG_RATING} av 5 från ${TOTAL_REVIEWS} omdömen`;

  return (
    <section className="luft bg-surface-subtle">
      <div className={`${maxW} mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-5 mb-8 lg:mb-10`}>
        <div className="max-w-3xl">
          <div className="flex items-center gap-2.5 mb-3">
            <Stjarnor storlek={18} />
            {rubrik && <span className="type-label text-muted">{betyg}</span>}
          </div>
          <Rubrik2>{rubrik ?? betyg}</Rubrik2>
        </div>
        {lank && (
          <div className="hidden lg:block">
            <ArrowLink href="/omdomen">Se alla omdömen</ArrowLink>
          </div>
        )}
      </div>

      {/* data-nosnippet: Google ska inte plocka omdömestext som snippet. */}
      <div className={`${maxW} mx-auto lg:px-8`} data-nosnippet>
        <div className="flex lg:grid lg:grid-cols-3 gap-4 lg:gap-5 overflow-x-auto snap-x snap-mandatory scroll-px-4 px-4 sm:px-6 lg:px-0 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {urval.map((o) => (
            <figure
              key={`${o.name}-${o.datumISO}`}
              className="snap-start shrink-0 w-[84%] sm:w-[46%] lg:w-auto rounded-card bg-white p-6 border border-line shadow-raised flex flex-col"
            >
              <Stjarnor storlek={16} />
              <blockquote className="type-body text-body mt-4 flex-1">
                &ldquo;{o.text}&rdquo;
              </blockquote>
              <figcaption className="mt-5 pt-4 border-t border-line flex items-end justify-between gap-3">
                <span>
                  <span className="block type-label text-ink">{o.name}</span>
                  <span className="block type-caption text-subtle mt-0.5">
                    {[o.tjanst, o.ort].filter(Boolean).join(" · ")}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5 type-caption text-muted">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: SOURCE_META[o.source].color }} />
                  {SOURCE_META[o.source].label}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="lg:hidden text-center type-caption text-subtle mt-2">Svep för fler omdömen</p>
      </div>

      <div className={`${maxW} mx-auto px-4 sm:px-6 lg:px-8 mt-6 lg:mt-8 flex flex-wrap items-center gap-2`}>
        {PLATFORM_STATS.map((p) => (
          <span
            key={p.source}
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 type-caption text-body border border-line"
          >
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: SOURCE_META[p.source].color }} />
            {SOURCE_META[p.source].label} {p.snitt} · {p.antal} st
          </span>
        ))}
        {lank && (
          <div className="lg:hidden w-full mt-2">
            <ArrowLink href="/omdomen">Se alla omdömen</ArrowLink>
          </div>
        )}
      </div>
    </section>
  );
}

/**
 * Prisexemplet med materialpriser till vänster och vad som ingår till höger.
 * Alla siffror kommer från lib/material.ts.
 */
export function Priskort({
  rubrik,
  cta,
  ingarRubrik = "Det här ingår",
  ingar,
  tvaKolumner = true,
  tillagg,
}: {
  rubrik: ReactNode;
  cta: ReactNode;
  ingarRubrik?: string;
  ingar: string[];
  /** Två kolumner passar korta punkter. Längre punkter läses bättre i en. */
  tvaKolumner?: boolean;
  tillagg?: ReactNode;
}) {
  return (
    <div className="rounded-panel overflow-hidden border border-line shadow-raised grid lg:grid-cols-2 bg-white">
      <div className="p-6 sm:p-8 lg:p-12">
        {rubrik}
        <p className="type-body-sm text-muted mt-5">Villa {FLAGGSKEPP_KVM} m², betongpannor, efter ROT</p>
        <p className="type-stat text-ink mt-1.5">
          från {kr(FLAGGSKEPP_PRIS)} kr
        </p>
        <ul className="mt-6 divide-y divide-line border-y border-line">
          {(["betong", "tegel", "plat"] as const).map((m) => (
            <li key={m} className="flex items-baseline justify-between gap-4 py-3">
              <span className="type-label text-ink">{MATERIAL[m].namn}</span>
              <span className="type-body-sm text-muted tabular-nums">
                från <span className="font-bold text-ink">{kr(MATERIAL[m].prisM2)}</span> kr/m²
              </span>
            </li>
          ))}
        </ul>
        <p className="type-body-sm text-muted mt-5">{RIKTPRIS_NOT}</p>
        <div className="mt-7">{cta}</div>
      </div>
      <div className="p-6 sm:p-8 lg:p-12 bg-surface-subtle border-t lg:border-t-0 lg:border-l border-line">
        <p className="type-h5 text-ink">{ingarRubrik}</p>
        <ul className={`grid grid-cols-1 ${tvaKolumner ? "sm:grid-cols-2" : ""} gap-3 mt-5`}>
          {ingar.map((t) => (
            <li key={t} className="flex items-start gap-3 text-[15px] leading-snug text-body">
              <Bock />
              {t}
            </li>
          ))}
        </ul>
        {tillagg}
      </div>
    </div>
  );
}

/** Mörkt band med de två garantierna. Siffrorna följer lib/company.ts: "upp till 30 år". */
export function Garantiband({
  bred = false,
  className = "",
  id,
}: {
  bred?: boolean;
  className?: string;
  /** Ankare för länkar hit, t.ex. Ads-länktillägget "30 års garanti" (/#monier). */
  id?: string;
}) {
  return (
    <section id={id} className={`px-4 sm:px-6 lg:px-8 scroll-mt-24 ${className}`}>
      <div
        className={`${bred ? "max-w-[1136px]" : "max-w-[1120px]"} mx-auto rounded-panel bg-inverse text-white p-7 sm:p-10 lg:p-14 relative overflow-hidden`}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(60% 80% at 100% 0%, rgba(43,116,252,0.35), transparent 60%)" }}
        />
        <div className="relative grid lg:grid-cols-[1fr_auto] gap-8 lg:gap-16 items-center">
          <div>
            <Etikett ljus>Trygghet</Etikett>
            <Rubrik2 ljus>Garantier som håller lika länge som taket</Rubrik2>
            <p className="type-body-lg text-on-inverse-muted mt-4 max-w-md">
              Monier-certifierad takläggare. Garantibeviset registreras
              digitalt och kan alltid tas fram med ditt offertnummer.
            </p>
          </div>
          {/* Bara Moniers garanti. Sands lämnar ingen egen hantverksgaranti,
              så "15 år hantverksgaranti" som stod här är borttaget. */}
          <div className="lg:border-l lg:border-white/15 lg:pl-16">
            <p className="text-[56px] lg:text-[80px] font-extrabold leading-none tracking-[-0.04em] text-brand-on-inverse" style={{ fontFamily: "var(--font-heading)" }}>
              30 år
            </p>
            <p className="type-body-sm text-on-inverse-muted mt-2">upp till, Monier Tätt tak</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Numrerade steg med en linje emellan. Första steget är markerat. */
export function Tidslinje({ steg }: { steg: { rubrik: string; text: string }[] }) {
  return (
    <ol>
      {steg.map((s, i) => (
        <li key={s.rubrik} className="relative flex gap-5 pb-8 last:pb-0">
          {i < steg.length - 1 && (
            <span className="absolute left-[21px] top-11 bottom-0 w-0.5 bg-line" aria-hidden="true" />
          )}
          <span
            className={`relative h-11 w-11 shrink-0 rounded-full font-extrabold flex items-center justify-center ${
              i === 0 ? "bg-action text-white" : "bg-white text-ink border border-line-strong"
            }`}
          >
            {i + 1}
          </span>
          <div className="pt-2">
            <h3 className="type-h5 text-ink">{s.rubrik}</h3>
            <p className="type-body text-muted mt-1.5">{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/**
 * Frågor som kort. `oppen` visar alla svar direkt, vilket SEO.md kräver på
 * indexerade sidor. Landningssidorna är noindex och fäller ihop svaren för
 * att hålla sidan kort på mobil.
 */
export type Fraga = { q: string; a: string; lank?: { href: string; text: string } };

/** Valfri länk visas under svaret. FAQPage-schema byggs på `a`, aldrig på länken. */
function FragaLank({ lank }: { lank?: Fraga["lank"] }) {
  if (!lank) return null;
  return (
    <Link
      href={lank.href}
      className="inline-flex items-center gap-1.5 mt-2 py-1 text-[15px] font-bold text-link hover:underline underline-offset-4"
    >
      {lank.text} <ArrowRight size={14} aria-hidden="true" />
    </Link>
  );
}

export function Fragor({ fragor, oppen = false }: { fragor: Fraga[]; oppen?: boolean }) {
  if (oppen) {
    return (
      <div className="divide-y divide-line border-y border-line">
        {fragor.map((f) => (
          <div key={f.q} className="py-6 lg:py-7">
            <h3 className="type-h5 lg:text-[19px] text-ink">{f.q}</h3>
            <p className="type-body text-muted mt-2.5 max-w-[68ch]">{f.a}</p>
            <FragaLank lank={f.lank} />
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="space-y-3">
      {fragor.map((f) => (
        <details
          key={f.q}
          className="group rounded-card bg-surface-subtle border border-transparent px-5 py-1 open:bg-white open:border-line open:pb-4"
        >
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 type-h5 text-ink [&::-webkit-details-marker]:hidden">
            {f.q}
            <Plus size={20} aria-hidden="true" className="shrink-0 text-subtle transition-transform duration-150 group-open:rotate-45" />
          </summary>
          <p className="type-body text-muted mt-1">{f.a}</p>
          <FragaLank lank={f.lank} />
        </details>
      ))}
    </div>
  );
}
