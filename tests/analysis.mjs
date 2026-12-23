import { chromium } from "playwright";
import assert from "node:assert/strict";
import { sample } from "../src/demo.js";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const p = await browser.newPage();
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.setDefaultTimeout(5000);
  await p.clock.install();
  await p.route("**/src/main.jsx*", async (route) => {
    const r = await route.fetch();
    const body = (await r.text()).replaceAll("__LOCAL_GEMINI__", "true");
    await route.fulfill({ response: r, body });
  });
  const pending = [];
  await p.route("**/api/writing", (route) => {
    pending.push(route);
  });
  await p.goto("http://127.0.0.1:5173", { waitUntil: "networkidle" });
  const click = (name) => p.getByRole("button", { name, exact: true }).click();
  const write = p.getByLabel("Bài viết", { exact: true });
  async function start(name = "Phân tích đề") {
    const wait = p.waitForRequest("**/api/writing");
    await click(name);
    await wait;
    await p.getByText("Hủy", { exact: true }).waitFor();
  }
  await click("Từ vựng");
  assert.equal(await p.locator(".phrase").count(), 12);
  await click("Nhập đề riêng");
  await p.locator("dialog textarea").fill("Custom writing prompt");
  await click("Vào viết");
  await start();
  await write.fill("My first sentence.");
  await click("Hủy");
  await start();
  await p.clock.fastForward(46000);
  await p.getByText(/AI chưa trả lời sau 45/).waitFor();
  await start("Thử lại");
  await write.fill("My latest draft while waiting.");
  await pending[2].fulfill({ json: sample });
  await p.getByText("Pursuing a degree").waitFor();
  await click("Từ vựng");
  assert.equal(await p.locator(".phrase").count(), 12);
  assert.equal(await write.inputValue(), "My latest draft while waiting.");
  await p.reload();
  assert.equal(await write.inputValue(), "My latest draft while waiting.");
  await click("Kho đề");
  await p.locator(".entry").first().click();
  await click("Nhập đề riêng");
  await p.locator("dialog textarea").fill("Another writing prompt");
  await click("Vào viết");
  await start();
  await click("Đổi đề");
  await p.locator(".entry").nth(1).click();
  await pending[3].fulfill({ json: sample }).catch(() => {});
  await p.getByRole("button", { name: "Dàn bài", exact: true }).waitFor();
  assert.equal(await p.getByText("Pursuing a degree").count(), 0);
  assert.deepEqual(errors, []);
  console.log(
    "Cancel, timeout, retry, draft persistence, switching prompts passed.",
  );
} finally {
  await browser.close();
}
