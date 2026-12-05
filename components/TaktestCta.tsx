import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";

// Split-banner: takbild med diagonal kant till vänster, blå panel till höger.
// Server-komponent (ingen interaktivitet). Länkar till /taktest.
export default function TaktestCta() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="ram">
        <div className="relative rounded-panel overflow-hidden shadow-float">
          {/* Bild */}
          <div className="relative h-52 sm:h-72 lg:h-auto lg:absolute lg:inset-0">
            <Image
              src="/images/bromma-tak-takbyte.jpg"
              alt="Villa i skymning med nylagt plåttak i Stockholm"
              fill
              sizes="(max-width: 1024px) 100vw, 1200px"
              className="object-cover"
            />
          </div>

          {/* Blå panel. Den mörkare blå bär vit brödtext, vilket
              varumärkesblått inte gör (4,2:1). */}
          <div className="pa-morkt relative bg-action px-6 py-9 sm:px-10 lg:py-16 lg:ml-auto lg:w-[60%] lg:pl-[14%] lg:pr-14 flex flex-col justify-center lg:[clip-path:polygon(14%_0,100%_0,100%_100%,0%_100%)]">
            <h2 className="type-h2 text-white">Testa ditt tak!</h2>
            <p className="type-h4 text-white mt-2 mb-4">
              Ta reda på ditt taks nuvarande skick
            </p>
            <p className="type-body text-white/90 max-w-md mb-7">
              Har du koll på hur ditt tak egentligen mår? Svara på några korta
              frågor, det tar under en minut, och få en personlig bedömning
              direkt. Helt utan förpliktelser.
            </p>
            <ButtonLink href="/taktest" variant="inverse" className="self-start">
              Gör taktestet
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
