import type { ReactNode } from "react";
import { Bock } from "@/components/Byggblock";

/*
  Punktlista med blå bock (fas D, dec 2026), för "Vad ingår" på
  tjänstesidorna. Samma bock som i startsidans takpaket.
*/
export default function Bocklista({
  punkter,
  kolumner = 1,
  ljus = false,
  className = "",
}: {
  punkter: ReactNode[];
  kolumner?: 1 | 2;
  /** På mörk yta. */
  ljus?: boolean;
  className?: string;
}) {
  return (
    <ul className={`grid gap-x-8 gap-y-3.5 ${kolumner === 2 ? "sm:grid-cols-2" : ""} ${className}`}>
      {punkter.map((p, i) => (
        <li key={i} className={`flex items-start gap-3 text-[15px] leading-snug ${ljus ? "text-white/90" : "text-body"}`}>
          <Bock ljus={ljus} />
          <span>{p}</span>
        </li>
      ))}
    </ul>
  );
}
