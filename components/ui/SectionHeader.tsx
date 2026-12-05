import type { ReactNode } from "react";

/*
  Sektionens huvud: etikett, rubrik, ingress och en väg vidare till höger.
  Rubriken är alltid en H2 om inget annat anges.
*/
export default function SectionHeader({
  etikett,
  rubrik,
  ingress,
  sidan,
  centrerad = false,
  ljus = false,
  className = "mb-8 lg:mb-12",
}: {
  etikett?: ReactNode;
  rubrik: ReactNode;
  ingress?: ReactNode;
  /** Länk eller annat till höger om rubriken på bredare skärmar. */
  sidan?: ReactNode;
  centrerad?: boolean;
  /** På mörk yta. */
  ljus?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`${
        centrerad
          ? "text-center mx-auto max-w-3xl"
          : "flex flex-wrap items-end justify-between gap-x-8 gap-y-4"
      } ${className}`}
    >
      <div className={centrerad ? "" : "max-w-3xl"}>
        {etikett && (
          <p
            className={`type-eyebrow mb-3 ${
              ljus ? "text-brand-on-inverse" : "text-action"
            }`}
          >
            {etikett}
          </p>
        )}
        <h2 className={`type-h2 ${ljus ? "text-white" : "text-ink"}`}>
          {rubrik}
        </h2>
        {ingress && (
          <p
            className={`type-body-lg mt-4 max-w-[62ch] ${
              centrerad ? "mx-auto" : ""
            } ${ljus ? "text-on-inverse-muted" : "text-muted"}`}
          >
            {ingress}
          </p>
        )}
      </div>
      {sidan && !centrerad && <div className="shrink-0">{sidan}</div>}
    </div>
  );
}
