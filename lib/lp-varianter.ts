import type { Arende } from "@/components/LpQuiz";
import type { Fraga } from "@/components/Byggblock";
import { company, stats } from "@/lib/company";
import { KR_M2 } from "@/lib/material";
import { AVG_RATING, PLATTFORMAR_TEXT, TOTAL_REVIEWS, testimonials, type Testimonial } from "@/lib/testimonials";

/*
  Innehållet på annonslandningssidorna under /lp (dec 2026).

  Tre sidor, en per annonsgrupp i kampanjen Takläggning Stockholm
  (Erik, 7 dec 2026: enkel struktur, högst tre sidor, inga orter eller
  taktyper):

    Takläggare     /lp/taklaggare     takläggare, takläggning, takfirma
    Takbyte        /lp/takbyte        takbyte, byta tak, nytt tak, takrenovering
    Lägga om tak   /lp/lagga-om-tak   lägga om tak, takomläggning

  De övriga adresserna (takfirma, byta-tak, nytt-tak, takomlaggning) är
  samma tre sidor med rubrikerna skrivna efter det ord besökaren sökte på.
  proxy.ts väljer dem utifrån annonsens sökord, och slugsen här måste
  finnas i REGLER där.

  Varför eget innehåll per sida: Google bedömer landningssidan mot
  sökordet. När alla varianter hade samma text och bara rubriken skilde fick
  kärnorden "under medel" på landningssidan (Google Ads, 7 dec 2026). Varje
  sida har därför en egen ingress, ett eget avsnitt, egna projekt, egna
  omdömen och egna frågor, valda efter vad den som sökte just det vill veta.

  Texterna är i första hand flyttade från sidor som redan finns
  (/tjanster/taklaggning, /basta-taklaggare-stockholm och bloggen), så att
  sajten säger samma sak överallt. Siffror hämtas ur lib/company.ts och
  lib/material.ts, aldrig för hand.

  Frågeflödet, knapptexterna och formuläret är desamma på alla varianter och
  ligger inte här.
*/

export type LpBild = { src: string; alt: string };

export type LpVariant = {
  /** Sökordet som följer med leadet och som annonsgruppen heter efter. */
  sokord: string;
  h1: string;
  /** Förvalt ärende i frågeflödet. Utan förval börjar flödet på första frågan. */
  forval?: Arende;
  /** Raden under H1. Kort, så att frågeflödet ligger kvar i första skärmen på mobil. */
  ingress: string;
  /** Det egna avsnittet direkt under märkesraden. */
  innehall: {
    etikett: string;
    rubrik: string;
    stycken: string[];
    bild: LpBild;
    /** Panel under bilden och texten: vad som ingår. */
    lista: { rubrik: string; punkter: string[] };
    /** Genomskärningen av takets lager, bredvid listan. */
    diagram?: boolean;
    /** Från-pris under texten. Test på en variant (Erik, 7 dec 2026). */
    prisrad?: string;
    /** Kort avsnitt om omläggning, så att den som sökte det känner igen sig. */
    omlaggning?: { rubrik: string; stycken: string[] };
  };
  /** Egen sektion med det en kund bör kontrollera hos en takfirma. */
  kontroll?: { etikett: string; rubrik: string; ingress: string; punkter: { rubrik: string; text: string }[] };
  projekt: {
    rubrik: string;
    /** Projekt i Sanity, i önskad ordning. De tre första som finns visas. */
    slugs: string[];
  };
  omdomen: { rubrik: string; urval: Testimonial[] };
  /** Variantens egna frågor. De gemensamma läggs efter. */
  fragor: Fraga[];
  /** Länkar till Om oss, Omdömen och Projekt i sidfoten. Test på en variant. */
  sidfotslankar?: boolean;
};

/* ── Omdömen ─────────────────────────────────────────────
   Valda för hand per variant, efter vad kunden faktiskt skriver om.
   Nyckeln är namn och ort, som i startsidans urval. Saknas ett omdöme
   fallerar bygget, hellre det än att en sida tyst tappar ett kort. */

