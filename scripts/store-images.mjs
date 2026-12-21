// Draws the images of both store listings into assets/store/ from the built extensions and a demo board, and the
// icon of Kanbonk Trello Import into extensions/trello-import/icons/:
//   pnpm build:extension && node scripts/store-images.mjs
// Kanbonk is captured as the installed extension. The Trello Import panel runs its own code on a blank page at a
// trello.com address with canned replies: nothing is requested from Trello and its interface is not shown.
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { chromium } from "@playwright/test";

const extensionUrl = "chrome-extension://mocdkcnklkbfedhhpcbhljmiemaohemh/index.html";
const now = new Date("2026-03-10T10:00:00Z");
const day = (offset) => new Date(now.getTime() + offset * 86_400_000).toISOString();
const temp = mkdtempSync(join(tmpdir(), "kanbonk-store-"));

// The demo board in the shape of a Trello export.
const labels = { Design: "purple", Content: "blue", Dev: "green", Bug: "red", Launch: "orange" };
const lists = ["Ideas", "To do", "In progress", "Review", "Done"];
const cards = [
  ["Ideas", "Dark theme for the docs", ["Design"]],
  ["Ideas", "Guest posts from two customers", ["Content"]],
  ["Ideas", "Compare hosting costs", []],
  ["Ideas", "Printable one-pager", ["Design", "Content"]],
  ["To do", "Write the pricing page", ["Content"], 4],
  ["To do", "Cookie-free contact form", ["Dev"], 5],
  ["To do", "Launch announcement", ["Launch", "Content"], 8, { cover: "yellow" }],
  ["In progress", "Build the new homepage", ["Dev"], 2, { start: -2 }],
  ["In progress", "Illustrations for features", ["Design"], 1, { start: -1 }],
  ["Review", "Navigation on small screens", ["Dev", "Bug"], 0],
  ["Review", "Proofread the About page", ["Content"], 0],
  ["Done", "Homepage wireframes", ["Design"], -5, { cover: "green" }],
  ["Done", "Pick the typeface", ["Design"], -7],
  ["Done", "Move the domain", ["Dev"], -6],
];
/** [first, then]: drawn on the graph. */
const blocks = [
  ["Homepage wireframes", "Build the new homepage"],
  ["Pick the typeface", "Build the new homepage"],
  ["Homepage wireframes", "Navigation on small screens"],
  ["Build the new homepage", "Write the pricing page"],
  ["Build the new homepage", "Cookie-free contact form"],
  ["Write the pricing page", "Launch announcement"],
  ["Cookie-free contact form", "Launch announcement"],
  ["Navigation on small screens", "Launch announcement"],
];
// A Trello ID starts with its creation time, which the calendar draws a card without a start date from.
const hex = (kind, index, created = -14) =>
  `${Math.floor(Date.parse(day(created)) / 1000).toString(16)}${kind}${String(index).padStart(15, "0")}`;
const cardId = (name) => {
  const index = cards.findIndex((card) => card[1] === name);
  return hex("c", index, cards[index][3] === undefined ? index - 9 : -9);
};
const homepage = cardId("Build the new homepage");
const board = {
  id: hex("b", 1),
  name: "Website relaunch",
  desc: "",
  prefs: { backgroundColor: "#2a2850" },
  lists: lists.map((name, index) => ({ id: hex("a", index), name, pos: index + 1, closed: false })),
  labels: Object.entries(labels).map(([name, color], index) => ({ id: hex("e", index), name, color })),
  cards: cards.map(([list, name, cardLabels, due, extra = {}], index) => ({
    id: cardId(name),
    idList: hex("a", lists.indexOf(list)),
    name,
    desc:
      name === "Build the new homepage"
        ? "One page that says what we do **in the first screen**.\n\n- Hero with a short demo\n- Three customer stories\n- Pricing teaser with a link to the full page"
        : "",
    pos: index + 1,
    idLabels: cardLabels.map((label) => hex("e", Object.keys(labels).indexOf(label))),
    ...(due === undefined ? {} : { due: day(due), dueComplete: list === "Done" }),
    ...(due === undefined ? {} : { start: day(extra.start ?? due - 1) }),
    ...(extra.cover ? { cover: { color: extra.cover, size: "full" } } : {}),
    attachments: [],
  })),
  checklists: [
    {
      id: hex("d", 1),
      idCard: homepage,
      name: "Sections",
      checkItems: ["Hero", "Customer stories", "Pricing teaser", "Footer"].map((name, index) => ({
        id: hex("d", 10 + index),
        name,
        state: index < 2 ? "complete" : "incomplete",
        pos: index + 1,
      })),
    },
  ],
  actions: [
    {
      id: hex("f", 1),
      type: "commentCard",
      date: day(-1),
      data: { card: { id: homepage }, text: "The hero copy is final, the video is coming on Thursday." },
      memberCreator: { fullName: "Maya Chen" },
    },
  ],
};
const boardFile = join(temp, "website-relaunch.json");
writeFileSync(boardFile, JSON.stringify(board));

