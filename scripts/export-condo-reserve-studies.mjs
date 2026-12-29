// Saves the state's reserve study (SIRS) list as a spreadsheet, using the
// Export data option on Florida DBPR's public database page.
// Usage: node scripts/export-condo-reserve-studies.mjs path/to/output.xlsx
import { writeFile } from "node:fs/promises";
import { chromium } from "@playwright/test";

const PAGE_URL =
  "https://dbpr-publicrecords.myfloridalicense.com/qpr/single/?appid=d217126f-2edc-408b-bb98-2c355b6f0429&sheet=HUGAcyE&opt=ctxmenu&select=clearall";

const output = process.argv[2];
if (!output) throw new Error("Give the output path for the spreadsheet");

async function exportList(browser) {
  const context = await browser.newContext({
    viewport: { width: 1500, height: 900 },
  });
  try {
    const page = await context.newPage();
    page.setDefaultTimeout(90_000);
    await page.goto(PAGE_URL);
    await page.getByText("Miami Beach").first().waitFor();
    await page
      .getByText("Structural Integrity Reserve Study (SIRS)", { exact: true })
      .first()
      .click({ button: "right" });
    await page.getByRole("menuitem", { name: "Export data" }).click();
    await page.getByRole("button", { name: "Export", exact: true }).click();
    const link = page.getByRole("link", { name: /click here to download/i });
    const url = await link.evaluate((anchor) => anchor.href);
    const response = await page.request.get(url);
    const body = await response.body();
    // Spreadsheets are zip files, which start with "PK".
    if (!response.ok() || body.subarray(0, 2).toString() !== "PK") {
      throw new Error(
        `Export returned ${response.status()}, not a spreadsheet`,
      );
    }
    return body;
  } finally {
    await context.close();
  }
}

const browser = await chromium.launch({ channel: "chrome" });
try {
  const body = await exportList(browser).catch((error) => {
    console.warn(`First try failed (${error.message}). Trying once more.`);
    return exportList(browser);
  });
  await writeFile(output, body);
  console.log(`Saved ${body.length} bytes`);
} finally {
  await browser.close();
}
