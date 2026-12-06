/**
 * Hero-bilder som har en mindre fil för mobil (828 px bred, WebP).
 *
 * Bilderna serveras ooptimerade (se next.config.ts), så det finns ingen
 * srcset att luta sig mot. Hero-bilden är sidans LCP-element på mobil, och
 * den stora filen kostade flera sekunder på 4G (SEO.md §11.3). Komponenten
 * `HeroBild` slår upp bilden här och ger mobilen den lilla filen.
 *
 * Ny hero-bild över ca 100 kB: skapa en "-mobil.webp" bredvid och lägg till
 * raden här.
 */
export const MOBILBILD: Record<string, string> = {
  "/images/hero-skymning-desktop.webp": "/images/hero-skymning.webp",
  "/images/bromma-tak-hero.webp": "/images/bromma-tak-hero-mobil.webp",
  "/images/bromma-tak-efter.webp": "/images/bromma-tak-efter-mobil.webp",
  "/images/hero-offert.jpg": "/images/hero-offert-mobil.webp",
  "/images/hero-sands-construction.webp": "/images/hero-sands-construction-mobil.webp",
  "/images/process-takomlaggning-bromma.webp": "/images/process-takomlaggning-bromma-mobil.webp",
  "/images/solna-uteplats-skymning.webp": "/images/solna-uteplats-skymning-mobil.webp",
  "/images/solna-uteplats-dag.webp": "/images/solna-uteplats-dag-mobil.webp",
  "/images/fasad-panelbyte-bromma.webp": "/images/fasad-panelbyte-bromma-mobil.webp",
  "/images/hangrannor-efter.jpg": "/images/hangrannor-efter-mobil.webp",
  "/images/badrum.jpg": "/images/badrum-mobil.webp",
  "/images/blogg-plattak-eller-tegeltak.jpg": "/images/blogg-plattak-eller-tegeltak-mobil.webp",
  "/images/totalentreprenad.jpg": "/images/totalentreprenad-mobil.webp",
  "/images/koksrenovering.jpg": "/images/koksrenovering-mobil.webp",
};
