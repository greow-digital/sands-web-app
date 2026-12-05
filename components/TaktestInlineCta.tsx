import InlineCta from "@/components/sektioner/InlineCta";

// Kompakt uppmaning till /taktest. Återanvänds på blogg, priser,
// tjänste- och områdessidor. Server-komponent (ingen interaktivitet).
export default function TaktestInlineCta({
  heading = "Osäker på om taket behöver bytas?",
  text = "Gör vårt kostnadsfria taktest på en minut, så får du en personlig bedömning av takets skick direkt.",
  className = "",
}: {
  heading?: string;
  text?: string;
  className?: string;
}) {
  return (
    <InlineCta
      etikett="Taktest"
      rubrik={heading}
      text={text}
      href="/taktest"
      knapp="Gör taktestet"
      className={className}
    />
  );
}
