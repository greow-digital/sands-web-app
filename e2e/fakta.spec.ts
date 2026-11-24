import { expect, test } from "@playwright/test";
import { forbered } from "./hjalp";

/*
  Faktasidan (/fakta) citerar andra sidor. Varje citat har data-kalla med
  källsidan, och testet besöker källsidan och kontrollerar att citatet
  står där ordagrant. Ändras en text på källsidan stoppas PR:en tills
  faktasidan följer med.

  Startsidan och projektsidorna hämtar data från Sanity, så testet hoppas
  över utan nätverk dit (UTAN_SANITY=1), som startsidans test.
*/
test.skip(Boolean(process.env.UTAN_SANITY), "Kräver nätverk till Sanity");

const normalisera = (s: string) => s.replace(/\s+/g, " ").replace(/­/g, "").trim();

test("faktasidans citat står ordagrant på sina källsidor", async ({ page }) => {
  test.setTimeout(180_000);
  await forbered(page);
  const svar = await page.goto("/fakta");
  expect(svar?.status()).toBe(200);
  await expect(page.locator("h1")).toContainText("Sands Entreprenad");

  const citat = await page.locator("blockquote[data-kalla]").evaluateAll((el) =>
    el.map((b) => ({
      kalla: b.getAttribute("data-kalla") ?? "",
      text: b.querySelector("[data-citat]")?.textContent ?? "",
    }))
  );
  expect(citat.length).toBeGreaterThan(10);

  const perSida = new Map<string, string[]>();
  for (const c of citat) perSida.set(c.kalla, [...(perSida.get(c.kalla) ?? []), normalisera(c.text)]);

  const fel: string[] = [];
  for (const [kalla, texter] of perSida) {
    const res = await page.goto(kalla);
    if (res?.status() !== 200) {
      fel.push(`${kalla} svarar ${res?.status()}`);
      continue;
    }
    // Text i DOM:en, även i hopfällda FAQ-svar, men inte i JSON-LD eller
    // andra skript: ett citat ska stå på sidan, inte bara i strukturerad data.
    const sidtext = normalisera(
      await page.evaluate(() => {
        const kopia = document.body.cloneNode(true) as HTMLElement;
        kopia.querySelectorAll("script, style, noscript").forEach((e) => e.remove());
        return kopia.textContent ?? "";
      })
    );
    for (const t of texter) if (!sidtext.includes(t)) fel.push(`${kalla}: "${t}"`);
  }
  expect(fel, `Citat som inte står på källsidan:\n${fel.join("\n")}`).toEqual([]);
});
