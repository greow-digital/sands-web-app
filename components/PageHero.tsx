import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import Etikett from "@/components/ui/Etikett";

type Crumb = { label: string; href?: string };

/*
  Undersidornas hero (dec 2026), i två lägen:

  - "mork": som startsidan. Marinblått med bilden till höger och en toning
    från vänster, ljus text, etikett med sandfärgad linje. Här hör
    offertstarten hemma (`under`).
  - "kram": krämvit utan bild, för textsidor (FAQ, integritetspolicy,
    blogg). Stor rubrik och en sandfärgad linje under.

  Läget följer av om sidan har en bild, så sidor som ännu inte är omgjorda
  får rätt läge utan ändring. Bilden är sidans LCP-element och laddas
  direkt med hög prioritet.

  `underMeny`: heron ligger under den genomskinliga menyn (Header
  overHero) och tar själv luft för den. Sidan har då ingen pt-16 på main.
*/
interface PageHeroProps {
  eyebrow?: string;
  title: string;
  titleAccent?: string;
  description?: ReactNode;
  breadcrumbs?: Crumb[];
  backgroundImage?: string;
  imageAlt?: string;
  /** Sätts bara för att gå emot standardläget. */
  lage?: "mork" | "kram";
  /** Ligger under den genomskinliga menyn. Se ovan. */
  underMeny?: boolean;
  /** Under ingressen i textkolumnen, t.ex. offertstarten. */
  under?: ReactNode;
  /** Rad längst ned i textkolumnen, t.ex. betyg och nyckeltal. */
  fakta?: ReactNode;
  /**
   * Valfri högerkolumn. Sätts den blir heron två kolumner på desktop, och
   * på mobil hamnar innehållet efter texten.
   */
  aside?: ReactNode;
  /** Rad under textkolumnen, t.ex. märken. Kräver `aside`. */
  asideUnder?: ReactNode;
}

function Smulor({ breadcrumbs, mork }: { breadcrumbs: Crumb[]; mork: boolean }) {
  return (
    <nav aria-label="Brödsmulor" className={`flex flex-wrap items-center gap-2 type-caption mb-6 lg:mb-8 ${mork ? "text-white/60" : "text-subtle"}`}>
      {breadcrumbs.map((c, i) => (
        <span key={i} className="flex items-center gap-2">
          {c.href ? (
            <Link href={c.href} className={`transition-colors ${mork ? "hover:text-white" : "hover:text-ink"}`}>
              {c.label}
            </Link>
          ) : (
            <span className={mork ? "text-white/85" : "text-body"}>{c.label}</span>
          )}
          {i < breadcrumbs.length - 1 && <span aria-hidden="true">/</span>}
        </span>
      ))}
    </nav>
  );
}

export default function PageHero({
  eyebrow,
  title,
  titleAccent,
  description,
  breadcrumbs,
  backgroundImage,
  imageAlt,
  lage,
  underMeny = false,
  under,
  fakta,
  aside,
  asideUnder,
}: PageHeroProps) {
  const mork = (lage ?? (backgroundImage ? "mork" : "kram")) === "mork";

  const schema = breadcrumbs && breadcrumbs.length > 0 && (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: breadcrumbs.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.label,
            ...(c.href ? { item: `https://www.sandsab.se${c.href}` } : {}),
          })),
        }),
      }}
    />
  );

  const rubrik = (
    <h1 className={`type-h1 lg:text-[60px] xl:text-[68px] lg:leading-[1.02] lg:tracking-[-0.04em] max-w-4xl ${mork ? "text-white" : "text-ink"}`}>
      {title}
      {titleAccent && (
        <>
          {" "}
          <span className="text-sand">{titleAccent}</span>
        </>
      )}
    </h1>
  );

  const text = (
    <>
      {breadcrumbs && breadcrumbs.length > 0 && <Smulor breadcrumbs={breadcrumbs} mork={mork} />}
      {eyebrow && (
        <Etikett linje className="mb-5">
          {eyebrow}
        </Etikett>
      )}
      {rubrik}
      {description && (
        <p className={`type-lead max-w-[640px] mt-5 lg:mt-7 ${mork ? "text-white/85" : "text-muted"}`}>{description}</p>
      )}
      {under && <div className="mt-7 lg:mt-9">{under}</div>}
      {fakta && (
        <div className={`mt-6 flex flex-wrap items-center gap-x-6 gap-y-2.5 type-body-sm ${mork ? "text-white/85" : "text-muted"}`}>
          {fakta}
        </div>
      )}
    </>
  );

  const innehall = aside ? (
    <div className="grid lg:grid-cols-[minmax(0,1fr)_420px] gap-10 lg:gap-x-16 lg:gap-y-8 items-start">
      <div className="lg:col-start-1 lg:row-start-1 min-w-0">{text}</div>
      <div className="lg:col-start-2 lg:row-start-1 lg:row-span-2">{aside}</div>
      {asideUnder && <div className="lg:col-start-1 lg:row-start-2">{asideUnder}</div>}
    </div>
  ) : (
    text
  );

  if (!mork) {
    return (
      <section className="relative overflow-hidden bg-cream">
        {schema}
        <div className={`relative ram ${underMeny ? "pt-28 lg:pt-40" : "pt-12 lg:pt-20"} pb-14 lg:pb-24`}>
          {innehall}
          <span className="block h-1 w-16 rounded-full bg-sand mt-10 lg:mt-14" aria-hidden="true" />
        </div>
      </section>
    );
  }

  return (
    <section className={`pa-morkt relative overflow-hidden bg-navy-deep text-white ${under || aside ? "" : "lg:min-h-[560px]"} flex items-center`}>
      {schema}
      {backgroundImage && (
        <>
          <div className="absolute inset-0 lg:left-auto lg:w-[72%]">
            <Image
              src={backgroundImage}
              alt={imageAlt || ""}
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1024px) 72vw, 100vw"
              className="object-cover opacity-45 lg:opacity-100"
            />
          </div>
          <div
            className="absolute inset-0 lg:hidden"
            style={{
              background:
                "linear-gradient(180deg, rgba(6,18,42,0.55) 0%, rgba(6,18,42,0.82) 40%, #06122a 85%)",
            }}
          />
          <div
            className="absolute inset-0 hidden lg:block"
            style={{
              background:
                "linear-gradient(90deg, #06122a 0%, #06122a 28%, rgba(6,18,42,0.86) 42%, rgba(6,18,42,0.3) 64%, rgba(6,18,42,0.05) 82%), linear-gradient(180deg, rgba(6,18,42,0.6) 0%, rgba(6,18,42,0) 22%, rgba(6,18,42,0) 72%, rgba(6,18,42,0.7) 100%)",
            }}
          />
        </>
      )}
      <div className={`relative ram w-full ${underMeny ? "pt-24 lg:pt-36" : "pt-12 lg:pt-20"} pb-12 lg:pb-20`}>
        {innehall}
      </div>
    </section>
  );
}
