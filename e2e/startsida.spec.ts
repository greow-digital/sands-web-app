import { expect, test } from "@playwright/test";
import { forbered, skicka } from "./hjalp";

/*
  Startsidan hämtar senaste projekten från Sanity på servern. I miljöer
  utan nätverk till Sanity (till exempel Claude Code i molnet) svarar sidan
  500, så testet hoppas över där med UTAN_SANITY=1.
*/
test.skip(Boolean(process.env.UTAN_SANITY), "Kräver nätverk till Sanity");

// Heron ställer första frågan och skickar vidare till /offert, där resten
// av flödet ligger (dec 2026). Leaden behåller formId home_hero.
test("startsidan laddar, och valet i heron leder till offertflödet som skickar leadet", async ({ page }) => {
  const leads = await forbered(page);
  const svar = await page.goto("/");
  expect(svar?.status()).toBe(200);
  await expect(page.locator("h1")).toContainText("takläggare i Stockholm");
  await expect(page.getByText("Prata med oss")).toHaveCount(0);

  const hero = page.locator("[data-hero-anchor]");
  await expect(hero.getByRole("button", { name: /Byta tak/ })).toHaveAttribute("aria-pressed", "true");
  // Tre val (7 dec 2026): byta tak och lägga om tak är ett och samma.
  await expect(hero.getByRole("group").getByRole("button")).toHaveCount(3);
  await expect(hero.getByRole("button", { name: /Lägga om tak/ })).toHaveCount(0);
  await hero.getByRole("link", { name: "Få kostnadsfri offert" }).click();
  await page.waitForURL("**/offert?arende=byta&fran=startsida");

  const flode = page.locator("#formular");
  await flode.getByRole("button", { name: "Betongpannor" }).click();
  await flode.getByRole("button", { name: "100–150 m²" }).click();
  await flode.getByRole("button", { name: /Endast prisförslag/ }).click();
  await skicka(page, flode, "Få prisförslag");
  expect(leads[0]).toMatchObject({ formId: "home_hero", source: "/offert" });
  expect(leads[0].message).toContain("Från startsidan: lägga om tak, önskar: endast prisförslag");
});
