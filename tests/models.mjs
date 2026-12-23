import { defaultGemini, defaultGrader, geminiModels } from "../src/models.js";
import { chromium } from "playwright";
import assert from "node:assert/strict";
import { sample, feedback, essay } from "../src/demo.js";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const p = await browser.newPage({ viewport: { width: 1366, height: 768 } });
  p.setDefaultTimeout(4500);
  const calls = [];
  await p.route("**/api/writing", (route) => {
    const body = route.request().postDataJSON();
    calls.push(body.model);
    return route.fulfill({ json: body.essay ? feedback : sample });
  });
  const click = (name) => p.getByRole("button", { name, exact: true }).click();
  await p.goto("http://127.0.0.1:5173/", { waitUntil: "networkidle" });
  await click("Cài đặt");
  const a = p.getByRole("combobox", { name: "Phân tích đề" });
  const g = p.getByRole("combobox", { name: "Chấm bài và viết lại" });
  assert.equal(await a.inputValue(), defaultGemini);
  assert.equal(await g.inputValue(), defaultGrader);
  assert.equal(await a.locator("option").count(), geminiModels.length);
  await a.selectOption("gemini-3.5-flash-lite");
  await g.selectOption("gemini-3.1-pro-preview");
  await p.locator("dialog").screenshot({ path: "output/models.png" });
  await click("Lưu cài đặt");
  await p.reload();
  await click("Cài đặt");
  assert.equal(await a.inputValue(), "gemini-3.5-flash-lite");
  assert.equal(await g.inputValue(), "gemini-3.1-pro-preview");
  await click("Đóng");
  await click("Nhập đề riêng");
  await p.locator("dialog textarea").fill("A custom writing prompt.");
  await click("Phân tích đề");
  await p.getByText("Pursuing a degree").waitFor();
  await click("Từ vựng");
  await p
    .getByText("pursue higher education", { exact: true })
    .first()
    .waitFor();
  assert.equal(await p.locator(".phrase").count(), 12);
  await p.getByLabel("Bài viết", { exact: true }).fill(essay);
  await click("Nộp bài & Chấm điểm");
  await p.getByText("Overall Band · 6.5").waitFor();
  assert.deepEqual(calls, ["gemini-3.5-flash-lite", "gemini-3.1-pro-preview"]);
  console.log(
    "Saved and restored both model choices and confirmed request routing.",
  );
} finally {
  await browser.close();
}
