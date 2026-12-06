# Redesign av sandsab.se: audit och plan

Skriven 5 dec 2026. Underlag: den publika sajten (19 sidmallar fångade på mobil 375 px och desktop 1280 px), koden i det här repot och GA4 för 6 sep till 4 dec 2026 (90 dagar). Designsystemet som planen bygger på: https://claude.ai/artifact/FuTJkWs4p8RufsFhDow32A

Sidan `/tack` har inte besökts och ingen spårning laddades under genomgången.

## Sammanfattning

1. **Sajten har ett konverteringsproblem på ett ställe, inte överallt.** Startsidan och organisk trafik konverterar bra (3,4 % respektive 5,4 %). `/priser` på mobil, som är sajtens största ingång, konverterar 0,3 %.
2. **Flödena fungerar, överlämningen till kontakt gör det inte.** 76 % av dem som börjar prisflödet går hela vägen till sitt pris. Av dem som ser priset lämnar ungefär 4 % sina uppgifter. På mobil ligger skicka-knappen under skärmkanten när priset visas.
3. **Utseendet spretar för att det saknas byggstenar, inte för att designen är fel.** 43 handskrivna primärknappar, 32 olika textstorlekar, 13 radier och 17 skuggor. Grunden (blått, svart, Manrope i rubriker, egna bilder) håller.
4. **Sidorna är för långa på mobil.** Startsidan är 25 skärmar, takläggningssidan 29, köpguiden 34.

Rekommendationen är att bygga om i faser där varje fas går att släppa för sig, och att börja med grunden och de delade ytorna så att hela sajten byter uttryck samtidigt. Konverteringsflödena tas som egna, mätbara ändringar.

## 1. Vad datan säger

### Trafik och konvertering

Konvertering här är GA4:s nyckelhändelser: `form_submit` (59 st) och `phone_click` (13 st), totalt 72 på 90 dagar.

| Segment | Sessioner | Nyckelhändelser | Andel |
| --- | ---: | ---: | ---: |
| Alla | 3 475 | 72 | 2,1 % |
| Mobil | 2 196 | 39 | 1,8 % |
| Desktop | 1 230 | 31 | 2,5 % |
| Mobil, betald sök | 1 666 | 19 | 1,1 % |
| Desktop, betald sök | 421 | 10 | 2,4 % |
| Organisk sök, alla enheter | 529 | 28 | 5,3 % |

Mobil betald sök är nästan hälften av all trafik och konverterar sämst. Det är där pengarna läggs och där redesignen har mest att hämta.

### Ingångssidor

| Ingångssida | Sessioner | Nyckelhändelser | Andel |
| --- | ---: | ---: | ---: |
| `/priser` | 1 089 | 7 | 0,6 % |
| `/priser`, mobil | 910 | 3 | 0,3 % |
| `/` | 1 008 | 34 | 3,4 % |
| `/lp/taklaggare` | 379 | 4 | 1,1 % |
| `/tjanster/taklaggning` | 101 | 3 | 3,0 % |
| `/omraden` | 77 | 3 | 3,9 % |
| `/lp/takbyte` | 56 | 2 | 3,6 % |
| `/omraden/norrtalje` | 24 | 4 | 16,7 % |
| Blogginlägg (de fem största) | 165 | 2 | 1,2 % |

`/offert` har 86 ingångar, varav 81 på desktop med 2 % engagemang och 16 sekunders besök. Det ser ut som icke-mänsklig trafik och bör hållas utanför alla jämförelser.

### Trattarna

**Prisflödet på `/priser` och `/taktest`** (användare):

| Steg | Användare | Kvar från föregående |
| --- | ---: | ---: |
| Ser flödet (`offert_view`) | 418 | |
| Svarar på första frågan (`offert_start`) | 259 | 62 % |
| Når steg 3 | 207 | 80 % |
| Ser sitt pris (`offert_result`) | 196 | 95 % |
| Nyckelhändelser med `/priser` som ingång | 7 | ungefär 4 % |

