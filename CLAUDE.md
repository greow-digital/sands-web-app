@AGENTS.md

## Specifikationer
Copy- och strukturspecifikationer ligger i parallellt repo: `/Users/wherkligheten/Sands-web/` (startsida, tjänster, FAQ, områden, design, sitemap).

## Projektregler

**Läs alltid `SEO.md` innan du ändrar copy, metadata, rubriker, FAQ eller strukturerad data.** Den innehåller obligatoriska regler för sökintention, synonymkluster, copy-regler (vad som aldrig får skrivas), prisformatering och teknisk SEO.

Kort sammanfattning av det viktigaste:
- **CTA:** två kanoniska strängar, kontext bestämmer vilken:
  - **Persistent UI** (header, sticky mobil-footer, form-submit): "Få prisförslag"
  - **In-page primary** (hero, slutet av sektioner, mellan content): "Boka kostnadsfri takkontroll"
  - **Aldrig:** "Få gratis offert", "Kontakta oss", "Få offert", eller "Boka takkontroll" utan "kostnadsfri" (förutom som rubrik/eyebrow)
  - **Offertflödet på /priser och /taktest (`components/Offertflode.tsx`)** följer de två kanoniska strängarna sedan dec 2026: prisskärmen har "Boka kostnadsfri takkontroll" och sidovalet "Endast prisförslag", kontaktsteget har samma knapptext som valet ("Boka kostnadsfri takkontroll" eller "Få prisförslag"). Undantaget "Få gratis offert" från 19 okt 2026 är borta.
  - **Frågeflödet (`components/LpQuiz.tsx`)** på /lp och /offert har knappen "Få kostnadsfri offert" (beslut 1 nov 2026). Startsidans hero ställer första frågan (`components/OffertStart.tsx`) och leder med samma knapptext till /offert, där resten av flödet ligger (dec 2026). Har besökaren valt "Endast prisförslag" i steg 4 säger knappen "Få prisförslag".
- **Priser:** alltid med "från" eller "efter kostnadsfri takkontroll". Siffran skrivs aldrig in för hand: hämta den ur `lib/material.ts` (`MATERIAL`, eller `KR_M2.betong` för färdig text som "1 200 kr/m²")
- **Förbjudet:** "familjeföretag", "Järfälla", syntetiska recensioner
- **Synonymer:** varje service-sida måste väva in minst 3 av: takbyte, byta tak, lägga om tak, lägga nytt tak, omläggning av tak
- **JSON-LD:** RoofingContractor + FAQPage på alla service-sidor
- **Konvertering:** rör ALDRIG `/tack`-sidan eller gtag-koden utan explicit godkännande
- **Prestanda:** hero-bild = LCP-elementet, laddas direkt med `fetchPriority="high"`, aldrig lazy. Använd `components/ui/HeroBild.tsx`, som ger mobilen en mindre fil när bilden finns i `lib/hero-bilder.ts`. Bilderna serveras ooptimerade, så filstorleken i `public/images` är den besökaren får
- **Design:** uttryck, färger, typografi och komponenter står i `docs/redesign/designsystem.md`. Använd namnen därifrån, aldrig hexvärden. Accenten är varm sand, knappar är Sands-blå

## Skrivregler

**Använd ALDRIG em-streck (`—`) någonstans.** Varken i copy, kommentarer, commit-meddelanden eller mina svar till användaren. Gäller även en-streck (`–`) utom när det är en sifferintervall (t.ex. "25 000–60 000 kr"). Ersätt med komma, kolon, parenteser eller dela i två meningar beroende på vad som läses bäst.

## Kvalitetskontroll (harness)
- `npm run regelkoll` granskar tillagda rader mot reglerna ovan (CTA, förbjudna ord, streck, hårdkodade priser, /tack och konverteringskoden). `--staged` inför commit, `--alla` för en full genomgång (ska vara utan avvikelser, varningarna om "Boka takkontroll" gäller rubriker och säsongsraden).
- `npm run test:e2e` kör flödestesterna i `e2e/` (landningssidan, /offert, /priser, startsidan, tjänste- och områdessidor, projekt, omdömen, blogg) på en mobil i 375×667. All trafik utanför localhost stoppas och /api/lead fångas, så inga riktiga leads eller konverteringar skickas. I Claude Code i molnet: `PW_CHROMIUM=/opt/pw-browsers/chromium UTAN_SANITY=1 npm run test:e2e`.
- `.github/workflows/kvalitet.yml` kör regelkontroll, lint på ändrade filer, typkontroll, bygge och flödestesterna på varje PR mot main. Röd kontroll betyder ingen merge.
- Ändras ett flöde medvetet (ny knapptext, nytt steg) uppdateras testet i samma PR.
