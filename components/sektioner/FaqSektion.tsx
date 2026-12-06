import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/Button";
import Etikett from "@/components/ui/Etikett";
import { Fragor, type Fraga } from "@/components/Byggblock";

/*
  FAQ-sektion (dec 2026), som på startsidan. Rubriken och knappen står
  kvar till vänster medan frågorna skrollar förbi på desktop. Svaren är
  hopfällda (beslut 6 dec 2026, Erik): de ligger i <details>, alltså i
  sidans HTML utan JavaScript, så sökmotorer och AI-crawlers läser dem
  ändå. `hopfalld={false}` visar dem öppna.

  Ingen FAQPage-JSON-LD här. Sidan lägger schemat själv, så att det speglar
  exakt de frågor sidan visar och inte dubbleras.
*/


export default function FaqSektion({
  fragor,
  rubrik,
  etikett = "Vanliga frågor",
  knapp = "Boka kostnadsfri takkontroll",
  knappHref = "/offert",
  ingress,
  yta = "vit",
  hopfalld = true,
  id,
}: {
  fragor: Fraga[];
  rubrik: ReactNode;
  etikett?: ReactNode;
  /** Knapptext. Tom sträng tar bort knappen. */
  knapp?: string;
  knappHref?: string;
  ingress?: ReactNode;
  yta?: "vit" | "kram";
  /** Svaren fälls ihop. Standard på hela sajten sedan 6 dec 2026. */
  hopfalld?: boolean;
  id?: string;
}) {
  return (
    <section id={id} className={`luft scroll-mt-24 ${yta === "kram" ? "bg-cream" : "bg-white"}`}>
      <div className="ram">
        <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-8 lg:gap-24 items-start">
          <div className="fram lg:sticky lg:top-28">
            <Etikett>{etikett}</Etikett>
            <h2 className="type-h2 text-ink">{rubrik}</h2>
            {ingress && <p className="type-body-lg text-muted mt-5">{ingress}</p>}
            {knapp && (
              <div className="hidden lg:block mt-9">
                <ButtonLink href={knappHref} size="lg">
                  {knapp}
                </ButtonLink>
              </div>
            )}
          </div>
          <div className="fram">
            <Fragor fragor={fragor} oppen={!hopfalld} />
            {knapp && (
              <div className="lg:hidden mt-8">
                <ButtonLink href={knappHref} size="lg" full>
                  {knapp}
                </ButtonLink>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
