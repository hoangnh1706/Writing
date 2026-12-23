import CloudAccess from "./CloudAccess";
import {
  modelOrder,
  defaultGemini,
  defaultGrader,
  modelPreset,
  geminiModels,
  modelName,
  windowsConfig,
} from "./models";
import React, { useState, useRef, useEffect } from "react";
import {
  X,
  ChevronRight,
  Search,
  KeyRound,
  Trash2,
  LockKeyhole,
  ClipboardPaste,
  History,
  Check,
  BookOpen,
} from "lucide-react";
import { catalog, inferredTerm, types } from "./bank";
import { seal, unlock } from "./vault";
export const read = (k, d) => {
  try {
    return JSON.parse(localStorage.getItem("ww." + k)) ?? d;
  } catch {
    return d;
  }
};
export function Modal({ title, close, children, wide }) {
  const ref = useRef();
  useEffect(() => {
    ref.current.showModal();
    return () => ref.current?.close();
  }, []);
  return (
    <dialog
      ref={ref}
      className={wide ? "wide" : ""}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <section>
        <header>
          <h2>{title}</h2>
          <button aria-label="Đóng" onClick={close}>
            <X />
          </button>
        </header>
        <div className="inside">{children}</div>
      </section>
    </dialog>
  );
}
export function Library({ choose, edit }) {
  const [filter, set] = useState(["", "", "", ""]);
  const options = [
    ["Tất cả môn", "ENW493c", "ENW492c"],
    ["Tất cả năm", "2026", "2025", "2024", "2023"],
    ["Mọi dạng bài", ...types],
  ];
  const update = (i, v) => set(filter.map((x, j) => (i === j ? v : x)));
  const items = catalog.filter(
    (x) =>
      x.course.includes(filter[0]) &&
      x.term.includes(filter[1]) &&
      x.type.includes(filter[2]) &&
      [x.term, x.prompt]
        .join(" ")
        .toLowerCase()
        .includes(filter[3].toLowerCase()),
  );
  return (
    <>
      <div className="flex gap-2 flex-wrap">
        <label className="search">
          <Search />
          <input
            placeholder="Tìm từ khóa trong đề…"
            onChange={(e) => update(3, e.target.value)}
          />
        </label>
        <button className="primary" onClick={edit}>
          <ClipboardPaste />
          Nhập đề riêng
        </button>
      </div>
      <div className="filters">
        {options.map((a, i) => (
          <select
            key={i}
            aria-label={a[0]}
            onChange={(e) => update(i, e.target.value)}
          >
            {a.map((v, j) => (
              <option key={v} value={j ? v : ""}>
                {v}
              </option>
            ))}
          </select>
        ))}
      </div>
      <p className="muted">
        {items.length} lượt thi · Dạng bài gần nhất theo IELTS
      </p>
      {items.map((x) => (
        <button className="entry" key={x.id} onClick={() => choose(x)}>
          <div>
            <strong>
              {x.term} · {x.course}
            </strong>
            <small>
              {x.type} · {x.target} từ{" "}
              {inferredTerm(x) ? "· Kỳ suy đoán, chưa rõ FE/RE" : ""}
            </small>
            {x.prompt}
          </div>
          <ChevronRight />
        </button>
      ))}
      {!items.length && <p>Không tìm thấy đề phù hợp.</p>}
    </>
  );
}

const models = { Gemini: defaultGemini, OpenAI: "gpt-4o-mini" };
function ModelPicker({
  label,
  provider,
  value,
  change,
  local,
  preferred = defaultGemini,
}) {
  const options =
    provider === "Gemini"
      ? geminiModels
      : ["gpt-4o-mini", "gpt-4.1-mini", "gpt-4.1", "gpt-4o"];
  return (
    <div>
      <label>
        {label}
        <select
          aria-label={label}
          value={options.includes(value) ? value : "custom"}
          onChange={(e) =>
            change(e.target.value === "custom" ? "" : e.target.value)
          }
        >
          {options.map((id) => (
            <option key={id} value={id}>
              {provider === "Gemini" ? modelName(id) : id}
              {id === preferred ? " · Mặc định" : ""}
            </option>
          ))}
          {!local && <option value="custom">Nhập tên model khác…</option>}
        </select>
      </label>
      {!local && !options.includes(value) && (
        <input
          required
          aria-label={"Tên model · " + label}
          placeholder="Nhập mã model"
          value={value}
          onChange={(e) => change(e.target.value)}
        />
      )}
    </div>
  );
}

