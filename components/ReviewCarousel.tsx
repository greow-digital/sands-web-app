import Svep from "@/components/ui/Svep";
import SectionHeader from "@/components/ui/SectionHeader";
import { ArrowLink } from "@/components/ui/Button";
import Omdomeskort from "@/components/Omdomeskort";
import { AVG_RATING, TOTAL_REVIEWS, startsidaTestimonials } from "@/lib/testimonials";

/*
  Omdömen som svepbar rad (dec 2026). Tidigare ett rullande band som inte
  gick att stoppa på mobil; nu samma omdömeskort och pilknappar som på
  startsidan. Kurerat takurval, se startsidaTestimonials. Hela samlingen
  finns på /omdomen.
*/
export default function ReviewCarousel({
  heading = "Vad våra kunder säger",
}: {
  heading?: string;
} = {}) {
  return (
    <section className="luft bg-cream overflow-hidden">
      <div className="ram">
        <SectionHeader
          className="fram mb-8 lg:mb-12"
          etikett={`${AVG_RATING} av 5 från ${TOTAL_REVIEWS} omdömen`}
          rubrik={heading}
          sidan={<ArrowLink href="/omdomen">Se alla omdömen</ArrowLink>}
        />
        {/* data-nosnippet: Google ska inte plocka omdömestext som snippet. */}
        <div className="fram -mx-4 sm:-mx-6 lg:mx-0" data-nosnippet>
          <Svep etikett="Omdömen">
            {startsidaTestimonials.map((o) => (
              <Omdomeskort
                key={`${o.name}-${o.datumISO}`}
                omdome={o}
                className="snap-start shrink-0 w-[84%] sm:w-[46%] lg:w-[400px]"
              />
            ))}
          </Svep>
        </div>
      </div>
    </section>
  );
}
