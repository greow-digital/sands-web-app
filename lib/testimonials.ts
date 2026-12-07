/**
 * Enda sanningskälla för kundomdömen. Renderas både i ReviewCarousel
 * (startsidan) och på /omdomen, så att samma kund alltid visas likadant.
 *
 * Detta är VERIFIERADE omdömen från externa marknadsplatser (BraByggare,
 * Offerta, Servicefinder) och från företagsprofilen på Google, citerade ordagrant (långa omdömen är förkortade
 * till en representativ del). Lägg till nya omdömen här, inte i enskilda
 * komponenter. Sätt rätt `source`, `betyg` och `datumISO` per omdöme.
 *
 * Tak-omdömen ligger först eftersom de är mest relevanta för en takläggare.
 */

export type ReviewSource = "servicefinder" | "brabyggare" | "offerta" | "google";

export const SOURCE_LABEL: Record<ReviewSource, string> = {
  servicefinder: "Servicefinder",
  brabyggare: "BraByggare",
  offerta: "Offerta",
  google: "Google",
};

/** Delad metadata per marknadsplats: etikett, accentfärg och ev. logga. */
export const SOURCE_META: Record<
  ReviewSource,
  { label: string; color: string; logo?: string }
> = {
  brabyggare: {
    label: "BraByggare",
    color: "#FF8000",
    logo: "/images/brabyggare-seal.png",
  },
  offerta: {
    label: "Offerta",
    color: "#2B9E6E",
    logo: "/images/kundfavorit-2025.png",
  },
  servicefinder: {
    label: "Servicefinder",
    color: "#1E2A52",
    logo: "/images/servicefinder-logo.png",
  },
  google: {
    label: "Google",
    color: "#4285F4",
    logo: "/images/google-g.svg",
  },
};

/**
 * Verkliga plattformstotaler (antal omdömen + snitt) per marknadsplats.
 * Detta är de officiella siffrorna, inte antalet vi visar med text nedan.
 */
export const PLATFORM_STATS: {
  source: ReviewSource;
  antal: number;
  snitt: string;
}[] = [
  { source: "brabyggare", antal: 55, snitt: "4,8" },
  { source: "offerta", antal: 22, snitt: "4,6" },
  { source: "servicefinder", antal: 17, snitt: "4,8" },
  // Google: siffrorna är Eriks uppgift 7 dec 2026. Uppdatera GOOGLE_PER
  // samtidigt som antal och snitt, Google kräver att betyget anges med datum.
  { source: "google", antal: 15, snitt: "5,0" },
];

/**
 * Googles riktlinjer för företag som visar sina omdömen (Partner Marketing
 * Hub, "Customer reviews"): betyget beskrivs som "på Google" (aldrig
 * "Google-betyg"), antal och snitt anges med datum, inga stjärnor intill
 * Googles namn eller logga, och loggan är lika stor som de andra
 * plattformarnas. Se `Plattformslogga` i components/Omdomeskort.tsx.
 */
export const GOOGLE_PER = "december 2026";

export const TOTAL_REVIEWS = PLATFORM_STATS.reduce((s, p) => s + p.antal, 0); // 109
// Viktat snitt över plattformarna: 521,8 / 109 = 4,79.
export const AVG_RATING = "4,8";

/** "BraByggare, Offerta, Servicefinder och Google", i samma ordning som ovan. */
export const PLATTFORMAR_TEXT = (() => {
  const namn = PLATFORM_STATS.map((p) => SOURCE_LABEL[p.source]);
  return `${namn.slice(0, -1).join(", ")} och ${namn[namn.length - 1]}`;
})();

export interface Testimonial {
  name: string;
  ort?: string;
  /** Kort etikett för material/tjänst, t.ex. "Takbyte" */
  tjanst: string;
  /** Takyta i kvm, om angiven */
  kvm?: number;
  betyg: number;
  text: string;
  source: ReviewSource;
  /** Visningsdatum, t.ex. "16 augusti 2023" */
  datum: string;
  /** ISO-datum för structured data */
  datumISO: string;
}

