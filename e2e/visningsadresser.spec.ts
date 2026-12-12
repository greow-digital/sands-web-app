import { expect, test } from "@playwright/test";
import { omraden } from "../lib/omraden";

/*
  Annonsernas visningsadresser (dec 2026). Google Ads visar en sökväg under
  rubriken som inte är en riktig sida, till exempel
  "sandsab.se/Takläggare/Stockholm". Den som skriver av adressen ska hamna
  på samma sida som annonsen leder till, inte på 404. Omdirigeringarna står
  i next.config.ts.

  Testet frågar servern direkt och följer inte omdirigeringen, så det
  behöver varken webbläsare eller Sanity.
*/
const ADRESSER: [string, string][] = [
  ["/taklaggare/stockholm", "/lp/taklaggare"],
  ["/Takl%C3%A4ggare/Stockholm", "/lp/taklaggare"],
  ["/taklaggare", "/lp/taklaggare"],
  ["/takbyte/stockholm", "/lp/takbyte"],
  ["/Takbyte/Stockholm", "/lp/takbyte"],
  ["/takbyte", "/lp/takbyte"],
  ["/lagga-om-tak/stockholm", "/lp/lagga-om-tak"],
  ["/Lagga-om-tak/Stockholm", "/lp/lagga-om-tak"],
  ["/priser/takbyte", "/priser"],
  ["/lp", "/lp/taklaggare"],
  ["/lp/taklaggning", "/lp/taklaggare"],
  ["/home", "/"],
  // Adresser som gett 404 enligt GA4 och Search Console (12 dec 2026).
  ["/about", "/om-oss"],
  ["/about-us", "/om-oss"],
  ["/om", "/om-oss"],
  ["/contact", "/kontakt"],
  ["/contact-us", "/kontakt"],
  ["/p%C3%A5g%C3%A5ende-projekt", "/projekt"],
  ["/p%C3%A5g%C3%A5ende-projekt-2019/slutf%C3%B6rda-projekt-2018", "/projekt"],
  ["/blogg/under-takpannan-underlagstak", "/blogg/under-takpannorna-underlagspapp-strolakt"],
  ["/blogg/byta-eternittak-costnad", "/blogg/byta-eternittak-kostnad"],
  ["/projekt/skovelvagen-alvsjo-2", "/projekt/skovelvagen-alvsjo"],
  // Gamla WordPress-adresser som Google fortfarande visar.
  ["/v%C3%A5ra-tj%C3%A4nster", "/tjanster"],
  ["/v%C3%A5ra-tj%C3%A4nster/takoml%C3%A4ggningar/tegeltak", "/tjanster/tegeltak"],
  ["/slutf%C3%B6rda-projekt/slutf%C3%B6rda-projekt-6", "/projekt"],
  ["/omraden/norrt%C3%A4lje", "/omraden/norrtalje"],
  ...omraden.map((o): [string, string] => [`/${o.slug}`, `/omraden/${o.slug}`]),
];

for (const [fran, till] of ADRESSER) {
  test(`${fran} leder till ${till}`, async ({ request }) => {
    const svar = await request.get(fran, { maxRedirects: 0 });
    expect([307, 308]).toContain(svar.status());
    expect(new URL(svar.headers()["location"], "http://localhost").pathname).toBe(till);
  });
}

test("annonsens sökord följer med genom omdirigeringen", async ({ request }) => {
  const svar = await request.get("/taklaggare/stockholm?kw=takfirma&gclid=abc", { maxRedirects: 0 });
  const mal = new URL(svar.headers()["location"], "http://localhost");
  expect(mal.pathname).toBe("/lp/taklaggare");
  expect(mal.searchParams.get("kw")).toBe("takfirma");
  expect(mal.searchParams.get("gclid")).toBe("abc");
});

test("sidor som finns rörs inte", async ({ request }) => {
  for (const sida of ["/lp/taklaggare", "/lp/takbyte", "/lp/lagga-om-tak", "/priser"]) {
    const svar = await request.get(sida, { maxRedirects: 0 });
    expect(svar.status(), sida).toBe(200);
  }
});
