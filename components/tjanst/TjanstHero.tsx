import type { ReactNode } from "react";
import PageHero from "@/components/PageHero";
import OffertStart, { type OffertStartFran } from "@/components/OffertStart";
import TrustBadgesRow from "@/components/TrustBadgesRow";
import { Bock, Stjarnor } from "@/components/Byggblock";
import { AVG_RATING, TOTAL_REVIEWS } from "@/lib/testimonials";
import { company, stats } from "@/lib/company";

/*
  Tjänstesidornas hero (fas D, dec 2026), byggd som startsidans: bilden
  till höger med marinblå toning, genomskinlig meny, första frågan ur
  offertflödet som glasrutor och raden med betyg och nyckeltal. Märkena
  ligger som en vit rad direkt under, som på startsidan.

  Sidan ska ha `<Header overHero />` och ingen pt-16 på main.

  `formular` ersätter offertstarten på de sidor som inte handlar om tak
  (fasad, badrum, kök): där passar inte frågan om takärende, så det korta
  formuläret står kvar i heron, i glasfält.

  data-hero-anchor: mobilbaren i botten tar över när blocket skrollat ur
  bild, som på startsidan.
*/
type Arende = "byta" | "lagga-om" | "lackage" | "annat";

export default function TjanstHero({
  etikett,
  rubrik,
  rubrikAccent,
  ingress,
  smulor,
  bild,
  bildAlt,
  sida,
  fran = "tjanst",
  forval = "byta",
  formular,
}: {
  etikett: string;
  rubrik: string;
  rubrikAccent?: string;
  ingress: ReactNode;
  smulor: { label: string; href?: string }[];
  bild?: string;
  bildAlt?: string;
  /** Sidans adress, t.ex. /tjanster/betongtak. Följer med leaden. */
  sida: string;
  fran?: OffertStartFran;
  forval?: Arende;
  /** Formulär i högerkolumnen i stället för offertstarten. */
  formular?: ReactNode;
}) {
  const fakta = (
    <>
      <p className="flex items-center gap-2.5">
        <Stjarnor storlek={15} />
        <span>
          <span className="font-bold text-white">{AVG_RATING} av 5</span> från {TOTAL_REVIEWS} omdömen
        </span>
      </p>
      <p className="flex items-center gap-2">
        <Bock ljus />
        <span>
          <span className="font-bold text-white">{stats.tak}</span> utförda tak sedan {company.grundades}
        </span>
      </p>
      {!formular && (
        <p className="hidden sm:flex items-center gap-2">
          <Bock ljus />
          Upp till 30 års garanti, Monier Tätt tak
        </p>
      )}
    </>
  );

  return (
    <>
      <PageHero
        underMeny
        lage="mork"
        eyebrow={etikett}
        title={rubrik}
        titleAccent={rubrikAccent}
        description={ingress}
        breadcrumbs={smulor}
        backgroundImage={bild}
        imageAlt={bildAlt}
        under={
          formular ? undefined : (
            <div id="formular" className="scroll-mt-20" data-hero-anchor>
              <OffertStart fran={fran} sida={sida} forval={forval} />
            </div>
          )
        }
        aside={
          formular ? (
            <div id="formular" className="scroll-mt-24" data-hero-anchor>
              {formular}
            </div>
          ) : undefined
        }
        fakta={fakta}
      />
      <section className="bg-white border-b border-line">
        <div className="ram py-7 lg:py-9">
          <TrustBadgesRow className="sm:!justify-center lg:gap-6" />
        </div>
      </section>
    </>
  );
}
