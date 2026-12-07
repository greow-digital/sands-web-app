import Image from "next/image";
import { Stjarnor } from "@/components/Byggblock";
import { SOURCE_META, type ReviewSource, type Testimonial } from "@/lib/testimonials";

/*
  Omdömeskortet från startsidan (dec 2026), delat så att omdömen ser
  likadana ut på alla sidor: sandfärgat citattecken, citatet, namn och ort,
  stjärnor och plattformens egen logga.
*/

// Plattformens egen logga i stället för en färgad punkt. BraByggare och
// Offerta har runda märken och får namnet utskrivet bredvid; Servicefinders
// logga är ett ordmärke och står för sig själv. Googles G får enligt
// Googles riktlinjer bara stå i full färg på vit eller svart botten, så det
// ligger alltid på en vit bricka, lika stor som de andra märkena.
const LOGGOR: Record<ReviewSource, { src: string; w: number; h: number; ordmarke?: boolean; bricka?: boolean }> = {
  brabyggare: { src: "/images/brabyggare-seal.png", w: 102, h: 102 },
  offerta: { src: "/images/kundfavorit-2025.png", w: 400, h: 420 },
  servicefinder: { src: "/images/servicefinder-ordmarke.png", w: 727, h: 110, ordmarke: true },
  google: { src: "/images/google-g.svg", w: 256, h: 262, bricka: true },
};

/** Googles G på vit bricka, för rader där betyget på Google står för sig. */
export function GoogleBricka({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <span className={`inline-flex shrink-0 items-center justify-center rounded-full bg-white ${className}`}>
      <Image src="/images/google-g.svg" alt="" width={256} height={262} unoptimized className="h-[58%] w-auto" />
    </span>
  );
}

export function Plattformslogga({
  source,
  liten = false,
  ljus = false,
}: {
  source: ReviewSource;
  liten?: boolean;
  /** På mörk yta: ordmärket inverteras och namnet blir ljust. */
  ljus?: boolean;
}) {
  const l = LOGGOR[source];
  const namn = SOURCE_META[source].label;
  if (l.ordmarke) {
    return (
      <Image
        src={l.src}
        alt={namn}
        width={l.w}
        height={l.h}
        className={`${liten ? "h-[15px]" : "h-[19px]"} w-auto ${ljus ? "brightness-0 invert" : ""}`}
      />
    );
  }
  return (
    <span className="inline-flex items-center gap-2.5">
      {l.bricka ? (
        <span
          className={`inline-flex items-center justify-center rounded-full bg-white border border-line ${liten ? "h-7 w-7" : "h-9 w-9"}`}
        >
          <Image src={l.src} alt="" width={l.w} height={l.h} unoptimized className={liten ? "h-4 w-auto" : "h-5 w-auto"} />
        </span>
      ) : (
        <Image src={l.src} alt="" width={l.w} height={l.h} className={liten ? "h-7 w-auto" : "h-9 w-auto"} />
      )}
      <span className={liten ? `type-caption font-semibold ${ljus ? "text-white/75" : "text-muted"}` : ""}>{namn}</span>
    </span>
  );
}

export default function Omdomeskort({
  omdome: o,
  visaDatum = false,
  className = "",
}: {
  omdome: Testimonial;
  /** Visar omdömets datum under namnet (på /omdomen). */
  visaDatum?: boolean;
  /** Bredd och snap sätts av raden kortet ligger i. */
  className?: string;
}) {
  return (
    <figure
      className={`group rounded-panel bg-white p-7 lg:p-9 flex flex-col border border-cream-strong transition-[transform,box-shadow] duration-300 ease-sands hover:-translate-y-1.5 hover:shadow-float ${className}`}
    >
      <span className="block text-[72px] leading-[0.6] font-extrabold text-sand h-8" aria-hidden="true">
        &rdquo;
      </span>
      <blockquote className="type-body-lg text-ink mt-5 flex-1">{o.text}</blockquote>
      <figcaption className="mt-7 pt-5 border-t border-line flex items-end justify-between gap-3">
        <span>
          <span className="block type-h5 text-ink">{o.name}</span>
          <span className="block type-caption text-subtle mt-0.5">
            {[o.tjanst, o.ort].filter(Boolean).join(" · ")}
          </span>
          {visaDatum && (
            <time dateTime={o.datumISO} className="block type-caption text-subtle mt-0.5">
              {o.datum}
            </time>
          )}
        </span>
        <span className="text-right">
          <Stjarnor storlek={13} />
          <span className="mt-2 flex justify-end">
            <Plattformslogga source={o.source} liten />
          </span>
        </span>
      </figcaption>
    </figure>
  );
}
