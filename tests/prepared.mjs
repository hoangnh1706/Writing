import { count } from "../src/wordCount.js";
import { chromium } from "playwright";
import { catalog } from "../src/bank.js";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const all = JSON.parse(
  readFileSync(new URL("../src/analyses.json", import.meta.url)),
);
assert.equal(all.length, new Set(catalog.map((q) => q.prompt)).size);
const b = await chromium.launch({ channel: "chrome" });
try {
  const p = await b.newPage();
  p.setDefaultTimeout(5000);
  const errors = [],
    calls = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("request", (r) => {
    if (r.method() === "POST") calls.push(r.url());
  });
  await p.goto(process.argv[2] || "http://127.0.0.1:5173/");
  const click = (name) => p.getByRole("button", { name, exact: true }).click();
  for (const [i, q] of catalog.entries()) {
    const a = all.find((a) => a.prompt === q.prompt);
    assert.ok(a.signal && a.directions.length === 2);
    const ideas = a.directions.flatMap((d) => d.ideas);
    assert.ok(
      ideas.length >= 8 &&
        ideas.length <= 10 &&
        ideas.every((x) => x.point && x.vocab),
    );
    assert.equal(new Set(ideas.map((x) => x.point)).size, ideas.length);
    assert.ok(
      a.vocabulary.length >= 10 &&
        a.vocabulary.length <= 20 &&
        a.vocabulary.every(
          (v) =>
            v.meaning &&
            v.example.toLowerCase().includes(v.phrase.toLowerCase()),
        ),
    );
    assert.ok(
      a.outline.length >= 4 && a.outline.every((x) => x.starter && x.guide),
    );
    if ([19, 21].includes(q.id)) assert.equal(a.outline.length, 5);
    await click("Kho đề");
    await p.locator(".entry").nth(i).click();
    assert.equal(await p.locator(".saved-analysis p").textContent(), q.prompt);
    assert.equal(await p.locator(".pick").count(), ideas.length);
    const [min, max = min] = q.target.split("–").map(Number);
    const n = count(a.modelEssay);
    assert.ok(n >= min && n <= max, q.id + " " + n);
    assert.equal(a.wordTarget, q.target);
    assert.ok(a.readingVi.length > 90 && /[ạ-ỹ]/.test(a.readingVi));
    await click("Phân tích");
    await p.getByText(a.readingVi, { exact: true }).waitFor();
    await click("Bài mẫu");
    const paras = await p.locator(".model-text p").allTextContents();
    assert.ok(paras.length >= 4);
    assert.equal(paras.join("\n\n"), a.modelEssay);
    assert.equal(
      await p.locator(".model-reading small").textContent(),
      n + " từ · Đề yêu cầu " + q.target + " từ",
    );
    await click("Dàn bài");
    await p.getByText(a.outline.at(-1).starter, { exact: true }).waitFor();
    await click("Từ vựng");
    assert.equal(await p.locator(".phrase").count(), a.vocabulary.length);
  }
  assert.deepEqual(errors, []);
  assert.deepEqual(calls, []);
  console.log(
    catalog.length,
    "entries,",
    all.length,
    "analyses, no POST requests or browser errors",
  );
} finally {
  await b.close();
}