function omdomen(urval: { name: string; ort?: string }[]): Testimonial[] {
  return urval.map((val) => {
    const traff = testimonials.find((t) => t.name === val.name && (val.ort ? t.ort === val.ort : !t.ort));
    if (!traff) {
      throw new Error(`lp-varianter: hittar inget omdöme för ${val.name}${val.ort ? ` i ${val.ort}` : ""}`);
    }
    return traff;
  });
}

/* ── Frågor ──────────────────────────────────────────────
   Flyttade ordagrant från /tjanster/taklaggning och från blogginlägget
   om certifierade takläggare. */

const FRAGA_SKILLNAD: Fraga = {
  q: "Vad är skillnaden mellan takbyte, takomläggning och takrenovering?",
  a: "Takbyte innebär att hela taket rivs och ersätts med nytt material (pannor, papp, läkt). Takomläggning innebär att vi behåller befintliga pannor men byter underlagspapp och läkt, du sparar 25-35 % mot fullt byte om pannorna är hela. Takrenovering är riktade punktinsatser (laga läckage, byta enstaka pannor, nya hängrännor) utan att hela taket görs om.",
};

const FRAGA_VILKET: Fraga = {
  q: "Hur vet jag vilket alternativ jag behöver?",
  a: "Boka kostnadsfri takkontroll så bedömer vi tillsammans. Som tumregel: tak under 30 år med hela pannor klarar omläggning, tak över 35 år eller med läckage på flera ställen behöver byte, isolerade problem klarar renovering.",
};

const FRAGA_TID: Fraga = {
  q: "Hur länge tar ett takbyte?",
  a: "5-10 arbetsdagar för en normalstor villa, beroende på storlek, material och komplexitet. Omläggning tar oftast 4-7 dagar. Vi täcker alltid taket med presenningar varje kväll.",
};

const FRAGA_AUKTORISERAD: Fraga = {
  q: "Finns det auktoriserade takläggare i Sverige?",
  a: "Nej, inte på samma sätt som för elektriker, där Elsäkerhetsverket utfärdar en statlig auktorisation. Takläggare är inget skyddat yrke. Det som finns är frivilliga branschcertifieringar och tillverkarcertifieringar, till exempel Monier Takpartner, samt oberoende kvalitetsmärkningar. Därför behöver du kontrollera firman själv.",
};

const FRAGA_FAST_PRIS: Fraga = {
  q: "Ska jag välja fast pris eller löpande räkning?",
  a: "Fast pris för ett takbyte, i princip alltid. Takets omfattning går att bedöma vid en besiktning, så det finns sällan skäl för löpande räkning. Fast pris flyttar risken för feluppskattad tidsåtgång från dig till entreprenören. Kräv att eventuella tilläggsarbeten prissätts skriftligt i förväg.",
};

/* ── Återkommande delar ──────────────────────────────── */

const SVARA = "Svara på tre frågor och få fast pris efter en kostnadsfri takkontroll.";

// Flyttad från /tjanster/taklaggning ("Vad ingår i det fasta priset?").
const INGAR_FAST_PRIS = [
  "Rivning och bortforsling",
  "Ny underlagspapp",
  "Ströläkt och bärläkt",
  "Nya pannor eller plåt",
  "Hängrännor och stuprör",
  "Vindskivor och plåtdetaljer",
  "Ställning och container",
  "Slutkontroll",
];

// Flyttad från /tjanster/taklaggning ("Detta ingår i ett komplett takbyte").
const INGAR_TAKBYTE = [
  "Rivning och bortforsling av gammalt tak",
  "Byte av råspont där det behövs",
  "Ny underlagspapp (Icopal Flexilight Prima)",
  "Bär- och ströläkt 25×48 mm",
  "Nya pannor eller plåt, ditt materialval",
  "Hängrännor och stuprör",
  "Vindskivor, nockplåt, ventilationshuvor",
  "Plåtdetaljer kring skorsten",
  "Ställning, container och bortforsling",
  "Slutkontroll och dokumentation",
];

