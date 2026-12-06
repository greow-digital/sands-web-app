# Sands Entreprenad: designsystem (dec 2026)

Det här är systemet så som det är byggt på hela sajten (fas A till H, dec 2026). Källan är `app/globals.css` (`@theme` och `@utility`). Ny kod använder namnen nedan, aldrig hexvärden eller lösa pixelmått.

## Färg

| Roll | Token | Värde | Används till |
| --- | --- | --- | --- |
| Mörk yta | `navy` | #0a1b3b | Sektioner och paneler |
| Mörkaste yta | `navy-deep` | #06122a | Hero, offertflödet, avslutning på bild |
| Upphöjd mörk | `navy-raised` | #132a54 | Detaljer på mörk yta |
| Varm ljus yta | `cream` | #faf7f1 | Varannan ljus sektion |
| Kant på krämvitt | `cream-strong` | #f0eadf | Kortkanter och linjer på `cream` |
| Vit yta | `surface` | #ffffff | Sektioner och kort |
| Accent | `sand` | #8a6227 på ljus yta, #e0bf85 på mörk yta (`.pa-morkt`) | Nyckelord i rubrik, numrering, "kr", förloppslinje, etikettpunkt |
| Handling | `action` | #1d5fd9 | Knappar och bockar. Hover: `action-hover` #1648b3 |
| Länk på mörkt | `brand-on-inverse` | #7aa9ff | Textlänkar på mörk yta |
| Rubriktext | `ink` | #060607 | Rubriker på ljus yta |
| Brödtext | `body` | #333a45 | Löptext |
| Dämpad text | `muted` #4a5361, `subtle` #667085 | | Underrader, bildtexter |
| Linjer | `line` #e5e9ef, `line-strong` #d2d8e0, `control` #838c9c | | Avdelare, fältkanter |
| Sidfot | `inverse` | #07090d | Bara sidfoten |
| Stjärnor | `star` | #f5b700 | Betyg |
| Fel | `danger` #c8281e, `danger-soft` #fdf0ee | | Formulärfel på ljus yta |
| Fel på mörkt | `danger-inverse` #ffb0a4 (text), `danger-inverse-line` #ff8a7a (kant) | | Formulärfel i glasfält |

Regler:

- Sektioner växlar mellan vitt, krämvitt och marinblått. Inga ljusgrå ytor.
- Varm sand är accent i text och detaljer, aldrig knappfärg och aldrig stor yta. Den ersatte den tegelröda accenten 5 dec 2026, som inte hörde till varumärket (Erik).
- `sand` byter nyans efter ytan: mörk sand på vitt och krämvitt (5,1:1 mot krämvitt), ljus sand inuti `.pa-morkt` (9,7:1 mot `navy`). Ett vitt kort inuti en mörk sektion får `.pa-ljust`.
- Sands-blått (`action`) är knappfärg, aldrig sektionsbakgrund.
- Text på mörk yta: vit för rubriker, `white/85` för brödtext, `white/70` för underrader.
- De gamla variablerna är borttagna (fas H). Kvar finns bara `--color-primary` och `--color-dark`, som `/tack` läser. Den sidan får inte röras, och ingen annan kod använder dem.
- Hexvärden förekommer bara i toningar (`linear-gradient` med marinblått i `rgba`), aldrig i klasser.

## Typografi

Manrope överallt, i rubriker och brödtext.

| Klass | Storlek (mobil → desktop) | Vikt | Används till |
| --- | --- | --- | --- |
| `type-display` | 38 → 56 → 64 → 76 px | 800 | Startsidans H1, avslutande rubrik |
| `type-h1` | 32 → 48 px | 800 | H1 på undersidor |
| `type-h2` | 30 → 42 → 52 px | 800 | Sektionsrubriker |
| `type-h3` | 22 → 26 px | 700 | Kortrubriker, formulärrubrik |
| `type-h4` | 20 px | 700 | Mindre kortrubriker |
| `type-h5` | 17 px | 700 | Namn i omdömen |
| `type-lead` | 17 → 19 px | 500 | Ingress under H1 |
| `type-body-lg` | 17 px | 400 | Citat, viktig brödtext |
| `type-body` | 16 px | 400 | Brödtext |
| `type-body-sm` | 14 px | 400 | Underrader |
| `type-caption` | 13 px | 500 | Bildtexter, fotnoter |
| `type-eyebrow` | 12 px, versaler, spärrad 0,16em | 700 | Etikett över rubrik |
| `type-label` | 14 px | 600 | Fältetiketter, listrader |
| `type-stat` | 36 → 56 px | 800 | Nyckeltal |

