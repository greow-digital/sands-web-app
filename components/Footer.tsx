import Link from "next/link";
import Image from "next/image";
import { Check, Mail, MapPin, Phone } from "lucide-react";
import { tjanster } from "@/lib/tjanster";

// Footern hade tidigare en enda "Tjänster"-kolumn där takläggning låg
// blandad med fem taktyper. Kolumnerna byggs nu ur `kategori` i
// lib/tjanster.ts, så uppdelningen inte kan glida isär från datan och
// nya sidor hamnar rätt automatiskt.
const linkFor = (kategori: "taktyp" | "tjanst") =>
  tjanster
    .filter((t) => t.kategori === kategori)
    .map((t) => ({ href: `/tjanster/${t.slug}`, label: t.title }));

const taktyperLinks = linkFor("taktyp");
const tjänsterLinks = [
  ...linkFor("tjanst"),
  { href: "/tjanster", label: "Alla tjänster" },
];

const områdenLinks = [
  { href: "/omraden/stockholm", label: "Stockholm" },
  { href: "/omraden/taby", label: "Täby" },
  { href: "/omraden/nacka", label: "Nacka" },
  { href: "/omraden/jarfalla", label: "Järfälla" },
  { href: "/omraden/huddinge", label: "Huddinge" },
  { href: "/omraden/vallentuna", label: "Vallentuna" },
  { href: "/omraden/varmdo", label: "Värmdö" },
  { href: "/omraden/vaxholm", label: "Vaxholm" },
  { href: "/omraden/sigtuna", label: "Sigtuna" },
  { href: "/omraden/upplands-vasby", label: "Upplands Väsby" },
  { href: "/omraden", label: "Alla områden" },
];

const omOssLinks = [
  { href: "/om-oss", label: "Om Sands" },
  { href: "/taktest", label: "Taktest" },
  { href: "/projekt", label: "Projekt" },
  { href: "/omdomen", label: "Omdömen" },
  { href: "/faq", label: "FAQ" },
  { href: "/blogg", label: "Blogg" },
  { href: "/kontakt", label: "Kontakt" },
];

const kolumner = [
  { rubrik: "Taktyper", lankar: taktyperLinks },
  { rubrik: "Tjänster", lankar: tjänsterLinks },
  { rubrik: "Områden", lankar: områdenLinks },
  { rubrik: "Om oss", lankar: omOssLinks },
];

export default function Footer() {
  return (
    <footer className="pa-morkt bg-inverse text-white border-t border-white/10">
      {/* Karta + kontaktinfo */}
      <div className="border-b border-white/10">
        <div className="ram py-14 lg:py-20">
          <div className="grid lg:grid-cols-[1fr_1.15fr] gap-10 lg:gap-16 items-stretch">
            {/* Kontaktinfo */}
            <div className="flex flex-col justify-center">
              <Link href="/" className="inline-block mb-8 self-start" aria-label="Sands Entreprenad, startsida">
                <Image
                  src="/images/logo-sandsentreprenad.svg"
                  alt="Sands Entreprenad"
                  width={337}
                  height={44}
                  className="h-7 w-auto invert brightness-200"
                />
              </Link>
              <h2 className="type-h2 text-white mb-8">Hitta till oss</h2>
              <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-7">
                <div className="sm:col-span-2">
                  <dt className="type-eyebrow text-on-inverse-muted mb-2">Telefon</dt>
                  <dd>
                    <a
                      href="tel:08283888"
                      className="inline-flex items-center gap-3 type-h3 text-white hover:text-brand-on-inverse transition-colors tabular-nums"
                    >
                      <Phone size={20} aria-hidden="true" className="text-brand-on-inverse" />
                      08-28 38 88
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="type-eyebrow text-on-inverse-muted mb-2">Adress</dt>
                  <dd>
                    <a
                      href="https://www.google.com/maps/place/Spjutv%C3%A4gen+5A,+175+61+J%C3%A4rf%C3%A4lla"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-2.5 type-body text-white hover:text-brand-on-inverse transition-colors"
                    >
                      <MapPin size={17} aria-hidden="true" className="mt-1 shrink-0 text-brand-on-inverse" />
                      <span>
                        Spjutvägen 5A<br />
                        175 61 Järfälla
                      </span>
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="type-eyebrow text-on-inverse-muted mb-2">E-post</dt>
                  <dd>
                    <a
                      href="mailto:info@sandsab.se"
                      className="flex items-center gap-2.5 type-body text-white hover:text-brand-on-inverse transition-colors"
                    >
                      <Mail size={17} aria-hidden="true" className="shrink-0 text-brand-on-inverse" />
                      info@sandsab.se
                    </a>
                  </dd>
                </div>
              </dl>
              <p className="type-caption text-on-inverse-muted mt-8">
                Sands Entreprenad Stockholm AB · Org.nr: 559063-8135
              </p>
            </div>

            {/* Google Maps */}
            <div className="rounded-card overflow-hidden h-[260px] lg:h-auto lg:min-h-[360px] bg-inverse-raised">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2031.035199725121!2d17.841366677071356!3d59.39912520543202!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x465f9f9b45658faf%3A0x459732f28abbf9ae!2zU3BqdXR2w6RnZW4gNUEsIDE3NSA2MSBKw6RyZsOkbGxh!5e0!3m2!1sen!2sse!4v1776412905017!5m2!1sen!2sse"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: 260 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Sands Entreprenad kontor, Spjutvägen 5A, Järfälla"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="ram py-14 lg:py-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 mb-12">
          {kolumner.map((k) => (
            <div key={k.rubrik}>
              <h3 className="type-eyebrow text-on-inverse-muted mb-3">{k.rubrik}</h3>
              <ul>
                {k.lankar.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="inline-flex items-center min-h-9 py-1.5 text-[15px] text-white/90 hover:text-white hover:underline underline-offset-4"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Trust badges */}
        <div className="border-t border-white/10 pt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <Image
              src="/images/monier-tatt-tak.jpg"
              alt="Monier Tätt tak-garanti"
              width={100}
              height={140}
              className="h-12 w-auto rounded-sm bg-white p-1"
            />
            {[
              "F-skattsedel",
              "Fullförsäkrade",
              "Monier Takpartner",
              "BraByggare 4.8 ★",
            ].map((badge) => (
              <span key={badge} className="flex items-center gap-2 text-white/90">
                <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-action">
                  <Check size={12} strokeWidth={3} aria-hidden="true" />
                </span>
                {badge}
              </span>
            ))}
          </div>
          <p className="type-caption text-on-inverse-muted">
            © {new Date().getFullYear()} Sands Entreprenad Stockholm AB
          </p>
        </div>
      </div>
    </footer>
  );
}