/** The app on the demo board; resolves to data URLs by name. */
async function captureApp() {
  const extension = resolve("dist/extension/chromium");
  const context = await chromium.launchPersistentContext(join(temp, "profile"), {
    channel: "chromium",
    headless: true,
    viewport: { width: 1400, height: 790 },
    deviceScaleFactor: 2,
    locale: "en-US",
    timezoneId: "UTC",
    args: [`--disable-extensions-except=${extension}`, `--load-extension=${extension}`],
  });
  const shots = {};
  try {
    const page = await context.newPage();
    page.setDefaultTimeout(10_000);
    await page.clock.setFixedTime(now);
    const shot = async (name) => {
      await page.mouse.move(0, 0);
      await page.waitForTimeout(300);
      shots[name] =
        `data:image/png;base64,${(await page.screenshot({ animations: "disabled", caret: "hide" })).toString("base64")}`;
    };
    await page.goto(extensionUrl);
    await page.getByLabel("App menu").click();
    await page.getByRole("button", { name: "Import from Trello" }).click();
    const dialog = page.getByRole("dialog", { name: "Import from Trello" });
    await dialog.locator("input[type=file]").setInputFiles(boardFile);
    await dialog.getByRole("button", { name: "Import", exact: true }).click();
    await dialog.waitFor({ state: "hidden" });
    await page.getByRole("button", { name: "Dismiss message" }).click();

    await page.getByRole("button", { name: "Collapse sidebar" }).click();
    // Wide enough to show every list: a drag must not scroll the board.
    await page.setViewportSize({ width: 2400, height: 790 });
    await page.getByRole("button", { name: "New zone" }).click();
    await page.keyboard.type("This sprint");
    await page.getByRole("button", { name: "Add zone" }).click();
    const zone = page.getByRole("region", { name: "Zone This sprint" });
    for (const name of ["To do", "In progress", "Review"]) {
      const column = page.locator(".list-column").filter({ has: page.getByLabel(`List title ${name}`) });
      const empty = zone.getByText("Drag lists here");
      const target = (await empty.count()) ? empty : zone.locator(".list-column").last();
      await column.locator(".list-drag-handle").dragTo(target);
      await page.waitForTimeout(200);
    }
    await page
      .locator(".list-column")
      .filter({ has: page.getByLabel("List title Done") })
      .locator(".list-drag-handle")
      .dragTo(page.getByRole("button", { name: "New zone" }));
    await page.setViewportSize({ width: 1400, height: 790 });
    await shot("board");
    await page
      .getByRole("link", { name: /Build the new homepage/ })
      .first()
      .click();
    await page.getByRole("dialog", { name: "Build the new homepage" }).waitFor();
    await shot("card");
    await page.keyboard.press("Escape");
    await page.getByRole("tab", { name: "Calendar" }).click();
    await shot("calendar");
    await page.getByRole("tab", { name: "Graph" }).click();
    await page.getByLabel("Only linked cards").uncheck();
    for (const [first, then] of blocks) {
      await page.getByRole("button", { name: "Fit to screen" }).click();
      const from = await page
        .locator(`[data-node]:has(button[aria-label^="${first},"]) > span[aria-hidden]`)
        .boundingBox();
      const to = await page.getByRole("button", { name: new RegExp(`^${then},`) }).boundingBox();
      await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2);
      await page.mouse.down();
      await page.mouse.move(to.x + to.width / 2, to.y + to.height / 2, { steps: 8 });
      await page.mouse.up();
    }
    await page.getByLabel("Only linked cards").check();
    const arrange = page.getByRole("button", { name: "Arrange automatically" });
    if (await arrange.isEnabled()) await arrange.click();
    await page.getByRole("button", { name: "Fit to screen" }).click();
    await shot("graph");
    await page.getByRole("tab", { name: "Table" }).click();
    await shot("table");
  } finally {
    await context.close();
  }
  return shots;
}

