import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Check, Phone, Star } from "lucide-react";
import { telefon } from "@/lib/company";
import { knappKlass } from "@/components/ui/Button";
import Etikett from "@/components/ui/Etikett";
import Stegkort from "@/components/sektioner/Stegkort";

export const metadata: Metadata = {
  alternates: { canonical: "/tack" },
  title: "Tack för din förfrågan | Sands",
  description: "Vi har tagit emot din förfrågan och återkommer inom 72h.",
  robots: "noindex",
};

/*
  Tacksidan i nya uttrycket (dec 2026, på Eriks begäran). Bara utseendet
  är ändrat: texten är densamma, och metadata och konverteringsskriptet
  nedan är oförändrade tecken för tecken.
*/
export default function TackPage() {
  return (
    <>
      <Header overHero />
      <main>
        {/* Konverteringsspårning.
            form_submit auto-importeras till Google Ads conversion
            7624071599 ("Submit lead form", PRIMARY) via GA4-länkningen.
            generate_lead syns i GA4 Engagement-rapporter.
            transaction_id sätts av LeadForm vid submit och dedupliceras
            av Google, så refresh på /tack räknas som samma konvertering. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `if(typeof gtag!=='undefined'){var txn,src,variant,fid,lsrc,fired;try{txn=sessionStorage.getItem('sands_lead_txn');src=sessionStorage.getItem('sands_lead_source')||'unknown';variant=sessionStorage.getItem('sands_lead_variant')||'unknown';fid=sessionStorage.getItem('sands_lead_formid')||'offert';lsrc=sessionStorage.getItem('sands_lead_leadsource')||fid;fired=sessionStorage.getItem('sands_lead_fired')}catch(e){}if(txn&&fired!==txn){var p={currency:'SEK',value:1500,transaction_id:txn,form_source:src,form_variant:variant,form_id:fid,lead_source:lsrc};gtag('event','form_submit',p);gtag('event','generate_lead',p);try{sessionStorage.setItem('sands_lead_fired',txn)}catch(e){}}}`,
          }}
        />

        {/* Hero */}
        <section className="pa-morkt relative overflow-hidden bg-navy-deep text-white">
          <Image
            src="/images/hero-offert.jpg"
            alt=""
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            className="object-cover opacity-50"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(6,18,42,0.82) 0%, rgba(6,18,42,0.7) 45%, #06122a 100%)",
            }}
          />
          <div className="relative ram pt-32 lg:pt-44 pb-16 lg:pb-28 text-center">
            <span
              aria-hidden="true"
              className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-full bg-action text-white shadow-action"
            >
              <Check size={30} strokeWidth={3} />
            </span>
            <h1 className="type-display text-white">
              Tack för din <span className="text-sand">förfrågan!</span>
            </h1>
            <p className="type-lead text-white/85 max-w-xl mx-auto mt-6">
              Vi har tagit emot dina uppgifter. Vi kontaktar dig, vanligtvis
              samma vardag, för att boka en kostnadsfri takkontroll.
            </p>
            <p className="type-body text-white/70 mt-4 mb-9">
              Har du bråttom? Ring oss direkt, vi svarar vardagar 07–17.
            </p>
            {/* Växelnumret, samma som på resten av sajten (beslut 29 okt
                2026, ersätter Simons mobil från 19 okt). */}
            <a href={telefon.href} className={knappKlass({ size: "lg" })}>
              <Phone size={16} aria-hidden="true" />
              Ring {telefon.display}
            </a>

            {/* Trust signals */}
            <div className="mt-12 lg:mt-16 flex flex-wrap justify-center items-center gap-3">
              {[
                { src: "/images/monier-tatt-tak.jpg", alt: "Monier Tätt tak-garanti", w: 100, h: 140 },
                { src: "/images/brabyggare-seal.png", alt: "BraByggare", w: 100, h: 100 },
                { src: "/images/kundfavorit-2025.png", alt: "Offerta Kundfavorit 2025", w: 100, h: 100 },
              ].map((m) => (
                <span key={m.src} className="flex h-14 items-center rounded-option bg-white px-3">
                  <Image src={m.src} alt={m.alt} width={m.w} height={m.h} className="h-10 w-auto" />
                </span>
              ))}
              <span className="flex h-14 items-center gap-1.5 rounded-option border border-white/15 bg-white/10 px-4 type-body-sm text-white/85 backdrop-blur-md">
                <Star size={16} className="fill-star text-star" aria-hidden="true" />
                <strong className="text-white">4.8</strong>
                <span>av 5, 54 omdömen</span>
              </span>
            </div>
          </div>
        </section>

        {/* Vad händer nu? */}
        <section className="luft bg-cream">
          <div className="ram">
            <h2 className="fram type-h2 text-ink mb-8 lg:mb-12">Vad händer nu?</h2>
            <Stegkort
              className="fram"
              steg={[
                {
                  rubrik: "Vi ringer dig",
                  text: "Inom 72 timmar kontaktar vi dig för att boka ett kostnadsfritt hembesök på en tid som passar dig.",
                },
                {
                  rubrik: "Hembesök & offert",
                  text: "Vi inspekterar taket på plats och lämnar en detaljerad offert med fast pris, inga förbindelser.",
                },
                {
                  rubrik: "Arbetet utförs",
                  text: "När du godkänt offerten planerar vi in projektet. Allt genom totalentreprenad enligt ABT-06.",
                },
              ]}
            />
          </div>
        </section>

        {/* Under tiden */}
        <section className="pa-morkt relative overflow-hidden bg-navy text-white py-16 lg:py-24">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(50% 70% at 100% 0%, rgba(43,116,252,0.3), transparent 65%)" }}
            aria-hidden="true"
          />
          <div className="relative ram">
            <Etikett ljus className="mb-6">
              Under tiden du väntar, läs mer om oss:
            </Etikett>
            <div className="flex flex-wrap gap-2 sm:gap-2.5">
              {[
                { href: "/var-process", label: "Vår process" },
                { href: "/priser", label: "Prisguide" },
                { href: "/projekt", label: "Utförda projekt" },
                { href: "/omdomen", label: "Kundomdömen" },
                { href: "/blogg/vad-kostar-takbyte", label: "Vad kostar takbyte?" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="inline-flex items-center h-11 lg:h-12 px-4 sm:px-5 rounded-full border border-white/20 bg-white/[0.06] text-[15px] font-semibold text-white transition-[background-color,color,border-color,transform] duration-200 ease-sands hover:bg-white hover:text-ink hover:border-white hover:-translate-y-0.5"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
