import { chromium } from "playwright";

const browser = await chromium.launch({ args: ["--no-sandbox", "--disable-dev-shm-usage"] });
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  deviceScaleFactor: 1,
});
await page.goto("file:///workspace/.grok/og-card.html", { waitUntil: "load" });
await page.evaluate(async () => {
  await document.fonts.ready;
});
const metrics = await page.evaluate(() => {
  const words = [...document.querySelectorAll(".word")].map((el) => {
    const r = el.getBoundingClientRect();
    return { text: el.textContent, x: r.x, y: r.y, w: r.width, h: r.height, right: r.right, bottom: r.bottom };
  });
  const lock = document.querySelector(".lockup").getBoundingClientRect();
  return { words, lock: { x: lock.x, y: lock.y, w: lock.width, h: lock.height, bottom: lock.bottom } };
});
console.log(JSON.stringify(metrics, null, 2));
await page.screenshot({ path: "/workspace/.grok/og-raw.png", type: "png" });
await browser.close();