export function Settings({ config, save, localConfig }) {
  const [local, useWindows] = useState(!!config?.local),
    [provider, set] = useState(config?.provider || "Gemini"),
    [gradeModel, G] = useState(
      config?.gradeModel || config?.model || defaultGrader,
    ),
    [model, M] = useState(config?.model || models.Gemini),
    [key, K] = useState(config?.key || ""),
    [pass, P] = useState(""),
    [remember, R] = useState(true),
    [error, E] = useState(""),
    [busy, B] = useState(false);
  const vault = read("vault"),
    [locked, L] = useState(Boolean(vault && !config));
  async function submit(e) {
    e.preventDefault();
    B(true);
    E("");
    try {
      if (local) {
        localStorage.setItem(
          "ww.models",
          JSON.stringify({ model, gradeModel, preset: modelPreset }),
        );
        return save(windowsConfig({ model, gradeModel, preset: modelPreset }));
      }
      if (locked) return save(await unlock(vault, pass));
      const c = {
        provider,
        key: key.trim(),
        model: model.trim(),
        gradeModel: gradeModel.trim(),
      };
      if (!c.key || !c.model || !c.gradeModel) throw Error();
      if (remember)
        localStorage.setItem("ww.vault", JSON.stringify(await seal(c, pass)));
      else localStorage.removeItem("ww.vault");
      save(c);
    } catch {
      E(
        locked
          ? "Không mở được khóa. Kiểm tra mật khẩu."
          : "Không lưu được. Kiểm tra dữ liệu, HTTPS và bộ nhớ trình duyệt.",
      );
    } finally {
      B(false);
    }
  }
  return (
    <form onSubmit={submit} className="form">
      {localConfig && (
        <div className="note">
          {local ? (
            __CLOUD_GEMINI__ ? (
              <CloudAccess />
            ) : (
              <>
                <b>Gemini · Đã cấu hình trên Windows</b>
                <p>
                  Khóa được mở tự động trên máy này. Đề và bài chỉ gửi tới
                  Google khi bạn yêu cầu phân tích hoặc chấm bài.
                </p>
              </>
            )
          ) : (
            <button
              type="button"
              onClick={() => {
                useWindows(true);
                set("Gemini");
                M(localConfig.model);
                G(localConfig.gradeModel);
                L(false);
                E("");
              }}
            >
              {__CLOUD_GEMINI__
                ? "Dùng Gemini trên Vercel"
                : "Dùng Gemini đã lưu trên Windows"}
            </button>
          )}
        </div>
      )}
      {!local && locked ? (
        <p>Nhập mật khẩu để mở API Key đã lưu trên trình duyệt này.</p>
      ) : (
        <>
          {!local && (
            <label>
              Nhà cung cấp
              <select
                value={provider}
                onChange={(e) => {
                  set(e.target.value);
                  M(models[e.target.value]);
                  G(
                    e.target.value === "Gemini"
                      ? defaultGrader
                      : models[e.target.value],
                  );
                  K("");
                }}
              >
                {Object.keys(models).map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </label>
          )}
          <ModelPicker
            label="Phân tích đề"
            provider={provider}
            value={model}
            change={M}
            local={local}
          />
          <ModelPicker
            label="Chấm bài và viết lại"
            preferred={defaultGrader}
            provider={provider}
            value={gradeModel}
            change={G}
            local={local}
          />
          {provider === "Gemini" && (
            <div className="idea">
              <b>Tự chuyển khi lỗi hoặc hết hạn mức</b>
              {[
                [false, "Phân tích"],
                [true, "Chấm bài"],
              ].map(([grade, title]) => {
                const route = modelOrder(
                  { model, gradeModel, provider },
                  grade,
                );
                return (
                  <p key={title} className="text-sm mt-2">
                    {title} ·{" "}
                    {route.length === 1
                      ? "Chỉ dùng model đã chọn"
                      : route
                          .map((id) =>
                            modelName(id).replace(/^Gemini (4 )?/, ""),
                          )
                          .join(" → ")}
                  </p>
                );
              })}
              <p className="muted mt-2">
                Tự chuyển chỉ áp dụng cho Hydrogen, Helium và 3.8 Flash. Chi phí
                tùy gói Google của dự án.
              </p>
            </div>
          )}
          {local ? (
            <p className="muted">
              Tốc độ, chi phí và hạn mức tùy model. Lựa chọn áp dụng từ yêu cầu
              tiếp theo trên trình duyệt này.
            </p>
          ) : (
            <>
              <label>
                API Key
                <input
                  required
                  type="password"
                  autoComplete="off"
                  placeholder="Dán khóa của bạn"
                  value={key}
                  onChange={(e) => K(e.target.value)}
                />
              </label>
              <a
                target="_blank"
                rel="noreferrer"
                href={
                  provider === "Gemini"
                    ? "https://aistudio.google.com/apikey"
                    : "https://platform.openai.com/api-keys"
                }
              >
                Lấy API Key từ {provider} ↗
              </a>
              <p className="muted">
                Khi phân tích hoặc chấm, trình duyệt gửi đề và nội dung cần xử
                lý trực tiếp tới {provider}. Có thể phát sinh phí. Chỉ sử dụng
                trên máy tin cậy.
              </p>
              <label className="tick">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => R(e.target.checked)}
                />{" "}
                Lưu khóa mã hóa trên máy này
              </label>
            </>
          )}
        </>
      )}
      {!local && (locked || remember) && (
        <label>
          Mật khẩu {locked ? "mở khóa" : "mã hóa (ít nhất 8 ký tự)"}
          <input
            type="password"
            autoComplete="off"
            required
            minLength={8}
            value={pass}
            onChange={(e) => P(e.target.value)}
          />
        </label>
      )}
      {error && <p role="alert">{error}</p>}
      <button disabled={busy} className="primary">
        {locked ? <LockKeyhole /> : <KeyRound />}
        {locked ? "Mở khóa" : "Lưu cài đặt"}
      </button>
      {local && (
        <button
          type="button"
          onClick={() => {
            M(defaultGemini);
            G(defaultGrader);
          }}
        >
          Khôi phục model mặc định
        </button>
      )}
      {local && (
        <button
          type="button"
          onClick={() => {
            useWindows(false);
            L(Boolean(vault));
            E("");
          }}
        >
          Đổi kết nối hoặc API Key
        </button>
      )}
      {!local && locked && (
        <button
          type="button"
          onClick={() => {
            L(false);
            P("");
          }}
        >
          Nhập khóa khác
        </button>
      )}
      {!local && (vault || (config && !config.local)) && (
        <button
          type="button"
          onClick={() => {
            if (confirm("Xóa API Key trên trình duyệt này?")) {
              localStorage.removeItem("ww.vault");
              save(null);
            }
          }}
        >
          <Trash2 />
          Xóa khóa
        </button>
      )}
    </form>
  );
}
function TopicPhrase({ item }) {
  const { phrase, meaning, example } = item;
  const idx = example.toLowerCase().indexOf(phrase.toLowerCase());
  return (
    <div className="phrase">
      <b lang="en">{phrase}</b>
      <p>{meaning}</p>
      <p lang="en">
        {idx < 0 ? (
          example
        ) : (
          <>
            {example.slice(0, idx)}
            <strong>{example.slice(idx, idx + phrase.length)}</strong>
            {example.slice(idx + phrase.length)}
          </>
        )}
      </p>
    </div>
  );
}

