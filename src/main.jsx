import { count } from "./wordCount.js";
import analyses from "./analyses.json";
import { windowsConfig } from "./models";
import { Guide } from "./Guide";
import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  Feather,
  NotebookPen,
  LibraryBig,
  History,
  Timer,
  Play,
  Pause,
  RotateCcw,
  BookOpenText,
  ArrowLeftRight,
  PenLine,
  CloudCheck,
  GripVertical,
  PanelLeftClose,
  PanelLeftOpen,
  Sparkles,
  Send,
  LoaderCircle,
  Trash2,
  ChevronRight,
  FlaskConical,
  ClipboardPenLine,
  SquarePen,
  Settings,
  Info,
} from "lucide-react";
import "@fontsource-variable/inter";

import "./style.css";
import { bank, catalog, inferredTerm } from "./bank";
import { request, analysisSeconds } from "./ai";
import { sample, essay as example, feedback } from "./demo";
import {
  Modal,
  Library,
  Settings as Setup,
  Reference,
  Report,
  read,
  band,
} from "./Panels";
const byPrompt = new Map(analyses.map((a) => [a.prompt, a]));
const draftKey = (x) =>
  x.copyId || (x.id != null ? "bank-" + x.id : "custom-" + x.prompt);
function getLocalConfig() {
  return __CLOUD_GEMINI__ ||
    (typeof __LOCAL_GEMINI__ !== "undefined" && __LOCAL_GEMINI__)
    ? windowsConfig(read("models", null))
    : null;
}
const start = read("current", bank[0]);
function ModelReading({ data, analysisOnly }) {
  return (
    <section className="model-reading">
      <div className="reading-guide">
        <h4>Phân tích đề · {data.type}</h4>
        {analysisOnly && <p>{data.signal}</p>}
        <p>{data.readingVi}</p>
      </div>
      {analysisOnly ? (
        <p className="muted">
          Đề yêu cầu {data.wordTarget} từ. Mở tab Bài mẫu để xem cách triển
          khai.
        </p>
      ) : (
        <>
          <h3>Bài mẫu · Mục tiêu band 7.5+</h3>
          <small>
            {count(data.modelEssay)} từ · Đề yêu cầu {data.wordTarget} từ
          </small>
          <div className="model-text" lang="en">
            {data.modelEssay.split("\n\n").map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
function Clock({ stop }) {
  const [seconds, S] = useState(2400),
    [end, E] = useState(0);
  useEffect(() => {
    E(0);
  }, [stop]);
  useEffect(() => {
    if (!end) return;
    const tick = () => {
      const n = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      S(n);
      if (!n) E(0);
    };
    const id = setInterval(tick, 200);
    return () => clearInterval(id);
  }, [end]);
  return (
    <div className="clock">
      <Timer />
      <strong className={seconds <= 300 ? "warn" : ""}>
        {[Math.floor(seconds / 60), seconds % 60]
          .map((v) => String(v).padStart(2, "0"))
          .join(":")}
      </strong>
      <button
        disabled={!seconds}
        onClick={() => E(end ? 0 : Date.now() + seconds * 1000)}
      >
        {end ? <Pause /> : <Play />}
        {end
          ? "Tạm dừng"
          : seconds === 2400
            ? "Bắt đầu"
            : !seconds
              ? "Hết giờ"
              : "Tiếp tục"}
      </button>
      <button
        title="Đặt lại 40 phút"
        onClick={() => {
          E(0);
          S(2400);
        }}
      >
        <RotateCcw />
      </button>
    </div>
  );
}

function lengthStatus(target, n) {
  const [min, max] = target.split("–").map(Number);
  return n < min
    ? "Còn thiếu " + (min - n) + " từ"
    : n > max
      ? "Vượt " + (n - max) + " từ"
      : "Đạt yêu cầu";
}

function WaitStatus({ cancel, started, progress }) {
  const [elapsed, setElapsed] = useState(0);
  useEffect(() => {
    const id = setInterval(
      () => setElapsed(Math.floor((Date.now() - started) / 1000)),
      500,
    );
    return () => clearInterval(id);
  }, [started]);
  return (
    <div className="wait-status">
      <div>
        <div className="flex items-center gap-2">
          <LoaderCircle className="animate-spin" />
          Đang phân tích · {elapsed}s / {analysisSeconds}s
        </div>
        <small>{progress} · Bạn vẫn có thể viết bài.</small>
      </div>
      <button className="change" onClick={cancel}>
        Hủy
      </button>
    </div>
  );
}
function LiveGrade({ fields, cancel, essay }) {
  const [elapsed, setElapsed] = useState(0);
  useEffect(() => {
    const start = Date.now(),
      id = setInterval(
        () => setElapsed(Math.floor((Date.now() - start) / 1000)),
        1000,
      );
    return () => clearInterval(id);
  }, []);
  const ready = ["TR", "CC", "LR", "GRA"].filter((k) => fields[k]);
  return (
    <div className="live-grade">
      <small>
        {count(essay)} từ · {elapsed}s / 90s ·{" "}
        {fields.tips
          ? "Đang hoàn thiện bài nâng cấp"
          : ready.length === 4
            ? "Đang kiểm tra lỗi và gợi ý"
            : "Điểm tạm thời · " + ready.length + "/4 tiêu chí"}
      </small>
      {ready.map((k) => (
        <div key={k}>
          <b>
            {k} · {fields[k].score}/9
          </b>
          <p>{fields[k].feedback}</p>
        </div>
      ))}
      <button className="change" onClick={cancel}>
        Hủy chấm
      </button>
    </div>
  );
}
function App() {
  const [localConfig, setLocalConfig] = useState(getLocalConfig);
  const [exam, setExam] = useState(() => read("exam", null));
  const [now, setNow] = useState(Date.now);
  const [selected, select] = useState(0);
  const remaining = exam ? Math.max(0, Math.ceil((exam.end - now) / 1000)) : 0;
  const [min, max] = exam
    ? exam.target.split("–").map(Number)
    : [250, Infinity];
  const [grading, setGrading] = useState(false);

  const [q, Q] = useState(start),
    [drafts, D] = useState(() => read("drafts", {})),
    [history, H] = useState(() => read("history", [])),
    [config, C] = useState(() => (read("manual", false) ? null : localConfig)),
    [modal, M] = useState(""),
    [input, I] = useState(""),
    [tab, T] = useState(0),
    [fold, F] = useState(false),
    [split, W] = useState(43),
    [demo, A] = useState(false),
    [demoText, U] = useState(example),
    [busy, B] = useState(""),
    [error, E] = useState(""),
    [record, R] = useState(null),
    [saved, V] = useState(true),
    [stop, P] = useState(0);
  const grid = useRef(),
    area = useRef();
  const draft = drafts[draftKey(q)] || {},
    text = exam ? exam.essay : demo ? demoText : draft.essay || "",
    savedAnalysis = byPrompt.get(q.prompt),
    data = exam ? null : demo ? sample : savedAnalysis || draft.analysis,
    hasReading = Boolean(!exam && !demo && savedAnalysis?.modelEssay),
    n = count(text);
  function store(k, v) {
    try {
      localStorage.setItem("ww." + k, JSON.stringify(v));
      return true;
    } catch {
      E(
        "Không lưu được trên trình duyệt. Hãy sao chép bài trước khi rời trang.",
      );
      return false;
    }
  }

  const task = useRef(null);
  const latest = useRef(drafts);
  latest.current = drafts;
  const [preview, setPreview] = useState({}),
    [marks, setMarks] = useState({});
  const [analysisProgress, setAnalysisProgress] = useState(""),
    [gradeProgress, setGradeProgress] = useState("");
  const [pending, setPending] = useState(null);
  const [analysisError, setAnalysisError] = useState("");
  function cancelAnalysis() {
    task.current?.abort();
    task.current = null;
    setPending(null);
    setAnalysisError("");
  }
  useEffect(() => () => task.current?.abort(), []);
  async function analyze(question = q) {
    if (!config) {
      M("connect");
      return;
    }
    cancelAnalysis();
    const controller = new AbortController();
    task.current = controller;
    setPreview({});
    setPending(Date.now());
    E("");
    try {
      const result = await request(
        config,
        question.prompt,
        undefined,
        undefined,
        undefined,
        controller.signal,
        setAnalysisProgress,
        setPreview,
      );
      if (controller.signal.aborted) return;
      const key = draftKey(question);
      const d = {
        ...latest.current,
        [key]: {
          ...latest.current[key],
          ...question,
          analysis: result,
          date: Date.now(),
        },
      };
      D(d);
      V(store("drafts", d));
      T(1);
      grid.current?.querySelector(".scroll")?.scrollTo(0, 0);
    } catch (err) {
      if (!controller.signal.aborted) setAnalysisError(err.message);
    } finally {
      if (task.current === controller) {
        task.current = null;
        setPending(null);
      }
    }
  }
  function begin() {
    cancelAnalysis();
    const time = Date.now();
    const session = {
      ...bank[selected],
      examId: crypto.randomUUID(),
      essay: "",
      end: time + 3600000,
    };
    if (!store("exam", session)) {
      M("");
      return;
    }
    A(false);
    F(false);
    T(0);
    V(true);
    E("");
    M("");
    setNow(time);
    setExam(session);
  }
  function updateExam(value) {
    if (Date.now() >= exam.end) {
      setNow(Date.now());
      return;
    }
    const session = { ...exam, essay: value };
    setExam(session);
    V(store("exam", session));
  }
  function finish() {
    const date = Math.min(Date.now(), exam.end);
    const result = { ...exam, date, expired: date === exam.end };
    const all = [result, ...history.filter((r) => r.examId !== exam.examId)];
    if (!store("history", all)) {
      M("");
      V(false);
      return;
    }
    H(all);
    localStorage.removeItem("ww.exam");
    setExam(null);
    V(true);
    E("");
    show(result);
  }
  useEffect(() => {
    if (!exam) return;
    const id = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(id);
  }, [exam?.examId]);
  useEffect(() => {
    if (exam && !remaining) finish();
  }, [exam?.examId, remaining]);
  async function gradeExam() {
    if (!config) {
      M("examSettings");
      return;
    }
    const controller = new AbortController();
    gradingTask.current = controller;
    setMarks({});
    setGrading(true);
    E("");
    try {
      const grade = await request(
        config,
        record.prompt,
        record.essay,
        record.target,
        count(record.essay),
        controller.signal,
        setGradeProgress,
        setMarks,
      );
      if (controller.signal.aborted) return;
      const result = { ...record, grade };
      const all = history.map((r) => (r.examId === record.examId ? result : r));
      H(all);
      store("history", all);
      R(result);
    } catch (err) {
      if (!controller.signal.aborted) E(err.message);
    } finally {
      gradingTask.current = null;
      setGrading(false);
    }
  }
  function patch(p) {
    const d = {
      ...drafts,
      [draftKey(q)]: { ...draft, ...p, ...q, date: Date.now() },
    };
    D(d);
    V(store("drafts", d));
  }
  function choose(x) {
    cancelAnalysis();
    A(false);
    Q(x);
    T(byPrompt.has(x.prompt) ? 1 : 0);
    F(false);
    M("");
    E("");
    V(true);
    store("current", x);
  }
  function edit(value) {
    I(value);
    M("edit");
  }
  function show(r) {
    R(r);
    M("report");
  }
  function runDemo() {
    cancelAnalysis();
    A(true);
    U(example);
    M("");
    T(0);
    F(false);
    E("");
  }
  const gradingTask = useRef(null);
  async function submitEssay() {
    if (!demo && !config) {
      M("connect");
      return;
    }
    if (demo && text !== example) {
      M("changed");
      return;
    }
    const controller = new AbortController();
    gradingTask.current = controller;
    setMarks({});
    setGradeProgress("");
    B("Đang chấm bài");
    E("");
    P((x) => x + 1);
    try {
      const result = demo
        ? await new Promise((r) => setTimeout(() => r(feedback), 450))
        : await request(
            config,
            q.prompt,
            text,
            undefined,
            undefined,
            controller.signal,
            setGradeProgress,
            setMarks,
          );
      if (controller.signal.aborted) return;
      const r = {
        ...current,
        essay: text,
        grade: result,
        demo,
        date: Date.now(),
      };
      const h = [r, ...history];
      H(h);
      store("history", h);
      show(r);
    } catch (e) {
      if (!controller.signal.aborted) E(e.message);
    } finally {
      if (gradingTask.current === controller) {
        gradingTask.current = null;
        B("");
      }
    }
  }
  const current = exam || (demo ? bank[0] : q);

  const studyKey = (demo ? "demo-" : "") + draftKey(current);
  function resize(e) {
    const r = grid.current.getBoundingClientRect();
    W(Math.min(66, Math.max(34, (100 * (e.clientX - r.left)) / r.width)));
  }
  const list = [
    ...Object.values(drafts).filter((d) => d.essay?.trim()),
    ...history,
  ].sort((a, b) => b.date - a.date);
  return (
    <>
      <nav>
        <div className="shell">
          <div className="logo">
            <span>
              <Feather />
            </span>
            WriteWise
          </div>
          {exam ? (
            <strong className="course">Đang thi · ENW493c</strong>
          ) : (
            <>
              <div className="links">
                <button
                  className="selected"
                  onClick={() => area.current.focus()}
                >
                  <NotebookPen />
                  Luyện viết
                </button>
                <button
                  onClick={() => {
                    select(
                      bank.find((x) => x.id === q.id && x.course === "ENW493c")
                        ?.id ?? 0,
                    );
                    M("exam");
                  }}
                >
                  <Timer />
                  Thi thử
                </button>
                <button onClick={() => M("bank")}>
                  <LibraryBig />
                  Kho đề
                </button>
                <button onClick={() => M("history")}>
                  <History />
                  Lịch sử
                </button>
              </div>
              <div className="tools">
                <button
                  className="try"
                  onClick={() => (demo ? choose(q) : M("demo"))}
                >
                  <FlaskConical />
                  {demo ? "Thoát mẫu" : "Dùng thử"}
                </button>
                <button
                  title={
                    config?.local
                      ? __CLOUD_GEMINI__
                        ? "Cài đặt Gemini"
                        : "Gemini đã kết nối trên máy này"
                      : "Cài đặt"
                  }
                  aria-label="Cài đặt"
                  onClick={() => M("settings")}
                >
                  <Settings />
                  {config?.local && !__CLOUD_GEMINI__ && (
                    <span className="online" />
                  )}
                </button>
              </div>
            </>
          )}
        </div>
      </nav>
      <main className="shell">
        <div className="title">
          <div className="flex items-center gap-3">
            <h1>{exam ? "Thi thử ENW493c" : "IELTS Writing Task 2"}</h1>
            <span className="course">
              {exam ? exam.term : current.course || "Đề riêng"}
            </span>
          </div>
          {exam ? (
            <div className="clock">
              <Timer />
              <strong className={remaining <= 300 ? "warn" : ""}>
                {[Math.floor(remaining / 60), remaining % 60]
                  .map((x) => String(x).padStart(2, "0"))
                  .join(":")}
              </strong>
            </div>
          ) : (
            <Clock key={draftKey(current) + demo} stop={stop} />
          )}
        </div>
        {error && (
          <div role="alert">
            {error}
            <button onClick={() => E("")}>Đóng</button>
          </div>
        )}
        {demo && (
          <div className="note">
            Đang dùng dữ liệu mẫu · Bạn có thể xem gợi ý và điểm minh họa cho
            bài Fall 2025.
          </div>
        )}
        <div
          className={"workspace " + (fold ? "fold" : "")}
          ref={grid}
          style={{ "--split": split + "%" }}
        >
          {!fold && (
            <>
              <article>
                <header>
                  <h2>
                    <BookOpenText />
                    Đề bài
                  </h2>
                  <div className="flex items-center gap-2">
                    {!exam && (
                      <button className="change" onClick={() => M("bank")}>
                        <ArrowLeftRight />
                        Đổi đề
                      </button>
                    )}
                    <button title="Thu gọn đề" onClick={() => F(true)}>
                      <PanelLeftClose />
                    </button>
                  </div>
                </header>
                <div className="scroll" key={studyKey}>
                  {pending && (
                    <div className="note live-analysis" aria-live="polite">
                      <b>
                        {preview.type ||
                          current.type ||
                          "Đang nhận diện dạng đề"}
                      </b>
                      <p>
                        {preview.signal ||
                          "Bạn có thể viết bài trong khi chờ AI."}
                      </p>
                      {preview.directions?.map((d) => (
                        <div key={d.heading}>
                          <strong>{d.heading}</strong>
                          <ul>
                            {d.ideas.map((i) => (
                              <li key={i.point}>{i.point}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                      {preview.vocabulary && (
                        <p>
                          {preview.vocabulary.map((v) => v.phrase).join(" · ")}
                        </p>
                      )}
                    </div>
                  )}
                  {data && (
                    <div className={hasReading ? "tabs reading-tabs" : "tabs"}>
                      {(hasReading ? [0, 5, 1, 2, 3, 4] : [0, 1, 2, 3]).map(
                        (i) => (
                          <button
                            key={i}
                            className={tab === i ? "active" : ""}
                            onClick={(event) => {
                              T(i);
                              event.currentTarget
                                .closest(".scroll")
                                ?.scrollTo(0, 0);
                            }}
                          >
                            {
                              [
                                "Đề gốc",
                                "Ý tưởng",
                                "Dàn bài",
                                "Từ vựng",
                                "Bài mẫu",
                                "Phân tích",
                              ][i]
                            }
                          </button>
                        ),
                      )}
                    </div>
                  )}
                  {tab && data && savedAnalysis && !demo ? (
                    <div className="saved-analysis">
                      <small>
                        <CloudCheck size={15} /> Phân tích có sẵn ·{" "}
                        {current.term || "Kho đề"}
                      </small>
                      <p lang="en">{current.prompt}</p>
                    </div>
                  ) : null}
                  {hasReading && (tab === 4 || tab === 5) ? (
                    <ModelReading
                      data={savedAnalysis}
                      analysisOnly={tab === 5}
                    />
                  ) : tab && data ? (
                    <Reference
                      tab={tab}
                      data={data}
                      studyKey={studyKey}
                      key={studyKey + tab}
                      refresh={pending ? null : () => analyze()}
                    />
                  ) : (
                    <>
                      {exam ? (
                        <div className="tags">
                          <span>Time: 60 minutes</span>
                          <span>{exam.target} words</span>
                        </div>
                      ) : (
                        <div className="tags">
                          {current.term && <span>{current.term}</span>}
                          {(data?.type || current.type) && (
                            <span>{data?.type || current.type}</span>
                          )}
                          <button
                            title="Nhập hoặc sửa đề"
                            onClick={() => edit(current.prompt)}
                          >
                            <SquarePen />
                          </button>
                        </div>
                      )}
                      {exam && (
                        <p className="instructions mb-4">
                          Write an essay of <b>{exam.target} words</b> to answer
                          the following question.
                        </p>
                      )}
                      {!exam && (
                        <button className="link car" onClick={() => M("guide")}>
                          <BookOpenText />
                          Cách viết · CAR & Paraphrase
                        </button>
                      )}
                      <div className="question" lang="en">
                        {current.prompt
                          .split(
                            / (?=Discuss both (?:these )?views|What are the possible causes|Why are more students|Do you think the advantages|Do the advantages|Do you agree or disagree|To what extent|Identify the causes|Discuss the impact|In your essay)/,
                          )
                          .map((v, i) => (
                            <p key={i}>{v}</p>
                          ))}
                      </div>
                      {!exam && (
                        <>
                          <div className="instructions">
                            Give reasons for your answer and include any
                            relevant examples from your own knowledge or
                            experience.
                          </div>
                          <div className="minimum">
                            Write at least <b>250 words</b>.
                          </div>
                          {current.target && (
                            <div className="original">
                              <Info />
                              Đề gốc {current.course} yêu cầu {current.target}{" "}
                              từ
                              {current.course === "ENW493c"
                                ? " trong 60 phút"
                                : ""}
                              .
                            </div>
                          )}
                        </>
                      )}
                    </>
                  )}
                </div>
                {exam ? (
                  <footer>
                    <small>
                      <Info />
                      Hết 60 phút, bài sẽ tự nộp vào Lịch sử.
                    </small>
                  </footer>
                ) : (
                  <footer>
                    {pending ? (
                      <WaitStatus
                        progress={analysisProgress}
                        started={pending}
                        cancel={cancelAnalysis}
                      />
                    ) : analysisError ? (
                      <div className="wait-status">
                        <span role="alert">{analysisError}</span>
                        <button className="change" onClick={() => analyze()}>
                          Thử lại
                        </button>
                        <button
                          aria-label="Bỏ qua lỗi"
                          onClick={cancelAnalysis}
                        >
                          ×
                        </button>
                      </div>
                    ) : (
                      <>
                        <button
                          className="subtle"
                          onClick={() => (data ? T(tab ? 0 : 1) : analyze())}
                        >
                          <Sparkles />
                          {data
                            ? tab
                              ? "Xem đề bài"
                              : "Xem phân tích"
                            : "Phân tích đề"}
                        </button>
                        <button className="link" onClick={() => edit("")}>
                          <ClipboardPenLine />
                          Nhập đề riêng
                        </button>
                      </>
                    )}
                  </footer>
                )}
              </article>
              <div
                role="separator"
                aria-label="Chỉnh độ rộng hai khung"
                aria-orientation="vertical"
                aria-valuenow={Math.round(split)}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "ArrowLeft" || e.key === "ArrowRight")
                    W(
                      Math.min(
                        66,
                        Math.max(34, split + (e.key === "ArrowLeft" ? -2 : 2)),
                      ),
                    );
                }}
                onPointerDown={(e) =>
                  e.currentTarget.setPointerCapture(e.pointerId)
                }
                onPointerMove={(e) => {
                  if (e.currentTarget.hasPointerCapture(e.pointerId)) resize(e);
                }}
                className="handle"
              >
                <GripVertical />
              </div>
            </>
          )}
          <article>
            <header>
              <h2>
                {fold && (
                  <button title="Mở đề" onClick={() => F(false)}>
                    <PanelLeftOpen />
                  </button>
                )}
                <PenLine />
                Bài viết của bạn
              </h2>
              <small>
                <CloudCheck />
                {demo
                  ? "Bài mẫu"
                  : !saved
                    ? "Chưa lưu"
                    : exam || draft.date
                      ? "Đã lưu"
                      : "Tự động lưu"}
              </small>
            </header>
            <textarea
              lang="en"
              aria-label="Bài viết"
              ref={area}
              spellCheck="false"
              value={text}
              readOnly={!!exam && !remaining}
              onChange={(e) =>
                exam
                  ? updateExam(e.target.value)
                  : demo
                    ? U(e.target.value)
                    : patch({ essay: e.target.value })
              }
              placeholder="Start writing your essay here…"
            />
            <footer>
              <div className="counter">
                <div>
                  <strong className={n < min || n > max ? "warn" : "green"}>
                    {n}
                  </strong>{" "}
                  /{exam ? exam.target : 250} từ
                </div>
                <progress
                  max={exam ? max : 250}
                  value={n}
                  className={n < min || n > max ? "low" : ""}
                />
                {exam && (
                  <small className={n < min || n > max ? "warn" : "green"}>
                    {lengthStatus(exam.target, n)}
                  </small>
                )}
              </div>
              <button
                disabled={!exam && !n}
                className="primary"
                onClick={() => (exam ? M("submit") : submitEssay())}
              >
                <Send />
                {exam ? "Nộp bài" : "Nộp bài & Chấm điểm"}
              </button>
            </footer>
          </article>
        </div>
      </main>

      {modal === "exam" && (
        <Modal title="Thi thử ENW493c" close={() => M("")}>
          <div className="form">
            <label>
              Chọn kỳ thi
              <select
                value={selected}
                onChange={(e) => select(Number(e.target.value))}
              >
                {catalog
                  .filter((x) => x.course === "ENW493c")
                  .map((x) => (
                    <option key={x.id} value={x.id}>
                      {x.term} · {x.target} từ
                    </option>
                  ))}
              </select>
            </label>
            <div className="note">
              <b>60 phút · {bank[selected].target} từ</b>
              {inferredTerm(bank[selected]) && (
                <p>
                  Ảnh gốc không ghi kỳ thi. Đề được xếp tạm vào FA26, chưa rõ
                  FE/RE.
                </p>
              )}
              <p>
                Đề sẽ hiện khi bắt đầu. Đồng hồ chạy liên tục, kể cả khi tải lại
                trang. Không có gợi ý AI trong lúc thi.
              </p>
            </div>
            <p>
              Hết giờ, bài được lưu vào Lịch sử trên máy này. Bạn có thể yêu cầu
              AI chấm sau khi nộp.
            </p>
            <button className="primary" onClick={begin}>
              <Play />
              Bắt đầu thi
            </button>
          </div>
        </Modal>
      )}
      {exam && modal === "submit" && (
        <Modal title="Nộp bài thi?" close={() => M("")}>
          <div className="form">
            <p>
              {n} / {exam.target} từ · {lengthStatus(exam.target, n)}
            </p>
            <p>Sau khi nộp, bạn sẽ không thể sửa bài thi này.</p>
            <button className="primary" onClick={finish}>
              Xác nhận nộp bài
            </button>
            <button onClick={() => M("")}>Tiếp tục viết</button>
          </div>
        </Modal>
      )}
      {modal === "examSettings" && (
        <Modal title="Cài đặt AI" close={() => M("report")}>
          <Setup
            localConfig={localConfig}
            config={config}
            save={(c) => {
              store("manual", Boolean(c && !c.local));
              if (c?.local) setLocalConfig(c);
              C(c || localConfig);
              M("report");
            }}
          />
        </Modal>
      )}
      {modal === "guide" && (
        <Modal wide title="Luyện lập luận" close={() => M("")}>
          <Guide choose={choose} />
        </Modal>
      )}
      {modal === "bank" && (
        <Modal wide title="Kho đề thi" close={() => M("")}>
          <Library choose={choose} edit={() => edit("")} />
        </Modal>
      )}
      {modal === "edit" && (
        <Modal title="Nhập đề bài" close={() => M("")}>
          <textarea
            placeholder="Dán đề IELTS Writing Task 2 bằng tiếng Anh…"
            value={input}
            onChange={(e) => I(e.target.value)}
          />
          <div className="flex justify-end gap-2 flex-wrap">
            <button
              className="change"
              disabled={!input.trim()}
              onClick={() => choose({ prompt: input.trim() })}
            >
              Vào viết
            </button>
            <button
              className="primary"
              disabled={!input.trim()}
              onClick={() => {
                const custom = { prompt: input.trim() };
                choose(custom);
                if (!byPrompt.has(custom.prompt)) analyze(custom);
              }}
            >
              <Sparkles />
              Phân tích đề
            </button>
          </div>
        </Modal>
      )}
      {modal === "settings" && (
        <Modal title="Cài đặt AI" close={() => M("")}>
          <Setup
            localConfig={localConfig}
            config={config}
            save={(c) => {
              store("manual", Boolean(c && !c.local));
              if (c?.local) setLocalConfig(c);
              C(c || localConfig);
              M("");
              if (c) A(false);
            }}
          />
        </Modal>
      )}
      {["connect", "demo", "changed"].includes(modal) && (
        <Modal
          title={
            modal === "demo"
              ? "Dùng thử với dữ liệu mẫu"
              : modal === "changed"
                ? "Bạn đã sửa bài mẫu"
                : "Kết nối AI"
          }
          close={() => M("")}
        >
          <div className="form">
            <p>
              {modal === "changed"
                ? "Điểm mẫu chỉ dành cho bài gốc. Bạn có thể chuyển bản sửa sang đề riêng để chấm bằng API Key."
                : "Chế độ mẫu dùng đề Fall 2025 và bài viết có sẵn. Bài đang viết được giữ riêng. Bạn có thể kết nối AI trong Cài đặt để chấm bài của mình."}
            </p>
            {modal === "changed" ? (
              <button
                className="primary"
                onClick={() => {
                  const x = {
                    prompt: bank[0].prompt,
                    copyId: crypto.randomUUID(),
                    term: "Bản sửa từ mẫu",
                  };
                  const d = {
                    ...drafts,
                    [draftKey(x)]: { ...x, essay: text, date: Date.now() },
                  };
                  D(d);
                  store("drafts", d);
                  choose(x);
                }}
              >
                Giữ bản sửa để luyện viết
              </button>
            ) : (
              !config && (
                <button className="primary" onClick={() => M("settings")}>
                  Nhập API Key
                </button>
              )
            )}
            <button className="subtle" onClick={runDemo}>
              <FlaskConical />
              {modal === "changed"
                ? "Khôi phục bài mẫu"
                : "Dùng thử với dữ liệu mẫu"}
            </button>
          </div>
        </Modal>
      )}
      {modal === "history" && (
        <Modal wide title="Lịch sử luyện viết" close={() => M("")}>
          {!list.length && <p>Bản nháp và bài đã chấm sẽ xuất hiện ở đây.</p>}
          {list.map((r) => (
            <div key={r.date} className="flex items-center">
              <button
                className="entry"
                onClick={() =>
                  r.grade || r.examId
                    ? show(r)
                    : choose({
                        prompt: r.prompt,
                        term: r.term,
                        course: r.course,
                        type: r.type,
                        target: r.target,
                        id: r.id,
                        copyId: r.copyId,
                      })
                }
              >
                <div>
                  <strong>
                    {r.examId ? "Thi thử ENW493c · " : r.demo ? "Mẫu · " : ""}
                    {r.grade
                      ? "Band " + band(r.grade)
                      : r.examId
                        ? "Đã nộp"
                        : "Bản nháp"}{" "}
                    · {count(r.essay)} từ
                  </strong>
                  <small>
                    {new Date(r.date).toLocaleString("vi-VN")} ·{" "}
                    {r.term || "Đề riêng"}
                  </small>
                  {r.prompt.slice(0, 110)}…
                </div>
                <ChevronRight />
              </button>
              <button
                title="Xóa bài"
                onClick={() => {
                  if (!confirm("Xóa bài này khỏi lịch sử?")) return;
                  if (draftKey(q) === draftKey(r) && !r.grade && !r.examId)
                    cancelAnalysis();
                  if (r.grade || r.examId) {
                    const h = history.filter((x) => x !== r);
                    H(h);
                    store("history", h);
                  } else {
                    const d = { ...drafts };
                    delete d[draftKey(r)];
                    D(d);
                    store("drafts", d);
                    if (draftKey(q) === draftKey(r)) T(0);
                  }
                }}
              >
                <Trash2 />
              </button>
            </div>
          ))}
        </Modal>
      )}
      {modal === "report" && (
        <Modal
          wide
          title={
            record.examId
              ? "Bài thi ENW493c · " + record.term
              : "Kết quả chấm bài"
          }
          close={() => {
            if (!grading) M("");
          }}
        >
          {record.examId && (
            <div className="form mb-4">
              <div className="note">
                {record.expired ? "Hết giờ · Đã tự nộp" : "Đã nộp"} ·{" "}
                {count(record.essay)} / {record.target} từ ·{" "}
                {lengthStatus(record.target, count(record.essay))}
              </div>
              {error && <p role="alert">{error}</p>}
              {!record.essay.trim() ? (
                <p>Bài thi trống.</p>
              ) : (
                !record.grade && (
                  <button
                    disabled={grading}
                    className="primary"
                    onClick={gradeExam}
                  >
                    {grading ? (
                      <LoaderCircle className="animate-spin" />
                    ) : (
                      <Sparkles />
                    )}
                    {grading
                      ? "Đang chấm · " + gradeProgress
                      : config
                        ? "Chấm bài bằng AI"
                        : "Kết nối AI để chấm bài"}
                  </button>
                )
              )}
            </div>
          )}
          {grading && (
            <LiveGrade
              fields={marks}
              essay={record.essay}
              cancel={() => gradingTask.current?.abort()}
            />
          )}
          <Report record={record} />
        </Modal>
      )}
      {busy && (
        <Modal
          title={busy}
          close={() => {
            gradingTask.current?.abort();
            B("");
          }}
        >
          <div className="flex gap-3">
            <LoaderCircle className="animate-spin" />
            {gradeProgress || "Vui lòng chờ…"}
          </div>
          {!demo && (
            <LiveGrade
              fields={marks}
              essay={text}
              cancel={() => gradingTask.current?.abort()}
            />
          )}
        </Modal>
      )}
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
