"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "@/components/SanityImage";
import Pilbricka from "@/components/ui/Pilbricka";
import { Button } from "@/components/ui/Button";
import ProjektCardVideo from "@/components/ProjektCardVideo";

/*
  Projektlistan på /projekt (dec 2026, fas F): höga bildkort med texten
  ovanpå, filter per taktyp och "visa fler" i stället för hela listan på en
  gång.

  Alla kort finns i HTML:en från start, också de som inte visas än. De är
  bara dolda, så varje projektsida behåller sin interna länk från /projekt
  och bilderna (lazy) hämtas först när kortet visas.
*/

export type GalleriProjekt = {
  id: string;
  slug: string;
  /** "Tegeltak, Bromma" */
  rubrik: string;
  typ: string | null;
  /** "180 kvm · 2025" */
  fakta: string;
  alt: string;
  bild: string;
  /** Större beskärning, för det första kortet på desktop. */
  bildStor: string;
  lqip: string | null;
  video: string | null;
};

const ALLA = "alla";
const OVRIGT = "ovrigt";
const FORSTA = 9;
const STEG = 9;

export default function ProjektGalleri({ projekt }: { projekt: GalleriProjekt[] }) {
  const [filter, setFilter] = useState<string>(ALLA);
  const [antal, setAntal] = useState(FORSTA);

  // Taktyperna som faktiskt finns, vanligast först. Projekt utan taktyp
  // (altan, pool, markarbete) samlas under Övrigt.
  const val = useMemo(() => {
    const perTyp = new Map<string, number>();
    let utan = 0;
    for (const p of projekt) {
      if (p.typ) perTyp.set(p.typ, (perTyp.get(p.typ) ?? 0) + 1);
      else utan += 1;
    }
    const typer = [...perTyp.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "sv"))
      .map(([typ, n]) => ({ id: typ, namn: typ, n }));
    return [
      { id: ALLA, namn: "Alla", n: projekt.length },
      ...typer,
      ...(utan > 0 && typer.length > 0 ? [{ id: OVRIGT, namn: "Övrigt", n: utan }] : []),
    ];
  }, [projekt]);

  const passar = (p: GalleriProjekt) =>
    filter === ALLA || (filter === OVRIGT ? !p.typ : p.typ === filter);

  const traffar = projekt.filter(passar);
  const synliga = new Set(traffar.slice(0, antal).map((p) => p.id));
  const forstaId = traffar.length >= 3 ? traffar[0].id : null;
  const kvar = traffar.length - synliga.size;

  const valj = (id: string) => {
    setFilter(id);
    setAntal(FORSTA);
  };

  return (
    <div>
      {val.length > 2 && (
        <div
          role="group"
          aria-label="Filtrera projekt på taktyp"
          className="-mx-4 sm:-mx-6 lg:mx-0 px-4 sm:px-6 lg:px-0 flex gap-2 overflow-x-auto lg:flex-wrap pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {val.map((v) => {
            const vald = v.id === filter;
            return (
              <button
                key={v.id}
                type="button"
                aria-pressed={vald}
                onClick={() => valj(v.id)}
                className={`shrink-0 inline-flex items-center gap-2.5 h-12 pl-5 pr-2.5 rounded-full border type-label transition-colors duration-200 ease-sands ${
                  vald
                    ? "bg-navy border-navy text-white"
                    : "bg-white border-line-strong text-ink hover:border-navy"
                }`}
              >
                {v.namn}
                <span
                  className={`inline-flex h-7 min-w-7 items-center justify-center rounded-full px-2 type-caption font-bold tabular-nums ${
                    vald ? "bg-white/15 text-white" : "bg-cream text-muted"
                  }`}
                >
                  {v.n}
                </span>
              </button>
            );
          })}
        </div>
      )}

      <p className="type-body-sm text-muted mt-5 lg:mt-6 tabular-nums" aria-live="polite">
        Visar {synliga.size} av {traffar.length} projekt
      </p>

      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 lg:auto-rows-[500px] xl:auto-rows-[530px]">
        {projekt.map((p) => {
          const stor = p.id === forstaId;
          return (
            <Link
              key={p.id}
              href={`/projekt/${p.slug}`}
              hidden={!synliga.has(p.id)}
              className={`group relative block overflow-hidden rounded-panel bg-navy aspect-[4/3] sm:aspect-[4/5] lg:aspect-auto ${
                stor ? "sm:col-span-2 sm:aspect-[16/10] lg:row-span-2 lg:aspect-auto" : ""
              }`}
            >
              <Image
                src={stor ? p.bildStor : p.bild}
                alt={p.alt}
                fill
                sizes={
                  stor
                    ? "(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 880px"
                    : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 430px"
                }
                className="object-cover projekt-img transition-transform duration-700 ease-sands group-hover:scale-105"
                placeholder={p.lqip ? "blur" : "empty"}
                blurDataURL={p.lqip ?? undefined}
              />
              {p.video && synliga.has(p.id) && <ProjektCardVideo src={p.video} />}
              <div
                className="absolute inset-0 z-[2] bg-gradient-to-t from-navy-deep/95 via-navy-deep/25 to-transparent"
                aria-hidden="true"
              />
              <Pilbricka className="absolute z-[3] top-4 right-4 lg:top-5 lg:right-5" />
              <div className="absolute z-[3] inset-x-0 bottom-0 p-6 lg:p-7 text-white">
                {p.typ && (
                  <span className="inline-flex items-center h-7 px-3 rounded-full border border-white/25 bg-white/10 backdrop-blur-md type-caption font-semibold">
                    {p.typ}
                  </span>
                )}
                <h2 className={`${stor ? "type-h3 lg:text-[34px] lg:leading-[1.1]" : "type-h4"} text-white mt-3`}>
                  {p.rubrik}
                </h2>
                {p.fakta && <p className="type-body-sm text-white/75 mt-1 tabular-nums">{p.fakta}</p>}
              </div>
            </Link>
          );
        })}
      </div>

      {kvar > 0 && (
        <div className="mt-10 lg:mt-14 flex justify-center">
          <Button variant="secondary" size="lg" onClick={() => setAntal((n) => n + STEG)}>
            Visa fler projekt
          </Button>
        </div>
      )}
    </div>
  );
}