/** The Trello Import panel before, during and after an export. */
async function capturePanel(browser) {
  const page = await browser.newPage({ viewport: { width: 400, height: 400 }, deviceScaleFactor: 3, locale: "en-US" });
  const files = ["hero-draft.mp4", "wireframes.pdf", "illustrations.zip", "logo-pack.zip"].map((name, index) => ({
    id: hex("9", index),
    name,
    bytes: [48_300_000, 6_200_000, 31_500_000, 12_400_000][index],
    url: `https://trello.com/1/cards/${homepage}/attachments/${hex("9", index)}/download/${name}`,
  }));
  const exported = {
    ...board,
    cards: board.cards.map((card) => (card.id === homepage ? { ...card, attachments: files } : card)),
  };
  await page.route("https://trello.com/**", (route) => {
    const { pathname } = new URL(route.request().url());
    if (pathname.endsWith(".json")) return route.fulfill({ json: exported });
    if (pathname.endsWith("/actions")) return route.fulfill({ json: board.actions });
    if (pathname.endsWith("/cards"))
      return route.fulfill({ json: board.cards.map(({ id }) => ({ id, stickers: [] })) });
    if (pathname.startsWith("/1/")) return route.fulfill({ json: {} });
    return route.fulfill({ contentType: "text/html", body: `<title>${board.name} | Trello</title>` });
  });
  await page.goto("https://trello.com/b/demo/website-relaunch");
  await page.evaluate(
    ({ files }) => {
      globalThis.showSaveFilePicker = undefined;
      // The attachments arrive as sized streams of zeros; the third one stops halfway until released.
      const realFetch = globalThis.fetch;
      const released = new Promise((resolve) => {
        globalThis.releaseDemo = resolve;
      });
      globalThis.fetch = (url, options) => {
        const index = files.findIndex((file) => file.url === String(url));
        if (index < 0) return realFetch(url, options);
        const half = new Uint8Array(files[index].bytes / 2);
        const body = new ReadableStream({
          async start(stream) {
            stream.enqueue(half);
            if (index === 2) await released;
            stream.enqueue(half);
            stream.close();
          },
        });
        return Promise.resolve(new Response(body, { headers: { "content-type": "application/octet-stream" } }));
      };
    },
    { files },
  );
  await page.addScriptTag({ path: "dist/trello-import/chromium/exporter.js" });
  await page.addScriptTag({ path: "dist/trello-import/chromium/panel.js" });
  const panel = page.locator(".panel");
  const shots = {};
  const shot = async (name) => {
    shots[name] = `data:image/png;base64,${(await panel.screenshot({ omitBackground: true })).toString("base64")}`;
  };
  await shot("idle");
  await page.getByRole("button", { name: "Export board" }).click();
  await panel.getByText("illustrations.zip").waitFor();
  await page.waitForTimeout(200);
  await shot("progress");
  await page.evaluate(() => globalThis.releaseDemo());
  await panel.getByText(/^Done/).waitFor();
  await shot("done");
  await page.close();
  return shots;
}