function SuggestionList({ data, tab, studyKey, refresh }) {
  const vocab = tab === 3;
  const groups = vocab
    ? [{ heading: "", items: data.vocabulary || [] }]
    : data.directions.map((d) => ({ heading: d.heading, items: d.ideas }));
  const key = "picks." + studyKey + "." + tab;
  const [picks, setPicks] = useState(() => read(key, []));
  const [only, setOnly] = useState(false);
  const [failed, setFailed] = useState(false);
  const id = (x) => (x.phrase || x.point).trim().toLowerCase();
  function toggle(item, heading) {
    const next = picks.some((p) => id(p) === id(item))
      ? picks.filter((p) => id(p) !== id(item))
      : [...picks, { ...item, heading }];
    setPicks(next);
    if (!next.length) setOnly(false);
    try {
      localStorage.setItem("ww." + key, JSON.stringify(next));
      setFailed(false);
    } catch {
      setFailed(true);
    }
  }
  const total = groups.reduce((n, g) => n + g.items.length, 0);
  const visible = only
    ? [...new Set(picks.map((p) => p.heading))].map((heading) => ({
        heading,
        items: picks.filter((p) => p.heading === heading),
      }))
    : groups;
  const old = data.outline && total < (vocab ? 10 : 8);
  return (
    <>
      {data.usedModel && (
        <small>
          {data.switched ? "Đã chuyển sang " : ""}
          {modelName(data.usedModel)}
        </small>
      )}
      <h3>
        {vocab ? "Cụm từ theo chủ đề" : data.type || "Ý tưởng theo hai hướng"}
      </h3>
      {!vocab && data.signal && <p>{data.signal}</p>}
      {old && (
        <div className="note">
          Bản phân tích cũ có ít gợi ý hơn.{" "}
          <button className="link" disabled={!refresh} onClick={refresh}>
            Phân tích lại
          </button>
        </div>
      )}
      {!total &&
        data.directions?.map((d) => (
          <div key={d.heading}>
            <h4>{d.heading}</h4>
            {d.ideas.map((a) => (
              <div key={a.point} className="idea">
                {a.vocab}
              </div>
            ))}
          </div>
        ))}
      <div className="pickbar">
        <button aria-pressed={!only} onClick={() => setOnly(false)}>
          Tất cả ({total})
        </button>
        <button
          aria-pressed={only}
          disabled={!picks.length}
          onClick={() => setOnly(true)}
        >
          Đã chọn ({picks.length})
        </button>
      </div>
      {failed && <small>Không lưu được lựa chọn vào trình duyệt.</small>}
      {visible.map(({ heading, items }, i) => (
        <div key={i}>
          {heading && <h4>{heading}</h4>}
          {items.map((item) => {
            const selected = picks.some((p) => id(p) === id(item));
            return (
              <div
                className={"idea pick" + (selected ? " picked" : "")}
                key={id(item)}
              >
                <button
                  className="pickmark"
                  aria-label={
                    (selected ? "Bỏ chọn " : "Chọn ") +
                    (item.phrase || item.point)
                  }
                  aria-pressed={selected}
                  onClick={() => toggle(item, heading)}
                >
                  {selected && <Check />}
                </button>
                {vocab ? (
                  <TopicPhrase item={item} />
                ) : (
                  <>
                    <span lang="en">{item.point}</span>
                    <small>{item.vocab}</small>
                  </>
                )}
              </div>
            );
          })}
        </div>
      ))}
    </>
  );
}
export function Reference({ data, tab, refresh, studyKey }) {
  if (tab === 1 || tab === 3)
    return (
      <SuggestionList
        data={data}
        tab={tab}
        studyKey={studyKey}
        refresh={refresh}
      />
    );
  return data.outline.map((x, i) => (
    <div key={i}>
      <h4>
        {i === 0
          ? "Introduction"
          : i === data.outline.length - 1
            ? "Conclusion"
            : "Body Paragraph " + i}
      </h4>
      <i>{x.starter}</i>
      <p>{x.guide}</p>
    </div>
  ));
}
const names = {
  TR: "Task Response",
  CC: "Coherence & Cohesion",
  LR: "Lexical Resource",
  GRA: "Grammatical Range & Accuracy",
};
export const band = (g) =>
  (
    Math.round(Object.keys(names).reduce((n, k) => n + g[k].score, 0) / 2) / 2
  ).toFixed(1);