**Frågeflödet på `/lp`** (användare):

| Steg | Användare | Kvar från föregående |
| --- | ---: | ---: |
| Ser sidan (`lp_view`) | 577 | |
| Svarar på första frågan (`lp_answer`) | 142 | 25 % |
| Når steg 4 | 97 | 68 % |
| Ser kontaktsteget (`lp_form_view`) | 78 | 80 % |
| Skickar (`lp_submit`) | 14 | 18 % |

**Vanliga formuläret:** 97 användare börjar fylla i (`form_start`), 55 skickar (57 %).

**Fasta mobilknappen:** 18 klick (`sticky_cta_click`) på 90 dagar.

### Förbehåll

- Flödena ändrades flera gånger under perioden (beslut 19 okt till 2 nov), och startsidan fick frågeflödet 1 nov. Siffrorna blandar därför versioner. Storleksordningen håller, decimalerna gör det inte.
- Volymerna är små. Sju konverteringar på `/priser` på 90 dagar räcker inte för A/B-test. Stegen i trattarna har mer volym och är det vi kan mäta mot.
- GA4 ser inte samtal som rings utan klick på numret.

## 2. Vad som fungerar och ska vara kvar

- **Innehållet.** All copy, alla bilder, FAQ, prisuppgifter, omdömen och strukturerad data. Inget skrivs om i redesignen.
- **Startsidans upplägg.** Rubrik med pris och garanti, betyg, frågeflödet i hero, omdömen direkt under. 3,4 % från all trafik är bra för branschen.
- **Frågeflödenas första steg.** Ett val per skärm, stora tryckytor, direkt vidare. 68 till 95 % går vidare per steg när de väl börjat.
- **SEO-arbetet.** Synonymkluster, öppna FAQ-svar, menyer som alltid finns i DOM, interna länkar, JSON-LD.
- **Prestandaarbetet.** Hero-bilden som LCP med `priority`, tredjepartsskript som laddas sent.
- **Spårningen.** Alla händelsenamn är oförändrade efter redesignen, annars går det inte att jämföra före och efter.
- **Daterade beslut i koden.** Bland annat: hela logotypen på mobil (19 okt), offertflödet som slår ihop kalkylator och taktest (19 okt), inget riktpris på `/lp` (20 okt), telefon och e-post krävs båda på `/lp` (27 okt), frågeflödet i startsidans hero och ljusare hero på desktop (1 nov), fjärde steget med takkontroll eller endast prisförslag (2 nov). Redesignen ändrar inget av dem utan att det tas som ett eget beslut (se avsnitt 6).

## 3. Vad som inte fungerar

### 3.1 Konvertering

**K1. Priset visas, sedan tappas besökaren.** På `/priser` i mobilen skrollar flödet till resultatet så att prisspannet står överst. Därefter kommer rubrik, förklaring, tre punkter och tidsplansval innan formuläret. Telefonfältet hamnar precis i skärmens nederkant och knappen ungefär 140 px under den på en 667 px hög skärm. Besökaren har fått svar på sin fråga, och det vi vill att de ska göra syns inte utan skroll. Det här är sajtens största läcka: 196 personer såg sitt pris, ungefär 7 hörde av sig.

**K2. Tre av fyra på `/lp` rör aldrig frågeflödet.** 577 såg sidan, 142 svarade på första frågan. Flödet syns direkt på mobil, så orsaken är inte att det göms. Troligare är att sökordet och sidans löfte inte möts, eller att besökaren vill se pris eller bevis först. Det går inte att avgöra ur datan, det behöver testas.

**K3. Kontaktsteget på `/lp` har fyra fält.** Namn, telefon, e-post och adress. Knappen syns utan skroll (flödestestet vakar över det), men 18 % av dem som ser steget skickar.

