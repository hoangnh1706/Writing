import { createHmac, timingSafeEqual } from "node:crypto";
import { requestOnce } from "../src/ai.js";
import { geminiModels } from "../src/models.js";

const ttl = 30 * 86400;
function equal(a, b) {
  const x = Buffer.from(a),
    y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}
export default async function handler(req, res) {
  res.setHeader("Cache-Control", "private, no-store");
  const fail = (n, error) => res.status(n).json({ error });
  if (
    req.method !== "POST" ||
    req.headers.origin !== "https://" + req.headers.host ||
    req.headers["content-type"] !== "application/json"
  )
    return fail(403, "Yêu cầu không hợp lệ.");
  const code = process.env.WRITEWISE_ACCESS_CODE?.trim(),
    key = process.env.GEMINI_API_KEY?.trim();
  if (!key || !code || code.length < 24)
    return fail(503, "Máy chủ chưa cấu hình Gemini.");
  const input = req.body;
  if (
    !input ||
    typeof input !== "object" ||
    JSON.stringify(input).length > 40000
  )
    return fail(400, "Dữ liệu không hợp lệ.");
  const now = Math.floor(Date.now() / 1000);
  const sign = (t) =>
    createHmac("sha256", code)
      .update("writewise:" + t)
      .digest("hex");
  const cookie = (v, age) =>
    res.setHeader(
      "Set-Cookie",
      "__Host-ww=" +
        v +
        "; HttpOnly; Secure; Path=/; SameSite=Strict; Max-Age=" +
        age,
    );
  const [exp, sig] = (
    req.headers.cookie?.match(/(?:^|; )__Host-ww=(\d+\.[a-f0-9]+)/)?.[1] || ""
  ).split(".");
  const authenticated = Number(exp) > now && equal(sig, sign(exp));
  if (input.action === "status") return res.json({ authenticated });
  if (input.action === "logout") {
    cookie("", 0);
    return res.json({ authenticated: false });
  }
  if (input.action === "login") {
    if (typeof input.code !== "string" || !equal(input.code, code))
      return fail(401, "Mã truy cập chưa đúng.");
    const end = now + ttl;
    cookie(end + "." + sign(end), ttl);
    return res.json({ authenticated: true });
  }
  if (!authenticated)
    return fail(
      401,
      "Vào Cài đặt → Mở khóa Gemini bằng mã truy cập riêng rồi thử lại.",
    );
  const { prompt, essay, target, model, words } = input;
  if (
    !geminiModels.includes(model) ||
    typeof prompt !== "string" ||
    !prompt.trim() ||
    prompt.length > 5000 ||
    (essay !== undefined &&
      (typeof essay !== "string" || !essay.trim() || essay.length > 25000)) ||
    (target &&
      (!essay ||
        !["350–400", "450–500"].includes(target) ||
        !Number.isSafeInteger(words)))
  )
    return fail(400, "Kiểm tra đề, bài viết và model.");
  const controller = new AbortController();
  res.on("close", () => {
    if (!res.writableEnded) controller.abort();
  });
  const emit = (event) => {
    if (!res.headersSent)
      res.setHeader("Content-Type", "application/x-ndjson; charset=utf-8");
    res.write(JSON.stringify(event) + "\n");
  };
  try {
    const result = await requestOnce(
      { provider: "Gemini", key, model },
      prompt,
      essay,
      target,
      words,
      controller.signal,
      input.stream === true ? (partial) => emit({ partial }) : undefined,
    );
    if (res.headersSent) {
      emit({ result });
      return res.end();
    }
    return res.json(result);
  } catch (e) {
    if (controller.signal.aborted) return;
    if (res.headersSent) {
      emit({ error: "Gemini chưa hoàn tất kết quả.", status: 502 });
      return res.end();
    }
    return fail(
      e.status || 502,
      e.status === 429
        ? "Gemini đã hết hạn mức."
        : "Gemini chưa trả được kết quả. Hãy thử lại.",
    );
  }
}