const icon = `data:image/png;base64,${readFileSync("src-tauri/icons/icon.png").toString("base64")}`;
// Kanbonk Trello Import: a T of two cards, drawn like the K of Kanbonk, on blue.
const trelloIcon = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <rect width="512" height="512" fill="#0c66e4"/>
  <rect x="210" y="124" width="92" height="300" rx="30" fill="#c8f07a"/>
  <rect x="100" y="96" width="312" height="92" rx="30" fill="#fff0d5"/>
</svg>`)}`;
const style = `
  * { box-sizing: border-box; margin: 0; }
  body { width: 100vw; height: 100vh; overflow: hidden; color: #1a1a35; font-family: "Segoe UI", system-ui, sans-serif;
    background: linear-gradient(135deg, #fffaf1 0%, #ffefd6 55%, #ffd3e3 100%); }
  .brand { display: flex; align-items: center; font-weight: 800; }
  .brand img { border-radius: 22%; }
  h1 { font-weight: 900; letter-spacing: -0.02em; line-height: 1.1; text-wrap: balance; }
  mark { color: inherit; background: linear-gradient(transparent 58%, #c8f07a 58%); }
  .shot { display: block; border-radius: 12px; box-shadow: 0 18px 50px rgba(26, 26, 53, .28); }`;
const brand = (name, size, image = name === "Kanbonk" ? icon : trelloIcon) =>
  `<div class="brand" style="font-size:${size}px;gap:${size * 0.5}px"><img src="${image}" width="${size * 1.7}" height="${size * 1.7}" alt="">${name}</div>`;

/** Headline above a wide view of the app. */
const wide = (title, text, image) => `
  <div style="padding:34px 70px 0">
    <h1 style="font-size:44px">${title}</h1>
    <p style="font-size:21px;margin:8px 0 24px;color:#45425f">${text}</p>
    <img class="shot" src="${image}" width="1140">
  </div>`;

/** Headline on the left, the panel on the right. */
const beside = (name, title, text, image, width) => `
  <div style="display:flex;align-items:center;gap:70px;height:100%;padding:0 90px">
    <div style="flex:1">${brand(name, 28)}<h1 style="font-size:56px;margin:30px 0 18px">${title}</h1>
    <p style="font-size:24px;line-height:1.45;color:#45425f">${text}</p></div>
    <img class="shot" src="${image}" width="${width}">
  </div>`;

const small = (name, title) => `
  <div style="display:flex;flex-direction:column;justify-content:center;gap:20px;height:100%;padding:0 34px">
    ${brand(name, 22)}<h1 style="font-size:31px">${title}</h1>
  </div>`;

const marquee = (name, title, text, image, width, crop) => `
  <div style="padding:0 0 0 90px;height:100%;display:flex;align-items:center;gap:70px">
    <div style="width:520px;flex:none">${brand(name, 30)}<h1 style="font-size:60px;margin:28px 0 16px">${title}</h1>
    <p style="font-size:25px;color:#45425f">${text}</p></div>
    <img class="shot" src="${image}" width="${width}" style="flex:none${crop ? ";align-self:flex-start;margin-top:70px" : ""}">
  </div>`;

