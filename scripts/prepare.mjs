import { bank } from "../src/bank.js";
import { requestOnce } from "../src/ai.js";
import { freeModels } from "../src/models.js";
import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
const key = readFileSync(0, "utf8").trim();
if (!key) throw Error("Pass Gemini key via stdin");
const unique = bank.filter(
  (q, i) => bank.findIndex((x) => x.prompt === q.prompt) === i,
);
mkdirSync("output/prepared", { recursive: true });
const existing = JSON.parse(readFileSync("src/analyses.json", "utf8"));
const file = (q) => "output/prepared/" + q.id + ".json";
const done = (q) =>
  existsSync(file(q)) &&
  JSON.parse(readFileSync(file(q), "utf8")).prompt === q.prompt;
for (const q of unique) {
  const saved = existing.find((a) => a.prompt === q.prompt);
  if (saved) writeFileSync(file(q), JSON.stringify(saved));
}
const blocked = new Map();
async function worker(index, queue) {
  while (queue.length) {
    const q = queue.shift();
    const model = [
      ...freeModels.slice(index),
      ...freeModels.slice(0, index),
    ].find((m) => !(blocked.get(m) > Date.now()));
    if (!model) {
      queue.unshift(q);
      return;
    }
    try {
      const result = await requestOnce(
        { key, model, provider: "Gemini" },
        q.prompt,
        undefined,
        undefined,
        undefined,
        new AbortController().signal,
        () => {},
      );
      if (q.id === 21 && result.outline.length !== 5)
        throw Error("Three body paragraphs required");
      const data = { prompt: q.prompt, ...result, usedModel: model };
      if (JSON.stringify(data).includes(key)) throw Error("Unexpected output");
      writeFileSync(file(q), JSON.stringify(data, null, 2));
      console.log(q.id, model, "OK");
    } catch (e) {
      console.log(q.id, model, e.status || "invalid");
      if (e.status === 429) blocked.set(model, Date.now() + 60000);
      if (e.status === 503) blocked.set(model, Date.now() + 8000);
    }
  }
}
for (let round = 0; round < 4; round++) {
  const queue = unique.filter((q) => !done(q));
  if (!queue.length) break;
  await Promise.all([0, 1, 0].map((i) => worker((i + round) % 2, queue)));
  if (unique.some((q) => !done(q)))
    await new Promise((r) => setTimeout(r, 9000));
}
const missing = unique.filter((q) => !done(q));
console.log(
  "Missing",
  missing.map((q) => q.id),
);
if (!missing.length)
  writeFileSync(
    "src/analyses.json",
    JSON.stringify(
      unique.map((q) => JSON.parse(readFileSync(file(q), "utf8"))),
      null,
      2,
    ) + "\n",
  );
