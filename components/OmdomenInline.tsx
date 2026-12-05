import Omdomeskort from "@/components/Omdomeskort";
import SectionHeader from "@/components/ui/SectionHeader";
import { ArrowLink } from "@/components/ui/Button";
import {
  AVG_RATING,
  TOTAL_REVIEWS,
  testimonials,
  type Testimonial,
} from "@/lib/testimonials";

interface OmdomenInlineProps {
  /** Rubrik ovanför omdömena */
  heading?: string;
  /**
   * Explicit urval. Sätts detta används listan rakt av, utan poängsättning.
   * Använd när sidan kräver att omdömena handlar om rätt sak, t.ex. bara
   * tak. Poängsättningen nedan väljer annars gärna ett välskrivet omdöme
   * om fasadmålning framför ett kortare om tak.
   */
  urval?: Testimonial[];
  /**
   * Begränsar vilka omdömen som får väljas, men behåller poängsättningen på
   * ort och grannkommun. Skicka `takTestimonials` på taksidor så väljs rätt
   * ort ur rätt ämne, i stället för ett välskrivet omdöme om fasadmålning.
   */
  pool?: Testimonial[];
  /** Prioritera omdömen från denna ort (delsträngsmatch) */
  ort?: string;
  /** Stadsdelar/kommundelar som räknas som samma ort (t.ex. Tullinge i Botkyrka) */
  delomraden?: string[];
  /** Grannkommuner som får näst högst prioritet när lokala omdömen saknas */
  narliggande?: string[];
  /** Prioritera omdömen vars text/tjänst innehåller något av dessa ord */
  match?: string[];
  /** Antal omdömen som visas (default 3) */
  limit?: number;
  /** Vit yta i stället för krämvit (för sidor där omgivningen är krämvit) */
  background?: boolean;
  /** Döljer länken till /omdomen, t.ex. på annonslandningssidor utan utgångar. */
  utanLank?: boolean;
}

function pickReviews(
  ort?: string,
  match?: string[],
  limit = 3,
  delomraden: string[] = [],
  narliggande: string[] = [],
  pool: Testimonial[] = testimonials
): Testimonial[] {
  const lokala = [ort, ...delomraden]
    .filter((o): o is string => Boolean(o))
    .map((o) => o.toLowerCase());
  const grannar = narliggande.map((o) => o.toLowerCase());

  const score = (t: Testimonial) => {
    let s = 0;
    const tOrt = t.ort?.toLowerCase();
    if (ort) {
      if (tOrt && lokala.some((o) => tOrt.includes(o))) {
        s += 6;
      } else if (tOrt && grannar.some((o) => tOrt.includes(o))) {
        s += 3;
      } else if (!tOrt) {
        // Omdömen utan ort påstår aldrig fel ort på en ortssida, så de
        // går före omdömen från en helt annan kommun.
        s += 2;
      }
    }
    if (match) {
      const hay = `${t.tjanst} ${t.text}`.toLowerCase();
      if (match.some((m) => hay.includes(m.toLowerCase()))) s += 1;
    }
    return s;
  };
  // Stabil sortering: högst poäng först, behåll annars ursprunglig ordning.
  return pool
    .map((t, i) => ({ t, i, s: score(t) }))
    .sort((a, b) => b.s - a.s || a.i - b.i)
    .slice(0, limit)
    .map((x) => x.t);
}

/*
  Omdömen som rad av omdömeskort (dec 2026), samma kort som på startsidan.
  Svepbar rad på mobil, rutnät på desktop. Urvalet och poängsättningen
  ovan är oförändrade.
*/
export default function OmdomenInline({
  heading = "Vad våra kunder säger",
  urval,
  pool,
  ort,
  delomraden,
  narliggande,
  match,
  limit = 3,
  background = false,
  utanLank = false,
}: OmdomenInlineProps) {
  const reviews =
    urval && urval.length > 0
      ? urval.slice(0, limit)
      : pickReviews(ort, match, limit, delomraden, narliggande, pool);

  // Krämvit yta som standard, så de vita korten syns. background ger vitt
  // i stället, för sidor där sektionen runt omkring redan är krämvit.
  const yta = background ? "bg-white" : "bg-cream";

  return (
    <section className={`luft overflow-hidden ${yta}`}>
      <div className="ram">
        <SectionHeader
          className="fram mb-8 lg:mb-12"
          etikett={`${AVG_RATING} av 5 från ${TOTAL_REVIEWS} omdömen`}
          rubrik={heading}
          sidan={!utanLank && <ArrowLink href="/omdomen">Se alla omdömen</ArrowLink>}
        />

        {/* data-nosnippet: Google ska inte plocka omdömestext som snippet. */}
        <div
          data-nosnippet
          tabIndex={0}
          role="group"
          aria-label="Omdömen från kunder, svep i sidled"
          className="fram -mx-4 sm:-mx-6 lg:mx-0 px-4 sm:px-6 lg:px-0 flex gap-4 lg:gap-6 overflow-x-auto snap-x snap-mandatory scroll-px-4 sm:scroll-px-6 pb-2 lg:pb-0 lg:overflow-visible lg:grid lg:grid-cols-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {reviews.map((o, i) => (
            <Omdomeskort
              key={`${o.name}-${o.datumISO}-${i}`}
              omdome={o}
              className="snap-start shrink-0 w-[84%] sm:w-[46%] lg:w-auto"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
