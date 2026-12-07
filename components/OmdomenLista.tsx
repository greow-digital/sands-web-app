"use client";

import { useState } from "react";
import Omdomeskort, { Plattformslogga } from "@/components/Omdomeskort";
import { Button } from "@/components/ui/Button";
import { PLATFORM_STATS, type ReviewSource, type Testimonial } from "@/lib/testimonials";

/*
  Alla omdömen på /omdomen (dec 2026, fas F): samma omdömeskort som på
  resten av sajten, filter per plattform och "visa fler" i stället för
  hela listan på en gång. Alla omdömen finns i HTML:en från start, de som
  inte visas än är bara dolda.
*/

const FORSTA = 12;
const STEG = 12;

type Filter = "alla" | ReviewSource;

export default function OmdomenLista({ omdomen }: { omdomen: Testimonial[] }) {
  const [filter, setFilter] = useState<Filter>("alla");
  const [antal, setAntal] = useState(FORSTA);

  const nyckel = (o: Testimonial, i: number) => `${o.name}-${o.datumISO}-${i}`;
  const traffar = omdomen
    .map((o, i) => ({ o, k: nyckel(o, i) }))
    .filter(({ o }) => filter === "alla" || o.source === filter);
  const synliga = new Set(traffar.slice(0, antal).map((t) => t.k));
  const kvar = traffar.length - synliga.size;

  // Bara plattformar som har omdömen i banken får ett filter.
  const plattformar = PLATFORM_STATS.filter((p) => omdomen.some((o) => o.source === p.source));

  const valj = (f: Filter) => {
    setFilter(f);
    setAntal(FORSTA);
  };

  const knapp = (vald: boolean) =>
    `shrink-0 inline-flex items-center h-12 px-5 rounded-full border type-label transition-colors duration-200 ease-sands ${
      vald ? "bg-white border-navy shadow-raised ring-1 ring-navy text-ink" : "bg-white border-cream-strong text-ink hover:border-navy"
    }`;

  return (
    <div>
      <div
        role="group"
        aria-label="Filtrera omdömen på plattform"
        className="-mx-4 sm:-mx-6 lg:mx-0 px-4 sm:px-6 lg:px-0 flex gap-2 overflow-x-auto lg:flex-wrap py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <button
          type="button"
          aria-pressed={filter === "alla"}
          onClick={() => valj("alla")}
          className={`shrink-0 inline-flex items-center h-12 px-6 rounded-full border type-label transition-colors duration-200 ease-sands ${
            filter === "alla" ? "bg-navy border-navy text-white" : "bg-white border-cream-strong text-ink hover:border-navy"
          }`}
        >
          Alla
        </button>
        {plattformar.map((p) => (
          <button
            key={p.source}
            type="button"
            aria-pressed={filter === p.source}
            onClick={() => valj(p.source)}
            className={knapp(filter === p.source)}
          >
            <Plattformslogga source={p.source} liten />
          </button>
        ))}
      </div>

      <p className="type-body-sm text-muted mt-5 lg:mt-6 tabular-nums" aria-live="polite">
        Visar {synliga.size} av {traffar.length} omdömen
      </p>

      {/* data-nosnippet: Google ska inte plocka omdömestext som snippet. */}
      <div data-nosnippet className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
        {omdomen.map((o, i) => {
          const k = nyckel(o, i);
          return (
            <Omdomeskort
              key={k}
              omdome={o}
              visaDatum
              className={synliga.has(k) ? "" : "hidden"}
            />
          );
        })}
      </div>

      {kvar > 0 && (
        <div className="mt-10 lg:mt-14 flex justify-center">
          <Button variant="secondary" size="lg" onClick={() => setAntal((n) => n + STEG)}>
            Visa fler omdömen
          </Button>
        </div>
      )}
    </div>
  );
}
