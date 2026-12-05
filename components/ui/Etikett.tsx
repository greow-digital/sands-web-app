import type { ReactNode } from "react";

/*
  Etikett över rubrik: tegelröd punkt (i sektioner) eller tegelröd linje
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
  /** Linje i stället för punkt, för hero. Texten blir då tegelröd. */
  linje?: boolean;
  className?: string;
}) {
  if (linje) {
    return (
      <p className={`type-eyebrow flex items-center gap-2.5 text-tegel ${className}`}>
        <span className="h-px w-8 bg-tegel" aria-hidden="true" />
        {children}
      </p>
    );
  }
  return (
    <p className={`type-eyebrow flex items-center gap-2.5 ${ljus ? "text-white/80" : "text-muted"} ${className}`}>
      <span className="h-2 w-2 shrink-0 rounded-full bg-tegel" aria-hidden="true" />
      {children}
    </p>
  );
}
