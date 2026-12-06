import { expect, test } from "@playwright/test";
import { forbered, skicka, synsUtanScroll } from "./hjalp";

// Tjänstesidorna (fas D, dec 2026): heron ställer första frågan ur
// offertflödet och leder till /offert, och det korta formuläret ligger
// sist på sidan.
test.describe("Tjänstesida /tjanster/betongtak", () => {
  test("offertstarten syns utan skroll och leder till /offert med sidans adress", async ({ page }) => {
    await forbered(page);
    await page.goto("/tjanster/betongtak");
    await expect(page.locator("h1")).toContainText("Betongtak i Stockholm");

    const start = page.locator("#formular");
    await expect(start.getByRole("button", { name: /Byta tak/ })).toHaveAttribute("aria-pressed", "true");
    const vidare = start.getByRole("link", { name: "Få kostnadsfri offert" });
    await synsUtanScroll(page, vidare);

    await start.getByRole("button", { name: /Lägga om tak/ }).click();
    await vidare.click();
    await page.waitForURL("**/offert?arende=lagga-om&fran=tjanst&sida=%2Ftjanster%2Fbetongtak");
    await expect(page.locator("#formular").getByText("Vilket tak har du idag?")).toBeVisible();
  });

  test("formuläret i avslutningen skickar leadet", async ({ page }) => {
    const leads = await forbered(page);
    await page.goto("/tjanster/betongtak");
    const avslut = page.locator("section", { hasText: "Redo att boka?" }).last();
    await avslut.scrollIntoViewIfNeeded();
    await skicka(page, avslut, "Få prisförslag");
    expect(leads[0]).toMatchObject({ formId: "offert", source: "/tjanster/betongtak" });
  });

  test("takreparation har läckage förvalt", async ({ page }) => {
    await forbered(page);
    await page.goto("/tjanster/takreparation");
    const start = page.locator("#formular");
    await expect(start.getByRole("button", { name: /Läckage eller skada/ })).toHaveAttribute("aria-pressed", "true");
    await expect(start.getByRole("link", { name: "Få kostnadsfri offert" })).toHaveAttribute(
      "href",
      "/offert?arende=lackage&fran=tjanst&sida=%2Ftjanster%2Ftakreparation",
    );
  });

  test("sidor som inte handlar om tak har formuläret kvar i heron", async ({ page }) => {
    const leads = await forbered(page);
    await page.goto("/tjanster/badrumsrenovering");
    const hero = page.locator("#formular");
    await skicka(page, hero, "Få prisförslag");
    expect(leads[0]).toMatchObject({ formId: "tjanst_hero", source: "/tjanster/badrumsrenovering" });
  });
});
