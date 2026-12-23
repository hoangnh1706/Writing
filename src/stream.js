export async function lines(response, consume) {
  const reader = response.body.getReader(),
    decoder = new TextDecoder();
  let rest = "";
  try {
    for (;;) {
      const { done, value } = await reader.read();
      rest += decoder.decode(value, { stream: !done });
      const parts = rest.split("\n");
      rest = parts.pop();
      for (const line of parts) if (line.trim()) consume(line.trim());
      if (done) {
        if (rest.trim()) consume(rest.trim());
        break;
      }
    }
  } finally {
    reader.releaseLock();
  }
}

// Publish only fully closed top-level fields. Never display an incomplete JSON string.
export async function readGemini(response, onPartial) {
  let raw = "",
    depth = 0,
    quoted = false,
    escaped = false;
  await lines(response, (line) => {
    if (!line.startsWith("data:")) return;
    const payload = line.slice(5).trim();
    if (!payload || payload === "[DONE]") return;
    const event = JSON.parse(payload);
    if (event.error)
      throw Object.assign(Error("Gemini đã ngắt kết nối."), {
        status: event.error.code,
      });
    for (const part of event.candidates?.[0]?.content?.parts ?? []) {
      if (part.thought || !part.text) continue;
      for (const ch of part.text) {
        if (quoted) {
          if (escaped) escaped = false;
          else if (ch === "\\") escaped = true;
          else if (ch === '"') quoted = false;
        } else if (ch === '"') quoted = true;
        else if (ch === "{" || ch === "[") depth++;
        else if (ch === "}" || ch === "]") depth--;
        else if (ch === "," && depth === 1) onPartial(JSON.parse(raw + "}"));
        raw += ch;
      }
    }
  });
  return JSON.parse(raw);
}
