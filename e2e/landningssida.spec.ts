import { expect, test } from "@playwright/test";
import { forbered, knapp, skicka, synsUtanScroll } from "./hjalp";

test.describe("Landningssidan /lp", () => {
  test("tre frågor, sedan formuläret i bild, och svaren följer med leadet", async ({ page }) => {
    const leads = await forbered(page);
    await page.goto("/lp/taklaggare");
    await expect(page.locator("h1")).toContainText("Takläggare i Stockholm");

    // Första frågan (5 dec 2026): Byta tak är förvalt och knappen går
    // vidare, som i startsidans hero.
    await expect(knapp(page, /Byta tak/).first()).toHaveAttribute("aria-pressed", "true");
    await knapp(page, "Få kostnadsfri offert").click();
    await knapp(page, "Tegelpannor").click();
    await knapp(page, "100–150 m²").click();
    // Fjärde steget (2 nov 2026): takkontroll eller endast prisförslag.
    await expect(page.getByText("Hur vill du gå vidare?")).toBeVisible();
    await knapp(page, /Kostnadsfri takkontroll/).click();

    const formular = page.locator("#formular");
    await expect(formular.getByText("Få din offert med fast pris")).toBeVisible();
    // Inget riktpris på landningssidan (beslut 20 okt 2026).
    await expect(formular.getByText(/riktpris/i)).toHaveCount(0);

    // Namn, telefon och e-post syns, fritexten ligger bakom en länk, och
    // betyg plus ett kundcitat står ovanför knappen (26 okt 2026).
    await expect(formular.locator('input[type="email"]')).toBeVisible();
    await expect(formular.locator("textarea")).toHaveCount(0);
    await expect(formular.getByText(/av 5 · \d+ omdömen/)).toBeVisible();
    await expect(formular.getByText("Hasse, Sollentuna")).toBeVisible();

    // Formulärfixen 22 okt 2026: namnfältet och knappen syns direkt.
    await page.waitForTimeout(900);
    await synsUtanScroll(page, formular.locator('input[type="text"]').first());
    await synsUtanScroll(page, formular.getByRole("button", { name: "Få kostnadsfri offert", exact: true }));

    // Adressfältet för takkontrollen (2 nov 2026), frivilligt och märkt för autofyll.
    const adress = formular.getByLabel(/Adress för takkontrollen/);
    await expect(adress).toHaveAttribute("autocomplete", "street-address");
    await adress.fill("Testvägen 1, Sollentuna");

    await skicka(page, formular, "Få kostnadsfri offert");
    expect(leads).toHaveLength(1);
    expect(leads[0]).toMatchObject({ formId: "lp_hero", leadSource: "landningssida", source: "/lp/taklaggare" });
    expect(leads[0].message).toContain("byta tak");
    expect(leads[0].message).toContain("tegelpannor");
    expect(leads[0].message).toContain("önskar: kostnadsfri takkontroll");
    expect(leads[0].message).toContain("Adress: Testvägen 1, Sollentuna");
  });

  test("endast prisförslag ändrar formulärsteget och följer med leadet", async ({ page }) => {
    const leads = await forbered(page);
    await page.goto("/lp/taklaggare");
    // Tre val (7 dec 2026): byta tak och lägga om tak är ett och samma.
    await expect(knapp(page, /Lägga om tak/)).toHaveCount(0);
    await knapp(page, "Få kostnadsfri offert").click();
    await knapp(page, "Betongpannor").click();
    await knapp(page, "150–200 m²").click();
    await knapp(page, /Endast prisförslag/).click();

    const formular = page.locator("#formular");
    await expect(formular.getByText("Få ditt prisförslag")).toBeVisible();
    // Listan över vad offerten efter takkontrollen innehåller visas inte.
    await expect(formular.getByText("Det här ingår i offerten")).toHaveCount(0);
    await expect(formular.getByLabel(/Adress/)).toHaveCount(0);
    await page.waitForTimeout(900);
    await synsUtanScroll(page, formular.getByRole("button", { name: "Få prisförslag", exact: true }));

    await skicka(page, formular, "Få prisförslag");
    expect(leads[0].message).toContain("önskar: endast prisförslag");
  });

  test("sökordet från annonsen väljer variant och följer med leadet", async ({ page }) => {
    const leads = await forbered(page);
    await page.goto("/lp/taklaggare?kw=byta%20tak");
    await expect(page.locator("h1")).toContainText("Byta tak i Stockholm");

    // Varianten förväljer ärendet, så flödet börjar på taktyp.
    await knapp(page, "Betongpannor").click();
    await knapp(page, "150–200 m²").click();
    await knapp(page, /Kostnadsfri takkontroll/).click();
    await skicka(page, page.locator("#formular"), "Få kostnadsfri offert");
    expect(leads[0].message).toContain("annonssökord: byta tak");
  });

  test("sökord med åäö mappas rätt", async ({ page }) => {
    await forbered(page);
    await page.goto("/lp/taklaggare?kw=takoml%C3%A4ggning");
    await expect(page.locator("h1")).toContainText("Takomläggning i Stockholm");
  });

  test("telefon och e-post krävs båda, och fälten är märkta för autofyll", async ({ page }) => {
    const leads = await forbered(page);
    await page.goto("/lp/takbyte");
    await knapp(page, "Betongpannor").click();
    await knapp(page, "Under 100 m²").click();
    await knapp(page, /Kostnadsfri takkontroll/).click();
    const formular = page.locator("#formular");

    // Samma autofyllattribut som huvudformuläret, inuti ett <form>.
    const namn = formular.locator('form input[type="text"]').first();
    const tel = formular.locator('form input[type="tel"]');
    const epost = formular.locator('form input[type="email"]');
    await expect(namn).toHaveAttribute("autocomplete", "name");
    await expect(tel).toHaveAttribute("autocomplete", "tel");
    await expect(epost).toHaveAttribute("autocomplete", "email");
    await expect(namn).toHaveAttribute("name", "name");
    await expect(tel).toHaveAttribute("name", "phone");
    await expect(epost).toHaveAttribute("name", "email");

    // Utan e-post stoppas formuläret.
    await namn.fill("Test Testsson");
    await tel.fill("070-123 45 67");
    await formular.getByRole("button", { name: "Få kostnadsfri offert", exact: true }).click();
    await expect(formular.getByText("Ange din e-post")).toBeVisible();
    expect(leads).toHaveLength(0);

    await epost.fill("test@example.com");
    await formular.getByRole("button", { name: "+ Lägg till ett meddelande (valfritt)" }).click();
    await formular.locator("textarea").fill("Kupor på baksidan");
    await formular.getByRole("button", { name: "Få kostnadsfri offert", exact: true }).click();
    await page.waitForURL("**/tack");
    expect(leads).toHaveLength(1);
    expect(leads[0]).toMatchObject({ email: "test@example.com", phone: "070-123 45 67", formId: "lp_hero" });
    expect(leads[0].message).toContain("Kupor på baksidan");
  });

  test("felaktigt mobilnummer stoppas innan det skickas", async ({ page }) => {
    const leads = await forbered(page);
    await page.goto("/lp/takbyte");
    await knapp(page, "Betongpannor").click();
    await knapp(page, "Under 100 m²").click();
    await knapp(page, /Kostnadsfri takkontroll/).click();
    const formular = page.locator("#formular");
    await formular.locator('input[type="text"]').first().fill("Test Testsson");
    await formular.locator('input[type="tel"]').first().fill("07057819");
    await formular.getByRole("button", { name: "Få kostnadsfri offert", exact: true }).click();
    await expect(formular.getByText(/Mobilnummer har 10 siffror/)).toBeVisible();
    expect(leads).toHaveLength(0);
  });

  // Dec 2026: två sidor med eget innehåll (lib/lp-varianter.ts), och de
  // övriga adresserna är samma sidor med rubriker efter sökordet.
  const VARIANTER: [string, string, string, string][] = [
    ["taklaggare", "Takläggare i Stockholm", "Takläggare som tar hela jobbet", "Det säger kunderna om våra takläggare"],
    ["takfirma", "Takfirma i Stockholm", "En takfirma som tar hela jobbet", "Därför valde de oss som takfirma"],
    ["takbyte", "Takbyte i Stockholm", "Det här ingår i ett komplett takbyte", "Det säger kunder som har bytt tak med oss"],
    ["byta-tak", "Byta tak i Stockholm", "Det här ingår när du byter tak med oss", "Det säger kunder som har bytt tak med oss"],
    ["nytt-tak", "Nytt tak i Stockholm", "Det här ingår i ditt nya tak", "Det säger kunder som har bytt tak med oss"],
    ["lagga-om-tak", "Lägga om tak i Stockholm", "Det här ingår när vi lägger om ditt tak", "Det säger kunder som har lagt om taket med oss"],
    ["takomlaggning", "Takomläggning i Stockholm", "Det här ingår i en takomläggning", "Det säger kunderna om våra takomläggningar"],
  ];

  for (const [slug, h1, avsnitt, omdomen] of VARIANTER) {
    test(`/lp/${slug} har eget avsnitt och egna omdömen`, async ({ page }) => {
      await forbered(page);
      await page.goto(`/lp/${slug}`);
      await expect(page.locator("h1")).toContainText(h1);
      await expect(page.getByRole("heading", { level: 2, name: new RegExp(avsnitt) })).toBeVisible();
      await expect(page.getByRole("heading", { level: 2, name: omdomen })).toBeVisible();
      // Frågeflödet ligger kvar i första skärmen trots den längre ingressen.
      await synsUtanScroll(page, page.locator("#formular").getByRole("button").first());
      // En H1, och sidan är fortfarande noindex.
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    });
  }

  test("sökordet takrenovering landar på takbytessidan", async ({ page }) => {
    await forbered(page);
    await page.goto("/lp/taklaggare?kw=takrenovering%20stockholm");
    await expect(page.locator("h1")).toContainText("Takbyte i Stockholm");
    await expect(page.getByText("Vad är skillnaden mellan takbyte, takomläggning och takrenovering?")).toBeVisible();
  });

  test("takläggarsidan visar vad en kund bör kontrollera, de andra gör det inte", async ({ page }) => {
    await forbered(page);
    await page.goto("/lp/taklaggare");
    await expect(page.getByRole("heading", { level: 2, name: /Sex saker att kontrollera/ })).toBeVisible();
    await page.goto("/lp/takbyte");
    await expect(page.getByRole("heading", { level: 2, name: /Sex saker att kontrollera/ })).toHaveCount(0);
  });

  test("från-priset och sidfotslänkarna testas bara på /lp/takbyte", async ({ page }) => {
    await forbered(page);
    await page.goto("/lp/takbyte");
    await expect(page.getByText(/Takbyte från [\d\s]+kr\/m² efter ROT-avdrag/)).toBeVisible();
    await expect(page.locator("footer").getByRole("link", { name: "Omdömen" })).toBeVisible();

    await page.goto("/lp/lagga-om-tak");
    await expect(page.getByText(/kr\/m²/)).toHaveCount(0);
    await expect(page.locator("footer").getByRole("link")).toHaveCount(3);
  });

  // 15 dec 2026: den som söker en takläggare jämför firmor. Betyget och
  // antalet tak står därför före frågan på mobil, och knappen ryms ändå
  // i första skärmen. Omdömena kommer före sidans eget avsnitt.
  test("takläggarsidan leder med bevisen, takbytessidan med ingressen", async ({ page }) => {
    await forbered(page);
    await page.goto("/lp/taklaggare");
    const hero = page.locator("main > section").first();
    const bevis = hero.getByText(/utförda tak sedan/).first();
    await synsUtanScroll(page, bevis);
    await synsUtanScroll(page, knapp(page, "Få kostnadsfri offert"));
    const bevisY = (await bevis.boundingBox())!.y;
    const fragaY = (await page.getByText("Vad behöver du hjälp med?").boundingBox())!.y;
    expect(bevisY).toBeLessThan(fragaY);
    const rubriker = await page.locator("main h2").allTextContents();
    expect(rubriker.findIndex((r) => /Det säger kunderna/.test(r))).toBeLessThan(
      rubriker.findIndex((r) => /Takläggare som tar hela jobbet/.test(r)),
    );

    await page.goto("/lp/takbyte");
    await expect(page.locator("main > section").first().locator("p.type-lead")).toBeVisible();
  });
});
