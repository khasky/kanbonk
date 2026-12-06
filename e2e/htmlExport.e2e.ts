import { readFile } from "node:fs/promises";
import { strFromU8, unzipSync } from "fflate";
import { expect, importTrelloBoard, test } from "./fixtures";

test("exports a board as an HTML site whose cards open like in the app", async ({ page }) => {
  await importTrelloBoard(page);
  await page.getByLabel("Board menu").click();
  await page.getByRole("button", { name: "Export…" }).click();
  const dialog = page.getByRole("dialog", { name: "Export board" });
  await dialog.getByLabel("Format").selectOption({ label: "HTML site (.zip)" });
  await dialog.getByLabel("Include attachment files").uncheck();

  // The preview is the site itself.
  const site = dialog.frameLocator("iframe");
  await expect(site.getByRole("heading", { name: "Plans" })).toBeVisible();
  await site.getByRole("link", { name: /Card from Trello/ }).click();
  await expect(site.getByRole("dialog", { name: "Card from Trello" })).toBeVisible();

  const download = page.waitForEvent("download");
  await dialog.getByRole("button", { name: "Download" }).click();
  const file = await download;
  expect(file.suggestedFilename()).toBe("Trello import.zip");
  const entries = unzipSync(await readFile(await file.path()));
  expect(Object.keys(entries)).toEqual(["index.html"]);

  // The page stands alone: opened without the app, it shows the board and opens a card by its address.
  const html = strFromU8(entries["index.html"]);
  const viewer = await page.context().newPage();
  await viewer.route("https://site.test/", (route) => route.fulfill({ contentType: "text/html", body: html }));
  await viewer.goto("https://site.test/");
  await expect(viewer.getByRole("heading", { name: "Trello import" })).toBeVisible();
  await viewer.getByRole("searchbox").fill("nothing like this");
  await expect(viewer.getByRole("link", { name: /Card from Trello/ })).toBeHidden();
  await viewer.getByRole("searchbox").fill("");
  await viewer.getByRole("link", { name: /Card from Trello/ }).click();
  const card = viewer.getByRole("dialog", { name: "Card from Trello" });
  await expect(card).toBeVisible();
  await viewer.keyboard.press("Escape");
  await expect(card).toBeHidden();
});
