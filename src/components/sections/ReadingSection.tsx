import { useMemo, useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import {
  BookmarkIcon,
  CheckCircle2Icon,
  CheckIcon,
  EyeIcon,
  QuoteIcon,
  RotateCcwIcon,
  XCircleIcon,
} from "lucide-react"
import type { ReadingPassage } from "@/data/types"
import { SetNavigator } from "@/components/SetNavigator"

interface ReadingSectionProps {
  part: 1 | 2
  passages: ReadingPassage[]
  mcqAnswers: Record<string, number>
  bookmarks: Record<string, boolean>
  checkedGroups: Record<string, boolean>
  onSelectAnswer: (questionId: string, optionIndex: number) => void
  onToggleBookmark: (questionId: string) => void
  onSetChecked: (groupId: string, checked: boolean) => void
  onResetGroup: (groupId: string, questionIds: string[]) => void
}

const OPTION_LETTERS = ["A", "B", "C", "D"] as const

export function ReadingSection({
  part,
  passages,
  mcqAnswers,
  bookmarks,
  checkedGroups,
  onSelectAnswer,
  onToggleBookmark,
  onSetChecked,
  onResetGroup,
}: ReadingSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0)
  const [instantMode, setInstantMode] = useState(true)

  const current = passages[activeIdx] ?? passages[0]
  const isChecked = Boolean(checkedGroups[current.id])

  const navItems = useMemo(
    () =>
      passages.map((p) => ({
        id: p.id,
        label: String(p.number).padStart(2, "0"),
        answeredCount: p.questions.filter(
          (q) => mcqAnswers[q.id] !== undefined
        ).length,
        totalCount: p.questions.length,
      })),
    [passages, mcqAnswers]
  )

  const currentScore = useMemo(() => {
    let correct = 0
    let answered = 0
    for (const q of current.questions) {
      const a = mcqAnswers[q.id]
      if (a !== undefined) {
        answered += 1
        if (a === q.answer) correct += 1
      }
    }
    return { correct, answered, total: current.questions.length }
  }, [current, mcqAnswers])

  // Render Reading Part 1 passage with live inline interactive gap pills!
  const renderPart1Passage = () => {
    const parts = current.passage.split(/(\(\d\) ______)/g)
    return parts.map((chunk, idx) => {
      const match = chunk.match(/^\((\d)\) ______$/)
      if (!match) return <span key={idx}>{chunk}</span>
      const gapNum = Number(match[1])
      const q = current.questions.find((item) => item.number === gapNum)
      if (!q) return <span key={idx}>{chunk}</span>
      const chosen = mcqAnswers[q.id]
      const reveal = isChecked || (instantMode && chosen !== undefined)
      const isRight = chosen === q.answer

      let pillClass =
        "border-[var(--gold)]/45 bg-[var(--gold-soft)] text-[var(--gold)]"
      if (reveal && chosen !== undefined) {
        pillClass = isRight
          ? "border-[var(--success)]/50 bg-[var(--success-soft)] text-[var(--success)]"
          : "border-[var(--error)]/50 bg-[var(--error-soft)] text-[var(--error)]"
      }

      return (
        <span
          key={idx}
          className={`mx-1 inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 font-medium transition-colors ${pillClass}`}
        >
          <span className="font-mono text-[11px] opacity-75">({gapNum})</span>
          <span>
            {chosen !== undefined ? q.options[chosen] : "______"}
          </span>
        </span>
      )
    })
  }

  return (
    <div className="space-y-5">
      {/* Header Bar */}
      <div className="flex flex-wrap items-end justify-between gap-3 px-1">
        <div>
          <p className="text-xs font-medium tracking-wider text-[var(--gold)] uppercase">
            Reading – Part {part} · {passages.length} bài đọc ({passages.length * 5} câu)
          </p>
          <h2 className="mt-0.5 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            {current.title}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setInstantMode((v) => !v)}
            className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
              instantMode
                ? "border-[var(--gold)]/40 bg-[var(--gold-soft)] text-[var(--gold)]"
                : "border-border bg-secondary/50 text-muted-foreground hover:text-foreground"
            }`}
          >
            {instantMode ? "Chấm ngay khi chọn" : "Chế độ thi thử"}
          </button>

          <button
            type="button"
            onClick={() => onSetChecked(current.id, !isChecked)}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/60 px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-secondary"
          >
            <EyeIcon className="size-3.5 text-[var(--gold)]" />
            {isChecked ? "Ẩn đáp án" : "Chấm & xem đáp án"}
          </button>

          <button
            type="button"
            onClick={() =>
              onResetGroup(
                current.id,
                current.questions.map((q) => q.id)
              )
            }
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/50 px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <RotateCcwIcon className="size-3.5" />
            Làm lại
          </button>
        </div>
      </div>

      {/* Set Navigator */}
      <SetNavigator
        items={navItems}
        activeIndex={activeIdx}
        onSelect={setActiveIdx}
        itemPrefix="Bài"
      />

      {/* Split Layout: Sticky Passage Left + Questions Right on Desktop */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ type: "spring", stiffness: 320, damping: 30 }}
          className="grid gap-5 lg:grid-cols-[1.08fr_1fr] lg:items-start"
        >
          {/* Passage Card */}
          <article
            data-no-swipe="true"
            className="liquid-glass rounded-3xl p-5 sm:p-7 lg:sticky lg:top-20"
          >
            <div className="mb-4 flex items-center justify-between gap-2 border-b border-border/60 pb-3">
              <p className="text-xs font-medium text-muted-foreground">
                {current.instruction}
              </p>
              <span className="shrink-0 rounded-full bg-secondary/70 px-2.5 py-0.5 font-mono text-[11px] text-foreground">
                {currentScore.correct}/{currentScore.total} đúng
              </span>
            </div>

            <div className="space-y-3 text-[15px] leading-[1.85] whitespace-pre-line text-foreground/95 select-text">
              {part === 1 ? renderPart1Passage() : current.passage}
            </div>
          </article>

          {/* Questions Column */}
          <div className="space-y-3.5">
            {current.questions.map((q) => {
              const selected = mcqAnswers[q.id]
              const showResult =
                isChecked || (instantMode && selected !== undefined)
              const isBookmarked = Boolean(bookmarks[q.id])

              return (
                <div
                  key={q.id}
                  className="liquid-glass rounded-3xl p-4 sm:p-5"
                >
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-lg bg-[var(--gold-soft)] font-mono text-xs font-semibold text-[var(--gold)]">
                        {q.number}
                      </span>
                      <p className="text-sm font-medium leading-snug text-foreground">
                        {q.prompt}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(q.id)}
                      aria-label="Đánh dấu câu hỏi"
                      className={`flex size-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                        isBookmarked
                          ? "bg-[var(--gold-soft)] text-[var(--gold)]"
                          : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                      }`}
                    >
                      <BookmarkIcon
                        className={`size-3.5 ${isBookmarked ? "fill-current" : ""}`}
                      />
                    </button>
                  </div>

                  <div className="grid gap-2">
                    {q.options.map((opt, optIdx) => {
                      const isPicked = selected === optIdx
                      const isCorrectOpt = optIdx === q.answer

                      let optStyle =
                        "border-border/70 bg-secondary/35 text-foreground/90 hover:border-[var(--gold)]/40 hover:bg-secondary/70"

                      if (showResult) {
                        if (isCorrectOpt) {
                          optStyle =
                            "border-[var(--success)]/55 bg-[var(--success-soft)] text-foreground"
                        } else if (isPicked && !isCorrectOpt) {
                          optStyle =
                            "border-[var(--error)]/55 bg-[var(--error-soft)] text-foreground"
                        } else {
                          optStyle =
                            "border-border/50 bg-secondary/20 text-muted-foreground opacity-75"
                        }
                      } else if (isPicked) {
                        optStyle =
                          "border-[var(--gold)]/65 bg-[var(--gold-soft)] text-foreground"
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => onSelectAnswer(q.id, optIdx)}
                          className={`flex min-h-[44px] w-full items-center gap-3 rounded-2xl border px-3.5 py-2.5 text-left text-sm transition-all active:scale-[0.99] ${optStyle}`}
                        >
                          <span
                            className={`flex size-6 shrink-0 items-center justify-center rounded-full font-mono text-xs font-semibold ${
                              showResult && isCorrectOpt
                                ? "bg-[var(--success)] text-[#101512]"
                                : showResult && isPicked && !isCorrectOpt
                                  ? "bg-[var(--error)] text-white"
                                  : isPicked
                                    ? "bg-[var(--gold)] text-[var(--primary-foreground)]"
                                    : "bg-background/50 text-muted-foreground"
                            }`}
                          >
                            {showResult && isCorrectOpt ? (
                              <CheckIcon className="size-3.5" />
                            ) : (
                              OPTION_LETTERS[optIdx]
                            )}
                          </span>
                          <span className="flex-1 leading-snug">{opt}</span>
                          {showResult && isPicked && isCorrectOpt && (
                            <CheckCircle2Icon className="size-4 shrink-0 text-[var(--success)]" />
                          )}
                          {showResult && isPicked && !isCorrectOpt && (
                            <XCircleIcon className="size-4 shrink-0 text-[var(--error)]" />
                          )}
                        </button>
                      )
                    })}
                  </div>

                  {/* Explanation & Evidence */}
                  <AnimatePresence>
                    {showResult && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-3 space-y-1.5 rounded-2xl border border-border/60 bg-background/40 px-3.5 py-2.5 text-xs leading-relaxed text-muted-foreground">
                          <p>
                            <span className="font-semibold text-[var(--gold)]">
                              Đáp án {OPTION_LETTERS[q.answer]}:
                            </span>{" "}
                            {q.explanation}
                          </p>
                          {q.evidence && (
                            <p className="flex items-start gap-1.5 text-[11px] italic text-foreground/75">
                              <QuoteIcon className="mt-0.5 size-3 shrink-0 text-[var(--gold)]" />
                              “{q.evidence}”
                            </p>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
