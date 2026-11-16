import { expect, type Page, test } from "@playwright/test";

/**
 * The printed sheet's box, from a given screen width. Safari on iOS lays a printout out at the
 * width of the screen and scales the result to the paper.
 */
async function printedCvBox(page: Page, screenWidth: number) {
  await page.setViewportSize({ width: screenWidth, height: 900 });
  await page.goto("/cv");
  await page.emulateMedia({ media: "print" });

  return page.getByTestId("cv-sheet").evaluate((sheet) => {
    const { width, height } = sheet.getBoundingClientRect();
    return { width: Math.round(width), height: Math.round(height) };
  });
}

const pageCount = (pdf: Buffer) => pdf.toString("latin1").match(/\/Type\s*\/Page[^s]/g)?.length;

test.describe("Printed CV", () => {
  test.describe("Given a visitor who prints the CV from a phone", () => {
    test("gets the same layout as from a desktop", async ({ page }) => {
      const fromDesktop = await printedCvBox(page, 1280);
      const fromPhone = await printedCvBox(page, 393);

      expect(fromPhone).toEqual(fromDesktop);
    });

    test("gets the avatar the sheet prints, though the screen hides it", async ({ page }) => {
      await page.setViewportSize({ width: 393, height: 900 });
      await page.goto("/cv", { waitUntil: "load" });

      const loaded = await page
        .locator('img[src*="avatar"]')
        .evaluateAll((images) =>
          images.map((image) => (image as HTMLImageElement).naturalWidth > 0)
        );

      expect(loaded).toEqual([true, true]);
    });
  });

  test.describe("Given a visitor who prints the CV on A4 paper", () => {
    test("gets a single page", async ({ page, browserName }) => {
      test.skip(browserName !== "chromium", "only Chromium can print to PDF headless");
      await page.goto("/cv");

      const pdf = await page.pdf({ format: "A4", preferCSSPageSize: true, printBackground: true });

      expect(pageCount(pdf)).toBe(1);
    });
  });

  test.describe("Given a visitor who browses the site in the dark theme", () => {
    test("prints the CV in the light colour scheme, so the page margins stay white", async ({
      page,
    }) => {
      await page.addInitScript(() => window.localStorage.setItem("theme", "dark"));
      await page.goto("/cv");
      await page.emulateMedia({ media: "print" });

      const colorScheme = await page.evaluate(
        () => getComputedStyle(document.documentElement).colorScheme
      );

      expect(colorScheme).toBe("light");
    });
  });
});
