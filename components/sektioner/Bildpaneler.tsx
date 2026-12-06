import Link from "next/link";
import Image from "next/image";
import Pilbricka from "@/components/ui/Pilbricka";

/*
  Höga bildpaneler i rad (dec 2026), som taktyperna på startsidan. På
  desktop vidgas panelen man pekar på och visar texten, de andra krymper.
  Den första är vidgad när ingen pekas på. På mobil ligger de två och två
  med texten synlig.
*/
export type Bildpanel = {
  href: string;
  rubrik: string;
  text?: string;
  /** Liten sandfärgad rad under rubriken, t.ex. ett riktpris. */
  rad?: string;
  bild?: string;
};

export default function Bildpaneler({
  paneler,
  hojd = "lg:h-[520px]",
  className = "",
}: {
  paneler: Bildpanel[];
  /** Höjd på desktop. */
  hojd?: string;
  className?: string;
}) {
  const manga = paneler.length > 4;
  return (
    <div className={`grid grid-cols-2 gap-3 sm:gap-4 lg:flex lg:gap-4 ${hojd} group/paneler ${className}`}>
      {paneler.map((p, i) => (
        <Link
          key={p.href}
          href={p.href}
          className={`pa-morkt group relative block overflow-hidden rounded-card lg:rounded-panel bg-navy aspect-[3/4] lg:aspect-auto lg:min-w-0 lg:flex-1 lg:transition-[flex-grow] lg:duration-500 lg:ease-sands lg:hover:flex-[2.6] lg:focus-visible:flex-[2.6] ${
            i === 0 ? "lg:group-[:not(:hover):not(:focus-within)]/paneler:flex-[2.6]" : ""
          } ${paneler.length % 2 === 1 && i === paneler.length - 1 ? "max-lg:col-span-2 max-lg:aspect-[3/2]" : ""}`}
        >
          {p.bild && (
            <Image
              src={p.bild}
              alt=""
              fill
              sizes="(max-width: 1024px) 50vw, 40vw"
              className="object-cover transition-transform duration-700 ease-sands group-hover:scale-[1.05]"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/95 via-navy-deep/30 to-transparent" aria-hidden="true" />
          <Pilbricka className="absolute top-3 right-3 lg:top-5 lg:right-5" />
          <div className={`absolute inset-x-0 bottom-0 p-4 sm:p-5 text-white ${manga ? "lg:p-5" : "lg:p-7"}`}>
            <h3 className={`type-h4 lg:whitespace-nowrap ${manga ? "lg:text-[22px]" : "lg:text-[28px]"}`}>{p.rubrik}</h3>
            {/* Raden och texten syns alltid på mobil. På desktop fälls de
                ut i den panel som är vidgad. */}
            {(p.rad || p.text) && (
              <div
                className={`mt-1.5 lg:w-[320px] lg:grid lg:transition-[grid-template-rows,opacity] lg:duration-500 lg:ease-sands lg:grid-rows-[0fr] lg:opacity-0 lg:group-hover:grid-rows-[1fr] lg:group-hover:opacity-100 lg:group-focus-visible:grid-rows-[1fr] lg:group-focus-visible:opacity-100 ${
                  i === 0
                    ? "lg:group-[:not(:hover):not(:focus-within)]/paneler:grid-rows-[1fr] lg:group-[:not(:hover):not(:focus-within)]/paneler:opacity-100"
                    : ""
                }`}
              >
                <div className="lg:overflow-hidden">
                  {p.rad && <p className="type-caption text-sand">{p.rad}</p>}
                  {p.text && <p className="type-body-sm text-white/85 mt-1 max-lg:line-clamp-4">{p.text}</p>}
                </div>
              </div>
            )}
          </div>
        </Link>
      ))}
    </div>
  );
}
