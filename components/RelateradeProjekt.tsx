import Link from "next/link";
import Image from "@/components/SanityImage";
import { urlFor } from "@/sanity/lib/image";
import type { ProjektCard } from "@/sanity/lib/types";
import SectionHeader from "@/components/ui/SectionHeader";
import { ArrowLink } from "@/components/ui/Button";
import Pilbricka from "@/components/ui/Pilbricka";

interface RelateradeProjektProps {
  projekt: ProjektCard[];
  heading?: string;
  /** Max kort som visas, övriga göms men "Se alla projekt"-länk visas */
  limit?: number;
}

export default function RelateradeProjekt({
  projekt,
  heading = "Projekt vi har utfört i området",
  limit = 6,
}: RelateradeProjektProps) {
  const display = projekt.slice(0, limit);
  const total = projekt.length;
  if (display.length === 0) return null;

  // Höga bildkort med texten ovanpå (dec 2026). Svepbar rad på mobil,
  // tre i bredd på desktop. Projektets egna bilder bär sektionen.
  return (
    <section className="luft bg-white overflow-hidden">
      <div className="ram">
        <SectionHeader
          className="fram mb-8 lg:mb-12"
          etikett="Referenser"
          rubrik={heading}
          sidan={
            total > limit && <ArrowLink href="/projekt">{`Se alla ${total} projekt`}</ArrowLink>
          }
        />

        <div className="fram -mx-4 sm:-mx-6 lg:mx-0 px-4 sm:px-6 lg:px-0 flex gap-4 lg:gap-6 overflow-x-auto snap-x snap-mandatory scroll-px-4 sm:scroll-px-6 pb-2 lg:pb-0 lg:overflow-visible lg:grid lg:grid-cols-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {display.map((p) => {
            if (!p.slug || !p.huvudbild) return null;
            const huvudUrl = urlFor(p.huvudbild).width(900).height(1125).fit("crop").url();
            const rubrik = [p.typ, p.ort].filter(Boolean).join(", ");
            const fakta = [p.kvm ? `${p.kvm} kvm` : null, p.ar ?? null].filter(Boolean).join(" · ");

            return (
              <Link
                key={p._id}
                href={`/projekt/${p.slug}`}
                className="group relative block snap-start shrink-0 w-[78%] sm:w-[46%] lg:w-auto aspect-[4/5] overflow-hidden rounded-panel bg-navy"
              >
                <Image
                  src={huvudUrl}
                  alt={p.huvudbild.alt || p.title || ""}
                  fill
                  sizes="(max-width: 640px) 80vw, (max-width: 1024px) 46vw, 420px"
                  className="object-cover projekt-img transition-transform duration-700 ease-sands group-hover:scale-105"
                  placeholder={p.huvudbild.asset?.metadata?.lqip ? "blur" : "empty"}
                  blurDataURL={p.huvudbild.asset?.metadata?.lqip ?? undefined}
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-navy-deep/95 via-navy-deep/30 to-transparent"
                  aria-hidden="true"
                />
                <Pilbricka className="absolute top-4 right-4 lg:top-5 lg:right-5" />
                <div className="absolute inset-x-0 bottom-0 p-6 lg:p-7 text-white">
                  {p.typ && (
                    <span className="inline-flex items-center h-7 px-3 rounded-full border border-white/25 bg-white/10 backdrop-blur-md type-caption font-semibold">
                      {p.typ}
                    </span>
                  )}
                  <h3 className="type-h4 text-white mt-3">{rubrik}</h3>
                  {fakta && <p className="type-body-sm text-white/75 mt-1 tabular-nums">{fakta}</p>}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
