import assert from "node:assert/strict";
import { request, requestOnce } from "../src/ai.js";
import { sample, feedback, essay } from "../src/demo.js";
import { windowsConfig } from "../src/models.js";
const h = "gemini-4-hydrogen",
  e = "gemini-helium",
  f = "gemini-3.8-flash";
const calls = [];
let replies = [];
globalThis.fetch = async (url, init) => {
  const body = JSON.parse(init.body);
  const local = url === "/api/writing";
  const model = local ? body.model : url.split("/").pop().split(":")[0];
  calls.push(model);
  const reply = replies.shift();
  if (reply === "wait")
    return new Promise((resolve, reject) =>
      init.signal.addEventListener("abort", () => reject(init.signal.reason)),
    );
  if (typeof reply === "number")
    return Response.json(
      { error: local ? "Lỗi dịch vụ AI" : {} },
      { status: reply },
    );
  return Response.json(
    local
      ? reply
      : {
          candidates: [
            { content: { parts: [{ text: JSON.stringify(reply) }] } },
          ],
        },
  );
};
for (const local of [true, false]) {
  const config = { ...windowsConfig(), local };
  replies = [429, 503, sample];
  const result = await request(config, "prompt");
  assert.equal(result.usedModel, f);
  assert.deepEqual(calls.splice(0), [h, e, f]);
  replies = [sample];
  assert.equal((await request(config, "prompt")).usedModel, e);
  assert.deepEqual(calls.splice(0), [e]);
  replies = [503, {}, feedback];
  assert.equal((await request({ ...config }, "prompt", essay)).usedModel, f);
  assert.deepEqual(calls.splice(0), [e, h, f]);
  replies = [401];
  await assert.rejects(request({ ...config }, "prompt"));
  assert.deepEqual(calls.splice(0), [h]);
  replies = [429, 429, 429];
  const throttled = { ...config };
  await assert.rejects(request(throttled, "prompt"));
  await assert.rejects(request(throttled, "prompt"), /Cả ba/);
  assert.deepEqual(calls.splice(0), [h, e, f]);
  const ctrl = new AbortController();
  replies = ["wait"];
  const req = request(
    { ...config },
    "prompt",
    undefined,
    undefined,
    undefined,
    ctrl.signal,
  );
  ctrl.abort();
  await assert.rejects(req, { name: "AbortError" });
  assert.deepEqual(calls.splice(0), [h]);
}
replies = [503];
await assert.rejects(
  requestOnce(
    { ...windowsConfig(), local: false },
    "prompt",
    null,
    null,
    null,
    new AbortController().signal,
  ),
  { status: 503 },
);
assert.deepEqual(calls, [h]);
console.log(
  "Passed direct and Windows fallback, quota cooldown, grading, invalid JSON, authentication, cancellation and single-attempt relay.",
);
