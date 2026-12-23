import assert from "node:assert/strict";
import { readGemini } from "../src/stream.js";
import { request } from "../src/ai.js";
import { windowsConfig } from "../src/models.js";
import { sample, feedback, essay } from "../src/demo.js";
function split(text, type) {
  const bytes = new TextEncoder().encode(text);
  return new Response(
    new ReadableStream({
      start(c) {
        for (let i = 0; i < bytes.length; i += 13)
          c.enqueue(bytes.slice(i, i + 13));
        c.close();
      },
    }),
    { headers: { "Content-Type": type } },
  );
}
for (const data of [sample, feedback]) {
  const raw = JSON.stringify(data);
  const sse = raw
    .match(/.{1,53}/gu)
    .map(
      (text) =>
        "data: " +
        JSON.stringify({
          candidates: [
            {
              content: { parts: [{ thought: true, text: "ignore" }, { text }] },
            },
          ],
        }) +
        "\r\n\r\n",
    )
    .join("");
  const events = [];
  const result = await readGemini(split(sse, "text/event-stream"), (x) =>
    events.push(x),
  );
  assert.deepEqual(result, data);
  assert.equal(events.length, Object.keys(data).length - 1);
  const stream = [
    ...events.map((partial) => JSON.stringify({ partial })),
    JSON.stringify({ result }),
  ].join("\n");
  global.fetch = async () => split(stream, "application/x-ndjson");
  const updates = [];
  const final = await request(
    windowsConfig(),
    "test",
    data === feedback ? essay : undefined,
    null,
    null,
    undefined,
    null,
    (p) => updates.push(p),
  );
  assert.deepEqual(updates.slice(1), events);
  assert.ok(final.usedModel);
}
console.log("Streaming analysis and grade previews passed");
