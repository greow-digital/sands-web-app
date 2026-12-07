import Link from "next/link";
import { ArrowRight, Check, Plus, Star } from "lucide-react";
import { ArrowLink } from "@/components/ui/Button";
import Etikett from "@/components/ui/Etikett";
import Omdomeskort, { Plattformslogga } from "@/components/Omdomeskort";
import {
  AVG_RATING,
  GOOGLE_PER,
  PLATFORM_STATS,
  TOTAL_REVIEWS,
  type Testimonial,
} from "@/lib/testimonials";

/*
  Gemensamma byggblock för startsidan och annonslandningssidorna under /lp
  (19 okt 2026). Landningssidan byggdes först och fick det uttryck vi vill
  ha, så blocken är lyfta därifrån. Sidan äger sina <section>-ramar och
  bakgrunder; blocken här är innehållet, utom omdömen och garantibandet
  som alltid ser likadana ut.

  Dec 2026: omdömen och garantibandet har fått startsidans uttryck.
  Priskort och Tidslinje användes inte längre och är borttagna, liksom
  den gamla etiketten och rubriken (ersatta av ui/Etikett och type-h2).
*/

export function Stjarnor({ storlek = 14 }: { storlek?: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={storlek} className="fill-star text-star" />
      ))}
    </span>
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
 * Omdömen som svepbar rad på mobil och rutnät på desktop, med samma kort
 * som på resten av sajten. Utan `rubrik` blir betyget självt rubriken, som
 * på landningssidan. Med `rubrik` står betyget som etikett ovanför.
 */
export function Omdomen({
  urval,
  rubrik,
  lank = false,
}: {
  urval: Testimonial[];
  rubrik?: string;
  /** Länk till /omdomen. Av på landningssidorna, som saknar utgångar. */
  lank?: boolean;
}) {
  const betyg = `${AVG_RATING} av 5 från ${TOTAL_REVIEWS} omdömen`;

  return (
    <section className="luft bg-white overflow-hidden">
      <div className="ram flex flex-wrap items-end justify-between gap-x-8 gap-y-5 mb-8 lg:mb-12">
        <div className="fram max-w-3xl">
          {rubrik ? (
            <Etikett>{betyg}</Etikett>
          ) : (
            <div className="mb-4">
              <Stjarnor storlek={20} />
            </div>
          )}
          <h2 className="type-h2 text-ink">{rubrik ?? betyg}</h2>
        </div>
        {lank && (
          <div className="hidden lg:block">
            <ArrowLink href="/omdomen">Se alla omdömen</ArrowLink>
          </div>
        )}
      </div>

      {/* data-nosnippet: Google ska inte plocka omdömestext som snippet. */}
      <div className="ram !px-0 lg:!px-8" data-nosnippet>
        <div tabIndex={0} role="group" aria-label="Omdömen från kunder, svep i sidled" className="flex lg:grid lg:grid-cols-3 gap-4 lg:gap-6 overflow-x-auto snap-x snap-mandatory scroll-px-4 px-4 sm:px-6 lg:px-0 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {urval.map((o) => (
            <Omdomeskort
              key={`${o.name}-${o.datumISO}`}
              omdome={o}
              className="snap-start shrink-0 w-[84%] sm:w-[46%] lg:w-auto !bg-cream"
            />
          ))}
        </div>
        <p className="lg:hidden text-center type-caption text-subtle mt-2">Svep för fler omdömen</p>
      </div>

      <div className="ram mt-7 lg:mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
        {PLATFORM_STATS.map((p) => (
          <span key={p.source} className="inline-flex items-center gap-2.5 type-caption text-muted">
            <Plattformslogga source={p.source} liten />
            <span>
              <span className="font-bold text-ink">{p.snitt}</span> · {p.antal} st
            </span>
          </span>
        ))}
        <span className="w-full type-caption text-subtle">Betyget på Google gäller {GOOGLE_PER}.</span>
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
 * Frågor som kort. Hopfällda som standard (beslut 6 dec 2026): svaren
 * ligger i <details> och finns i sidans HTML från start, så sökmotorer
 * och AI-crawlers läser dem utan klick. `oppen` visar alla svar direkt.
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
          className="group rounded-card bg-cream border border-transparent px-5 lg:px-7 py-1 lg:py-2 transition-colors duration-200 hover:border-cream-strong open:bg-white open:border-cream-strong open:pb-5"
        >
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 type-h5 text-ink [&::-webkit-details-marker]:hidden">
            {f.q}
            <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-navy transition-[transform,background-color,color] duration-200 group-open:rotate-45 group-open:bg-navy group-open:text-white">
              <Plus size={17} />
            </span>
          </summary>
          <p className="type-body text-muted mt-1">{f.a}</p>
          <FragaLank lank={f.lank} />
        </details>
      ))}
    </div>
  );
}
