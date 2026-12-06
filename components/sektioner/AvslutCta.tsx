import type { ReactNode } from "react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import Etikett from "@/components/ui/Etikett";

/*
  Avslutande uppmaning på bild (dec 2026), som sista sektionen på
  startsidan. Bild i full bredd med marinblå toning, etikett, stor rubrik
  och antingen en knapp eller ett formulär (children) till höger. Ett
  formulär här ska vara LeadForm med `mork`, så att det blir glasfält och
  inte ett vitt kort på den mörka ytan.
*/
export default function AvslutCta({
  bild = "/images/hero-start-desktop.webp",
  etikett = "Sista steget",
  rubrik,
  ingress,
  knapp = "Boka kostnadsfri takkontroll",
  knappHref = "/offert",
  children,
  id,
}: {
  bild?: string;
  etikett?: ReactNode;
  rubrik: ReactNode;
  ingress?: ReactNode;
  /** Används när inget formulär skickas in. */
  knapp?: string;
  knappHref?: string;
  /** Formulär till höger. */
  children?: ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className="pa-morkt relative overflow-hidden bg-navy-deep text-white luft scroll-mt-20">
      <Image src={bild} alt="" fill sizes="100vw" className="glid object-cover" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(6,18,42,0.94) 0%, rgba(6,18,42,0.8) 50%, rgba(6,18,42,0.55) 100%)",
        }}
      />
      <div className="relative ram">
        <div
          className={
            children
              ? "grid lg:grid-cols-[1fr_480px] gap-10 lg:gap-20 items-center"
              : "max-w-3xl"
          }
        >
          <div className="fram">
            <Etikett ljus>{etikett}</Etikett>
            <h2 className="type-display text-white">{rubrik}</h2>
            {ingress && <p className="type-lead text-white/90 max-w-xl mt-6">{ingress}</p>}
            {!children && knapp && (
              <div className="mt-9">
                <ButtonLink href={knappHref} size="lg">
                  {knapp}
                </ButtonLink>
              </div>
            )}
          </div>
          {children && <div className="fram text-left">{children}</div>}
        </div>
      </div>
    </section>
  );
}
