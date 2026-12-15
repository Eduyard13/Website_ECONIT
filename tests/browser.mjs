import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
const root = process.argv[2] || "http://127.0.0.1:4321/Website_ECONIT/";
const dir = process.env.SHOTS || ".preview";
mkdirSync(dir, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
});
try {
  const context = await browser.newContext({
    permissions: ["clipboard-read", "clipboard-write"],
    ignoreHTTPSErrors: process.env.PROXY_TLS === "1",
  });
  const page = await context.newPage();
  page.setDefaultTimeout(12000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  for (const path of [
    "",
    "technology/",
    "applications/",
    "documents/",
    "contacts/",
    "company/",
    "privacy/",
    "fkko/",
  ]) {
    const res = await page.goto(root + path, { timeout: 60000 });
    assert.equal(res.status(), 200, path);
    if (path === "fkko/") await page.waitForSelector("code");
    await page.evaluate(async () => {
      for (const i of document.images) i.loading = "eager";
      await Promise.all([...document.images].map((i) => i.decode()));
      await document.fonts.ready;
    });
    for (const width of [1920, 1586, 1440, 1280, 1024, 768, 390, 360, 320]) {
      await page.setViewportSize({ width, height: width < 500 ? 844 : 992 });
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        path + width,
      );
      if ((width === 1586 || width === 390) && (!path || path === "fkko/"))
        await page.screenshot({
          path: dir + "/" + (path ? "catalog" : "home") + width + ".png",
        });
    }
    console.log("OK", path || "home");
  }
  await page.reload();
  await page.waitForSelector("code");
  await page.click(".menu summary");
  await page.keyboard.press("Escape");
  assert.equal(await page.locator(".menu").getAttribute("open"), null);
  await page.click("header .logo");
  await page.fill("#quick", "811 100 01 495");
  await page.press("#quick", "Enter");
  await page.waitForSelector("code");
  assert.equal(await page.textContent("code"), "81110001495");
  await page.click("#results button");
  assert.equal(
    await page.evaluate(() => navigator.clipboard.readText()),
    "81110001495",
  );
  await page.click("input[type=checkbox]");
  await page.click("button[type=reset]");
  await page.click("#pages button:nth-child(2)");
  await page.locator("input[type=checkbox]").first().check();
  assert.match(await page.textContent("#amount"), /2/);
  await page.click("[data-contact]");
  assert((await page.inputValue("#wastes")).includes("81110001495"));
  await page.fill("input[required]", "test@example.org");
  assert(await page.locator("#request").evaluate((f) => f.checkValidity()));
  await page.setInputFiles("#file", {
    name: "list.csv",
    mimeType: "text/csv",
    buffer: Buffer.from("test-row"),
  });
  await page.click("#copyRequest");
  assert.match(
    await page.evaluate(() => navigator.clipboard.readText()),
    /test-row/,
  );
  await page.keyboard.press("Escape");
  await page.fill("[name=q]", "99999999999");
  assert(await page.isVisible("#empty"));
  await page.goBack();
  assert.equal(await page.locator("code").count(), 20);
  await page.fill("[name=q]", "корчевания пней");
  assert.equal(await page.textContent("code"), "15211002215");
  await page.fill("[name=prefix]", "81");
  assert(await page.isVisible("#empty"));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(root);
  assert.equal(
    await page
      .locator(".model img")
      .first()
      .evaluate((i) => getComputedStyle(i).animationName),
    "none",
  );
  await page.locator(".materials summary").nth(1).press("Enter");
  assert(await page.locator(".sample img").nth(1).isVisible());
  assert.deepEqual(errors, []);
  const missing = await page.goto(root + "unknown/nested/");
  assert.equal(missing.status(), 404);
  assert.equal(
    await page.locator("header .logo").evaluate((a) => a.href),
    root,
  );
  console.log("Browser checks passed");
} finally {
  await browser.close();
}
