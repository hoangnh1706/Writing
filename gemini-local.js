import { defaultGemini, defaultGrader, geminiModels } from "./src/models.js";
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { requestOnce } from "./src/ai.js";
const path = resolve("..", ".writewise-gemini.dpapi");
const available = process.platform === "win32" && existsSync(path);
function getKey() {
  return execFileSync(
    "powershell.exe",
    [
      "-NoProfile",
      "-NonInteractive",
      "-Command",
      "$ErrorActionPreference='Stop';$env:PSModulePath=$PSHOME+'\\Modules';$s=Get-Content -LiteralPath $env:WW_VAULT | ConvertTo-SecureString; [System.Net.NetworkCredential]::new('', $s).Password",
    ],
    {
      encoding: "utf8",
      windowsHide: true,
      timeout: 8000,
      env: { ...process.env, WW_VAULT: path },
      stdio: ["ignore", "pipe", "ignore"],
    },
  ).trim();
}
export function localGemini() {
  return {
    name: "writewise-local",
    apply: "serve",
    config() {
      return { define: { __LOCAL_GEMINI__: JSON.stringify(available) } };
    },
    configureServer(server) {
      if (!available) return;
      server.middlewares.use("/api/writing", async (req, res) => {
        const host = req.headers.host;
        if (
          !["127.0.0.1", "::1", "::ffff:127.0.0.1"].includes(
            req.socket.remoteAddress,
          ) ||
          !/^(127\.0\.0\.1|localhost):\d+$/.test(host) ||
          req.headers.origin !== "http://" + host ||
          req.method !== "POST" ||
          req.headers["content-type"] !== "application/json"
        ) {
          res.writeHead(403);
          res.end();
          return;
        }
        res.setHeader("Content-Type", "application/json");
        res.setHeader("Cache-Control", "no-store");
        const controller = new AbortController();
        res.on("close", () => {
          if (!res.writableEnded) controller.abort();
        });
        let key;
        try {
          let raw = "";
          req.setEncoding("utf8");
          for await (const chunk of req) {
            raw += chunk;
            if (raw.length > 40000) throw Error();
          }
          const {
            stream,
            prompt,
            essay,
            target,
            words,
            model = essay ? defaultGrader : defaultGemini,
          } = JSON.parse(raw);
          if (!geminiModels.includes(model)) {
            res.statusCode = 400;
            res.end(
              JSON.stringify({
                error: "Model không được hỗ trợ. Hãy chọn lại trong Cài đặt.",
              }),
            );
            return;
          }
          if (
            typeof prompt !== "string" ||
            !prompt.trim() ||
            (essay !== undefined && typeof essay !== "string") ||
            (target &&
              (!["350–400", "450–500"].includes(target) ||
                !Number.isSafeInteger(words)))
          )
            throw Error();
          key = getKey();
          const emit = (event) => {
            if (!res.headersSent)
              res.setHeader(
                "Content-Type",
                "application/x-ndjson; charset=utf-8",
              );
            res.write(JSON.stringify(event) + "\n");
          };
          const result = await requestOnce(
            {
              provider: "Gemini",
              model,
              key,
            },
            prompt,
            essay,
            target,
            words,
            controller.signal,
            stream === true ? (partial) => emit({ partial }) : undefined,
          );
          if (res.headersSent) {
            emit({ result });
            return res.end();
          }
          res.end(JSON.stringify(result));
        } catch (e) {
          if (controller.signal.aborted) return;
          if (res.headersSent)
            return res.end(
              JSON.stringify({
                error: "Gemini chưa hoàn tất kết quả.",
                status: 502,
              }) + "\n",
            );
          res.statusCode = key ? e.status || 502 : 400;
          res.end(
            JSON.stringify({
              error:
                key &&
                /^(AI chưa|Không kết nối|Đã hết|Phản hồi|Kiểm tra|API Key|Không tìm|Lỗi dịch vụ)/.test(
                  e.message,
                )
                  ? e.message
                  : "Không thể xử lý yêu cầu Gemini trên máy này.",
            }),
          );
        }
      });
    },
  };
}
