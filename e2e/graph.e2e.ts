import type { Page } from "@playwright/test";
import { expect, importTrelloBoard, test } from "./fixtures";

/** Drags from the link dot of one card node to another card node, with every card brought into view first. */
async function drawLink(page: Page, from: string, to: string) {
  await page.getByRole("button", { name: "Fit to screen" }).click();
  const handle = page.locator(`[data-node]:has(button[aria-label^="${from},"]) > span[aria-hidden]`);
  const target = page.getByRole("button", { name: new RegExp(`^${to},`) });
  const start = await handle.boundingBox();
  const end = await target.boundingBox();
  if (!start || !end) throw new Error("card node not shown");
  await page.mouse.move(start.x + start.width / 2, start.y + start.height / 2);
  await page.mouse.down();
  await page.mouse.move(end.x + end.width / 2, end.y + end.height / 2, { steps: 8 });
  await page.mouse.up();
}

test("shows dependencies and sub-cards as a graph and edits them by dragging and from the card's links", async ({
  page,
}) => {
  await importTrelloBoard(page);
  for (const name of ["Design", "Build", "Ship"]) {
    await page.getByRole("button", { name: "Add a card" }).first().click();
    await page.keyboard.type(name);
    await page.keyboard.press("Enter");
    await expect(page.getByRole("link", { name, exact: true })).toBeVisible();
  }

  await page.getByRole("tab", { name: "Graph" }).click();
  await expect(page).toHaveURL(/view=graph/);
  const view = page.getByRole("region", { name: "Dependency graph" });
  await expect(view.getByText(/^No linked cards yet/)).toBeVisible();
  await view.getByRole("checkbox", { name: "Only linked cards" }).uncheck();

  await drawLink(page, "Design", "Build");
  await expect(view.getByRole("button", { name: "“Design” blocks “Build”", exact: true })).toBeVisible();
  await expect(view.getByRole("button", { name: "Build, Blocked" })).toBeVisible();
  await expect(view.getByRole("button", { name: "Design, Open" })).toContainText("1 waits");

  await view.getByRole("button", { name: "Build, Blocked" }).click();
  const links = view.getByRole("complementary", { name: "Links of the selected card" });
  await expect(links.getByRole("button", { name: "Design", exact: true })).toBeVisible();
  await links.getByRole("button", { name: "Link…" }).click();
  await links.getByLabel("Link type").selectOption({ label: "Blocks" });
  await links.getByRole("searchbox", { name: "Card to link" }).fill("Ship");
  await links.getByRole("option", { name: "Ship" }).click();
  await expect(view.getByRole("button", { name: "“Build” blocks “Ship”", exact: true })).toBeVisible();
  await expect(view.getByRole("button", { name: "Design, Open" })).toContainText("2 wait");

  await view.getByRole("tab", { name: "Sub-card" }).click();
  await drawLink(page, "Design", "Ship");
  await expect(view.getByRole("button", { name: "“Ship” is a sub-card of “Design”", exact: true })).toBeVisible();

  // A link that would make cards wait on each other is refused.
  await view.getByRole("tab", { name: "Blocks" }).click();
  await drawLink(page, "Ship", "Design");
  await expect(page.getByText(/would make the cards wait on each other/)).toBeVisible();
  await expect(view.getByRole("button", { name: "“Ship” blocks “Design”", exact: true })).toHaveCount(0);

  await view.getByRole("button", { name: "“Design” blocks “Build”", exact: true }).focus();
  await page.keyboard.press("Delete");
  await expect(view.getByRole("button", { name: "“Design” blocks “Build”", exact: true })).toHaveCount(0);
  await expect(view.getByRole("button", { name: "Build, Open" })).toBeVisible();

  await view.getByRole("button", { name: "Ship, Blocked" }).dblclick();
  const card = page.getByRole("dialog", { name: "Ship" });
  const cardLinks = card.getByRole("region", { name: "Links" });
  await expect(cardLinks.getByText("Parent", { exact: true })).toBeVisible();
  await expect(cardLinks.getByRole("button", { name: "Design", exact: true })).toBeVisible();
  await expect(cardLinks.getByText("Is blocked by", { exact: true })).toBeVisible();
  await expect(cardLinks.getByRole("button", { name: "Build", exact: true })).toBeVisible();
});

test("moves cards and the view on the graph canvas, keeps where cards were put and arranges them again", async ({
  page,
}) => {
  await importTrelloBoard(page);
  await page.getByRole("tab", { name: "Graph" }).click();
  const view = page.getByRole("region", { name: "Dependency graph" });
  await view.getByRole("checkbox", { name: "Only linked cards" }).uncheck();
  const node = view.getByRole("button", { name: /^Card from Trello,/ });
  const before = await node.boundingBox();
  if (!before) throw new Error("card node not shown");

  // Dragging a card moves it, and it stays there after a reload.
  await page.mouse.move(before.x + 40, before.y + 20);
  await page.mouse.down();
  await page.mouse.move(before.x + 240, before.y + 140, { steps: 8 });
  await page.mouse.up();
  await expect.poll(async () => (await node.boundingBox())?.x).toBeCloseTo(before.x + 200, 0);
  await page.reload();
  await view.getByRole("checkbox", { name: "Only linked cards" }).uncheck();
  await expect.poll(async () => (await node.boundingBox())?.x).toBeCloseTo(before.x + 200, 0);

  // Dragging the background pans the view; zooming changes the shown scale.
  const moved = await node.boundingBox();
  if (!moved) throw new Error("card node not shown");
  await page.mouse.move(moved.x + 400, moved.y + 300);
  await page.mouse.down();
  await page.mouse.move(moved.x + 300, moved.y + 250, { steps: 5 });
  await page.mouse.up();
  await expect.poll(async () => (await node.boundingBox())?.x).toBeCloseTo(moved.x - 100, 0);
  await view.getByRole("button", { name: "Zoom out" }).click();
  await expect(view.getByText("83%")).toBeVisible();

  await view.getByRole("button", { name: "Arrange automatically" }).click();
  await expect(view.getByRole("button", { name: "Arrange automatically" })).toBeDisabled();
});
