import type { ReactNode } from "react";

/*
  Tabell som fungerar på 375 px (dec 2026), för pris- och
  livslängdstabeller. På desktop en vanlig tabell med tunna linjer. Under
  sm blir varje rad ett kort där första cellen är rubrik och övriga celler
  står som rader med kolumnens namn till vänster. Samma DOM i båda lägena,
  så innehållet finns en gång för sökmotorer och skärmläsare.

  `markerad` lyfter en rad (t.ex. det vanligaste valet) med en tegelröd
  kant och en etikett.
*/
export type Kolumn = {
  rubrik: string;
  /** Högerställd, för siffror. */
  siffra?: boolean;
};

export default function Tabell({
  kolumner,
  rader,
  markerad,
  markering = "Vanligast",
  beskrivning,
  fotnot,
  ljus = false,
  className = "",
}: {
  kolumner: Kolumn[];
  rader: ReactNode[][];
  /** Index för raden som lyfts fram. */
  markerad?: number;
  /** Etikett på den markerade raden. */
  markering?: string;
  /** Tabellens namn för skärmläsare. */
  beskrivning?: string;
  fotnot?: ReactNode;
  /** På mörk yta. */
  ljus?: boolean;
  className?: string;
}) {
  const kant = ljus ? "border-white/15" : "border-line";
  return (
    <div className={className}>
      <table className="w-full border-collapse text-left">
        {beskrivning && <caption className="sr-only">{beskrivning}</caption>}
        <thead className="max-sm:sr-only">
          <tr className={`border-b-2 ${ljus ? "border-white/30" : "border-ink"}`}>
            {kolumner.map((k) => (
              <th
                key={k.rubrik}
                scope="col"
                className={`type-eyebrow py-4 px-4 first:pl-0 last:pr-0 ${k.siffra ? "text-right" : ""} ${
                  ljus ? "text-white/70" : "text-muted"
                }`}
              >
                {k.rubrik}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="max-sm:flex max-sm:flex-col max-sm:gap-3">
          {rader.map((rad, r) => {
            const aktiv = r === markerad;
            return (
              <tr
                key={r}
                className={`group transition-colors duration-200 max-sm:block max-sm:rounded-card max-sm:border max-sm:p-5 sm:border-b ${kant} ${
                  aktiv
                    ? ljus
                      ? "max-sm:border-tegel bg-white/[0.06]"
                      : "max-sm:border-tegel max-sm:bg-white sm:bg-cream"
                    : ljus
                      ? "sm:hover:bg-white/[0.04] max-sm:bg-white/[0.04]"
                      : "sm:hover:bg-cream max-sm:bg-white"
                }`}
              >
                {rad.map((cell, c) => {
                  const k = kolumner[c];
                  if (c === 0) {
                    return (
                      <th
                        key={c}
                        scope="row"
                        className={`type-h5 py-5 px-4 pl-0 sm:pl-0 align-top max-sm:flex max-sm:items-center max-sm:justify-between max-sm:gap-3 max-sm:p-0 max-sm:pb-3 max-sm:mb-1 max-sm:border-b ${kant} ${
                          ljus ? "text-white" : "text-ink"
                        } ${aktiv ? "sm:relative sm:pl-4 sm:before:absolute sm:before:left-0 sm:before:top-4 sm:before:bottom-4 sm:before:w-[3px] sm:before:rounded-full sm:before:bg-tegel" : ""}`}
                      >
                        <span>{cell}</span>
                        {aktiv && (
                          <span className="type-eyebrow text-tegel sm:block sm:mt-1.5">{markering}</span>
                        )}
                      </th>
                    );
                  }
                  return (
                    <td
                      key={c}
                      className={`type-body py-5 px-4 last:pr-0 align-top max-sm:flex max-sm:items-baseline max-sm:justify-between max-sm:gap-4 max-sm:p-0 max-sm:py-2 ${
                        k?.siffra ? "sm:text-right tabular-nums font-semibold" : ""
                      } ${ljus ? "text-white/85" : "text-body"}`}
                    >
                      <span className={`sm:hidden type-body-sm ${ljus ? "text-white/60" : "text-subtle"}`} aria-hidden="true">
                        {k?.rubrik}
                      </span>
                      <span className="max-sm:text-right">{cell}</span>
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
      {fotnot && <p className={`type-caption mt-4 ${ljus ? "text-white/60" : "text-subtle"}`}>{fotnot}</p>}
    </div>
  );
}
