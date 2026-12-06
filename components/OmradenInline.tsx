import Link from "next/link";
import { ArrowLink } from "@/components/ui/Button";
import Etikett from "@/components/ui/Etikett";
import { omraden } from "@/lib/omraden";

// Inline "Vi servar även:" link rail. Renders on high-traffic pages
// (/priser, /tjanster/[slug], /om-oss) to push link equity from them
// down to the weaker area pages that don't show up in the main nav.
//
// Defaults to a curated mix: all 5 weakest areas + 7 strong ones.
// Override by passing a `slugs` array if a specific page needs a
// different selection.
const DEFAULT_SLUGS = [
  "bromma",
  "nacka",
  "taby",
  "jarfalla",
  "huddinge",
  "danderyd",
  "sollentuna",
  "vallentuna",
  "varmdo",
  "vaxholm",
  "sigtuna",
  "upplands-vasby",
];

interface OmradenInlineProps {
  slugs?: string[];
  heading?: string;
}

export default function OmradenInline({
  slugs = DEFAULT_SLUGS,
  heading = "Vi servar takbyten i hela Stockholmsregionen",
}: OmradenInlineProps) {
  const display = slugs
    .map((s) => omraden.find((o) => o.slug === s))
    .filter((o): o is NonNullable<typeof o> => Boolean(o));

  if (display.length === 0) return null;

  // Marinblå sektion med orterna som etiketter, som på startsidan (dec 2026).
  return (
    <section className="pa-morkt relative overflow-hidden luft bg-navy text-white">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(50% 70% at 100% 0%, rgba(43,116,252,0.3), transparent 65%)" }}
        aria-hidden="true"
      />
      <div className="relative ram">
        <div className="grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] gap-8 lg:gap-16 items-start">
          <div className="fram">
            <Etikett ljus>Stockholms län</Etikett>
            <h2 className="type-h2 text-white">{heading}</h2>
            <div className="mt-6">
              <ArrowLink href="/omraden" ljus>
                Alla områden
              </ArrowLink>
            </div>
          </div>
          <div className="fram flex flex-wrap gap-2 sm:gap-2.5">
            {display.map((o) => (
              <Link
                key={o.slug}
                href={`/omraden/${o.slug}`}
                className="inline-flex items-center h-11 lg:h-12 px-4 sm:px-5 rounded-full border border-white/20 bg-white/[0.06] text-[15px] font-semibold text-white transition-[background-color,color,border-color,transform] duration-200 ease-sands hover:bg-white hover:text-ink hover:border-white hover:-translate-y-0.5"
              >
                {o.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
