import { useMemo, useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import {
  BookmarkIcon,
  CheckCircle2Icon,
  EyeIcon,
  LightbulbIcon,
  Volume2Icon,
} from "lucide-react"
import type { WritingP1Item } from "@/data/types"
import { isTtsSupported, speakText } from "@/lib/speech"
import { SetNavigator } from "@/components/SetNavigator"

interface WritingPart1SectionProps {
  items: WritingP1Item[]
  drafts: Record<string, string>
  bookmarks: Record<string, boolean>
  onChangeDraft: (id: string, value: string) => void
  onToggleBookmark: (id: string) => void
}

const SET_SIZE = 10

function evaluateSentence(text: string) {
  const trimmed = text.trim()
  if (!trimmed) return null
  const words = trimmed.split(/\s+/).filter(Boolean)
  const startsUpper = /^[A-Z]/.test(trimmed)
  const endsPunct = /[.!?]$/.test(trimmed)
  const hasMinWords = words.length >= 5
  const sentenceCount = trimmed
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter(Boolean).length
  const isSingleSentence = sentenceCount === 1

  const passed = startsUpper && endsPunct && hasMinWords && isSingleSentence
  const notes: string[] = []
  if (!startsUpper) notes.push("Cần viết hoa chữ cái đầu câu")
  if (!endsPunct) notes.push("Thiếu dấu chấm kết thúc câu (.)")
  if (!hasMinWords) notes.push("Nên viết đầy đủ chủ ngữ + vị ngữ (tối thiểu 5 từ)")
  if (!isSingleSentence) notes.push("Đề yêu cầu viết ĐÚNG 1 câu hoàn chỉnh")

  return { passed, wordCount: words.length, notes }
}

export function WritingPart1Section({
  items,
  drafts,
  bookmarks,
  onChangeDraft,
  onToggleBookmark,
}: WritingPart1SectionProps) {
  const [activeSetIdx, setActiveSetIdx] = useState(0)
  const [revealed, setRevealed] = useState<Record<string, boolean>>({})

  const totalSets = Math.ceil(items.length / SET_SIZE)

  const navItems = useMemo(() => {
    return Array.from({ length: totalSets }, (_, idx) => {
      const slice = items.slice(idx * SET_SIZE, (idx + 1) * SET_SIZE)
      return {
        id: `wp1-set-${idx}`,
        label: String(idx + 1).padStart(2, "0"),
        answeredCount: slice.filter((x) => (drafts[x.id] ?? "").trim().length >= 8)
          .length,
        totalCount: slice.length,
      }
    })
  }, [items, drafts, totalSets])

  const visibleItems = items.slice(
    activeSetIdx * SET_SIZE,
    (activeSetIdx + 1) * SET_SIZE
  )

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3 px-1">
        <div>
          <p className="text-xs font-medium tracking-wider text-[var(--gold)] uppercase">
            Writing – Part 1 · 100 câu viết 1 câu hoàn chỉnh
          </p>
          <h2 className="mt-0.5 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            Bộ đề {String(activeSetIdx + 1).padStart(2, "0")} (Câu{" "}
            {activeSetIdx * SET_SIZE + 1}–{(activeSetIdx + 1) * SET_SIZE})
          </h2>
        </div>

        <button
          type="button"
          onClick={() => {
            const allOpen = visibleItems.every((it) => revealed[it.id])
            const next: Record<string, boolean> = { ...revealed }
            for (const it of visibleItems) next[it.id] = !allOpen
            setRevealed(next)
          }}
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/60 px-3.5 py-1.5 text-xs font-medium text-foreground hover:bg-secondary"
        >
          <EyeIcon className="size-3.5 text-[var(--gold)]" />
          Hiện / Ẩn tất cả câu mẫu
        </button>
      </div>

      <SetNavigator
        items={navItems}
        activeIndex={activeSetIdx}
        onSelect={setActiveSetIdx}
        itemPrefix="Bộ"
      />

      <div className="space-y-3.5">
        {visibleItems.map((item) => {
          const val = drafts[item.id] ?? ""
          const check = evaluateSentence(val)
          const isOpen = Boolean(revealed[item.id])
          const isBookmarked = Boolean(bookmarks[item.id])

          return (
            <div key={item.id} className="liquid-glass rounded-3xl p-5">
              <div className="mb-3 flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-6 min-w-6 shrink-0 items-center justify-center rounded-lg bg-[var(--gold-soft)] px-1.5 font-mono text-xs font-semibold text-[var(--gold)]">
                      {item.number}
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-foreground sm:text-base">
                        {item.question}
                      </h3>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {item.vietnameseMeaning}
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleBookmark(item.id)}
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

              <textarea
                rows={2}
                value={val}
                onChange={(e) => onChangeDraft(item.id, e.target.value)}
                placeholder="Write ONE complete sentence here... (Viết 1 câu hoàn chỉnh bắt đầu bằng chữ hoa và kết thúc bằng dấu chấm)"
                className="w-full resize-none rounded-2xl border border-border bg-background/55 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/75 outline-none transition-colors focus:border-[var(--gold)]"
              />

              {/* Live Feedback & Controls */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  {check ? (
                    check.passed ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[var(--success-soft)] px-2.5 py-1 font-medium text-[var(--success)]">
                        <CheckCircle2Icon className="size-3.5" />
                        Đạt cấu trúc 1 câu chuẩn ({check.wordCount} từ)
                      </span>
                    ) : (
                      <span className="text-xs text-[var(--gold)]">
                        Gợi ý chỉnh: {check.notes.join(" · ")}
                      </span>
                    )
                  ) : (
                    <span className="inline-flex items-center gap-1 text-muted-foreground">
                      <LightbulbIcon className="size-3.5 text-[var(--gold)]" />
                      Khung câu: <code className="font-mono text-[11px]">{item.structureHint}</code>
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setRevealed((prev) => ({
                      ...prev,
                      [item.id]: !prev[item.id],
                    }))
                  }
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full bg-[var(--gold-soft)] px-3.5 py-1 text-xs font-semibold text-[var(--gold)] hover:brightness-110"
                >
                  <EyeIcon className="size-3.5" />
                  {isOpen ? "Ẩn câu mẫu" : "Xem câu mẫu"}
                </button>
              </div>

              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--gold)]/25 bg-background/45 px-4 py-3">
                      <p className="flex-1 text-sm text-foreground">
                        <span className="mr-1.5 text-xs font-semibold text-[var(--gold)]">
                          Câu mẫu chuẩn:
                        </span>
                        {item.sampleAnswer}
                      </p>
                      {isTtsSupported() && (
                        <button
                          type="button"
                          onClick={() =>
                            speakText(item.sampleAnswer, { accent: "en-GB" })
                          }
                          className="inline-flex shrink-0 items-center gap-1 rounded-full border border-border/70 bg-secondary/60 px-2.5 py-1 text-[11px] font-medium text-foreground hover:bg-secondary"
                        >
                          <Volume2Icon className="size-3 text-[var(--gold)]" />
                          Nghe
                        </button>
                      )}
                    </div>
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
