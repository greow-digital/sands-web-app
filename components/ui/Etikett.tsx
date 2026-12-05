import type { ReactNode } from "react";

/*
  Etikett över rubrik: sandfärgad punkt (i sektioner) eller sandfärgad linje
  (i hero) följd av versaler. Samma som startsidans och SectionHeaders.
*/
export default function Etikett({
  children,
  ljus = false,
  linje = false,
  className = "mb-4",
}: {
  children: ReactNode;
  /** På mörk yta. */
  ljus?: boolean;
  /** Linje i stället för punkt, för hero. Texten blir då sandfärgad. */
  linje?: boolean;
  className?: string;
}) {
  if (linje) {
    return (
      <p className={`type-eyebrow flex items-center gap-2.5 text-sand ${className}`}>
        <span className="h-px w-8 bg-sand" aria-hidden="true" />
        {children}
      </p>
    );
  }
  return (
    <p className={`type-eyebrow flex items-center gap-2.5 ${ljus ? "text-white/80" : "text-muted"} ${className}`}>
      <span className="h-2 w-2 shrink-0 rounded-full bg-sand" aria-hidden="true" />
      {children}
    </p>
  );
}
