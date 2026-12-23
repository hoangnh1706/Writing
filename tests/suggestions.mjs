import { bank } from "../src/bank.js";
import { studySuggestions } from "../src/studySuggestions.js";
import { topicWords } from "../src/topicWords.js";
import { chromium } from "playwright";
import assert from "node:assert/strict";
for (const q of bank.filter((x) => x.course === "ENW493c")) {
  const { vocabulary, directions } = studySuggestions(q.id, topicWords(q.id));
  assert(vocabulary.length >= 10 && vocabulary.length <= 20);
  assert.equal(
    new Set(vocabulary.map((x) => x.phrase)).size,
    vocabulary.length,
  );
  for (const x of vocabulary)
    assert(x.example.toLowerCase().includes(x.phrase.toLowerCase()), x.phrase);
  assert.equal(
    new Set(directions.flatMap((d) => d.ideas.map((x) => x.point))).size,
    8,
  );
}
const b = await chromium.launch({ channel: "chrome" });
try {
  const p = await b.newPage({ viewport: { width: 1366, height: 800 } });
  p.setDefaultTimeout(3500);
  const click = (name) => p.getByRole("button", { name, exact: true }).click();
  await p.goto("http://127.0.0.1:5173/", { waitUntil: "networkidle" });
  await click("Ý tưởng");
  const cards = p.locator(".pick");
  assert.equal(await cards.count(), 8);
  await p.locator(".pickmark").first().click();
  await click("Đã chọn (1)");
  assert.equal(await cards.count(), 1);
  await click("Từ vựng");
  assert.equal(await cards.count(), 12);
  await p.locator(".pickmark").nth(1).click();
  await p.locator(".pickmark").nth(4).click();
  await p.screenshot({ path: "output/picks.png" });
  await click("Đã chọn (2)");
  assert.equal(await cards.count(), 2);
  await p.reload();
  await click("Ý tưởng");
  await click("Đã chọn (1)");
  await click("Từ vựng");
  await click("Đã chọn (2)");
  await click("Đổi đề");
  await p.locator(".entry").first().click();
  await click("Ý tưởng");
  assert.equal(await cards.count(), 8);
  assert(await p.getByRole("button", { name: "Đã chọn (0)" }).isDisabled());
  await click("Từ vựng");
  assert.equal(await cards.count(), 11);
  console.log(
    "All 12 topic lists, highlighting, selection, persistence and isolation passed",
  );
} finally {
  await b.close();
}