export function Report({ record }) {
  const upgradedWords =
    record.grade?.upgrade.match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu)
      ?.length || 0;
  const [min, max] = record.examId
    ? record.target.split("–").map(Number)
    : [250, Infinity];

  const [tab, T] = useState(0),
    { grade: g, essay, prompt, demo } = record;
  return (
    <>
      {demo && (
        <div className="note">
          Minh họa cố định cho bài mẫu Fall 2025. Điểm và bản nâng cấp chỉ áp
          dụng cho bài mẫu.
        </div>
      )}
      {g?.usedModel && (
        <small>
          {g.switched ? "Đã chuyển sang " : ""}
          {modelName(g.usedModel)}
        </small>
      )}
      <details>
        <summary>Đề bài</summary>
        {prompt}
      </details>
      {g && (
        <div className="tabs">
          {["Điểm dự kiến", "Sửa lỗi", "So sánh bài viết"].map((x, i) => (
            <button
              key={x}
              className={tab === i ? "active" : ""}
              onClick={() => T(i)}
            >
              {x}
            </button>
          ))}
        </div>
      )}
      {!g ? (
        <p className="whitespace-pre-wrap">{essay}</p>
      ) : tab === 0 ? (
        <>
          <h2 className="score">Overall Band · {band(g)}</h2>
          {Object.entries(names).map(([k, n]) => (
            <div key={k}>
              <h4>
                {n} ({k}) · {g[k].score}/9
              </h4>
              <progress value={g[k].score} max="9" />
              <p>{g[k].feedback}</p>
            </div>
          ))}
          <h3>Kế hoạch cải thiện</h3>
          {g.tips.map((x, i) => (
            <p key={i}>
              {i + 1}. {x}
            </p>
          ))}
        </>
      ) : tab === 1 ? (
        <>
          {!g.corrections.length && <p>Chưa chỉ ra lỗi cụ thể.</p>}
          {g.corrections.map((x, i) => (
            <div key={i} className="idea">
              <del>{x.original}</del>
              <p className="green">✓ {x.revision}</p>
              {x.reason}
            </div>
          ))}
        </>
      ) : (
        <div className="grid md:grid-cols-2 gap-6 whitespace-pre-wrap">
          <div>
            <h3>{demo ? "Bài mẫu gốc" : "Bài của bạn"}</h3>
            {essay}
          </div>
          <div>
            <h3>Bản nâng cấp · mục tiêu 7.5+</h3>
            <p
              className={
                upgradedWords < min || upgradedWords > max
                  ? "warn mb-3"
                  : "green mb-3"
              }
            >
              {upgradedWords} từ ·{" "}
              {upgradedWords < min || upgradedWords > max
                ? "Bản tham khảo chưa đạt độ dài yêu cầu"
                : "Đạt độ dài yêu cầu"}
            </p>
            {g.upgrade}
          </div>
        </div>
      )}
    </>
  );
}