const rawTestimonials: Testimonial[] = [
  {
    name: "KHOSRO SAFAEI",
    tjanst: "Takbyte",
    betyg: 5,
    text: "Mycket nöjd med arbetet. Väldigt proffsigt och rutinerat utförande. De lyssnar verkligen på kunden istället för att bara köra sitt eget race. Rekommenderas varmt. Tackar Simon.",
    source: "brabyggare",
    datum: "11 mars 2026",
    datumISO: "2026-03-11",
  },
  {
    name: "Pauli",
    ort: "Solna",
    tjanst: "Tegeltak",
    kvm: 150,
    betyg: 5,
    text: "Väldigt professionellt och effektivt genomförande, i utlovad tidtabell. Väldigt bra och detaljerad offert som också stämde exakt med slutfakturan. Rekommenderas varmt!",
    source: "offerta",
    datum: "23 februari 2026",
    datumISO: "2026-02-23",
  },
  {
    name: "Linda",
    tjanst: "Golv & trappa",
    betyg: 5,
    text: "Slipning och betsning av trappa och parkettgolv som var i mycket dåligt skick. Resultatet blev fantastiskt, ytorna ser i princip nya ut igen. Arbetet utfördes noggrant, effektivt och med stor yrkesskicklighet. Kan varmt rekommendera.",
    source: "brabyggare",
    datum: "29 december 2025",
    datumISO: "2025-12-29",
  },
  {
    name: "Leli",
    ort: "Upplands-Bro",
    tjanst: "Takläggning",
    kvm: 100,
    betyg: 5,
    text: "Bra jobb, smidigt och enkelt.",
    source: "offerta",
    datum: "11 december 2025",
    datumISO: "2025-12-11",
  },
  {
    name: "Dominic",
    ort: "Spånga",
    tjanst: "Takläggning",
    kvm: 150,
    betyg: 5,
    text: "Very happy with our roof replacement from Janne and the team. Good communication, impressive speed of construction and high quality installation. Would highly recommend.",
    source: "offerta",
    datum: "6 november 2025",
    datumISO: "2025-11-06",
  },
  {
    name: "Daniel Nilsson",
    tjanst: "Takbyte",
    betyg: 5,
    text: "Helt fantastiskt, snabbhet och kvalitet i toppklass! Teamet var extremt snabba utan att tumma på kvaliteten. Tydlig kommunikation hela vägen och jag blev kontinuerligt uppdaterad. Slutresultatet blev ett riktigt snyggt och välgjort tak som överträffade mina förväntningar.",
    source: "brabyggare",
    datum: "27 oktober 2025",
    datumISO: "2025-10-27",
  },
  {
    name: "Anders",
    ort: "Södertälje",
    tjanst: "Takläggning",
    kvm: 160,
    betyg: 5,
    text: "Sands AB var professionella och tillmötesgående. Arbetet utfördes raskt och med stor precision. Efter att arbetet var utfört städade de runt huset och lämnade inget efter sig. Kan definitivt rekommendera.",
    source: "offerta",
    datum: "26 oktober 2025",
    datumISO: "2025-10-26",
  },
  {
    name: "Henrik",
    ort: "Tyresö",
    tjanst: "Takläggning",
    kvm: 170,
    betyg: 5,
    text: "Riktigt bra att ha och göra med. Snabba, noggranna och gjort ett riktigt bra jobb som takbyte. Supernöjd och till ett bra pris dessutom. Kan starkt rekommendera.",
    source: "offerta",
    datum: "19 september 2025",
    datumISO: "2025-09-19",
  },
  {
    name: "Joakim",
    ort: "Hässelby",
    tjanst: "Takläggning",
    kvm: 70,
    betyg: 5,
    text: "Efter lite ändringar av startdatumet fungerade allt felfritt. Snabbt och bra utförande. Ett extra plus för bra städning på tomten efteråt. De sa att det skulle ta 3-4 dagar men det tog 2 dagar.",
    source: "offerta",
    datum: "3 juli 2025",
    datumISO: "2025-07-03",
  },
  {
    name: "Hassan Oubakkas",
    tjanst: "Takbyte",
    betyg: 5,
    text: "Bästa tänkbara upplevelse! Hela processen präglades av utmärkt kommunikation, hög professionalism och engagemang för kvalitet. Simon, som lämnade offerten, förklarade allt tydligt och tog sig tid att svara på alla mina frågor. Teamet var punktliga, noggranna och proffsiga och levererade ett perfekt utfört takbyte som överträffade mina förväntningar. Mina varmaste rekommendationer!",
    source: "brabyggare",
    datum: "26 juni 2025",
    datumISO: "2025-06-26",
  },
  {
    name: "Björn Thews",
    tjanst: "Takbyte",
    betyg: 5,
    text: "Gediget arbete, snyggt utfört och snabbt. När problem uppstod under arbetets gång var Sands mycket snabba att bidra till rimliga lösningar, trots att det innebar en hel del merarbete för dem. Rekommenderar Sands för takbyte!",
    source: "brabyggare",
    datum: "12 juni 2025",
    datumISO: "2025-06-12",
  },
  {
    name: "Hasse",
    ort: "Sollentuna",
    tjanst: "Takläggning",
    kvm: 160,
    betyg: 5,
    text: "Jag är mycket nöjd. Över förväntan. Snabbt, noggrant och serviceinriktat.",
    source: "offerta",
    datum: "11 juni 2025",
    datumISO: "2025-06-11",
  },
  {
    name: "Lars Wiklund",
    tjanst: "Fasadmålning",
    betyg: 5,
    text: "Proffsigt från början till slut. Snabbt besök och offert. Utfört enligt spec och tidplan med hög kvalitet. Mycket noggranna.",
    source: "brabyggare",
    datum: "4 juni 2025",
    datumISO: "2025-06-04",
  },
  {
    name: "Per Hansson",
    tjanst: "Takbyte",
    betyg: 5,
    text: "Tydligt offertförfarande. Därefter bra och noggrant utfört arbete. Kan varmt rekommendera Sands Entreprenad.",
    source: "brabyggare",
    datum: "30 maj 2025",
    datumISO: "2025-05-30",
  },
  {
    name: "Hassan",
    ort: "Tullinge",
    tjanst: "Takläggning",
    kvm: 74,
    betyg: 5,
    text: "Väldigt smidigt och effektivt.",
    source: "offerta",
    datum: "23 maj 2025",
    datumISO: "2025-05-23",
  },
  {
    name: "Leif",
    ort: "Ekerö",
    tjanst: "Takläggning",
    kvm: 100,
    betyg: 5,
    text: "Min bedömning är att arbetet gjorts fackmannamässigt och enligt en offert som bra sammanfattade vad som skulle göras. Företaget har snabbt svarat på relevanta frågor.",
    source: "offerta",
    datum: "20 maj 2025",
    datumISO: "2025-05-20",
  },
  {
    name: "Björn",
    ort: "Tullinge",
    tjanst: "Takomläggning",
    kvm: 280,
    betyg: 5,
    text: "Kan verkligen rekommendera Sands Entreprenad för takomläggningar. Allt fungerade perfekt från offert till faktura.",
    source: "offerta",
    datum: "14 maj 2025",
    datumISO: "2025-05-14",
  },
  {
    name: "Marios",
    ort: "Haninge",
    tjanst: "Takläggning",
    kvm: 70,
    betyg: 5,
    text: "Utmärkt kommunikation och bra jobb på bara två dagar. Precis vad jag ville ha. Jag rekommenderar.",
    source: "offerta",
    datum: "23 mars 2025",
    datumISO: "2025-03-23",
  },
  {
    name: "Albin",
    ort: "Lidingö",
    tjanst: "Takläggning",
    kvm: 56,
    betyg: 5,
    text: "Snabbt, pålitligt och extremt kunniga från start till mål. Rekommenderas skarpt.",
    source: "offerta",
    datum: "5 mars 2025",
    datumISO: "2025-03-05",
  },
  {
    name: "Annika",
    tjanst: "Takbyte",
    betyg: 5,
    text: "Otroligt nöjd med takbytet! Arbetet genomfördes med professionalism och noggrannhet. Hela processen, från offert till färdigställande, gick smidigt och enligt plan. Tydlig kommunikation, trevlig personal och ett fantastiskt resultat. Rekommenderar starkt!",
    source: "brabyggare",
    datum: "18 februari 2025",
    datumISO: "2025-02-18",
  },
  {
    name: "Sture",
    tjanst: "Fasadmålning",
    betyg: 5,
    text: "Bra bemötande och offert. Arbetet utfördes på utlovad tid, snabbt och noggrant. Kunde inte varit bättre.",
    source: "brabyggare",
    datum: "15 juli 2024",
    datumISO: "2024-07-15",
  },
  {
    name: "Inge",
    ort: "Håbo",
    tjanst: "Golvläggning",
    betyg: 5,
    text: "Supertrevligt bemötande och ett bra utfört jobb!",
    source: "servicefinder",
    datum: "17 juni 2024",
    datumISO: "2024-06-17",
  },
  {
    name: "Torbjörn",
    ort: "Järfälla",
    tjanst: "Takomläggning, radhus",
    betyg: 5,
    text: "Är så imponerad! Omläggning av tak på radhus, ca 100 m2, gjordes på mindre än två dagar, inklusive ställningsarbete. Proffsigt utfört av trevliga och noggranna medarbetare. Städade dessutom upp ordentligt efter utfört arbete. Kan varmt rekommenderas!",
    source: "servicefinder",
    datum: "16 augusti 2023",
    datumISO: "2023-08-16",
  },
  {
    name: "Tommy",
    ort: "Enskede",
    tjanst: "Tegeltak, villa",
    betyg: 5,
    text: "Helt nytt tegeltak på en villa i Enskede. Ett mycket välgjort arbete, genomfört med en närmast svindlande hastighet, allt blev klart på endast tre dagar. Företaget kan varmt rekommenderas.",
    source: "brabyggare",
    datum: "15 augusti 2023",
    datumISO: "2023-08-15",
  },
  {
    name: "Gerhard",
    ort: "Järfälla",
    tjanst: "Takomläggning",
    betyg: 5,
    text: "Toppen! Utfört till full belåtenhet på superkort tid! Kan starkt rekommenderas.",
    source: "servicefinder",
    datum: "26 maj 2023",
    datumISO: "2023-05-26",
  },
  {
    name: "Stanley",
    ort: "Järfälla",
    tjanst: "Byte av vindskivor",
    betyg: 5,
    text: "Genomgående bra bemötande och en kontinuerlig dialog som uppskattades. Löste det vi sagt på ett mycket bra sätt och tog tag i nya problem som visade sig på vägen på ett föredömligt sätt. Levererade på utsatt tid och till överenskommen kostnad.",
    source: "servicefinder",
    datum: "10 januari 2023",
    datumISO: "2023-01-10",
  },
  {
    name: "Stefan",
    ort: "Lidingö",
    tjanst: "Komplett takomläggning",
    betyg: 5,
    text: "Mycket gott helhetsintryck: startade jobbet på utlovad tid, genomförde det snabbt och effektivt som planerat och städade upp bra efteråt. Priset mycket konkurrensmässigt och kvalitetsmässigt bra gjort. Jag anlitade besiktningsman som både förbesiktade och slutbesiktade, utan anmärkning.",
    source: "servicefinder",
    datum: "20 oktober 2022",
    datumISO: "2022-10-20",
  },
  {
    name: "Anette",
    ort: "Ekerö",
    tjanst: "Fasadmålning",
    betyg: 5,
    text: "Väldigt seriöst intryck från start då Andreas kom och bedömde arbetet. Målarna påbörjade arbetet en vecka tidigare än beräknat, stort plus. De var sjukt snabba, effektiva och noggranna. Vi är jättenöjda. Inte den billigaste offerten men vi betalar hellre för kvalitet. Kan verkligen rekommenderas!",
    source: "servicefinder",
    datum: "26 juni 2023",
    datumISO: "2023-06-26",
  },
  {
    name: "Carina",
    tjanst: "Fasadbyte, eternit",
    betyg: 5,
    text: "Fullständig transparens under hela projektet (fasadbyte och ombyggnad av uterum). Arbetar snabbt och effektivt, mycket lyhörd och rättar uppkomna smådetaljer utan krångel. Vi är mycket nöjda och kan varmt rekommendera Sands Entreprenad.",
    source: "brabyggare",
    datum: "13 oktober 2023",
    datumISO: "2023-10-13",
  },
  {
    name: "Anders",
    ort: "Österåker",
    tjanst: "Fasadmålning",
    betyg: 5,
    text: "Valet föll utan minsta tvekan på Sands. Andreas visade intresse för uppdraget, kom med genomtänkta förslag och var tydlig med förväntningarna. Priset låg helt i linje med mina förväntningar, inte billigast men långt ifrån dyrast. Killarna var trevliga, ordning och reda runt huset, bra säkerhetstänk och väl utfört arbete. Jag jobbar själv inom byggsektorn med upphandling, ger Sands mina varmaste rekommendationer.",
    source: "servicefinder",
    datum: "10 september 2024",
    datumISO: "2024-09-10",
  },
  {
    name: "Jonas Lif",
    tjanst: "Takomläggning",
    betyg: 5,
    text: "Redan vid första mötet fick jag ett mycket seriöst och kunnigt intryck. Jag fick direkt information om ansvarsförsäkringar, besiktning och en lista med referensprojekt, precis det man vill ha för att känna sig trygg. Jobbet utfördes mycket professionellt med löpande information och bilder. Jag är fantastiskt nöjd, från första kontakten till slutbesiktning av en oberoende besiktningsman.",
    source: "brabyggare",
    datum: "3 september 2018",
    datumISO: "2018-09-03",
  },
  {
    name: "Johan B.",
    tjanst: "Nytt tak",
    betyg: 5,
    text: "Kompetenta och duktiga hantverkare, snabbt utfört arbete. Dessutom väldigt flexibla med ändringar som kom sent från mitt håll. Från Sands ingår oberoende besiktningsman från OBM-gruppen, vilket väger tungt. Besiktningen gick igenom utan anmärkningar. Kan varmt rekommendera.",
    source: "brabyggare",
    datum: "17 mars 2018",
    datumISO: "2018-03-17",
  },
  {
    name: "M. Svensson",
    tjanst: "Målning, kolonistuga",
    betyg: 5,
    text: "Lätt och bra kommunikation med firman. Mycket väl utfört arbete, över förväntan. Lämnade allt rent och snyggt efteråt. Rekommenderas på det varmaste!",
    source: "brabyggare",
    datum: "6 oktober 2025",
    datumISO: "2025-10-06",
  },
  {
    name: "Bo",
    ort: "Spånga",
    tjanst: "Takläggning",
    kvm: 85,
    betyg: 5,
    text: "Mycket bra genomfört arbete, snabbare än planerat och perfekt timade transporter till och från.",
    source: "offerta",
    datum: "9 oktober 2023",
    datumISO: "2023-10-09",
  },
  {
    name: "N Larsson",
    tjanst: "Bandfalsad plåt, shingeltak",
    betyg: 5,
    text: "Trevligt bemötande från start till slut. Professionellt utförande in i minsta detalj på mitt avancerade shingeltak med fyra ränndalar. De bytte fuktskadad råspont, lade nytt shingel och gjorde trippla beläggningar i ränndalarna för att säkra ordentligt. Så vackert! Jag lämnar mina allra varmaste rekommendationer.",
    source: "brabyggare",
    datum: "7 november 2018",
    datumISO: "2018-11-07",
  },
  {
    name: "Leo Anka",
    tjanst: "Takbesiktning, shingeltak",
    betyg: 5,
    text: "Jag hade fått indikationer från andra takfirmor att taket behövde bytas. Sands kom på utsatt tid och gick pedagogiskt igenom statusen på alla komponenter. Slutsatsen blev att inte röra taket, det fungerade utmärkt, utan bara göra smärre reparationer. Det kändes seriöst och kunnigt, jag kommer definitivt anlita Sands när det väl är dags.",
    source: "brabyggare",
    datum: "6 september 2018",
    datumISO: "2018-09-06",
  },
  {
    name: "Bengt",
    tjanst: "Takbyte",
    betyg: 5,
    text: "Vi tog in tre offerter. Sands gjorde det mest kunniga intrycket vid första kontakten och hade dessutom det lägsta priset. Man kan följa arbetet genom bilder som laddas upp via en app, mycket bra. I offerten ingick även en besiktning utförd av OBM-gruppen, vilket ger extra trygghet. Vi kan verkligen rekommendera Sands Entreprenad.",
    source: "brabyggare",
    datum: "3 september 2018",
    datumISO: "2018-09-03",
  },
  {
    name: "Björn & Beata Schumacher",
    ort: "Lidingö",
    tjanst: "Takomläggning, radhus",
    betyg: 5,
    text: "De gamla betongpannorna höll på att upplösas och tätningen kring skorsten var bristfällig. Sands erbjöd takomläggning i en väl genomtänkt offert som vittnade om god teknisk kunskap. Arbetena genomfördes med fast hand, snabbt och effektivt. Betalning skedde först efter att arbetet fullgjorts och besiktigats av en neutral besiktningsman.",
    source: "brabyggare",
    datum: "8 augusti 2018",
    datumISO: "2018-08-08",
  },
  {
    name: "Lars Ö",
    ort: "Danderyd",
    tjanst: "Takomläggning & fasad",
    betyg: 5,
    text: "Vi anlitade Sands för omläggning av vårt tak på dryga 300 kvm. Jobbet innebar nytt undertak, nya tegelpannor Hollander från Monier samt reparation av kopparrännor, och vi passade på att måla om fasaden. De kom när de lovade, höll tidplanen och priserna, och gjorde ett riktigt bra jobb. Två besiktningar av oberoende besiktningsman utan anmärkning. Betyg 5 av 5.",
    source: "brabyggare",
    datum: "18 oktober 2017",
    datumISO: "2017-10-18",
  },
  {
    name: "Xinyu W",
    tjanst: "Takomläggning",
    betyg: 5,
    text: "Vi köpte ett gammalt hus och behövde göra en takomläggning. Vi fick in fyra offerter. Vi gick vidare med Sands tack vare arbetssättet och en smidig kommunikation. Projektledaren kom snabbt på plats och presenterade olika lösningar. Mycket bra gjord takomläggning, enligt tidsschema och anpassad efter väderprognos. Vi vill absolut ge Sands våra rekommendationer.",
    source: "brabyggare",
    datum: "22 oktober 2017",
    datumISO: "2017-10-22",
  },
  {
    name: "Camilla Ekbo",
    tjanst: "Takbyte & takfönster",
    betyg: 5,
    text: "Jag är mycket nöjd. Tydlig offert, professionellt bemötande, de höll vad de lovat både i tid och utförande, ingen onödig åverkan på tomten och trädgården städades efteråt. Mycket bra resultat både ute och inne. Rekommenderas.",
    source: "brabyggare",
    datum: "29 november 2018",
    datumISO: "2018-11-29",
  },
  {
    name: "Umit",
    tjanst: "Tak- och vindsrenovering",
    betyg: 5,
    text: "Vi anlitade Sands för att byta tak och vind på vårt hus från -74. De har varit grymt bra från start till slut. Takarbetarna gjorde ett fantastiskt jobb och projektledaren var till stor hjälp och svarade alltid på frågor. Ni som funderar på att byta tak kan jag bara rekommendera att kontakta Sands.",
    source: "brabyggare",
    datum: "11 juni 2018",
    datumISO: "2018-06-11",
  },
  {
    name: "Klas",
    tjanst: "Takrenovering",
    betyg: 5,
    text: "Jag har precis fått mitt tak renoverat av Sands. Det har varit fantastiskt bra, med bra samarbete, information, leverans och löpande uppföljning. Proffsigt gjort rakt igenom, kan inte tänka mig ett bättre företag att anlita.",
    source: "brabyggare",
    datum: "21 augusti 2018",
    datumISO: "2018-08-21",
  },
  {
    name: "Eleonor",
    tjanst: "Renovering, trappa & golv",
    betyg: 5,
    text: "Väldigt snabba från att jag valt dem till start av arbete och slutförande. Enkelt att kommunicera under arbetet, ställa frågor och få svar på mina funderingar.",
    source: "servicefinder",
    datum: "20 november 2025",
    datumISO: "2025-11-20",
  },
  {
    name: "Bernhard",
    tjanst: "Fasadrenovering & isolering",
    betyg: 5,
    text: "Vi är mycket nöjda med resultatet. Jobbet utfördes effektivt och kommunikationen med arbetsledaren var bra. Det avtalade priset blev också slutpriset. Inga otrevliga överraskningar helt enkelt. Mycket bra jobb!",
    source: "servicefinder",
    datum: "4 november 2025",
    datumISO: "2025-11-04",
  },
  {
    name: "Åsa",
    ort: "Stockholm",
    tjanst: "Fasadmålning",
    betyg: 5,
    text: "Mycket trevligt bemötande, snabbt utfört jobb och jättefint resultat. Jag är jättenöjd!",
    source: "servicefinder",
    datum: "27 juni 2024",
    datumISO: "2024-06-27",
  },
  {
    name: "Joachim",
    ort: "Enköping",
    tjanst: "Fasadmålning",
    betyg: 5,
    text: "Entreprenören skötte uppdraget föredömligt. Bra bemötande och dialog innan, det faktiska arbetet samt hantering av planer och tidsramar. Man svarade dessutom väldigt bra på mina arbetsgivar-, skatte- och försäkringsfrågor. Väldigt seriösa. Bra jobbat Sands!",
    source: "servicefinder",
    datum: "26 juni 2023",
    datumISO: "2023-06-26",
  },
  {
    name: "Kalle",
    ort: "Upplands-Bro",
    tjanst: "Fasadrenovering",
    betyg: 5,
    text: "Jag är jättenöjd. Trevliga människor och ett snabbt och fint arbete.",
    source: "servicefinder",
    datum: "25 oktober 2023",
    datumISO: "2023-10-25",
  },
  {
    name: "Krister",
    ort: "Sollentuna",
    tjanst: "Målning & träfasad",
    betyg: 5,
    text: "Kvalitet och lyhördhet i ett snabbt utfört arbete ger toppbetyg.",
    source: "servicefinder",
    datum: "29 maj 2023",
    datumISO: "2023-05-29",
  },
  {
    name: "Ulrica",
    ort: "Upplands-Bro",
    tjanst: "Fasadmålning",
    betyg: 5,
    text: "Målaren var grymt duktig, trevlig, punktlig och framförallt väldigt noggrann och samtidigt extremt effektiv. Vill klassa arbetet som mycket hög kvalitet. Använder gärna denna firma igen!",
    source: "servicefinder",
    datum: "11 augusti 2022",
    datumISO: "2022-08-11",
  },
  {
    name: "Ulf",
    ort: "Viksjö",
    tjanst: "Panel & vindskivor",
    betyg: 5,
    text: "Ett väl genomfört arbete från början till slut. Jag har inga klagomål på genomförandet och smidigheten vid de små utökningar jag begärde. Jag kan utan att tveka rekommendera Sands Entreprenad Stockholm AB.",
    source: "servicefinder",
    datum: "11 juni 2023",
    datumISO: "2023-06-11",
  },
  {
    name: "Nalin",
    ort: "Huddinge",
    tjanst: "Fasadmålning",
    betyg: 5,
    text: "Gjorde ett bra jobb med fasadmålningen och blev färdig snabbt.",
    source: "offerta",
    datum: "6 juni 2020",
    datumISO: "2020-06-06",
  },
];

