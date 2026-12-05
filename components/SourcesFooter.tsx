import { ArrowUpRight } from "lucide-react";
import Etikett from "@/components/ui/Etikett";

interface SourcesFooterProps {
  /** Vilka källor som faktiskt refereras på sidan. Default = alla. */
  show?: ("rot" | "bygglov" | "taksakerhet" | "monier")[];
}

const SOURCES = {
  rot: {
    label: "ROT-avdrag",
    name: "Skatteverket: Belopp och procent 2026",
    url: "https://www.skatteverket.se/privat/skatter/beloppochprocent/2026.4.1522bf3f19aea8075ba21.html",
  },
  bygglov: {
    label: "Bygglov för takbyte (1 dec 2025)",
    name: "Boverket: Nytt regelverk för bygglov",
    url: "https://www.boverket.se/sv/PBL-kunskapsbanken/nyheter-pa-pbl-kunskapsbanken/nu-galler-nytt-regelverk-for-bygglov/",
  },
  taksakerhet: {
    label: "Taksäkerhet och snörasskydd",
    name: "Boverket: Taksäkerhet (BBR)",
    url: "https://www.boverket.se/sv/PBL-kunskapsbanken/regler-om-byggande/boverkets-byggregler/sakerhet-vid-anvandning/taksakerhet/",
  },
  monier: {
    label: "Monier Tätt tak-garanti",
    name: "BMI Sverige: Garantier",
    url: "https://bmisverige.se/garantier/tatt-tak-garanti",
  },
} as const;

// Källorna längst ned på sidan (dec 2026): krämvit yta, etikett och
// länkarna i två spalter med en liten pil som visar att de leder bort.
export default function SourcesFooter({
  show = ["rot", "bygglov", "taksakerhet", "monier"],
}: SourcesFooterProps) {
  return (
    <section className="py-14 lg:py-20 bg-cream border-t border-cream-strong">
      <div className="ram">
        <div className="grid lg:grid-cols-[minmax(0,420px)_1fr] gap-6 lg:gap-20">
          <div>
            <Etikett className="mb-3">Källor och gällande regler</Etikett>
            <p className="type-body-sm text-muted max-w-prose">
              Innehållet på denna sida är baserat på officiella källor och senast
              uppdaterat 2026. Reglerna kan ändras, så hör gärna av dig om du vill
              ha aktuell info inför ditt projekt.
            </p>
          </div>
          <ul className="grid sm:grid-cols-2 border-t border-cream-strong">
            {show.map((key) => {
              const src = SOURCES[key];
              return (
                <li key={key} className="border-b border-cream-strong">
                  <a
                    href={src.url}
                    target="_blank"
                    rel="nofollow noopener"
                    className="group flex items-start justify-between gap-4 py-4 sm:pr-6"
                  >
                    <span>
                      <span className="block type-label text-ink group-hover:text-action transition-colors">
                        {src.label}
                      </span>
                      <span className="block type-caption text-subtle mt-0.5">{src.name}</span>
                    </span>
                    <ArrowUpRight
                      size={16}
                      aria-hidden="true"
                      className="shrink-0 mt-0.5 text-subtle transition-[color,transform] duration-200 ease-sands group-hover:text-action group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
