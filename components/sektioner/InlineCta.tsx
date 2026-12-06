import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/Button";
import Etikett from "@/components/ui/Etikett";

/*
  Uppmaning mitt i en artikel eller sektion (dec 2026). Marinblå panel med
  etikett, rubrik, en rad text och en knapp. Ersätter de ljusblå rutorna
  med ikon. Används av TakkontrollInlineCta och TaktestInlineCta.
*/
export default function InlineCta({
  etikett,
  rubrik,
  text,
  href,
  knapp,
  className = "",
}: {
  etikett: ReactNode;
  rubrik: ReactNode;
  text: ReactNode;
  href: string;
  knapp: string;
  className?: string;
}) {
  return (
    <aside
      className={`pa-morkt relative overflow-hidden rounded-panel bg-navy text-white p-7 sm:p-9 ${className}`}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(60% 90% at 100% 0%, rgba(43,116,252,0.32), transparent 70%)" }}
        aria-hidden="true"
      />
      <div className="relative flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-10">
        <div className="max-w-xl">
          <Etikett ljus className="mb-3">
            {etikett}
          </Etikett>
          <p className="type-h3 text-white">{rubrik}</p>
          <p className="type-body text-white/80 mt-2.5">{text}</p>
        </div>
        <ButtonLink href={href} size="lg" className="self-start lg:self-end shrink-0">
          {knapp}
        </ButtonLink>
      </div>
    </aside>
  );
}