// Alltid sorterade nyast först (ISO-datum sorterar korrekt lexikografiskt),
// så /omdomen och karusellen visar senaste omdömena överst.
export const testimonials: Testimonial[] = [...rawTestimonials].sort((a, b) =>
  b.datumISO.localeCompare(a.datumISO)
);

/**
 * Urvalet som visas på startsidan, i den ordning de ska stå.
 *
 * Alla sex handlar om tak. Startsidan ska vara entydigt relevant för
 * taksökningar, och omdömen om golv, trappa, kolonistugemålning eller
 * fasadrenovering späder ut den relevansen även när de är positiva. Hela
 * samlingen ligger kvar på /omdomen.
 *
 * Nyckeln är namn + ort eftersom förnamn återkommer (det finns två
 * Anders). Saknas ett omdöme fallerar bygget, hellre det än att
 * startsidan tyst tappar ett kort.
 */
const STARTSIDA_URVAL: { name: string; ort?: string }[] = [
  { name: "Pauli", ort: "Solna" },
  { name: "Henrik", ort: "Tyresö" },
  { name: "Daniel Nilsson" },
  { name: "Joakim", ort: "Hässelby" },
  { name: "Anders", ort: "Södertälje" },
  { name: "Dominic", ort: "Spånga" },
];

export const startsidaTestimonials: Testimonial[] = STARTSIDA_URVAL.map(
  (val) => {
    const träff = testimonials.find(
      (t) => t.name === val.name && (val.ort ? t.ort === val.ort : !t.ort)
    );
    if (!träff) {
      throw new Error(
        `startsidaTestimonials: hittar inget omdöme för ${val.name}${
          val.ort ? ` i ${val.ort}` : ""
        }`
      );
    }
    return träff;
  }
);

