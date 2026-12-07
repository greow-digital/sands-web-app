import { expect, test } from "@playwright/test";
import { forbered, skicka } from "./hjalp";

// Offertsidan har hela frågeflödet sedan dec 2026. Den som kommer direkt
// börjar på steg ett och leaden får formId offert, som sidans tidigare
// formulär.
test.describe("Offertsidan /offert", () => {
  test("hela flödet för takbyte skickar leadet", async ({ page }) => {
    const leads = await forbered(page);
    await page.goto("/offert");
    await expect(page.locator("h1")).toContainText("kostnadsfria takkontroll");

    const flode = page.locator("#formular");
    await expect(flode.getByText("Steg 1 av 5")).toBeVisible();
    await flode.getByRole("button", { name: /Byta tak/ }).click();
    await flode.getByRole("button", { name: "Tegelpannor" }).click();
    await flode.getByRole("button", { name: "150–200 m²" }).click();
    await flode.getByRole("button", { name: /Kostnadsfri takkontroll/ }).click();
    await skicka(page, flode, "Få kostnadsfri offert");
    expect(leads[0]).toMatchObject({ formId: "offert", source: "/offert", roofType: "Tegelpannor" });
    expect(leads[0].message).toContain("Från offertsidan: byta tak, önskar: kostnadsfri takkontroll");
  });

  test("läckage går direkt till formuläret", async ({ page }) => {
    const leads = await forbered(page);
    await page.goto("/offert");
    const flode = page.locator("#formular");
    await flode.getByRole("button", { name: /Läckage eller skada/ }).click();
    await expect(flode.getByText("Steg 2 av 2")).toBeVisible();
    await skicka(page, flode, "Få kostnadsfri offert");
    expect(leads[0].message).toContain("Från offertsidan: läckage eller skada");
  });

  // Byta tak och lägga om tak är ett val sedan 7 dec 2026. Äldre länkar
  // med arende=lagga-om ska fortfarande börja på steg två.
  test("äldre länk med lägga om tak går till byta tak", async ({ page }) => {
    await forbered(page);
    await page.goto("/offert?arende=lagga-om&fran=startsida");
    const flode = page.locator("#formular");
    await expect(flode.getByText("Vilket tak har du idag?")).toBeVisible();
    await flode.getByRole("button", { name: "Ändra" }).click();
    await expect(flode.getByRole("button", { name: /Byta tak/ })).toBeVisible();
    await expect(flode.getByRole("button", { name: /Lägga om tak/ })).toHaveCount(0);
  });

  test("förvalt ärende i adressen börjar på steg två och går att ändra", async ({ page }) => {
    await forbered(page);
    await page.goto("/offert?arende=byta&fran=startsida");
    const flode = page.locator("#formular");
    await expect(flode.getByText("Vilket tak har du idag?")).toBeVisible();
    await flode.getByRole("button", { name: "Ändra" }).click();
    await expect(flode.getByText("Vad behöver du hjälp med?")).toBeVisible();
  });

  // Offertstarten i heron på tjänste- och områdessidor (fas A, dec 2026).
  test("offertstart från en områdessida ger omrade_hero och sidans adress", async ({ page }) => {
    const leads = await forbered(page);
    await page.goto("/offert?arende=lackage&fran=omrade&sida=%2Fomraden%2Fbromma");
    const flode = page.locator("#formular");
    await expect(flode.getByText("Steg 2 av 2")).toBeVisible();
    await skicka(page, flode, "Få kostnadsfri offert");
    expect(leads[0]).toMatchObject({ formId: "omrade_hero" });
    expect(leads[0].message).toContain("Från områdessidan /omraden/bromma: läckage eller skada");
  });

  test("offertstart från en tjänstesida ger tjanst_hero, och en främmande adress följer inte med", async ({ page }) => {
    const leads = await forbered(page);
    await page.goto("/offert?arende=lackage&fran=tjanst&sida=https%3A%2F%2Fexempel.se");
    const flode = page.locator("#formular");
    await skicka(page, flode, "Få kostnadsfri offert");
    expect(leads[0]).toMatchObject({ formId: "tjanst_hero" });
    expect(leads[0].message).toContain("Från tjänstesidan: läckage eller skada");
  });

  // /tjanster/taklaggning hade formId taklaggning_hero på formuläret i
  // heron och behåller det när heron leder hit (fas D, dec 2026).
  test("offertstart från /tjanster/taklaggning ger taklaggning_hero och sidans adress", async ({ page }) => {
    const leads = await forbered(page);
    await page.goto("/offert?arende=lackage&fran=taklaggning&sida=%2Ftjanster%2Ftaklaggning");
    const flode = page.locator("#formular");
    await skicka(page, flode, "Få kostnadsfri offert");
    expect(leads[0]).toMatchObject({ formId: "taklaggning_hero" });
    expect(leads[0].message).toContain("Från tjänstesidan /tjanster/taklaggning: läckage eller skada");
  });
});
