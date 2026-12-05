# Redesign av sandsab.se: plan för det som återstår

Skriven 5 dec 2026. Ersätter avsnitt 5 till 7 i `audit-och-plan.md`. Auditen och siffrorna där (avsnitt 1 till 4) gäller fortfarande.

## Läget

Allt ligger på grenen `claude/awesome-cerf-hijnpl`. Ingen PR är öppnad och inget är släppt.

**Klart i det nya uttrycket**

| Del | Filer |
| --- | --- |
| Grunden: färger, radier, skuggor, textstilar, Manrope överallt | `app/globals.css`, `app/layout.tsx` |
| Knappar, sektionsrubrik, svepbar rad | `components/ui/` |
| Meny (med genomskinligt läge över mörk hero) och sidfot | `Header`, `Footer` |
| Fast mobilknapp | `MobileCTA` |
| Startsidan, alla sektioner | `app/page.tsx`, `LatestProjekt`, `TaktestCta`, `OffertStart` |
| Offertflödet och /offert | `app/offert/page.tsx`, `LpQuiz` (mörkt tema), `LeadForm` (mörkt läge) |
| Flödestester för startsidan och /offert | `e2e/startsida.spec.ts`, `e2e/offert.spec.ts` |

**Halvvägs.** `LeadForm` (ljust läge), `LpQuiz` (ljust tema på /lp), `Byggblock` och `TrustBadgesRow` har nya färger och radier men gammal form. De syns på sidor som i övrigt är orörda.

**Orört.** 21 sidmallar och ett tjugotal komponenter, se faserna nedan. De har vit meny, grå ytor, gamla rubrikstorlekar och ramen på 1200 px.

## Uttrycket som gäller

Det här är vad startsidan och /offert slog fast. Resten av sajten ska följa det.

- **Ytor:** marinblått (`navy`, `navy-deep`), krämvitt (`cream`) och vitt bär sektionerna. Inga ljusgrå ytor.
- **Accent:** sand för det som ska sticka ut i text (nyckelord i rubrik, numrering, "kr", förloppslinje). Sands-blått (`action`) bara på knappar.
- **Bilder:** stora, i full bredd eller som höga kort med text ovanpå. Hero är en skymningsbild med marinblå toning från vänster och genomskinlig meny.
- **Glas på mörkt:** val, fält och faktarutor på mörk yta är genomskinliga rutor med tunn ljus kant. Det valda blir helt vitt med blå bock.
- **Knappar:** pill med pilen i en rund bricka som glider igenom vid hover.
- **Etikett över rubrik:** sandfärgad punkt eller linje och versaler.
- **Rörelse:** sektioner tonar in vid skroll, kort lyfter eller fylls vid hover, bilder zoomar långsamt. Allt stängs av för den som bett om mindre rörelse.
- **Inga generiska ikoner** som dekoration. Numrering, bilder och loggor gör jobbet.
- **Loggor:** plattformarnas och Moniers egna märken där de nämns.
- **Ram:** 1320 px (`ram`), sektionsluft via `luft`.

## Regler som inte ändras

- Innehållet flyttas, det skrivs inte om. Texter, priser, FAQ, JSON-LD, URL:er och metadata följer med oförändrade. Varje ny rad text och varje struken dubblett redovisas.
- `/tack` och gtag-koden rörs inte. Händelsenamn och formId behålls.
- `SEO.md` läses före varje sida. H1, synonymer, öppna FAQ-svar och priser ur `lib/material.ts` gäller.
- Hero-bilden är LCP: laddas direkt med hög prioritet.
- Ändras ett flöde uppdateras flödestestet i samma commit.
- Efter varje fas: typkontroll, lint, `npm run regelkoll`, flödestester, och skärmbilder på 375 px och 1440 px.

## Faserna

Ordningen följer var trafiken och pengarna finns (auditen, avsnitt 1). Varje fas avslutas med en förhandsvisning som Erik godkänner innan nästa börjar. Inget släpps förrän alla faser är klara (beslut 3).