/**
 * Bara takrelaterade omdömen.
 *
 * Poängsättningen i OmdomenInline väljer gärna ett välskrivet omdöme om
 * golvläggning eller kolonistugemålning framför ett kortare om tak, för den
 * viktar ort och längd men inte ämne. På en taksida späder det ut
 * relevansen. Skicka den här som `pool` så väljs rätt ort ur rätt ämne.
 *
 * Klassificeringen görs på `tjanst`, alltså etiketten som faktiskt syns på
 * kortet. Fasad- och inomhusjobb ligger kvar på /omdomen och på
 * fasadsidan, som har egna ämnesord.
 */
const TAK_TJANST = /tak|panno|plåt|papp|tegel|betong|nock|vindskiv|hängränn|shingel/i;

export const takTestimonials: Testimonial[] = testimonials.filter((t) =>
  TAK_TJANST.test(t.tjanst)
);

/*
  Betyget och citatet ovanför knappen i frågeflödets formulärsteg, på /lp och
  startsidan. Kort, så att knappen syns utan scroll på en mobil i 375×667.
  Hämtas ordagrant ur datan och finns inte bland omdömena längre ner på
  sidorna. Saknas det fallerar bygget, hellre det än ett tomt eller påhittat
  citat.
*/
const FORMULAR_CITAT = takTestimonials.find((t) => t.name === "Hasse" && t.ort === "Sollentuna");
if (!FORMULAR_CITAT) throw new Error("Hittar inte omdömet från Hasse i Sollentuna");

export const formularFortroende = {
  betyg: AVG_RATING,
  antal: TOTAL_REVIEWS,
  citat: { text: FORMULAR_CITAT.text, namn: FORMULAR_CITAT.name, ort: FORMULAR_CITAT.ort },
};