**K4. Den fasta mobilknappen används knappt.** 18 klick på 90 dagar. Den leder till `/offert` och tappar därmed sammanhanget från sidan besökaren läste.

**K5. Bloggen har engagerade läsare utan väg vidare.** Inläggen har upp till fyra minuters lästid men 2 konverteringar på 165 ingångar.

### 3.2 Användbarhet

**U1. Sidorna är mycket långa på mobil.**

| Sida | Höjd på mobil | Skärmar (667 px) | H2-rubriker | Formulär |
| --- | ---: | ---: | ---: | ---: |
| Startsidan | 16 958 px | 25 | 14 | 2 |
| `/tjanster/taklaggning` | 19 102 px | 29 | 15 | 3 |
| `/basta-taklaggare-stockholm` | 22 380 px | 34 | 11 | 1 |
| `/projekt` | 21 746 px | 33 | 53 | 0 |
| `/omdomen` | 20 923 px | 31 | 2 | 0 |

Startsidan har två likadana formulär utöver frågeflödet. `/projekt` har en H2 per projektkort (53 st), vilket gör rubrikstrukturen oanvändbar för skärmläsare.

**U2. Tre olika sidhuvuden utan regel för när.** Tjänste- och områdessidor har mörk bild. Nio andra sidor (tjänster, områden, projekt, omdömen, om oss, process, FAQ, blogg, kontakt) har vit yta med bara brödsmulor, överrad och rubrik, och på flera av dem syns inget innehåll på första skärmen.

**U3. Små tryckytor.** Mellan 38 och 89 klickbara element per sida är lägre än 40 px på mobil (footerlänkar, chips, brödsmulor, "Se alla"-länkar).

**U4. Samma sak ser olika ut på olika sidor.** FAQ finns som grå rutor (startsidan), kort med pil (priser, takläggning) och linjer (tegeltak). Omdömen finns som svepbar rad, rutnät och inline. Prisuppgifter finns som panel, kort, tabell och chips utan gemensam form.

**U5. Kontrast.** `text-gray-400` (2,5:1 mot vitt) används 95 gånger för text. Vit knapptext på #2B74FC ger 4,2:1.

### 3.3 Enhetlighet i text

- Skicka-knappen heter "Få prisförslag" i formulärets grundläge men "Få mitt prisförslag" på tio ställen.
- Fasta mobilknappen säger "Boka kostnadsfri takkontroll". `CLAUDE.md` säger att den ska säga "Få prisförslag". Koden har en kommentar som motiverar valet, så regeln och koden behöver jämkas.
- Sajten använder Inter i brödtext och Manrope i rubriker. Kommentaren i `globals.css` säger "Manrope genomgående", men `--font-body` pekar på Inter via `next/font`. Designsystemet skrevs efter kommentaren. Se beslut 1 i avsnitt 6.

### 3.4 Koden

| Mått | Antal |
| --- | ---: |
| Hårdkodade hexfärger i komponenter | 270 (19 unika) |
| Godtyckliga textstorlekar (`text-[34px]` och liknande) | 296 (32 unika) |
| Inline-stilar (`style={{`) | 410 |
| Handskrivna primärknappar | 43 |
| Radievarianter | 13 |
| Skuggvarianter | 17 |
| Kombinationer av sektionsluft | 11 |

Det finns ingen delad `Button`, `Section` eller `Card`. `components/Byggblock.tsx` är en början men används av två sidor. Sidfilerna är 500 till 1 200 rader där samma markup upprepas, så en ändring av en knapp i dag betyder 43 ändringar.

## 4. Principer för redesignen

