import type { ReactNode } from "react";
import Image from "next/image";
import Etikett from "@/components/ui/Etikett";

/*
  Bild med text bredvid (dec 2026), som läckagesektionen på startsidan.
  Bilden står på en förskjuten sandfärgad platta och zoomar långsamt vid
  hover. På mobil kommer bilden först. `bildTillHoger` byter sida på
  desktop med order-klasser, så DOM-ordningen är densamma. `under` är en
  valfri panel i full bredd under bilden och texten, i samma sektion
  (landningssidornas lista över vad som ingår).
*/
export default function BildText({
  bild,
  alt,
  etikett,
  rubrik,
  children,
  handling,
  under,
  bildTillHoger = false,
  yta = "vit",
  platta = true,
  id,
}: {
  bild: string;
  alt: string;
  etikett?: ReactNode;
  rubrik: ReactNode;
  /** Brödtexten. */
  children: ReactNode;
  /** Knappar och länkar under texten. */
  handling?: ReactNode;
  /** Panel i full bredd under bilden och texten. */
  under?: ReactNode;
  bildTillHoger?: boolean;
  yta?: "vit" | "kram";
  /** Den sandfärgade plattan bakom bilden. */
  platta?: boolean;
  id?: string;
}) {
  return (
    <section id={id} className={`luft overflow-hidden ${yta === "kram" ? "bg-cream" : "bg-white"}`}>
      <div className="ram">
        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-20 items-center">
          <div className={`fram relative ${bildTillHoger ? "lg:order-2" : ""}`}>
            {platta && (
              <span
                className={`absolute -bottom-4 lg:-bottom-6 h-2/3 w-2/3 rounded-panel bg-sand ${
                  bildTillHoger ? "-right-4 lg:-right-6" : "-left-4 lg:-left-6"
                }`}
                aria-hidden="true"
              />
            )}
            <div className="group relative aspect-[4/3] lg:aspect-[5/4] rounded-panel overflow-hidden bg-navy">
              <Image
                src={bild}
                alt={alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-sands group-hover:scale-[1.04]"
              />
            </div>
          </div>
          <div className={`fram ${bildTillHoger ? "lg:order-1" : ""}`}>
            {etikett && <Etikett>{etikett}</Etikett>}
            <h2 className="type-h2 text-ink mb-7">{rubrik}</h2>
            <div className="type-body-lg text-muted space-y-5">{children}</div>
            {handling && (
              <div className="mt-9 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-7 gap-y-2">{handling}</div>
            )}
          </div>
        </div>
        {under && <div className="fram mt-14 lg:mt-24">{under}</div>}
      </div>
    </section>
  );
}
