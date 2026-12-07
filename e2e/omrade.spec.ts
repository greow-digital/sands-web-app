import { expect, test } from "@playwright/test";
import { forbered, skicka } from "./hjalp";

/*
  Områdessidorna (fas E, dec 2026). Heron har offertstarten i stället för
  formuläret, och det korta formuläret ligger i sidans avslutning med
  samma formId som förut (omrade_hero).

  Sidorna hämtar projekt från Sanity vid rendering. Utan nätverk dit
  svarar de 500, så testet hoppas över där med UTAN_SANITY=1.
*/
test.skip(Boolean(process.env.UTAN_SANITY), "Kräver nätverk till Sanity");

for (const sida of ["/omraden/taby", "/omraden/norrtalje"]) {
  test.describe(`Områdessidan ${sida}`, () => {
    test("offertstarten i heron leder till /offert med ort och källa", async ({ page }) => {
      await forbered(page);
      await page.goto(sida);
      await expect(page.locator("h1")).toContainText("Takläggare i");
      const hero = page.locator("[data-hero-anchor]");
      await hero.getByRole("button", { name: /Läckage eller skada/ }).click();
      await hero.getByRole("link", { name: "Få kostnadsfri offert" }).click();
      await page.waitForURL("**/offert?**");
      const adress = new URL(page.url());
      expect(adress.searchParams.get("arende")).toBe("lackage");
      expect(adress.searchParams.get("fran")).toBe("omrade");
      expect(adress.searchParams.get("sida")).toBe(sida);
    });

    test("formuläret i avslutningen skickar leadet som omrade_hero", async ({ page }) => {
      const leads = await forbered(page);
      await page.goto(sida);
      const avslut = page.locator("main > section").last();
      await skicka(page, avslut, "Få mitt prisförslag");
      expect(leads[0]).toMatchObject({ formId: "omrade_hero", source: sida });
    });
  });
}
