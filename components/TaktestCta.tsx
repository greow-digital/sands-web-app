import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import Etikett from "@/components/ui/Etikett";

// Delad panel: takbild med diagonal kant till vänster, marinblå panel till
// höger (dec 2026, tidigare klarblå: blått är knappfärg, inte yta).
// Server-komponent (ingen interaktivitet). Länkar till /taktest.
export default function TaktestCta() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="ram">
        <div className="fram group relative rounded-panel overflow-hidden bg-navy shadow-float">
          {/* Bild */}
          <div className="relative h-52 sm:h-72 lg:h-auto lg:absolute lg:inset-y-0 lg:left-0 lg:w-[52%] overflow-hidden">
            <Image
              src="/images/bromma-tak-takbyte.webp"
              alt="Takbyte på villa i Bromma, sett från ovan"
              fill
              sizes="(max-width: 1024px) 100vw, 700px"
              className="object-cover transition-transform duration-[900ms] ease-sands group-hover:scale-105"
            />
          </div>

          <div className="pa-morkt relative bg-navy px-6 py-9 sm:px-10 lg:py-20 lg:ml-auto lg:w-[60%] lg:pl-[14%] lg:pr-14 flex flex-col justify-center lg:[clip-path:polygon(14%_0,100%_0,100%_100%,0%_100%)]">
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: "radial-gradient(60% 80% at 100% 0%, rgba(43,116,252,0.32), transparent 65%)" }}
              aria-hidden="true"
            />
            <div className="relative">
              <Etikett ljus>Taktest</Etikett>
              <h2 className="type-h2 text-white">Testa ditt tak!</h2>
              <p className="type-h4 text-sand mt-3 mb-4">
                Ta reda på ditt taks nuvarande skick
              </p>
              <p className="type-body text-white/85 max-w-md mb-8">
                Har du koll på hur ditt tak egentligen mår? Svara på några korta
                frågor, det tar under en minut, och få en personlig bedömning
                direkt. Helt utan förpliktelser.
              </p>
              <ButtonLink href="/taktest" className="self-start">
                Gör taktestet
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
