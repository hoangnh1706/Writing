import React, { useState, useEffect } from "react";
export default function CloudAccess() {
  const [code, setCode] = useState(""),
    [open, setOpen] = useState(false),
    [busy, setBusy] = useState(true),
    [error, setError] = useState("");
  async function run(action) {
    setBusy(true);
    setError("");
    try {
      const r = await fetch("/api/writing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action,
          code: action === "login" ? code.trim() : undefined,
        }),
        signal: AbortSignal.timeout(12000),
      });
      const data = await r.json();
      if (!r.ok) throw Error(data.error);
      setOpen(data.authenticated);
      setCode("");
    } catch (e) {
      setError(
        e.message === "Mã truy cập chưa đúng."
          ? e.message
          : "Không kết nối được máy chủ. Hãy thử lại.",
      );
    } finally {
      setBusy(false);
    }
  }
  useEffect(() => {
    run("status");
  }, []);
  return (
    <div>
      <b>Gemini · {open ? "Đã mở khóa" : "Máy chủ Vercel"}</b>
      <p>
        {open
          ? "Phiên dùng được tối đa 30 ngày. Hãy khóa lại khi dùng máy chung."
          : "Nhập mã truy cập riêng một lần cho mỗi trình duyệt trong 30 ngày. Không nhập API Key ở đây."}
      </p>
      {!open && (
        <input
          type="password"
          aria-label="Mã truy cập riêng"
          placeholder="Mã truy cập riêng"
          autoComplete="off"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              if (!busy && code.trim()) run("login");
            }
          }}
        />
      )}
      <button
        className="primary"
        type="button"
        disabled={busy || (!open && !code.trim())}
        onClick={() => run(open ? "logout" : "login")}
      >
        {busy ? "Đang kiểm tra…" : open ? "Khóa lại" : "Mở khóa Gemini"}
      </button>
      {error && <p role="alert">{error}</p>}
      <p>
        Khi dùng AI, đề và bài viết được gửi qua Vercel tới Google. Khóa Gemini
        chỉ nằm trên máy chủ.
      </p>
    </div>
  );
}
