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
    <section className="luft bg-surface-subtle">
      <div className="ram">
        <SectionHeader
          etikett="Utförda arbeten av våra takläggare"
          rubrik="Våra senaste projekt"
          sidan={
            <span className="hidden sm:block">
              <ArrowLink href="/projekt">Se alla projekt</ArrowLink>
            </span>
          }
        />

        {/* Svepbar rad på mobil, rutnät från md. */}
        <div className="flex overflow-x-auto snap-x snap-mandatory scroll-px-4 -mx-4 px-4 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:px-0 md:pb-0 md:overflow-visible md:grid md:grid-cols-3 gap-4 md:gap-5 lg:gap-6">
          {valda.map((p) => (
            <ProjektCard key={p._id} p={p} />
          ))}
        </div>

        <div className="sm:hidden mt-4">
          <ArrowLink href="/projekt">Se alla projekt</ArrowLink>
        </div>
      </div>
    </section>
  );
}

function ProjektCard({ p }: { p: ProjektLatest }) {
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
      className="group block snap-start shrink-0 w-[84%] sm:w-[46%] md:w-auto rounded-card bg-white border border-line overflow-hidden shadow-hairline transition-shadow duration-200 hover:shadow-float"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-surface-muted">
        {bild?.asset && (
          <Image
            src={urlFor(bild).width(1200).height(750).fit("crop").url()}
            alt={bild.alt || p.title || ""}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-500 ease-sands group-hover:scale-[1.04]"
            placeholder={bild.asset.metadata?.lqip ? "blur" : "empty"}
            blurDataURL={bild.asset.metadata?.lqip ?? undefined}
          />
        )}
        {video && <ProjektCardVideo src={video} />}
      </div>
      <div className="flex items-center justify-between gap-3 px-5 py-4">
        <div className="min-w-0">
          <p className="type-h5 text-ink truncate">
            {[p.typ, p.ort].filter(Boolean).join(", ")}
          </p>
          <p className="type-caption text-subtle mt-0.5">
            {[p.typ, p.ar].filter(Boolean).join(" · ")}
          </p>
        </div>
        <ArrowRight
          size={18}
          aria-hidden="true"
          className="shrink-0 text-control transition-[color,transform] duration-150 group-hover:text-action group-hover:translate-x-0.5"
        />
      </div>
    </Link>
  );
}
