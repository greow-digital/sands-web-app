import Link from "next/link";
import { Bock, Stjarnor } from "@/components/Byggblock";
import TrustBadgesRow from "@/components/TrustBadgesRow";
import { AVG_RATING, TOTAL_REVIEWS } from "@/lib/testimonials";
import { company, stats } from "@/lib/company";

/*
  Delar som områdesmallen och Norrtäljesidan har gemensamt (fas E, dec
  2026): raden med betyg och nyckeltal i heron, märkesraden under heron
  och grannkommunerna.
*/

/** Betyg och nyckeltal under offertstarten i heron, som på startsidan. */
export function HeroFakta() {
  return (
    <>
      <p className="flex items-center gap-2.5">
        <Stjarnor storlek={15} />
        <span>
          <span className="font-bold text-white">{AVG_RATING} av 5</span> från {TOTAL_REVIEWS} omdömen
        </span>
      </p>
      <p className="flex items-center gap-2">
        <Bock ljus />
        <span>
          <span className="font-bold text-white">{stats.tak}</span> utförda tak sedan {company.grundades}
        </span>
      </p>
    </>
  );
}

/** Märkena som vit rad direkt under heron, som på startsidan. */
export function Markesrad() {
  return (
    <section className="bg-white border-b border-line">
      <div className="ram py-7 lg:py-9">
        <TrustBadgesRow className="sm:!justify-center lg:gap-6" />
      </div>
    </section>
  );
}

/**
 * Grannkommunerna som en rad med stora namn. Vid hover fylls raden
 * marinblå och pilen vrider sig, som bildpanelernas pilbricka.
 */
export function Grannar({ grannar }: { grannar: { slug: string; name: string }[] }) {
  if (grannar.length === 0) return null;
  return (
    <section className="bg-cream py-14 lg:py-20">
      <div className="ram">
        <div className="fram grid lg:grid-cols-[minmax(0,380px)_1fr] gap-6 lg:gap-20 items-start">
          <h2 className="type-h3 text-ink">Takläggare i närliggande kommuner</h2>
          <ul className="grid sm:grid-cols-2 gap-3">
            {grannar.map((g) => (
              <li key={g.slug}>
                <Link
                  href={`/omraden/${g.slug}`}
                  className="group flex items-center justify-between gap-4 rounded-card border border-cream-strong bg-white px-6 h-[72px] lg:h-20 type-h4 text-ink transition-[background-color,color,border-color,transform,box-shadow] duration-300 ease-sands hover:bg-navy hover:text-white hover:border-navy hover:-translate-y-1 hover:shadow-float"
                >
                  {g.name}
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cream text-ink transition-[background-color,transform] duration-300 ease-sands group-hover:bg-white group-hover:rotate-45"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M7 17 17 7M8 7h9v9" />
                    </svg>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
