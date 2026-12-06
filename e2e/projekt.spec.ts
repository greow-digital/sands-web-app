import { expect, test } from "@playwright/test";
import { forbered } from "./hjalp";

/*
  /projekt hämtar projekten från Sanity på servern. I miljöer utan nätverk
  till Sanity svarar sidan 500, så testet hoppas över där med UTAN_SANITY=1.
*/
test.skip(Boolean(process.env.UTAN_SANITY), "Kräver nätverk till Sanity");

// Projektlistan visar nio kort i taget och kan filtreras per taktyp
// (dec 2026). Ett kort leder till projektsidan, som har formuläret sist.
test("projekten kan filtreras per taktyp och leder till projektsidan", async ({ page }) => {
  await forbered(page);
  const svar = await page.goto("/projekt");
  expect(svar?.status()).toBe(200);
  await expect(page.locator("h1")).toContainText("Utförda projekt");

  const kort = page.locator('main a[href^="/projekt/"]:visible');
  const antal = await kort.count();
  expect(antal).toBeGreaterThan(0);
  expect(antal).toBeLessThanOrEqual(9);

  const filter = page.getByRole("group", { name: "Filtrera projekt på taktyp" });
  if (await filter.count()) {
    const val = filter.getByRole("button").nth(1);
    const typ = ((await val.textContent()) ?? "").replace(/\d+$/, "").trim();
    await val.click();
    await expect(val).toHaveAttribute("aria-pressed", "true");
    for (const rubrik of await kort.locator("h2").allTextContents()) {
      expect(rubrik).toContain(typ);
    }
  }

  await kort.first().click();
  await page.waitForURL("**/projekt/*");
  await expect(page.locator("h1")).toBeVisible();
  await expect(page.locator("main").getByRole("link", { name: "Boka kostnadsfri takkontroll" })).toHaveAttribute("href", "/offert");
  await expect(page.locator("main form").getByRole("button", { name: "Få prisförslag" })).toBeVisible();
});
