import { MOBILBILD } from "@/lib/hero-bilder";

/*
  Hero-bilden, sidans LCP-element. Fyller sin förälder (som Image med fill)
  och laddas direkt med hög prioritet, aldrig lat.

  Finns en mindre fil för mobil i lib/hero-bilder.ts får skärmar under
  1024 px den, och desktop den stora. Next avråder från preload när
  LCP-bilden skiljer sig mellan skärmstorlekar, därför <picture> med
  fetchPriority i stället för next/image med priority.
*/
export default function HeroBild({
  src,
  alt = "",
  className = "",
}: {
  src: string;
  alt?: string;
  className?: string;
}) {
  const mobil = MOBILBILD[src];
  return (
    <picture>
      {mobil && <source media="(min-width: 1024px)" srcSet={src} />}
      <img
        src={mobil ?? src}
        alt={alt}
        loading="eager"
        fetchPriority="high"
        decoding="async"
        className={`absolute inset-0 h-full w-full ${className}`}
      />
    </picture>
  );
}