const TAKBYTE_STYCKEN = [
  "Vi river hela det gamla taket, byter råspont där det behövs, lägger ny underlagspapp och tar på en helt ny taktäckning i betong, tegel, plåt eller papp.",
  "Som certifierad Monier Takpartner sedan 2016 ingår upp till 30 års tätt-tak-garanti vid komplett byte med Moniers taksystem. Fast pris efter besiktning, inga tillägg under vägen.",
];

const TAKBYTE_BILD: LpBild = {
  src: "/images/bromma-tak-takbyte.webp",
  alt: "Villa i Bromma med nytt tegeltak efter takbyte av Sands Entreprenad",
};

const OMLAGGNING_STYCKEN = [
  "Är dina takpannor i bra skick men underlagspappen 25+ år gammal? Då räcker det med takomläggning. Vi lyfter av pannorna, byter underlagspapp och läkt, lägger tillbaka dina befintliga pannor och ersätter eventuella trasiga.",
  "Du sparar 25–35 % mot komplett takbyte och får ändå ett tak som håller 25–30 år till. Upp till 30 års Monier-garanti gäller vid omläggning med Moniers taksystem.",
];

// Projekt i Stockholms län där taket byttes eller lades om, enligt
// lib/projekt-tjanster.ts. Ordningen är önskad ordning på sidan, och
// listorna är längre än tre så att ett avpublicerat projekt inte lämnar
// en lucka.
const PROJEKT_TEGEL = ["aladdinvagen-bromma", "klappstigen-bromma", "karl-nordstromsvag-bromma", "skovelvagen-alvsjo"];
const PROJEKT_BETONG = ["hakevagen-djursholm", "kastanjetunet-lidingo", "solfagravagen-huddinge", "vartavagen-taby"];
const PROJEKT_OMLAGGNING = ["takomlaggning-lidingo", "takomlaggning-huddinge", "takomlaggning-enskede", "takomlaggning-hasselby", "takomlaggning-farsta"];

/* ── De två sidorna ──────────────────────────────────── */

// Flyttade från /basta-taklaggare-stockholm (Sands svar per kriterium),
// utom den sista som bygger på siffrorna i lib/testimonials.ts.
const KONTROLL_PUNKTER = [
  {
    rubrik: "F-skatt och företagsstatus",
    text: "Sands Entreprenad Stockholm AB har F-skatt, är registrerad för moms och redovisar offentlig årsredovisning. Vi sköter ROT-ansökan åt dig direkt på fakturan.",
  },
  {
    rubrik: "Försäkring",
    text: "Vi har fullvärdig ansvarsförsäkring och allriskförsäkring som täcker både arbetsskador och egendomsskador hos dig som kund.",
  },
  {
    rubrik: "Garanti",
    text: "Som certifierad Monier Takpartner kan vi erbjuda Monier Tätt tak-garanti på upp till 30 år på hela taksystemet. Du får alltid ett skriftligt garantibevis när arbetet är slutbesiktigat.",
  },
  {
    rubrik: "Fast pris i kontrakt",
    text: "Vi lämnar alltid fast pris efter kostnadsfri takkontroll. Allt regleras i ett ABT-06-kontrakt: omfattning, betalningsplan, garantier och tidplan. Det vi offererat är det du betalar.",
  },
  {
    rubrik: "Taksäkerhet",
    text: "Ställning monteras av certifierad ställningsbyggare, och takets befintliga taksäkerhet uppdateras alltid till nuvarande krav (snörasskydd, fästöglor, gångbryggor).",
  },
  {
    rubrik: "Omdömen",
    text: `${AVG_RATING} av 5 i snitt från ${TOTAL_REVIEWS} omdömen på ${PLATTFORMAR_TEXT}. Du hittar alla fyra längre ner på sidan.`,
  },
];

const KONTROLL_INGRESS =
  "Takläggare är inget skyddat yrke. Det som finns är frivilliga branschcertifieringar och tillverkarcertifieringar, till exempel Monier Takpartner, samt oberoende kvalitetsmärkningar. Därför behöver du kontrollera firman själv.";

