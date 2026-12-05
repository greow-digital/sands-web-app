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

  test("förvalt ärende i adressen börjar på steg två och går att ändra", async ({ page }) => {
    await forbered(page);
    await page.goto("/offert?arende=byta&fran=startsida");
    const flode = page.locator("#formular");
    await expect(flode.getByText("Vilket tak har du idag?")).toBeVisible();
    await flode.getByRole("button", { name: "Ändra" }).click();
    await expect(flode.getByText("Vad behöver du hjälp med?")).toBeVisible();
  });
});