1. **Innehållet flyttas, det skrivs inte om.** Texter, bilder, priser, FAQ och JSON-LD följer med oförändrade. Där en sida kortas sker det genom att dubbletter tas bort, och varje sådan strykning listas i PR:n.
2. **Mobil betald sök är måttstocken.** Varje mall bedöms först på 375 px med frågan: syns pris, bevis och nästa steg utan att skrolla?
3. **Bygg komponenten en gång.** Varje sida byggs om med delade komponenter. Inga hexvärden eller lösa pixelmått i sidfiler.
4. **Spårningen rörs inte.** Händelsenamn, `/tack` och gtag-koden är oförändrade. Flödestesterna i `e2e/` uppdateras i samma PR som flödet.
5. **Konverteringsändringar släpps en i taget** och mäts mot baslinjen i avsnitt 1.
6. **Prestandan får inte bli sämre.** Mobil LCP mäts före och efter varje fas.

## 5. Plan

Varje fas är en egen PR mot `main` som går att granska i Vercels förhandsvisning och släppa för sig.

### Fas 0. Grunden (ingen synlig ändring)

- Designsystemets tokens in i `@theme` i `app/globals.css`: färger, radier, skuggor, textstilar.
- `components/ui/`: `Button`, `ArrowLink`, `Chip`, `Badge`, `Container`, `Section`, `SectionHeader`, `Card`, `Field`, `Checklist`, `Rating`.
- `npm run regelkoll` utökas så att nya hexvärden och `text-[..px]` i `app/` och `components/` stoppas.
- Klart när: bygget är grönt, sajten ser ut som i dag, komponenterna finns och är testade i en intern översiktssida som är noindex och utanför sitemap.

### Fas 1. De delade ytorna (hela sajten byter uttryck)

- `Header`, `Footer`, `MobileCTA`, `PageHero` (en komponent med två lägen: bild och ljus), `LeadForm` med nya fält, `Faq`, `ReviewCard`, `TrustBadgesRow`, `StatsRow`, `SeasonBanner`.
- Kontrastfelen (U5) och tryckytorna (U3) rättas här eftersom de sitter i de delade delarna.
- Flödestesterna uppdateras för ändrade roller och texter.
- Klart när: alla 19 mallar renderar utan gammal header, footer eller formulärstil, och e2e är grönt.

### Fas 2. Konverteringsflödena

Tas före sidorna eftersom det är här pengarna försvinner. Varje punkt släpps för sig och får två till fyra veckor.

| Ändring | Löser | Mäts på | Baslinje |
| --- | --- | --- | --- |
| Resultatsteget i `Offertflode`: pris och kontakt i samma skärm på mobil. Tidsplansvalet flyttas till efter sändning eller under knappen. | K1 | Andel av `offert_result` som ger `form_start` och `offert_submit` | ungefär 4 % |
| Kontaktsteget i `LpQuiz`: lugnare fält och tydligare löfte, samma fält som i dag. | K3 | `lp_submit` / `lp_form_view` | 18 % |
| `/lp`: bevis (betyg, antal tak, garanti) ovanför eller i frågekortet på mobil. | K2 | `lp_answer` / `lp_view` | 25 % |
| `MobileCTA` pekar på sidans eget formulär när det finns ett, annars `/offert`. | K4 | `sticky_cta_click` per 1 000 sessioner | 5 |

Antalet fält ändras inte i den här fasen. Det är ett eget beslut (beslut 5).

### Fas 3. Startsidan

- Samma innehåll och ordning i stort, byggt med nya komponenter.
- Det mittersta formuläret tas bort (det avslutande är kvar), eftersom frågeflödet i hero redan gör jobbet.
- Taktyper, tre vägar, prispanel, garantiband, process, läckage, områden, köpguide, FAQ, taktest och avslutning får systemets komponenter.
- Mål: under 12 000 px på mobil utan att något innehåll försvinner (tätare luft, taktyper i två kolumner, områden i svepbar rad).

### Fas 4. Tjänstemallen och priser

- `app/tjanster/[slug]`, `taklaggning`, `takbesiktning` och innehållsdelen av `/priser`.
- En gemensam mall enligt sidmallen i designsystemet. Takläggningssidans tre formulär blir två (hero och avslutning).
- Pristabeller och livslängdstabeller får en gemensam tabellkomponent som fungerar på 375 px.