### Fas A. Gemensamma byggstenar

Görs först, eftersom varje sida efteråt mest blir montering.

- `PageHero` i två lägen: mörk med bild (som startsidan) och krämvit utan bild för textsidor. Används av 16 sidor i dag.
- Offertstart för undersidor (beslut 2): samma glasrutor som i startsidans hero, med förvalt ärende per sida. Källan måste följa med: i dag skiljer `fran=startsida` ut startsidan, och tjänste- och områdessidor behöver egna värden som ger rätt formId (`tjanst_hero`, `omrade_hero`) enligt `lib/lead-source.ts`.
- `LeadForm` i ljust läge: samma fält, ny form (större fält, pillknapp med bricka).
- `OmdomenInline` och `ReviewCarousel`: omdömeskorten från startsidan med plattformarnas loggor.
- `OmradenInline`: områdena som marinblå sektion med etiketter, som på startsidan.
- `RelateradeProjekt`: bildkort med text ovanpå.
- `FormPromise`, `TakkontrollInlineCta`, `TaktestInlineCta`, `SeasonBanner`, `SourcesFooter`, `PartnerLink`.
- Nya delade delar: tabell som fungerar på 375 px (pris- och livslängdstabeller), numrerade stegkort, bild med text bredvid, FAQ-sektion, avslutande CTA på bild.

Klart när: en intern översiktssida (noindex, utanför sitemap) visar alla byggstenar, och inga sidor har gått sönder.

### Fas B. /priser och /taktest

Största ingångssidan (1 089 sessioner på 90 dagar) och sämst konvertering på mobil (0,3 %).

- `app/priser/page.tsx` (546 rader): hero, prisinnehåll, tabeller, FAQ.
- `components/Offertflode.tsx` (715 rader): takräknaren i det nya uttrycket. Knappen "Få gratis offert" behålls.
- `app/taktest/page.tsx` och `TaktestWidget` (866 rader).
- Fyndet K1 ur auditen rättas här: pris och kontakt ska synas i samma skärm på mobil när resultatet visas.

Klart när: `e2e/priser.spec.ts` är grönt och resultatsteget ryms på 375×667.

### Fas C. Landningssidan /lp

Betald trafik, 435 sessioner.

- `app/lp/[variant]/page.tsx`, `LpStickyCta`, `ForeEfter`, och resterna i `Byggblock` (`Omdomen`, `Priskort`, `Garantiband`, `Tidslinje`).
- Frågeflödet behåller sitt läge på sidan (ingen meny, flödet direkt), men får glasrutorna och det mörka formulärsteget.
- Kravet i `e2e/landningssida.spec.ts` att knappen i kontaktsteget syns utan skroll på 375×667 ska fortsätta gälla.

Glasrutorna är beslutade (beslut 1). Kontaktfälten är desamma som i dag: telefon och e-post krävs båda (beslut 5).

**Byggt 5 dec 2026.** Samma hero som startsidan (Eriks beslut), med flödet på plats i vänsterkolumnen som glasrutor och mörkt formulärsteg, och sektionerna i startsidans uttryck. `Priskort` och `Tidslinje` i `Byggblock` användes inte längre och är borttagna: stegen visas med `Stegkort`. Flödet, händelserna och formId `lp_hero` är oförändrade, och flödestesterna går igenom utan ändring.

### Fas D. Tjänstesidorna

- `app/tjanster/[slug]/page.tsx` (584 rader, mall för 19 tjänster ur `lib/tjanster.ts`).
- `app/tjanster/taklaggning/page.tsx` (1 232 rader, sajtens tyngsta sida). Tre formulär blir två: offertstart i hero och formulär i avslutningen.
- `app/tjanster/takbesiktning/page.tsx` (596 rader).
- `app/tjanster/page.tsx` (276 rader): tjänsterna som bildkort, som taktyperna på startsidan.
- JSON-LD (RoofingContractor och FAQPage) och synonymerna kontrolleras per sida.

