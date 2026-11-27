import { useMemo, useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import {
  BookmarkIcon,
  CheckCircle2Icon,
  CheckIcon,
  EyeIcon,
  RotateCcwIcon,
  XCircleIcon,
} from "lucide-react"
import type {
  ListeningGapTest,
  ListeningMcqTest,
  ListeningTfTest,
} from "@/data/types"
import { isGapCorrect } from "@/lib/storage"
import { AudioPlayerCard } from "@/components/AudioPlayerCard"
import { SetNavigator } from "@/components/SetNavigator"

const LETTERS = ["A", "B", "C"] as const

interface ListeningP1Props {
  tests: ListeningMcqTest[]
  mcqAnswers: Record<string, number>
  bookmarks: Record<string, boolean>
  checkedGroups: Record<string, boolean>
  onSelectAnswer: (questionId: string, optionIndex: number) => void
  onToggleBookmark: (questionId: string) => void
  onSetChecked: (groupId: string, checked: boolean) => void
  onResetGroup: (groupId: string, questionIds: string[]) => void
}

export function ListeningPart1View({
  tests,
  mcqAnswers,
  bookmarks,
  checkedGroups,
  onSelectAnswer,
  onToggleBookmark,
  onSetChecked,
  onResetGroup,
}: ListeningP1Props) {
  const [activeIdx, setActiveIdx] = useState(0)
  const [instantMode, setInstantMode] = useState(true)
  const current = tests[activeIdx] ?? tests[0]
  const isChecked = Boolean(checkedGroups[current.id])

  const navItems = useMemo(
    () =>
      tests.map((t) => ({
        id: t.id,
        label: String(t.number).padStart(2, "0"),
        answeredCount: t.questions.filter((q) => mcqAnswers[q.id] !== undefined)
          .length,
        totalCount: t.questions.length,
      })),
    [tests, mcqAnswers]
  )

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3 px-1">
        <div>
          <p className="text-xs font-medium tracking-wider text-[var(--gold)] uppercase">
            Listening – Part 1 · 20 bài nghe trắc nghiệm (100 câu)
          </p>
          <h2 className="mt-0.5 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            Bài nghe {String(current.number).padStart(2, "0")}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setInstantMode((v) => !v)}
            className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
              instantMode
                ? "border-[var(--gold)]/40 bg-[var(--gold-soft)] text-[var(--gold)]"
                : "border-border bg-secondary/50 text-muted-foreground"
            }`}
          >
            {instantMode ? "Chấm ngay" : "Thi thử"}
          </button>
          <button
            type="button"
            onClick={() => onSetChecked(current.id, !isChecked)}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/60 px-3 py-1.5 text-xs font-medium text-foreground"
          >
            <EyeIcon className="size-3.5 text-[var(--gold)]" />
            {isChecked ? "Ẩn đáp án" : "Xem đáp án"}
          </button>
          <button
            type="button"
            onClick={() =>
              onResetGroup(
                current.id,
                current.questions.map((q) => q.id)
              )
            }
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/50 px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
          >
            <RotateCcwIcon className="size-3.5" />
            Làm lại
          </button>
        </div>
      </div>

      <SetNavigator
        items={navItems}
        activeIndex={activeIdx}
        onSelect={setActiveIdx}
        itemPrefix="Bài"
      />

      <AudioPlayerCard
        key={current.id}
        audioFile={current.audioFile}
        transcript={current.transcript}
        instruction={current.instruction}
        example={current.example}
      />

      <div className="grid gap-3.5 md:grid-cols-2">
        {current.questions.map((q) => {
          const selected = mcqAnswers[q.id]
          const showResult = isChecked || (instantMode && selected !== undefined)
          const isBookmarked = Boolean(bookmarks[q.id])

          return (
            <div key={q.id} className="liquid-glass rounded-3xl p-4 sm:p-5">
              <div className="mb-3 flex items-start justify-between gap-2">
                <div className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-lg bg-[var(--gold-soft)] font-mono text-xs font-semibold text-[var(--gold)]">
                    {q.number}
                  </span>
                  <p className="text-sm font-medium text-foreground">
                    {q.prompt}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleBookmark(q.id)}
                  aria-label="Đánh dấu câu hỏi"
                  className={`flex size-8 shrink-0 items-center justify-center rounded-full ${
                    isBookmarked
                      ? "bg-[var(--gold-soft)] text-[var(--gold)]"
                      : "text-muted-foreground hover:bg-secondary"
                  }`}
                >
                  <BookmarkIcon
                    className={`size-3.5 ${isBookmarked ? "fill-current" : ""}`}
                  />
                </button>
              </div>

              <div className="space-y-2">
                {q.options.map((opt, idx) => {
                  const isPicked = selected === idx
                  const isCorrect = idx === q.answer
                  let style =
                    "border-border/70 bg-secondary/35 text-foreground/90 hover:border-[var(--gold)]/40"
                  if (showResult) {
                    if (isCorrect)
                      style =
                        "border-[var(--success)]/55 bg-[var(--success-soft)] text-foreground"
                    else if (isPicked)
                      style =
                        "border-[var(--error)]/55 bg-[var(--error-soft)] text-foreground"
                    else style = "border-border/45 bg-secondary/20 opacity-70"
                  } else if (isPicked) {
                    style =
                      "border-[var(--gold)]/65 bg-[var(--gold-soft)] text-foreground"
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => onSelectAnswer(q.id, idx)}
                      className={`flex min-h-[42px] w-full items-center gap-3 rounded-2xl border px-3.5 py-2 text-left text-sm transition-all active:scale-[0.99] ${style}`}
                    >
                      <span
                        className={`flex size-6 shrink-0 items-center justify-center rounded-full font-mono text-xs font-semibold ${
                          showResult && isCorrect
                            ? "bg-[var(--success)] text-[#101512]"
                            : showResult && isPicked && !isCorrect
                              ? "bg-[var(--error)] text-white"
                              : isPicked
                                ? "bg-[var(--gold)] text-[var(--primary-foreground)]"
                                : "bg-background/50 text-muted-foreground"
                        }`}
                      >
                        {showResult && isCorrect ? (
                          <CheckIcon className="size-3.5" />
                        ) : (
                          LETTERS[idx]
                        )}
                      </span>
                      <span className="flex-1">{opt}</span>
                    </button>
                  )
                })}
              </div>

              <AnimatePresence>
                {showResult && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="mt-3 rounded-2xl border border-border/60 bg-background/40 px-3.5 py-2.5 text-xs leading-relaxed text-muted-foreground">
                      <span className="font-semibold text-[var(--gold)]">
                        Đáp án {LETTERS[q.answer]}:
                      </span>{" "}
                      {q.explanation}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </div>
  )
}

interface ListeningP2Props {
  tests: ListeningTfTest[]
  tfAnswers: Record<string, boolean>
  bookmarks: Record<string, boolean>
  checkedGroups: Record<string, boolean>
  onSelectAnswer: (questionId: string, value: boolean) => void
  onToggleBookmark: (questionId: string) => void
  onSetChecked: (groupId: string, checked: boolean) => void
  onResetGroup: (groupId: string, questionIds: string[]) => void
}

export function ListeningPart2View({
  tests,
  tfAnswers,
  bookmarks,
  checkedGroups,
  onSelectAnswer,
  onToggleBookmark,
  onSetChecked,
  onResetGroup,
}: ListeningP2Props) {
  const [activeIdx, setActiveIdx] = useState(0)
  const [instantMode, setInstantMode] = useState(true)
  const current = tests[activeIdx] ?? tests[0]
  const isChecked = Boolean(checkedGroups[current.id])

  const navItems = useMemo(
    () =>
      tests.map((t) => ({
        id: t.id,
        label: String(t.number).padStart(2, "0"),
        answeredCount: t.questions.filter((q) => tfAnswers[q.id] !== undefined)
          .length,
        totalCount: t.questions.length,
      })),
    [tests, tfAnswers]
  )

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3 px-1">
        <div>
          <p className="text-xs font-medium tracking-wider text-[var(--gold)] uppercase">
            Listening – Part 2 · 14 bài nghe True / False (70 câu)
          </p>
          <h2 className="mt-0.5 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            Bài nghe {String(current.number).padStart(2, "0")}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setInstantMode((v) => !v)}
            className={`rounded-full border px-3 py-1.5 text-xs font-medium ${
              instantMode
                ? "border-[var(--gold)]/40 bg-[var(--gold-soft)] text-[var(--gold)]"
                : "border-border bg-secondary/50 text-muted-foreground"
            }`}
          >
            {instantMode ? "Chấm ngay" : "Thi thử"}
          </button>
          <button
            type="button"
            onClick={() => onSetChecked(current.id, !isChecked)}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/60 px-3 py-1.5 text-xs font-medium text-foreground"
          >
            <EyeIcon className="size-3.5 text-[var(--gold)]" />
            {isChecked ? "Ẩn đáp án" : "Xem đáp án"}
          </button>
          <button
            type="button"
            onClick={() =>
              onResetGroup(
                current.id,
                current.questions.map((q) => q.id)
              )
            }
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/50 px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
          >
            <RotateCcwIcon className="size-3.5" />
            Làm lại
          </button>
        </div>
      </div>

      <SetNavigator
        items={navItems}
        activeIndex={activeIdx}
        onSelect={setActiveIdx}
        itemPrefix="Bài"
      />

      <AudioPlayerCard
        key={current.id}
        audioFile={current.audioFile}
        transcript={current.transcript}
        instruction={current.instruction}
        example="You hear “I am twelve.” Statement: The speaker is twelve. → Answer: True."
      />

      <div className="space-y-3">
        {current.questions.map((q) => {
          const picked = tfAnswers[q.id]
          const showResult = isChecked || (instantMode && picked !== undefined)
          const isBookmarked = Boolean(bookmarks[q.id])

          return (
            <div key={q.id} className="liquid-glass rounded-3xl p-4 sm:p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-lg bg-[var(--gold-soft)] font-mono text-xs font-semibold text-[var(--gold)]">
                    {q.number}
                  </span>
                  <p className="text-sm font-medium leading-relaxed text-foreground">
                    {q.statement}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2 pl-8 sm:pl-0">
                  {[
                    { val: true, label: "A. True" },
                    { val: false, label: "B. False" },
                  ].map((btn) => {
                    const isPicked = picked === btn.val
                    const isCorrect = q.answer === btn.val
                    let cls =
                      "border-border/70 bg-secondary/45 text-foreground hover:border-[var(--gold)]/45"
                    if (showResult) {
                      if (isCorrect)
                        cls =
                          "border-[var(--success)]/60 bg-[var(--success-soft)] text-[var(--success)] font-semibold"
                      else if (isPicked)
                        cls =
                          "border-[var(--error)]/60 bg-[var(--error-soft)] text-[var(--error)]"
                      else cls = "border-border/45 bg-secondary/20 opacity-60"
                    } else if (isPicked) {
                      cls =
                        "border-[var(--gold)] bg-[var(--gold-soft)] text-[var(--gold)] font-semibold"
                    }
                    return (
                      <button
                        key={btn.label}
                        type="button"
                        onClick={() => onSelectAnswer(q.id, btn.val)}
                        className={`min-h-[40px] rounded-xl border px-3.5 py-2 text-xs transition-all active:scale-95 ${cls}`}
                      >
                        {btn.label}
                      </button>
                    )
                  })}

                  <button
                    type="button"
                    onClick={() => onToggleBookmark(q.id)}
                    aria-label="Đánh dấu"
                    className={`flex size-9 items-center justify-center rounded-xl ${
                      isBookmarked
                        ? "bg-[var(--gold-soft)] text-[var(--gold)]"
                        : "text-muted-foreground hover:bg-secondary"
                    }`}
                  >
                    <BookmarkIcon
                      className={`size-3.5 ${isBookmarked ? "fill-current" : ""}`}
                    />
                  </button>
                </div>
              </div>

              <AnimatePresence>
                {showResult && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="mt-3 rounded-2xl border border-border/60 bg-background/40 px-3.5 py-2.5 text-xs leading-relaxed text-muted-foreground">
                      {q.explanation}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </div>
  )
}

interface ListeningP3Props {
  tests: ListeningGapTest[]
  gapAnswers: Record<string, string>
  bookmarks: Record<string, boolean>
  checkedGroups: Record<string, boolean>
  onChangeGap: (questionId: string, value: string) => void
  onToggleBookmark: (questionId: string) => void
  onSetChecked: (groupId: string, checked: boolean) => void
  onResetGroup: (groupId: string, questionIds: string[]) => void
}

export function ListeningPart3View({
  tests,
  gapAnswers,
  bookmarks,
  checkedGroups,
  onChangeGap,
  onToggleBookmark,
  onSetChecked,
  onResetGroup,
}: ListeningP3Props) {
  const [activeIdx, setActiveIdx] = useState(0)
  const current = tests[activeIdx] ?? tests[0]
  const isChecked = Boolean(checkedGroups[current.id])

  const navItems = useMemo(
    () =>
      tests.map((t) => ({
        id: t.id,
        label: String(t.number).padStart(2, "0"),
        answeredCount: t.questions.filter(
          (q) => (gapAnswers[q.id] ?? "").trim().length > 0
        ).length,
        totalCount: t.questions.length,
      })),
    [tests, gapAnswers]
  )

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3 px-1">
        <div>
          <p className="text-xs font-medium tracking-wider text-[var(--gold)] uppercase">
            Listening – Part 3 · 12 bài nghe điền 1 từ (60 câu)
          </p>
          <h2 className="mt-0.5 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            Bài nghe {String(current.number).padStart(2, "0")}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onSetChecked(current.id, !isChecked)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--gold)] px-4 py-1.5 text-xs font-semibold text-[var(--primary-foreground)] transition-transform active:scale-95"
          >
            <EyeIcon className="size-3.5" />
            {isChecked ? "Ẩn đáp án" : "Chấm bài & hiện đáp án"}
          </button>
          <button
            type="button"
            onClick={() =>
              onResetGroup(
                current.id,
                current.questions.map((q) => q.id)
              )
            }
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/50 px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
          >
            <RotateCcwIcon className="size-3.5" />
            Xóa đáp án
          </button>
        </div>
      </div>

      <SetNavigator
        items={navItems}
        activeIndex={activeIdx}
        onSelect={setActiveIdx}
        itemPrefix="Bài"
      />

      <AudioPlayerCard
        key={current.id}
        audioFile={current.audioFile}
        transcript={current.transcript}
        instruction={current.instruction}
        example="You hear “I have six bags.” → I have ______ bags. Answer: six."
      />

      <div className="space-y-3">
        {current.questions.map((q) => {
          const val = gapAnswers[q.id] ?? ""
          const correct = isGapCorrect(val, q.answer, q.accepted)
          const isBookmarked = Boolean(bookmarks[q.id])
          const parts = q.sentence.split("______")

          return (
            <div key={q.id} className="liquid-glass rounded-3xl p-4 sm:p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-1 flex-wrap items-center gap-y-2 text-sm leading-relaxed text-foreground">
                  <span className="mr-2.5 flex size-6 shrink-0 items-center justify-center rounded-lg bg-[var(--gold-soft)] font-mono text-xs font-semibold text-[var(--gold)]">
                    {q.number}
                  </span>
                  <span>{parts[0]}</span>
                  <input
                    type="text"
                    value={val}
                    onChange={(e) => onChangeGap(q.id, e.target.value)}
                    placeholder="Nhập 1 từ..."
                    aria-label={`Câu ${q.number}`}
                    className={`mx-2 inline-block w-36 rounded-xl border bg-background/60 px-3 py-1.5 font-mono text-sm outline-none transition-colors focus:border-[var(--gold)] sm:w-44 ${
                      isChecked
                        ? correct
                          ? "border-[var(--success)] bg-[var(--success-soft)] text-[var(--success)]"
                          : "border-[var(--error)] bg-[var(--error-soft)] text-[var(--error)]"
                        : "border-border text-foreground"
                    }`}
                  />
                  <span>{parts[1]}</span>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  {isChecked &&
                    (correct ? (
                      <CheckCircle2Icon className="size-4 text-[var(--success)]" />
                    ) : (
                      <XCircleIcon className="size-4 text-[var(--error)]" />
                    ))}
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(q.id)}
                    aria-label="Đánh dấu"
                    className={`flex size-8 items-center justify-center rounded-full ${
                      isBookmarked
                        ? "bg-[var(--gold-soft)] text-[var(--gold)]"
                        : "text-muted-foreground hover:bg-secondary"
                    }`}
                  >
                    <BookmarkIcon
                      className={`size-3.5 ${isBookmarked ? "fill-current" : ""}`}
                    />
                  </button>
                </div>
              </div>

              <AnimatePresence>
                {isChecked && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="mt-3 rounded-2xl border border-border/60 bg-background/40 px-3.5 py-2.5 text-xs leading-relaxed text-muted-foreground">
                      <span className="font-semibold text-[var(--gold)]">
                        Đáp án chuẩn: {q.answer}
                      </span>{" "}
                      — {q.explanation}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </div>
  )
}