try {
  const browser = await chromium.launch({ channel: "chromium" });
  const [app, panel] = await Promise.all([captureApp(), capturePanel(browser)]);
  const helper = "Kanbonk Trello Import";
  const images = {
    "kanbonk/screenshot-1-board": [
      1280,
      800,
      wide(
        "Kanban boards that <mark>stay with you</mark>",
        "Lists, cards and zones, stored in your browser. No account, no cloud.",
        app.board,
      ),
    ],
    "kanbonk/screenshot-2-card": [
      1280,
      800,
      wide(
        "Everything about a task <mark>on its card</mark>",
        "Markdown, checklists, dates, labels, comments, attachments and links.",
        app.card,
      ),
    ],
    "kanbonk/screenshot-3-calendar": [
      1280,
      800,
      wide(
        "See the month <mark>at a glance</mark>",
        "Cards with dates stretch across week, month and year views.",
        app.calendar,
      ),
    ],
    "kanbonk/screenshot-4-graph": [
      1280,
      800,
      wide("Know <mark>what blocks what</mark>", "Link cards and follow the dependencies on a graph.", app.graph),
    ],
    "kanbonk/screenshot-5-table": [
      1280,
      800,
      wide("The whole board <mark>as a table</mark>", "Sort and edit every card in one place.", app.table),
    ],
    "kanbonk/promo-small": [440, 280, small("Kanbonk", "Kanban boards that <mark>stay with you</mark>")],
    "kanbonk/promo-marquee": [
      1400,
      560,
      marquee(
        "Kanbonk",
        "Kanban boards that <mark>stay with you</mark>",
        "No account. No cloud. Free and open source.",
        app.board,
        1000,
        true,
      ),
    ],
    "trello-import/screenshot-1-panel": [
      1280,
      800,
      beside(
        helper,
        "Take a Trello board <mark>with you</mark>",
        "Open the board in Trello and press Export board.",
        panel.idle,
        480,
      ),
    ],
    "trello-import/screenshot-2-progress": [
      1280,
      800,
      beside(
        helper,
        "Every file <mark>comes along</mark>",
        "Cards, the full comment history and all attachments, in one ZIP archive.",
        panel.progress,
        480,
      ),
    ],
    "trello-import/screenshot-3-done": [
      1280,
      800,
      beside(
        helper,
        "Then open it <mark>in Kanbonk</mark>",
        "The archive goes straight from Trello to your computer.",
        panel.done,
        480,
      ),
    ],
    "trello-import/screenshot-4-imported": [
      1280,
      800,
      wide(
        "The same board, <mark>now in Kanbonk</mark>",
        "Lists, labels, dates, checklists, comments and files. Zones are up to you.",
        app.board,
      ),
    ],
    "trello-import/promo-small": [440, 280, small(helper, "Your Trello board in <mark>one archive</mark>")],
    "trello-import/promo-marquee": [
      1400,
      560,
      marquee(
        helper,
        "Your Trello board in <mark>one archive</mark>",
        "Cards, comments and every attachment.",
        panel.progress,
        560,
        false,
      ),
    ],
    // Edge Add-ons asks for a 300x300 logo, AMO and Opera for a 64x64 icon.
    "kanbonk/logo": [300, 300, `<img src="${icon}" width="300">`],
    "kanbonk/icon": [64, 64, `<img src="${icon}" width="64">`],
  };
  const page = await browser.newPage();
  for (const folder of ["kanbonk", "trello-import"]) mkdirSync(`assets/store/${folder}`, { recursive: true });
  for (const [name, [width, height, html]] of Object.entries(images)) {
    await page.setViewportSize({ width, height });
    await page.setContent(`<style>${style}</style>${html}`);
    const path = `assets/store/${name}-${width === height ? width : `${width}x${height}`}.png`;
    // No alpha channel: the Chrome Web Store takes 24-bit PNG.
    await page.screenshot({ path });
    console.log(path);
  }
  // The icon of Kanbonk Trello Import, in its package and for the stores.
  mkdirSync("extensions/trello-import/icons", { recursive: true });
  for (const [size, path] of [
    [32, "extensions/trello-import/icons/32.png"],
    [128, "extensions/trello-import/icons/128.png"],
    [64, "assets/store/trello-import/icon-64.png"],
    [300, "assets/store/trello-import/logo-300.png"],
  ]) {
    await page.setViewportSize({ width: size, height: size });
    await page.setContent(`<style>${style}</style><img src="${trelloIcon}" width="${size}" style="display:block">`);
    await page.screenshot({ path });
    console.log(path);
  }
  await browser.close();
  copyFileSync("extensions/trello-import/icons/128.png", "assets/store/trello-import/icon-128.png");
  copyFileSync("src-tauri/icons/128x128.png", "assets/store/kanbonk/icon-128.png");
} finally {
  rmSync(temp, { recursive: true, force: true });
}
