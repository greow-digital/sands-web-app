"use client";

function getSeasonMessage(): string {
  const month = new Date().getMonth();
  if (month >= 2 && month <= 3) {
    return "Våren är bästa tiden för takbyte, boka takkontroll nu för att säkra plats i sommar";
  }
  if (month >= 4 && month <= 7) {
    const summerMessages = [
      // May, säsongen startar, öppen tonalitet
      "Sommarsäsongen är igång, boka kostnadsfri takkontroll och få fast pris inom 72 h",
      // June, kalendern börjar fyllas, mjuk urgency
      "Sommarens kalender börjar fyllas, boka takkontroll så får du snabb start",
      // July, full högsäsong, stark scarcity
      "Få lediga sommartider kvar, boka takkontroll innan vi blir fullbokade",
      // August, pivot mot höst innan säsongen är slut
      "Sommaren går mot sitt slut, boka takkontroll så säkrar vi hösttider åt dig",
    ];
    return summerMessages[month - 4];
  }
  if (month >= 8 && month <= 10) {
    const hostMessages = [
      // September, hösten är här, inte på väg
      "Hösten är här, boka kostnadsfri takkontroll så hinner taket bli klart före vintern",
      // Oktober, sista månaden med pålitligt läggväder
      "Sista månaderna med bra läggväder, boka takkontroll medan hösten håller",
      // November, vänd blicken mot våren i stället för att lova höstjobb
      "Planera takbytet till våren, boka kostnadsfri takkontroll redan nu",
    ];
    return hostMessages[month - 8];
  }
  return "Planera ditt takbyte i tid, boka kostnadsfri takkontroll nu så är du redo till våren.";
}

/*
  Säsongsrad i hero (dec 2026): glasruta med pulserande sandfärgad punkt på
  mörk yta, eller tunn ram på ljus yta. Plattan bär sin egen bakgrund, så
  kontrasten är densamma oavsett vilken bild som ligger bakom.
*/
export default function SeasonBanner({
  ljus = false,
  className = "mb-6",
}: {
  /** På ljus yta. */
  ljus?: boolean;
  className?: string;
} = {}) {
  return (
    <div
      className={`inline-flex items-center gap-2.5 rounded-full border px-4 py-2 type-body-sm font-semibold ${
        ljus
          ? "border-cream-strong bg-white text-body"
          : "border-white/20 bg-white/10 text-white/90 backdrop-blur-md"
      } ${className}`}
    >
      <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full rounded-full bg-sand opacity-70 motion-safe:animate-ping" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-sand" />
      </span>
      {getSeasonMessage()}
    </div>
  );
}
