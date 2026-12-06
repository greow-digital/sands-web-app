import type { ReactNode } from "react";

/*
  Numrerade stegkort (dec 2026), som "Vad händer härnäst?" på /offert.
  Stor siffra, rubrik och text. Vid hover lyfter kortet, en sandfärgad linje
  växer fram överst och siffran blir sandfärgad. På mörk yta är korten
  glasrutor.
*/
export type Steg = { rubrik: ReactNode; text: ReactNode };

export default function Stegkort({
  steg,
  ljus = false,
  kolumner = 3,
  className = "",
}: {
  steg: Steg[];
  /** På mörk yta. */
  ljus?: boolean;
  /** Kort i bredd på desktop. */
  kolumner?: 2 | 3 | 4;
  className?: string;
}) {
  const grid = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[kolumner];
  return (
    <ol className={`grid ${grid} gap-4 lg:gap-6 ${className}`}>
      {steg.map((s, i) => (
        <li
          key={i}
          className={`group relative overflow-hidden rounded-panel p-7 lg:p-9 transition-[transform,box-shadow,background-color,border-color] duration-300 ease-sands hover:-translate-y-1.5 ${
            ljus
              ? "border border-white/15 bg-white/[0.07] backdrop-blur-md hover:bg-white/[0.12] hover:border-white/30"
              : "bg-white border border-cream-strong hover:shadow-float"
          }`}
        >
          <span
            className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-sand transition-transform duration-500 ease-sands group-hover:scale-x-100"
            aria-hidden="true"
          />
          <p
            className={`text-[56px] leading-none font-extrabold tracking-[-0.04em] tabular-nums transition-colors duration-300 group-hover:text-sand ${
              ljus ? "text-white/20" : "text-navy/15"
            }`}
            aria-hidden="true"
          >
            {String(i + 1).padStart(2, "0")}
          </p>
          <h3 className={`type-h4 mt-6 ${ljus ? "text-white" : "text-ink"}`}>{s.rubrik}</h3>
          <div className={`type-body mt-2 ${ljus ? "text-white/80" : "text-body"}`}>{s.text}</div>
        </li>
      ))}
    </ol>
  );
}
