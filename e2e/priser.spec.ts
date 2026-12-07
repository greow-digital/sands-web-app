import { expect, test } from "@playwright/test";
import { forbered, knapp, skicka, synsUtanScroll } from "./hjalp";

async function tillPriset(page: import("@playwright/test").Page) {
  await knapp(page, /Fortsätt/).click();
  await knapp(page, "Sadeltak").click();
  await knapp(page, "Skorsten").click();
  await knapp(page, /Fortsätt/).click();
}

test("offertflödet på /priser ger ett ungefärligt pris och skickar leadet", async ({ page }) => {
  const leads = await forbered(page);
  await page.goto("/priser");

  await knapp(page, "Betongpannor").click();
  await tillPriset(page);

  const flode = page.locator("#offertflode");
  await expect(flode.getByText("Ungefärligt pris efter ROT")).toBeVisible();
  // Skicksbedömningen hör till taktestet, inte till /priser.
  await expect(flode.getByText("Takets skick")).toHaveCount(0);
  // Prisskärmen har inget formulär (dec 2026): kontakten är ett eget steg.
  await expect(flode.locator("form")).toHaveCount(0);

  // K1 i auditen: priset och huvudknappen syns i samma skärm på 375×667,
  // utan att besökaren skrollar efter att resultatet visats.
  const boka = flode.getByRole("button", { name: "Boka kostnadsfri takkontroll", exact: true });
  await expect(async () => {
    await synsUtanScroll(page, flode.getByText("Ungefärligt pris efter ROT"));
    await synsUtanScroll(page, boka);
  }).toPass({ timeout: 5000 });

  // "Vad ingår i priset?" ligger hopfälld direkt under priset.
  await expect(flode.getByText("Rivning och bortforsling av gammalt tak")).toHaveCount(0);
  await flode.getByRole("button", { name: "Vad ingår i priset?" }).click();
  await expect(flode.getByText("Rivning och bortforsling av gammalt tak")).toBeVisible();

  await boka.click();
  // Kontaktsteget: fälten och knappen ryms i samma skärm.
  await expect(async () => {
    await synsUtanScroll(page, flode.locator('input[type="text"]').first());
    await synsUtanScroll(page, flode.getByRole("button", { name: "Boka kostnadsfri takkontroll", exact: true }));
  }).toPass({ timeout: 5000 });

  await skicka(page, flode, "Boka kostnadsfri takkontroll");
  expect(leads).toHaveLength(1);
  expect(leads[0]).toMatchObject({ formId: "calc_bridge", leadSource: "priskalkylator", source: "/priser" });
  expect(leads[0].message).toContain("betongpannor");
  expect(leads[0].message).toContain("Önskar: kostnadsfri takkontroll.");
});

test("den som bara vill ha prisförslag får knappen Få prisförslag", async ({ page }) => {
  const leads = await forbered(page);
  await page.goto("/priser");

  // Den som är osäker på material räknar på betongpannor.
  await knapp(page, /Osäker\?/).click();
  await tillPriset(page);

  const flode = page.locator("#offertflode");
  await knapp(page, "Endast prisförslag").click();
  await skicka(page, flode, "Få prisförslag");
  expect(leads).toHaveLength(1);
  expect(leads[0]).toMatchObject({ formId: "calc_bridge", roofType: "Betongpannor" });
  expect(leads[0].message).toContain("Önskar: endast prisförslag.");
});

test("tabellen pris efter takyta förinställer ytan i flödet", async ({ page }) => {
  await forbered(page);
  await page.goto("/priser");

  await knapp(page, "Räkna på 150 m²").click();
  await knapp(page, "Betongpannor").click();
  await expect(page.locator("#offertflode").getByLabel("Takyta i kvadratmeter")).toHaveValue("150");
});
