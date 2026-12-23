import { chromium } from "playwright";
import assert from "node:assert/strict";
const b = await chromium.launch({ channel: "chrome" });
try {
  const p = await b.newPage({ viewport: { width: 1366, height: 768 } });
  await p.addInitScript(() => {
    if (!localStorage.getItem("ww.manual"))
      localStorage.setItem("ww.manual", "true");
  });
  p.setDefaultTimeout(3500);
  p.on("pageerror", console.error);
  const click = (name) => p.getByRole("button", { name, exact: true }).click();
  const field = p.getByLabel("Bài viết", { exact: true });
  await p.goto("http://127.0.0.1:5173", { waitUntil: "networkidle" });
  await click("Từ vựng");
  assert.equal(await p.locator(".phrase").count(), 12);
  await click("Đề gốc");
  await field.fill("Original draft");
  for (const i of [0, 1, 2, 3, 22, 23, 24, 25, 26, 27, 28, 29]) {
    await click("Thi thử");
    await p.locator("select").selectOption(String(i));
    await click("Bắt đầu thi");
    const min = [0, 1, 27, 28, 29].includes(i) ? 450 : 350;
    await p.getByText("60:00").waitFor();
    if (!i) await p.screenshot({ path: "output/exam.png" });
    assert.equal(await p.getByText("Phân tích đề").count(), 0);
    assert.equal(await p.getByText("Từ vựng").count(), 0);
    assert.equal(await p.locator(".reading-tabs, .model-reading").count(), 0);
    for (const [n, msg] of [
      [min - 1, "Còn thiếu 1 từ"],
      [min, "Đạt yêu cầu"],
      [min + 50, "Đạt yêu cầu"],
      [min + 51, "Vượt 1 từ"],
    ]) {
      await field.fill("word ".repeat(n));
      await p.getByText(msg, { exact: true }).waitFor();
    }
    if (i === 0) {
      await p.reload();
      assert.equal(await field.inputValue(), "word ".repeat(501));
      await p.clock.install();
      await p.clock.fastForward(3601000);
      await p.getByText(/Hết giờ · Đã tự nộp/).waitFor();
    } else {
      await click("Nộp bài");
      await click("Xác nhận nộp bài");
    }
    await click("Đóng");
    assert.equal(await field.inputValue(), "Original draft");
  }
  await click("Lịch sử");
  assert.equal(await p.locator(".entry").count(), 13);
  await p.locator(".entry").first().click();
  await p.getByText("Kết nối AI để chấm bài").waitFor();
  console.log("ENW493c tests passed");
} finally {
  await b.close();
}