**Byggt 5 dec 2026.** Alla tjänstesidor har startsidans hero med offertstart (`components/tjanst/TjanstHero.tsx`). Fasad, badrum, kök och totalentreprenad har i stället det korta formuläret kvar i heron, i glasfält, eftersom frågan om takärende inte passar där. Sidospaltens formulär är borta på alla sidor och ligger i avslutningen. /tjanster/taklaggning behåller formId `taklaggning_hero` via `fran=taklaggning`. FAQ-svaren på takläggning och takbesiktning är nu öppna, som `SEO.md` kräver. Nya delar: `sektioner/Bildpaneler`, `sektioner/Tvadelad`, `tjanst/Bocklista`. Flödestester i `e2e/tjanst.spec.ts`. JSON-LD är orörd: mallen har `Service` med `LocalBusiness` som leverantör, inte `RoofingContractor`, vilket bör rättas i fas H.

### Fas E. Områden

- `app/omraden/[slug]/page.tsx` (510 rader, mall för alla orter), `app/omraden/norrtalje/page.tsx` (573 rader), `app/omraden/page.tsx`.
- Norrtälje konverterar bäst på sajten (16,7 %). Den byggs om sist i fasen och med samma ordning på innehållet som i dag.

### Fas F. Projekt och omdömen

- `app/projekt/page.tsx`, `app/projekt/[slug]/page.tsx` (567 rader), `ProjektKarta`, `ProjektCardVideo`.
- `app/omdomen/page.tsx`.
- Projektlistan får filter per taktyp och laddar fler i stället för att visa allt. Omdömen får filter per plattform.
- Sanity nås inte från molnmiljön, så de här sidorna granskas mot påhittade testdata lokalt och måste ses i förhandsvisningen innan de godkänns.

### Fas G. Övriga sidor

- `om-oss`, `var-process`, `faq`, `kontakt`.
- `blogg` och `blogg/[slug]` (439 rader): läsbar artikelmall, CTA efter andra stycket och i slutet.
- `basta-taklaggare-stockholm` (884 rader, köpguiden).
- `integritetspolicy`, `not-found`.

**Byggt 5 dec 2026.** Om oss, Vår process, Kontakt, köpguiden och blogginläggen har mörk hero med bild och genomskinlig meny. FAQ, bloggens översikt och integritetspolicyn har den krämvita. Nyckeltalen ligger som glasrutor i heron (`sektioner/Nyckeltal`). Blogginlägget har text i läsbredd, uppmaning efter andra stycket (om artikeln inte redan har en egen) och formuläret i högerkanten, sist på mobil. Tabeller i inlägg använder `Tabell`. Kontaktformuläret är glasfält, med samma fält, samma händelse (`form_start`, `kontakt`) och samma anrop som förut. Innehåll, JSON-LD och metadata är oförändrade.

### Fas H. Städning och kontroll

- Gamla färgvariabler (`--color-primary`, `--color-dark` med flera) och gamla klasser tas bort. `npm run regelkoll -- --alla` ska vara rent.
- Komponenter som inte används tas bort efter kontroll: `HeroVideo`, `InstagramFeed`, `Referensprojekt`, `StatsRow`, `TrustPillars`.
- Tillgänglighet: rubriknivåer, fokus, tangentbord, kontrast på mörka ytor.
- PageSpeed på mobil för startsidan, /priser, /lp/taklaggare, /offert och en tjänstesida, jämfört med före.
- Designsystem-artefakten uppdateras så att den visar det som faktiskt byggdes.
- `SEO.md` och `CLAUDE.md` uppdateras där besluten ändrat reglerna.

**Byggt 5 dec 2026.**

