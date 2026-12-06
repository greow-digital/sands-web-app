# Släpp av nya sandsab.se: checklista

Skriven 6 dec 2026 efter sista designrundan. Allt ligger på grenen `claude/awesome-cerf-hijnpl`.

## Sista rundan (6 dec)

Alla 25 sidtyper granskade i 375 och 1440 px mot startsidan och /offert. Rättat:

1. "Testa ditt tak!" är marinblå panel med blå glöd i stället för klarblå yta.
2. Startsidans sista formulär är glasfält, inte ett vitt kort på mörk bild.
3. /lp har startsidans garantipanel i stället för bandet med jättesiffran "30 år".
4. Hero på undersidor: starkare toning, så att text, meny och glasrutor inte krockar med ljusa bilder.
5. Formulärrutan på mörk yta är mörkare glas (syntes dåligt över badrumsbilden).
6. Badrum, kök, fasad och totalentreprenad: formuläret i heron talar inte längre om tak.
7. Rubriken i områdessektionen bryts inte längre till tre rader.
8. Takbesiktning: omdömena visades i två sektioner, den andra är struken.
9. Takläggning: källorna ligger före avslutningen, så sidan slutar med uppmaningen.
10. /priser, /taktest och /blogg slutar med samma uppmaning på bild som resten av sajten.

Nya textrader: etiketten "Taktest", och på de fyra sidorna utan tak "Få prisförslag", "Kostnadsfritt och inte bindande" och "Berätta kort om projektet". Avslutningen på /priser, /taktest och /blogg återanvänder startsidans rader. Struket: "Upp till 30 års garanti, Monier Tätt tak" i heron på de fyra sidorna utan tak, och den dubbla omdömesraden på takbesiktning.

Efter Eriks besked 6 dec: raden "X läggs oftast i samband med ett takbyte" är struken på fasad, badrum, kök och totalentreprenad (står kvar på taksidorna), kartan på /projekt har mörka plattor, och kontaktsidan visar kartan en gång (i sidfoten). De mörka plattorna gick inte att se i molnet och ska ses i förhandsvisningen.

Samma dag: tacksidan och bekräftelsemejlet fick det nya uttrycket. På `/tack` är bara utseendet ändrat: konverteringsskriptet och metadata är identiska tecken för tecken med `main`, och texten är densamma. Mejlets text (Samuels, 30 okt) är oförändrad, bortsett från att stegen numreras 01, 02, 03. Mejlet använder en vit logga som PNG (`public/images/logo-sandsentreprenad-vit.png`), som måste ligga i produktion innan mejlet skickas med den, vilket den gör när allt släpps samtidigt.

Erik godkände tacksidans nya utseende 6 dec 2026 ("Ser kanon ut", som svar på frågan om godkännande). Ändringen är märkt i commit-historiken så att `regelkoll` släpper igenom den.

## Kontrollerat

- Typkontroll, lint på ändrade filer och `regelkoll` utan avvikelser.
- Alla 25 flödestester gröna, även de sex som kräver Sanity (körda mot testdata).
- 91 sidor genomsökta: en H1, titel, beskrivning och canonical på alla, giltig JSON-LD, inga långa streck, inga förbjudna ord, inga döda interna länkar.
- `/tack` och `ThirdPartyScripts` är identiska med `main`. Händelsenamn och formId är desamma.
- Telefon och e-post krävs båda i frågeflödet (test i `e2e/landningssida.spec.ts`).

## Före släpp (Erik)

1. Gå igenom förhandsvisningen på en riktig telefon: startsidan, /offert, /priser, /lp/taklaggare, en tjänstesida, en områdessida, ett projekt.
2. Titta på /projekt, projektsidor och kartan med riktiga data. De är bara granskade mot testdata.
3. Prova autofyll i de mörka fälten (iPhone och Chrome).
4. Kör PageSpeed Insights på mobil för startsidan, /priser, /lp/taklaggare och /offert.
5. Säg till, så öppnas en PR mot `main`. Kontrollerna i `kvalitet.yml` ska vara gröna före merge.

## Efter släpp

1. Skicka en riktig testlead från startsidan och från /lp och se att den når arket, att bekräftelsemejlet kommer i nya utseendet med loggan synlig, och att `/tack` räknar konverteringen en gång.
2. Kontrollera i GA4 att `generate_lead`, `form_start` och `hero_cta_click` kommer in med rätt källa.
3. Skicka in sitemap i Search Console och inspektera startsidan och /priser.
4. Följ andelen som går från startsidans hero till /offert och skickar, i fyra veckor (beslut 4: under 3,4 % läggs flödet tillbaka i heron).

## Öppna beslut

- **Bilder.** De serveras ooptimerade på grund av Vercels kvot. En bildtjänst med flera storlekar är den största prestandavinsten som återstår. Kan göras efter släpp.
- **Loggor.** Rena logotyper från BraByggare och Offerta saknas, och Moniers märke är litet.
- **`docs/apps-script.gs`** har långa streck i mejlsträngar och ändras bara tillsammans med skriptet hos Google.
- **Designsystem-artefakten** visar gamla stilen. Sanningen står i `designsystem.md` och på `/byggstenar`.
