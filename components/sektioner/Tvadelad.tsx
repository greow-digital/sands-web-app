import type { ReactNode } from "react";
import Etikett from "@/components/ui/Etikett";

/*
  Tvådelad textsektion (fas D, dec 2026), samma uppställning som
  FAQ-sektionen: etikett och rubrik står kvar till vänster på desktop
  medan innehållet till höger skrollar förbi. För längre löptext med
  listor och tabeller, där en sidospalt med formulär låg tidigare.
*/
export default function Tvadelad({
  etikett,
  rubrik,
  ingress,
  vanster,
  children,
  yta = "vit",
  id,
  className = "",
}: {
  etikett?: ReactNode;
  rubrik: ReactNode;
  ingress?: ReactNode;
  /** Under rubriken i vänsterspalten, t.ex. en knapp. */
  vanster?: ReactNode;
  children: ReactNode;
  yta?: "vit" | "kram";
  id?: string;
  className?: string;
}) {
  return (
    <section id={id} className={`luft scroll-mt-20 ${yta === "kram" ? "bg-cream" : "bg-white"} ${className}`}>
      <div className="ram">
        <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-8 lg:gap-24 items-start">
          <div className="fram lg:sticky lg:top-28">
            {etikett && <Etikett>{etikett}</Etikett>}
            <h2 className="type-h2 text-ink">{rubrik}</h2>
            {ingress && <div className="type-body-lg text-muted mt-5">{ingress}</div>}
            {vanster && <div className="mt-8">{vanster}</div>}
          </div>
          <div className="fram min-w-0">{children}</div>
        </div>
      </div>
    </section>
  );
}
