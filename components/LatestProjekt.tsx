import Image from "@/components/SanityImage";
import Link from "next/link";
import SectionHeader from "@/components/ui/SectionHeader";
import { ArrowLink } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";
import { client } from "@/sanity/lib/client";
import { LATEST_PROJEKT_QUERY } from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/image";
import type { ProjektLatest } from "@/sanity/lib/types";
import { PROJEKT_VIDEOS } from "@/lib/projekt-videos";
import ProjektCardVideo from "@/components/ProjektCardVideo";

// On-demand ISR via revalidate-sanity webhook (samma som /projekt).
// Ingen `revalidate`-konstant här - revalideras nar redaktor publicerar i Studio.

export default async function LatestProjekt() {
  const projekt = (await client.fetch(LATEST_PROJEKT_QUERY)) as ProjektLatest[];

  if (!projekt || projekt.length === 0) return null;

  // Prioritera de senaste projekten som har video så att swimlanen får
  // rörelse (drönarklipp). Bägge listorna behåller frågans senaste-ordning,
  // så vi visar de tre nyaste projekten med video och fyller vid behov på
  // med de nyaste utan.
  const hasVideo = (p: ProjektLatest) =>
    Boolean(p.slug && PROJEKT_VIDEOS[p.slug]?.length);
  const valda = [
    ...projekt.filter(hasVideo),
    ...projekt.filter((p) => !hasVideo(p)),
  ].slice(0, 3);

  return (
    <section className="luft bg-white">
      <div className="ram">
        <div className="fram">
          <SectionHeader
            etikett="Utförda arbeten av våra takläggare"
            rubrik="Våra senaste projekt"
            sidan={
              <span className="hidden sm:block">
                <ArrowLink href="/projekt">Se alla projekt</ArrowLink>
              </span>
            }
          />
        </div>

        {/* Ett stort kort och två mindre på desktop, svepbar rad på mobil. */}
        <div className="fram flex overflow-x-auto snap-x snap-mandatory scroll-px-4 -mx-4 px-4 pb-3 gap-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:px-0 md:pb-0 md:overflow-visible md:grid md:grid-cols-3 md:grid-rows-2 md:gap-5 md:h-[620px]">
          {valda.map((p, i) => (
            <ProjektCard key={p._id} p={p} stor={i === 0} />
          ))}
        </div>

        <div className="sm:hidden mt-4">
          <ArrowLink href="/projekt">Se alla projekt</ArrowLink>
        </div>
      </div>
    </section>
  );
}

function ProjektCard({ p, stor }: { p: ProjektLatest; stor: boolean }) {
  if (!p.slug) return null;

  // Visa en enda utvald efterbild per projekt (foll. huvudbild om efterbild
  // saknas). Vi visar inte langre en fore/efter-split eftersom fore-bilderna
  // inte alltid holl tillrackligt bra kvalitet.
  const bild = p.efterImage?.asset ? p.efterImage : p.huvudbild;

  // Finns video pa projektet spelas den som tyst loop ovanpa stillbilden.
  // Bilden ligger kvar som basskikt -> ingen LCP/CLS-paverkan, och videon
  // laddas forst nar kortet ar nara viewporten (se ProjektCardVideo).
  const video = PROJEKT_VIDEOS[p.slug]?.[0];

  return (
    <Link
      href={`/projekt/${p.slug}`}
      className={`group relative block snap-start shrink-0 w-[84%] sm:w-[46%] md:w-auto aspect-[4/5] md:aspect-auto rounded-panel overflow-hidden bg-navy ${
        stor ? "md:col-span-2 md:row-span-2" : ""
      }`}
    >
      {bild?.asset && (
        <Image
          src={urlFor(bild).width(stor ? 1600 : 1200).height(stor ? 1200 : 750).fit("crop").url()}
          alt={bild.alt || p.title || ""}
          fill
          sizes={stor ? "(max-width: 768px) 84vw, 66vw" : "(max-width: 768px) 84vw, 33vw"}
          className="object-cover transition-transform duration-700 ease-sands group-hover:scale-[1.06]"
          placeholder={bild.asset.metadata?.lqip ? "blur" : "empty"}
          blurDataURL={bild.asset.metadata?.lqip ?? undefined}
        />
      )}
      {video && <ProjektCardVideo src={video} />}
      <div
        className="absolute inset-0 z-[2] bg-gradient-to-t from-navy-deep/90 via-navy-deep/10 to-transparent transition-opacity duration-300 group-hover:opacity-90"
        aria-hidden="true"
      />
      <span
        aria-hidden="true"
        className="absolute z-[3] top-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink opacity-0 -translate-y-1 transition-[opacity,transform] duration-300 ease-sands group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100"
      >
        <ArrowRight size={19} className="-rotate-45" />
      </span>
      <div className="absolute z-[3] inset-x-0 bottom-0 p-5 lg:p-7 text-white">
        <p className="type-caption text-white/80">
          {[p.typ, p.ar].filter(Boolean).join(" · ")}
        </p>
        <p className={`${stor ? "type-h3" : "type-h4"} mt-1`}>
          {[p.typ, p.ort].filter(Boolean).join(", ")}
        </p>
      </div>
    </Link>
  );
}
