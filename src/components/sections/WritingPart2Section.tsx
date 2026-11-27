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
import type { WritingP2Item } from "@/data/types"
import { SetNavigator } from "@/components/SetNavigator"

interface WritingPart2SectionProps {
  items: WritingP2Item[]
  mcqAnswers: Record<string, number>
  bookmarks: Record<string, boolean>
  checkedGroups: Record<string, boolean>
  onSelectAnswer: (id: string, optionIndex: number) => void
  onToggleBookmark: (id: string) => void
  onSetChecked: (groupId: string, checked: boolean) => void
  onResetGroup: (groupId: string, questionIds: string[]) => void
}

const SET_SIZE = 10
const LETTERS = ["A", "B", "C", "D"] as const

export function WritingPart2Section({
  items,
  mcqAnswers,
  bookmarks,
  checkedGroups,
  onSelectAnswer,
  onToggleBookmark,
  onSetChecked,
  onResetGroup,
}: WritingPart2SectionProps) {
  const [activeSetIdx, setActiveSetIdx] = useState(0)
  const [instantMode, setInstantMode] = useState(true)

  const totalSets = Math.ceil(items.length / SET_SIZE)
  const groupId = `wp2-set-${activeSetIdx}`
  const isChecked = Boolean(checkedGroups[groupId])

  const navItems = useMemo(() => {
    return Array.from({ length: totalSets }, (_, idx) => {
      const slice = items.slice(idx * SET_SIZE, (idx + 1) * SET_SIZE)
      return {
        id: `wp2-set-${idx}`,
        label: String(idx + 1).padStart(2, "0"),
        answeredCount: slice.filter((q) => mcqAnswers[q.id] !== undefined)
          .length,
        totalCount: slice.length,
      }
    })
  }, [items, mcqAnswers, totalSets])

  const visibleItems = items.slice(
    activeSetIdx * SET_SIZE,
    (activeSetIdx + 1) * SET_SIZE
  )

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3 px-1">
        <div>
          <p className="text-xs font-medium tracking-wider text-[var(--gold)] uppercase">
            Writing – Part 2 · 100 câu sắp xếp trật tự từ (Word Order)
          </p>
          <h2 className="mt-0.5 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            Bộ đề {String(activeSetIdx + 1).padStart(2, "0")} (Câu{" "}
            {activeSetIdx * SET_SIZE + 1}–{(activeSetIdx + 1) * SET_SIZE})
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
            onClick={() => onSetChecked(groupId, !isChecked)}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/60 px-3 py-1.5 text-xs font-medium text-foreground"
          >
            <EyeIcon className="size-3.5 text-[var(--gold)]" />
            {isChecked ? "Ẩn đáp án" : "Xem đáp án"}
          </button>
          <button
            type="button"
            onClick={() =>
              onResetGroup(
                groupId,
                visibleItems.map((q) => q.id)
              )
            }
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/50 px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
          >
            <RotateCcwIcon className="size-3.5" />
            Làm lại bộ này
          </button>
        </div>
      </div>

      <SetNavigator
        items={navItems}
        activeIndex={activeSetIdx}
        onSelect={setActiveSetIdx}
        itemPrefix="Bộ"
      />

      <div className="space-y-4">
        {visibleItems.map((q) => {
          const selected = mcqAnswers[q.id]
          const showResult = isChecked || (instantMode && selected !== undefined)
          const isBookmarked = Boolean(bookmarks[q.id])

          return (
            <div key={q.id} className="liquid-glass rounded-3xl p-5">
              <div className="mb-3.5 flex items-start justify-between gap-3">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 min-w-6 items-center justify-center rounded-lg bg-[var(--gold-soft)] px-1.5 font-mono text-xs font-semibold text-[var(--gold)]">
                      #{q.number}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      Sắp xếp các cụm từ sau thành câu đúng trật tự:
                    </span>
                  </div>

                  {/* Scrambled Chunk Pills */}
                  <div className="flex flex-wrap gap-1.5">
                    {q.chunks.map((chunk, i) => (
                      <span
                        key={i}
                        className="rounded-xl border border-border/70 bg-secondary/65 px-2.5 py-1 text-xs font-medium text-foreground"
                      >
                        {chunk}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleBookmark(q.id)}
                  aria-label="Đánh dấu"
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

              <div className="grid gap-2">
                {q.options.map((opt, idx) => {
                  const isPicked = selected === idx
                  const isCorrect = idx === q.answer

                  let style =
                    "border-border/70 bg-secondary/35 text-foreground/90 hover:border-[var(--gold)]/45 hover:bg-secondary/65"
                  if (showResult) {
                    if (isCorrect)
                      style =
                        "border-[var(--success)]/60 bg-[var(--success-soft)] text-foreground"
                    else if (isPicked)
                      style =
                        "border-[var(--error)]/60 bg-[var(--error-soft)] text-foreground"
                    else style = "border-border/45 bg-secondary/20 opacity-65"
                  } else if (isPicked) {
                    style =
                      "border-[var(--gold)]/65 bg-[var(--gold-soft)] text-foreground"
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => onSelectAnswer(q.id, idx)}
                      className={`flex min-h-[44px] w-full items-center gap-3 rounded-2xl border px-3.5 py-2.5 text-left text-sm transition-all active:scale-[0.99] ${style}`}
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
                      <span className="flex-1 leading-snug">{opt}</span>
                      {showResult && isPicked && isCorrect && (
                        <CheckCircle2Icon className="size-4 shrink-0 text-[var(--success)]" />
                      )}
                      {showResult && isPicked && !isCorrect && (
                        <XCircleIcon className="size-4 shrink-0 text-[var(--error)]" />
                      )}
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
