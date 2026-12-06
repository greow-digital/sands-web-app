import Image from "next/image";
import Etikett from "@/components/ui/Etikett";

/*
  Garantipanelen (dec 2026), delad av startsidan och landningssidan.
  Marinblå panel i stället för ett platt band med jättesiffra: texten till
  vänster, Moniers garantimärke som ett kort ovanpå en närbild av
  takpannor till höger.

  Bara Moniers garanti: Sands lämnar ingen egen hantverksgaranti.
  `className` sätter sektionens yta och luft, eftersom grannsektionerna
  skiljer sig mellan sidorna.
*/
export default function Garantipanel({ id, className = "bg-white pt-16 lg:pt-24" }: { id?: string; className?: string }) {
  return (
    <section id={id} className={`scroll-mt-24 ${className}`}>
      <div className="ram">
            <div className="fram pa-morkt group relative overflow-hidden rounded-panel bg-navy text-white grid lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)]">
          <div className="p-7 sm:p-10 lg:p-16">
            <Etikett ljus>Trygghet</Etikett>
            <h2 className="type-h2 text-white">Garantier som håller lika länge som taket</h2>
            <p className="type-body-lg text-white/85 mt-5 max-w-xl">
              Monier-certifierad takläggare. Garantibeviset registreras
              digitalt och kan alltid tas fram med ditt offertnummer.
            </p>
            <p className="mt-8 lg:mt-10 pt-7 lg:pt-8 border-t border-white/15 flex items-end gap-4">
              <span className="font-extrabold leading-[0.8] tracking-[-0.05em] text-[72px] lg:text-[104px] text-white">
                30<span className="text-sand text-[0.45em] tracking-[-0.02em] ml-1.5">år</span>
              </span>
              <span className="type-body-sm text-white/75 pb-1">upp till, Monier Tätt tak</span>
            </p>
          </div>

          <div className="relative min-h-[260px] lg:min-h-0 flex items-center justify-center overflow-hidden">
            <Image
              src="/images/taktyp-tegeltak.jpg"
              alt=""
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover transition-transform duration-[900ms] ease-sands group-hover:scale-105"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, #0a1b3b 0%, rgba(10,27,59,0.55) 35%, rgba(10,27,59,0.25) 100%)",
              }}
            />
            {/* Märket är 170 px brett i original, så det visas litet. */}
            <div className="relative my-8 rounded-card bg-white p-4 shadow-overlay rotate-3 transition-transform duration-500 ease-sands group-hover:rotate-0 group-hover:scale-105">
              <Image
                src="/images/monier-tatt-tak.jpg"
                alt="Monier Tätt tak-garanti"
                width={170}
                height={252}
                className="h-[178px] lg:h-[210px] w-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