### Fas 5. Områden, projekt och omdömen

- `app/omraden`, `app/omraden/[slug]`, `norrtalje`, `app/projekt`, `app/projekt/[slug]`, `app/omdomen`.
- `/projekt`: projektkortens rubriker blir H3, listan får filter per taktyp och laddar fler i stället för att visa allt.
- `/omdomen`: filter per källa och tjänst, samma laddning.

### Fas 6. Övriga sidor

- Om oss, vår process, FAQ, blogg och blogginlägg, kontakt, offert, köpguiden, integritetspolicy, 404.
- Blogginlägg får `InlineCta` efter andra stycket och i slutet, med länk till den tjänst inlägget handlar om (K5).
- Ljusa sidhuvuden får innehåll på första skärmen (U2).

### Fas 7. Städning och kontroll

- Gamla klasser och oanvända komponenter tas bort. `npm run regelkoll -- --alla` ska vara rent.
- Tillgänglighetsgenomgång: rubriknivåer, fokus, tangentbord, kontrast.
- PageSpeed på mobil för startsidan, `/priser`, `/lp/taklaggare` och en tjänstesida, jämfört med före.
- `SEO.md` och `CLAUDE.md` uppdateras där besluten nedan ändrar reglerna.

### Det här ingår inte

- `/tack` och konverteringskoden.
- Ny eller ändrad copy, nya bilder, nya sidor, ändrade URL:er.
- Sanity-schemat och studion.
- Annonskonton och sökord.

## 6. Beslut som behövs innan fas 1

1. **Typsnitt i brödtext.** Sajten har Inter i brödtext i dag. Designsystemet säger Manrope överallt. Rekommendation: Manrope överallt. Det ger ett sammanhållet uttryck och ett typsnitt mindre att ladda, men alla stycken på sajten ändrar utseende.
2. **Texten på den fasta mobilknappen.** Regeln säger "Få prisförslag", koden säger "Boka kostnadsfri takkontroll". Rekommendation: följ regeln och rätta koden, eftersom knappen ligger bredvid en ring-knapp och ska vara kort.
3. **"Få mitt prisförslag" eller "Få prisförslag" på formulärknappen.** Rekommendation: en sträng överallt, "Få prisförslag", enligt regeln.
4. **En eller två knappar i headern.** I dag både "Gör vårt taktest" och "Få prisförslag". Rekommendation: en, och taktestet som länk i menyn.
5. **Får fälten i flödena ändras?** Den enskilt största möjliga vinsten är ett kortare första kontaktsteg (bara telefon, resten efteråt). Det går emot beslutet 27 okt att kräva både telefon och e-post på `/lp`. Rekommendation: testa på `/priser` först, där beslutet inte gäller.
6. **Släpp i faser eller allt på en gång.** Rekommendation: faser mot `main`. Fas 0 och 1 byter hela sajtens ram samtidigt, så sajten ser aldrig halvfärdig ut.

## 7. Så vet vi om det blev bättre

Samma mått som i avsnitt 1, mätta fyra veckor efter att fas 2 är släppt:

| Mått | Före | Mål |
| --- | ---: | ---: |
| `/priser` mobil, nyckelhändelser per session | 0,3 % | 1,0 % |
| Andel som hör av sig efter att ha sett sitt pris | ungefär 4 % | 10 % |
| `/lp`: skickar av dem som ser kontaktsteget | 18 % | 30 % |
| `/lp`: svarar på första frågan | 25 % | 35 % |
| Mobil betald sök, nyckelhändelser per session | 1,1 % | 1,8 % |
| Startsidan, nyckelhändelser per session | 3,4 % | inte lägre |

Målen är satta för att vara värda arbetet, inte beräknade. Volymerna är för små för statistisk säkerhet på fyra veckor, så riktningen i trattstegen väger tyngre än slutsiffran.
