import { expect, test } from "@playwright/test";
import { forbered } from "./hjalp";

// /omdomen visar tolv omdömen i taget och kan filtreras per plattform
// (dec 2026). Alla omdömen finns i HTML:en, de som inte visas är dolda.
test("omdömena kan filtreras per plattform och fyllas på", async ({ page }) => {
  await forbered(page);
  const svar = await page.goto("/omdomen");
  expect(svar?.status()).toBe(200);
  await expect(page.locator("h1")).toContainText("kunder säger");

  const kort = page.locator("main figure:visible");
  await expect(kort).toHaveCount(12);

  await page.getByRole("button", { name: "Visa fler omdömen" }).click();
  await expect(kort).toHaveCount(24);

  const filter = page.getByRole("group", { name: "Filtrera omdömen på plattform" });
  await filter.getByRole("button", { name: "Servicefinder" }).click();
  await expect(filter.getByRole("button", { name: "Servicefinder" })).toHaveAttribute("aria-pressed", "true");
  await expect(kort).toHaveCount(12);
  for (const logga of await kort.locator("figcaption img").all()) {
    await expect(logga).toHaveAttribute("alt", "Servicefinder");
  }

  await expect(page.getByRole("link", { name: "Boka kostnadsfri takkontroll" })).toHaveAttribute("href", "/offert");
});