Rubriker har tät spärrning (-0,03 till -0,04em) och balanserad radbrytning. Ett eller två ord i H1 får sand.

## Mått

- **Ram:** `ram` ger 1320 px maxbredd och 16/24/32 px sidmarginal.
- **Sektionsluft:** `luft` ger 72 px på mobil och 128 px på desktop.
- **Radier:** `rounded-field` 10 px (fält), `rounded-option` 14 px (val, glasfält), `rounded-card` 20 px (kort, glasrutor), `rounded-panel` 28 px (stora paneler och kort), `rounded-full` (knappar, etiketter).
- **Skuggor:** `shadow-raised` (liten lyftning), `shadow-float` (kort vid hover, valt alternativ), `shadow-overlay` (kort ovanpå bild), `shadow-action` (blå glöd under huvudknapp).
- **Tryckytor:** minst 44 px höga på mobil.

## Rörelse

- Kurva: `ease-sands` (cubic-bezier(0.22, 1, 0.36, 1)). Hover 200 till 300 ms, större rörelser 500 ms.
- `fram`: sektionen tonar in och glider upp när den skrollas in i bild.
- `glid`: stora bilder rör sig långsamt medan man skrollar.
- Hover på kort: lyft 6 px med `shadow-float`, eller fyllning som växer nedifrån.
- Hover på bilder: långsam zoom till 105 %.
- Allt stängs av vid `prefers-reduced-motion`.

## Komponenter

**Knapp** (`components/ui/Button.tsx`: `ButtonLink`, `Button`). Pill. Varianter `primary` (blå), `secondary`, `inverse` (vit på mörkt), `outline-inverse` och `glas` (sekundär handling bredvid en primär på mörk yta eller bild). Huvudknappen glöder: svag toning från ljusare till djupare Sands-blått, ljus överkant och blå glöd under (märket `knapp-primar` i `app/globals.css`, godkänt av Erik 6 dec 2026). En handbyggd blå knapp ska ha `knapp-primar`. Storlekar `lg` 56 px, `md` 48 px, `sm` 40 px. Pilen sitter i en rund bricka och glider igenom vid hover. `ArrowLink` är textlänk med pil för vägar som inte är sidans huvudhandling.

**Etikett över rubrik.** Sandfärgad punkt (i sektioner) eller sandfärgad linje (i hero) följd av `type-eyebrow`. `SectionHeader` samlar etikett, H2 och ingress.

**Glasruta** (val, fakta, fält på mörk yta). `rounded-card border border-white/15 bg-white/10 backdrop-blur-md`, vit text. Hover: ljusare kant och bakgrund. Valbara rutor och nyckeltal har märket `glasruta`, som ger en ljus överkant och en svag toning uppifrån. Vald: helt vit med `navy` text, `shadow-float` och blå rund bock. Ett alternativ är alltid förvalt där det finns en knapp att gå vidare med.

**Glasfält** (formulär på mörk yta, `LeadForm mork`). Rutan runt fälten är mörkt glas (`bg-navy-deep/55`, kraftig oskärpa) så att den håller över ljusa bilder. 56 px högt, `rounded-option`, `border-white/20 bg-white/10`, vit text, vit kant vid fokus. Etikett i vitt ovanför.

**Hero.** `navy-deep` med skymningsbild till höger, marinblå toning från vänster, genomskinlig meny (`Header overHero`). Till vänster: etikett, H1 med sandfärgad accent, ingress med pris, offertstart som glasrutor med knapp, och en rad med betyg och nyckeltal.

**Offertflödet** (`LpQuiz tema="mork"`). "Steg 2 av 5" och sandfärgad förloppslinje, en fråga i taget i stor rubrik, svar som glasrutor som går vidare vid klick, formuläret sist med glasfält.