/** Sidan för den som söker en takläggare eller en takfirma, utan att säga vilket jobb. */
function taklaggare(v: {
  sokord: string;
  h1: string;
  ingress: string;
  etikett: string;
  rubrik: string;
  kontrollrubrik: string;
  projektrubrik: string;
  omdomesrubrik: string;
}): LpVariant {
  return {
    sokord: v.sokord,
    h1: v.h1,
    ingress: `${v.ingress} ${SVARA}`,
    innehall: {
      etikett: v.etikett,
      rubrik: v.rubrik,
      stycken: [
        "Våra takläggare går igenom takets skick vid en kostnadsfri takkontroll och rekommenderar det alternativ som faktiskt löser ditt problem. Du betalar bara för det du behöver.",
        "Fast pris efter besiktning, inga tillägg under vägen. Hela arbetet regleras i ett ABT-06-kontrakt.",
      ],
      bild: {
        src: "/images/hero-sands-construction.webp",
        alt: "Takläggare från Sands Entreprenad vid ett pågående takarbete",
      },
      lista: { rubrik: "Det här ingår i det fasta priset", punkter: INGAR_FAST_PRIS },
    },
    kontroll: {
      etikett: "Kontrollera oss",
      rubrik: v.kontrollrubrik,
      ingress: `${KONTROLL_INGRESS} Så här svarar vi. Organisationsnumret är ${company.orgNr}.`,
      punkter: KONTROLL_PUNKTER,
    },
    projekt: {
      rubrik: v.projektrubrik,
      slugs: ["aladdinvagen-bromma", "hakevagen-djursholm", "takomlaggning-lidingo", ...PROJEKT_BETONG, ...PROJEKT_TEGEL],
    },
    omdomen: {
      rubrik: v.omdomesrubrik,
      urval: omdomen([
        { name: "Pauli", ort: "Solna" },
        { name: "Bengt" },
        { name: "Henrik", ort: "Tyresö" },
        { name: "Jonas Lif" },
        { name: "Anders", ort: "Södertälje" },
        { name: "Leo Anka" },
      ]),
    },
    fragor: [FRAGA_AUKTORISERAD, FRAGA_SKILLNAD, FRAGA_FAST_PRIS],
  };
}

/**
 * Sidan för den som vet att taket ska bytas eller läggas om. Det är samma
 * val i frågeflödet (beslut 7 dec 2026), så det är också samma sida. Tar
 * även emot takrenovering.
 */
function takbyte(v: {
  sokord: string;
  h1: string;
  ingress: string;
  rubrik: string;
  projektrubrik: string;
  omdomesrubrik?: string;
  prisrad?: string;
  sidfotslankar?: boolean;
}): LpVariant {
  return {
    sokord: v.sokord,
    h1: v.h1,
    forval: "byta",
    ingress: `${v.ingress} ${SVARA}`,
    innehall: {
      etikett: "Komplett takbyte",
      rubrik: v.rubrik,
      stycken: TAKBYTE_STYCKEN,
      bild: TAKBYTE_BILD,
      lista: { rubrik: "Från rivning till slutkontroll", punkter: INGAR_TAKBYTE },
      diagram: true,
      prisrad: v.prisrad,
      omlaggning: { rubrik: "Håller pannorna? Då räcker en omläggning", stycken: OMLAGGNING_STYCKEN },
    },
    projekt: {
      rubrik: v.projektrubrik,
      slugs: [...PROJEKT_TEGEL.slice(0, 1), ...PROJEKT_BETONG.slice(0, 1), ...PROJEKT_OMLAGGNING.slice(0, 1), ...PROJEKT_BETONG.slice(1), ...PROJEKT_TEGEL.slice(1), ...PROJEKT_OMLAGGNING.slice(1)],
    },
    omdomen: {
      rubrik: v.omdomesrubrik ?? "Det säger kunder som har bytt tak med oss",
      urval: omdomen([
        { name: "Daniel Nilsson" },
        { name: "Tommy", ort: "Enskede" },
        { name: "Björn", ort: "Tullinge" },
        { name: "Björn Thews" },
        { name: "Stefan", ort: "Lidingö" },
        { name: "Klas" },
      ]),
    },
    fragor: [FRAGA_TID, FRAGA_SKILLNAD, FRAGA_VILKET],
    sidfotslankar: v.sidfotslankar,
  };
}

