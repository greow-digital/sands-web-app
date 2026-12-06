# Redesign av sandsab.se: överlämning

Skriven 5 dec 2026 för den som tar över arbetet i en ny session. Läs den här först, sedan `plan-resten.md`.

## Var saker finns

| Vad | Var |
| --- | --- |
| Koden | grenen `claude/awesome-cerf-hijnpl`, allt pushat, ingen PR öppnad |
| Planen för resten | `docs/redesign/plan-resten.md` (faser A till H, uttrycket, besluten) |
| Auditen och siffrorna | `docs/redesign/audit-och-plan.md`, avsnitt 1 till 4 |
| Projektregler | `CLAUDE.md`, `AGENTS.md`, `SEO.md` |
| Designsystemet | `docs/redesign/designsystem.md` (det som faktiskt är byggt). Artefakten "Sands Entreprenad Design System" är äldre än koden |

## Uppdraget

Hela sajten ska få det uttryck som startsidan och /offert har. Allt innehåll, alla bilder och alla URL:er behålls. Arbetet görs klart i förhandsvisningen, fas för fas med Eriks godkännande, och släpps till produktion först när allt är klart. Ingen PR skapas förrän Erik ber om det.

## Så kom vi hit

Första försöket på startsidan bytte färger och komponenter men behöll formen. Erik underkände det: "ai-slop med generiska komponenter och ikoner". Förebilderna han pekade på var vintec.se och stockholmsolenergi.se: stora bilder, modernt och tryggt, tydliga hover-effekter, genomtänkt färg.

Det som fick godkänt, i hans ord "nu snackar vi":

- Hero med skymningsbild, rubrik till vänster och offertstarten som glasrutor med ett tydligt förvalt alternativ.
- Glasrutor på marinblått, pillknappar med pilen i en rund bricka.
- Offertflödet på en egen sida (/offert) i stället för i heron, hela vägen i glasstil inklusive formulärsteget.
- Plattformarnas och Moniers egna loggor i stället för färgade punkter och stora siffror.

Det som fick underkänt och ska undvikas:

- Vita kort med ikonrutor och pil till höger (gamla frågeflödet).
- Platta färgband med jättesiffror (gamla garantibandet).
- Generiska ikoner som dekoration.
- Vita formulärkort mitt i en mörk sektion.
- Omdöme inklämt i formuläret.

Uttrycket står samlat i `plan-resten.md` under "Uttrycket som gäller".

## Byggstenar som finns

- `app/globals.css`: tokens i `@theme` (`navy`, `navy-deep`, `cream`, `sand`, `action` med flera, radierna `field`, `option`, `card`, `panel`) och verktygsklasserna `type-display` till `type-eyebrow`, `ram`, `luft`, `fram` (tonar in vid skroll), `glid` (långsam bildrörelse). `.pa-morkt` sätts på mörka sektioner och styr fokusring och autofyll.
- `components/ui/Button.tsx`: `ButtonLink`, `Button`, `ArrowLink`, `knappKlass`.
- `components/ui/SectionHeader.tsx`, `components/ui/Svep.tsx`.
- `components/Header.tsx`: `overHero` ger genomskinlig meny över mörk hero.
- `components/OffertStart.tsx`: första frågan som glasrutor, länkar till `/offert?arende=…&fran=startsida`.
- `components/LpQuiz.tsx`: `tema="mork"` (glasrutor, /offert) och `tema="ljus"` (vitt kort, /lp). `plats` styr formId och källa.
- `components/LeadForm.tsx`: `mork` ger glasfält och pillknapp. Logik, händelser och payload är orörda.
- `components/Byggblock.tsx`: `Bock`, `Stjarnor`, `Fragor` används. Resten används bara av /lp.
- `app/page.tsx` är referensen för sektionstyper: bildpaneler som vidgas, numrerade kort som fylls, omdömesrad, prispanel på bild, garantipanel, områden på marinblått, avslutning på bild.

## Spårning och leads

- `/tack` och gtag-koden rörs aldrig utan uttryckligt godkännande.
- formId styr källan i arket och i GA4 via `lib/lead-source.ts`. Byts ett formulär mot ett annat ska formId följa med.
- Leads från startsidans hero har `home_hero` fast formuläret ligger på /offert (`fran=startsida`). Direktbesök på /offert har `offert`.
- Förhandsvisningen skickar riktiga leads. Skicka inga testformulär där, och besök inte `/tack`.

## Arbetssätt i molnmiljön

- Sanity, Google Maps, vercel.com och sandsab.se nås inte. Startsidan, /projekt och allt annat som hämtar från Sanity svarar 500 lokalt utan en mock. Sanity-klienten använder `fetch` i dev men `node:https` i byggets arbetare, så en mock som ska klara `next build` måste styra om båda (till exempel till en liten lokal server) och laddas med `NODE_OPTIONS=--require=<fil>`. Sådana sidor måste också ses i förhandsvisningen.
- `next start` byter namn på processen till `next-server`. Stoppa den med `fuser -k <port>/tcp`, annars ligger en gammal server kvar och serverar fel filer.
- Flödestester: `PW_CHROMIUM=/opt/pw-browsers/chromium UTAN_SANITY=1 npm run test:e2e -- --trace off`. Startsidans test hoppas över utan Sanity.
- Före varje commit: `npx tsc --noEmit`, eslint på ändrade filer, `npm run regelkoll -- --staged`.
- Förhandsvisningens adress: `gh api "repos/greow-digital/sands-web-app/deployments?sha=<sha>"` och sedan `…/deployments/<id>/statuses`, fältet `environment_url`.
- Skärmbilder tas med Playwright i 375×667 och 1440×900, med `reducedMotion: "reduce"` så att `fram` inte döljer innehåll.
- Next.js 16: läs `node_modules/next/dist/docs/` före ny kod (`AGENTS.md`).

## Hur Erik vill ha det

- Svar på svenska, korta, med förhandsvisningens länk och en skärmbild.
- Inga em-streck någonstans, inte heller i commits eller svar.
- Han ger återkoppling sektion för sektion med skärmbilder. Rätta det han pekar på, pusha, ge ny länk.
- Visa hellre ett djärvt förslag än ett försiktigt.

## Nästa steg

Fas A till H är byggda (5 dec 2026). Kvar: Eriks godkännande i förhandsvisningen, punkterna under "Kvar på det som redan är byggt" i `plan-resten.md`, och sedan en PR mot `main` när Erik ber om det.