**Bildpanel.** Hög bild med marinblå toning nedifrån och text ovanpå. På desktop vidgas panelen man pekar på. En rund pilbricka visar att den är klickbar.

**Numrerat kort.** Stor siffra (01, 02, 03), rubrik och text. Hover: marinblå fyllning nedifrån eller sandfärgad linje överst, och siffran blir sandfärgad.

**Omdömeskort.** Vitt på krämvitt, sand citattecken, citat i `type-body-lg`, namn och ort, stjärnor och plattformens logga. Ligger i `Svep` (svepbar rad med pilknappar).

**Panel på vit yta.** `rounded-panel bg-navy` med text till vänster och bild med ett vitt, lätt snedställt kort till höger (garantisektionen).

**Garantipanel** (`sektioner/Garantipanel`). Marinblå panel med Moniers märke på en närbild av takpannor. Delas av startsidan och /lp.

**Taktestpanel** (`TaktestCta`). Bild med diagonal kant och marinblå panel med blå glöd. Aldrig klarblå yta.

**CTA på bild.** Bild i full bredd med marinblå toning, etikett, stor rubrik och en knapp eller ett formulär.

**Sektioner** (`components/sektioner/`). `Tabell`, `Stegkort`, `BildText`, `Bildpaneler`, `Tvadelad`, `Nyckeltal` (glasrutor i hero), `FaqSektion` (öppna svar), `InlineCta` och `AvslutCta` (bild i full bredd med kort formulär). `/byggstenar` visar alla på en sida (noindex).

**Sidhuvud för undersidor.** `PageHero` (mörk med bild eller krämvit utan) och `tjanst/TjanstHero` (PageHero med offertstart och märkesrad). `Header overHero` + `PageHero underMeny` ger genomskinlig meny över bilden.

**Listor med filter.** `ProjektGalleri` (per taktyp, 9 i taget) och `OmdomenLista` (per plattform, 12 i taget). Allt innehåll finns i HTML även när det är dolt.

## Bilder

- Hero: `hero-skymning-desktop.webp` och `hero-skymning.webp` (mobil). Laddas direkt med hög prioritet.
- Hero på undersidor går genom `components/ui/HeroBild.tsx`. Den ger mobilen en mindre fil (828 px, under ca 100 kB) när bilden finns i `lib/hero-bilder.ts`. Ny hero-bild över 100 kB: skapa en `-mobil.webp` bredvid och lägg till den där.
- Bilderna serveras ooptimerade (`next.config.ts`), så filen i `public/images` är den besökaren laddar ner. Håll foton under ca 350 kB och högst 1600 px breda.
- Skymningsbilder (`hero-offert.jpg`, `hero-priser.jpg`) passar bakom marinblått.
- Shingel, altantak och eternit saknar egna bilder och lånar andra tjänsters.
- Dagsljusbilder från projekt används i kort och paneler.
- Inga bilder med inbränd text ("Före", "Efter") som dekor.

## Loggor

- Plattformar: `brabyggare-seal.png`, `kundfavorit-2025.png` (Offerta), `servicefinder-ordmarke.png`.
- Monier: `monier-tatt-tak.jpg` (170 px bred, visas litet).
- Andras logotyper ritas aldrig om. Saknas en bra fil ber vi om den.

## Det här görs inte

- Vita kort med ikonruta till vänster och pil till höger.
- Generiska ikoner som dekoration.
- Platta färgband med jättesiffror.
- Vita formulärkort mitt i en mörk sektion.
- Ljusgrå sektioner och ramen på 1200 px.
- Hexvärden och lösa pixelmått i sidfiler.

## Tillgänglighet

- En H1 per sida och inga hopp i rubriknivåerna (kontrollerat på 98 sidor).
- Svepbara rader utan länkar i sig är nåbara med tangentbord (`tabIndex={0}`, `role="group"`, `aria-label`).
- De stora, bleka siffrorna (01, 02, 03) är dekor och har `aria-hidden`. De klarar inte kontrastkravet och ska aldrig bära information.
- Textlänkar i löptext använder `text-link` (5,6:1), inte varumärkesblått (4,2:1).