export const LP_VARIANTER: Record<string, LpVariant> = {
  // ── Takläggare ───────────────────────────────────────
  taklaggare: taklaggare({
    sokord: "takläggare",
    h1: "Takläggare i Stockholm",
    ingress: `Takläggare i hela Stockholms län sedan ${company.grundades}.`,
    etikett: "Våra takläggare",
    rubrik: "Takläggare som tar hela jobbet, från rivning till slutkontroll",
    kontrollrubrik: "Sex saker att kontrollera innan du anlitar en takläggare",
    projektrubrik: "Tak våra takläggare har lagt",
    omdomesrubrik: "Det säger kunderna om våra takläggare",
  }),
  takfirma: taklaggare({
    sokord: "takfirma",
    h1: "Takfirma i Stockholm",
    ingress: `Takfirma med ${stats.tak} utförda tak sedan ${company.grundades}.`,
    etikett: "Vår takfirma",
    rubrik: "En takfirma som tar hela jobbet, från rivning till slutkontroll",
    kontrollrubrik: "Sex saker att kontrollera innan du anlitar en takfirma",
    projektrubrik: "Uppdrag vår takfirma har utfört",
    omdomesrubrik: "Därför valde de oss som takfirma",
  }),

  // ── Takbyte ──────────────────────────────────────────
  takbyte: takbyte({
    sokord: "takbyte",
    h1: "Takbyte i Stockholm",
    ingress: "Komplett takbyte med upp till 30 års garanti.",
    rubrik: "Det här ingår i ett komplett takbyte",
    projektrubrik: "Takbyten vi har gjort",
    // Test (Erik, 7 dec 2026): från-pris och sidfotslänkar bara här, med
    // de övriga adresserna som jämförelse. Ingen länk till /priser i raden.
    prisrad: `Takbyte från ${KR_M2.betong} efter ROT-avdrag. Fast pris får du efter kostnadsfri takkontroll.`,
    sidfotslankar: true,
  }),
  "byta-tak": takbyte({
    sokord: "byta tak",
    h1: "Byta tak i Stockholm",
    ingress: "Dags att byta tak? Vi river det gamla och lägger ett helt nytt.",
    rubrik: "Det här ingår när du byter tak med oss",
    projektrubrik: "Tak vi har bytt",
  }),
  "nytt-tak": takbyte({
    sokord: "nytt tak",
    h1: "Nytt tak i Stockholm",
    ingress: "Nytt tak på 1–2 veckor, med upp till 30 års garanti.",
    rubrik: "Det här ingår i ditt nya tak",
    projektrubrik: "Nya tak vi har lagt",
  }),

  // Samma sida som takbyte, med rubriker efter sökordet.
  "lagga-om-tak": takbyte({
    sokord: "lägga om tak",
    h1: "Lägga om tak i Stockholm",
    ingress: "Dags att lägga om taket? Vi byter allt som är slut, och behåller pannorna om de håller.",
    rubrik: "Det här ingår när vi lägger om ditt tak",
    projektrubrik: "Tak vi har lagt om",
    omdomesrubrik: "Det säger kunder som har lagt om taket med oss",
  }),
  takomlaggning: takbyte({
    sokord: "takomläggning",
    h1: "Takomläggning i Stockholm",
    ingress: "Takomläggning med upp till 30 års garanti.",
    rubrik: "Det här ingår i en takomläggning",
    projektrubrik: "Takomläggningar vi har gjort",
    omdomesrubrik: "Det säger kunderna om våra takomläggningar",
  }),
};
