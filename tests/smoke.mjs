import { chromium } from "playwright";
import assert from "node:assert/strict";
import { sample, feedback, essay } from "../src/demo.js";
import { bank } from "../src/bank.js";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const p = await browser.newPage();
  await p.addInitScript(() => {
    if (!localStorage.getItem("ww.manual"))
      localStorage.setItem("ww.manual", "true");
  });
  p.setDefaultTimeout(4000);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  const click = (name) => p.getByRole("button", { name, exact: true }).click();
  const see = (text) => p.getByText(text, { exact: true }).first().waitFor();
  const field = p.getByRole("textbox", { name: "Bài viết" });
  await p.goto("http://127.0.0.1:5173", { waitUntil: "networkidle" });
  for (const [width, height] of [
    [1366, 768],
    [768, 1024],
    [390, 844],
  ]) {
    await p.setViewportSize({ width, height });
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    const [l, r] = await p
      .locator("article")
      .evaluateAll((nodes) =>
        nodes.map((n) => n.getBoundingClientRect().toJSON()),
      );
    if (width >= 768) assert(l.right < r.x && l.y === r.y);
    await p.screenshot({ path: "output/" + width + ".jpg", fullPage: true });
  }
  await p.setViewportSize({ width: 1366, height: 768 });
  const handle = p.getByRole("separator");
  await handle.press("ArrowRight");
  assert.equal(await handle.getAttribute("aria-valuenow"), "45");
  await click("Bắt đầu");
  await see("39:59");
  await click("Tạm dừng");
  await p.getByTitle("Đặt lại 40 phút").click();
  await see("40:00");
  await field.fill("My first draft");
  await see("3");
  await click("Kho đề");
  assert.equal(await p.locator(".entry").count(), 30);
  await p.getByLabel("Tất cả môn").selectOption("ENW493c");
  assert.equal(await p.locator(".entry").count(), 12);
  await p.getByLabel("Tất cả năm").selectOption("2026");
  assert.equal(await p.locator(".entry").count(), 7);
  for (const [code, total] of [
    ["FA26", 3],
    ["SU26", 2],
    ["SP26", 2],
  ]) {
    assert.equal(
      await p.locator(".entry").filter({ hasText: code }).count(),
      total,
    );
  }
  await p.locator(".entry").nth(1).click();
  assert.equal(await field.inputValue(), "");
  await click("Lịch sử");
  await p.locator(".entry").first().click();
  await p.reload();
  assert.equal(await field.inputValue(), "My first draft");
  await click("Dùng thử");
  await click("Dùng thử với dữ liệu mẫu");
  await click("Ý tưởng");
  await see("Pursuing a degree");
  await click("Dàn bài");
  await see("Body Paragraph 2");
  await click("Nộp bài & Chấm điểm");
  await see("Overall Band · 6.5");
  await click("Sửa lỗi");
  await see("✓ earn a high salary");
  await click("So sánh bài viết");
  await see("Bản nâng cấp · mục tiêu 7.5+");
  await click("Đóng");
  await click("Thoát mẫu");
  assert.equal(await field.inputValue(), "My first draft");
  for (const provider of ["Gemini", "OpenAI"]) {
    await click("Cài đặt");
    if (await p.getByText("Nhập khóa khác").count())
      await click("Nhập khóa khác");
    await p.getByLabel("Nhà cung cấp").selectOption(provider);
    await p.locator("input[type=password]").first().fill("test-key-only");
    await p.locator("input[type=password]").last().fill("test-password");
    await click("Lưu cài đặt");
    await click("Luyện viết");
    assert(
      !(await p.evaluate(() =>
        JSON.stringify(localStorage).includes("test-key-only"),
      )),
    );
    await p.reload();
    await click("Cài đặt");
    await p.locator("input[type=password]").fill("test-password");
    await click("Mở khóa");
    const google = provider === "Gemini";
    const endpoint = google
      ? "https://generativelanguage.googleapis.com/**"
      : "https://api.openai.com/**";
    let calls = 0;
    await p.route(endpoint, async (route) => {
      const body = route.request().postDataJSON();
      const user = JSON.parse(
        google ? body.contents[0].parts[0].text : body.messages[1].content,
      );
      assert.equal(user.prompt, provider + " " + bank[0].prompt);
      const text = JSON.stringify(user.essay ? feedback : sample);
      calls++;
      await route.fulfill({
        json: google
          ? { candidates: [{ content: { parts: [{ text }] } }] }
          : { choices: [{ message: { content: text } }] },
      });
    });
    await click("Nhập đề riêng");
    await p.locator("dialog textarea").fill(provider + " " + bank[0].prompt);
    await p.locator("dialog").getByText("Phân tích đề").click();
    await see("Pursuing a degree");
    await field.fill(essay);
    await click("Nộp bài & Chấm điểm");
    await see("Overall Band · 6.5");
    await click("Đóng");
    assert.equal(calls, 2);
    await p.unroute(endpoint);
  }
  assert.deepEqual(errors, []);
  console.log(
    "Passed responsive layout, controls, storage, demo, vault and mocked AI providers.",
  );
} finally {
  await browser.close();
}