- Borttaget efter kontroll att inget använder dem: `HeroVideo`, `InstagramFeed`, `Referensprojekt` (med `lib/referensprojekt.ts`), `StatsRow`, `TrustPillars`, `TaktestWidget` och `TaktestWidgetLoader`.
- Gamla färgvariabler och oanvända tokens är borta ur `globals.css`. Kvar är `--color-primary` och `--color-dark`, som bara `/tack` läser.
- `npm run regelkoll -- --alla` är rent (90 avvikelser rättade). Priser per m² i copy, metadata och JSON-LD kommer nu ur `KR_M2` i `lib/material.ts`. Texten på sidan är densamma som förut.
- Jämfört mot `main` på 98 sidor: titel, beskrivning, canonical, robots, H1 och JSON-LD-typer är oförändrade. Skillnader: två FAQ-svar (se nedan) och att 404-sidan inte längre har brödsmulor i JSON-LD.
- Textändringar: "Kontakta oss för en kostnadsfri takkontroll" blev "Boka en kostnadsfri takkontroll" (FAQ på takbesiktning), "november–februari" blev "november till februari" (köpguiden). H1 på /lp fick tillbaka sin lydelse utan komma.
- Prestanda, Lighthouse mobil lokalt mot samma testdata, före och efter: startsidan 98 och 97 (LCP 2,3 och 2,5 s), /priser 84 och 94 (4,4 och 3,0 s), /lp/taklaggare 100 och 97 (1,5 och 2,5 s), /offert 100 och 100, /tjanster/betongtak 96 och 99, /tjanster/taklaggning 85 och 100 (4,4 och 1,4 s), /omraden/taby 84 och 97 (4,4 och 2,6 s). Tillgänglighet 95 till 97 före, 96 till 100 efter.
- Det som gav mest: mindre hero-bilder för mobil (`HeroBild`, `lib/hero-bilder.ts`), omkomprimerade foton och `badrum.png` på 8 MB som blev en JPG på 110 kB.
- PageSpeed Insights mot förhandsvisningen är inte kört härifrån (Vercel och sandsab.se nås inte från molnmiljön). Kör det i webbläsaren före släpp.

## Kvar på det som redan är byggt

- `TaktestCta` (startsidan och takläggningssidan) är en klarblå panel. Designsystemet säger att blått inte är sektionsyta. Erik avgör om den ska bli marinblå.
- Takläggningssidan är ca 24 400 px på mobil och köpguiden ca 21 400 px.
- `docs/apps-script.gs` har långa tankstreck i mejlets ämnesrad och text. Filen speglar skriptet som körs hos Google och ändras bara tillsammans med det.

- Startsidan är ungefär 15 900 px på mobil. Målet i auditen var 12 000. Sidfoten och de öppna FAQ-svaren är störst.
- BraByggares och Offertas rena logotyper saknas (vi har bara märkena), och Moniers märke är 170 px brett. Bättre filer behövs.
- Autofyll i de mörka fälten är inte provat i en riktig webbläsare.
- Allt är granskat lokalt. Förhandsvisningen bör ses på en riktig telefon innan något släpps.

## Beslut (5 dec 2026)

1. **/lp får glasrutorna.** Görs i fas C.
2. **Offertstart i hero på tjänste- och områdessidor**, som på startsidan. Det korta formuläret ligger kvar i sidans avslutning.
3. **Allt görs klart i förhandsvisningen först.** Ingenting släpps förrän fas A till H är godkända. Sedan går allt till produktion på en gång, i en PR mot `main`.
4. **Flytten till /offert mäts.** Andelen som går från startsidans hero till /offert och sedan skickar följs de första fyra veckorna efter släpp. Blir den sämre än dagens 3,4 % på startsidan läggs flödet tillbaka i heron.
5. **Telefon och e-post är obligatoriska i frågeflödet** (`LpQuiz` på /lp och /offert), som i dag. Det ändras inte. Etiketter och fältnamn får bytas, så länge leaden skickas korrekt och arket uppdateras.

## Det här ingår inte

- `/tack` och konverteringskoden.
- Ny copy utöver korta etiketter, nya sidor, ändrade URL:er.
- Sanity-schemat och studion.
- Annonskonton och sökord.
