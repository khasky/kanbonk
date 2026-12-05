import { expect, test } from "./fixtures";

test("drags a board to another workspace and a workspace to the trash, each after a confirmation", async ({ page }) => {
  await page.goto("/");
  for (const name of ["Alpha", "Beta"]) {
    await page.getByRole("button", { name: "Create workspace" }).click();
    await page.keyboard.type(name);
    await page.keyboard.press("Enter");
  }
  await page.getByRole("button", { name: "Add board to Alpha" }).click();
  await page.keyboard.type("Plans");
  await page.keyboard.press("Enter");
  const sidebar = page.locator("aside.sidebar");
  const board = sidebar.getByRole("link", { name: "Plans" });
  await expect(board).toBeVisible();

  // Moving a board to another workspace asks first; cancelling keeps it where it was.
  await board.dragTo(sidebar.getByRole("link", { name: "Beta" }));
  const move = page.getByRole("alertdialog", { name: "Move board “Plans” to workspace “Beta”?" });
  await move.getByRole("button", { name: "Cancel" }).click();
  await expect(
    page.getByRole("link", { name: "Alpha" }).locator("xpath=../..").getByRole("link", { name: "Plans" }),
  ).toBeVisible();
  await board.dragTo(sidebar.getByRole("link", { name: "Beta" }));
  await move.getByRole("button", { name: "Move" }).click();
  await expect(
    sidebar.getByRole("link", { name: "Beta" }).locator("xpath=../..").getByRole("link", { name: "Plans" }),
  ).toBeVisible();

  // Dropping a workspace on Trash asks before moving it to the trash.
  await sidebar.getByRole("link", { name: "Alpha" }).dragTo(sidebar.getByRole("link", { name: "Trash" }));
  const remove = page.getByRole("alertdialog", { name: "Move to trash" });
  await remove.getByRole("button", { name: "Delete" }).click();
  await expect(sidebar.getByRole("link", { name: "Alpha" })).toHaveCount(0);

  // And a board the same way.
  await sidebar.getByRole("link", { name: "Plans" }).dragTo(sidebar.getByRole("link", { name: "Trash" }));
  await page.getByRole("alertdialog", { name: "Move to trash" }).getByRole("button", { name: "Delete" }).click();
  await expect(sidebar.getByRole("link", { name: "Plans" })).toHaveCount(0);
});
