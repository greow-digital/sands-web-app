import InlineCta from "@/components/sektioner/InlineCta";

// Kompakt uppmaning till kostnadsfri takkontroll, mitt i en artikel.
// Pekar som standard på formuläret på samma sida (#formular), så att
// läsaren inte lämnar artikeln. Server-komponent (ingen interaktivitet).
export default function TakkontrollInlineCta({
  heading = "Vill du veta vad ditt tak behöver?",
  text = "Vid en kostnadsfri takkontroll bedömer vi skicket på taket, och du får fast pris på det som behöver göras.",
  href = "#formular",
  className = "",
}: {
  heading?: string;
  text?: string;
  href?: string;
  className?: string;
}) {
  return (
    <InlineCta
      etikett="Kostnadsfri takkontroll"
      rubrik={heading}
      text={text}
      href={href}
      knapp="Boka kostnadsfri takkontroll"
      className={className}
    />
  );
}
