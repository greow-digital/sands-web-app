import { Bock } from "@/components/Byggblock";

interface FormPromiseProps {
  /**
   * "pills": kompakt rad med tre löften, för hero.
   * "checklist": panel med rubrik och tre rader, för sektioner.
   */
  variant?: "pills" | "checklist";
  /**
   * "light" = för mörk yta (hero och marinblå sektioner).
   * "dark" = för ljus yta. Standard.
   */
  theme?: "light" | "dark";
  className?: string;
}

const LOFTEN = ["Kostnadsfri takkontroll på plats", "Helt utan förpliktelser", "Svar inom 72 h"];

/*
  Löftet under ett formulär (dec 2026). Bockar i stället för ikoner, och
  på mörk yta en glasruta i stället för ett vitt kort.
*/
export default function FormPromise({
  variant = "checklist",
  theme = "dark",
  className = "",
}: FormPromiseProps) {
  const ljus = theme === "light";

  if (variant === "pills") {
    return (
      <ul
        className={`flex flex-wrap items-center justify-center gap-x-5 gap-y-2 type-body-sm font-semibold ${
          ljus ? "text-white/90" : "text-body"
        } ${className}`}
      >
        {["Svar inom 72 h", "Kostnadsfritt", "Utan förpliktelser"].map((t) => (
          <li key={t} className="inline-flex items-center gap-2">
            <Bock ljus={ljus} />
            {t}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div
      className={`rounded-card p-6 ${
        ljus ? "border border-white/15 bg-white/[0.07] backdrop-blur-md" : "border border-cream-strong bg-cream"
      } ${className}`}
    >
      <p className={`type-label ${ljus ? "text-white" : "text-ink"}`}>
        Fast prisförslag inom 72 h efter takkontrollen
      </p>
      <ul className="mt-4 space-y-2.5">
        {LOFTEN.map((item) => (
          <li key={item} className={`flex items-start gap-3 type-body-sm ${ljus ? "text-white/85" : "text-body"}`}>
            <Bock ljus={ljus} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
