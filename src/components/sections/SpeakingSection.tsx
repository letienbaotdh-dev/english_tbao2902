import { useMemo, useRef, useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import {
  BookmarkIcon,
  CheckCircle2Icon,
  EyeIcon,
  MicIcon,
  SearchIcon,
  SquareIcon,
  Volume2Icon,
} from "lucide-react"
import type { SpeakingItem } from "@/data/types"
import {
  createSpeechRecognizer,
  isSttSupported,
  isTtsSupported,
  speakText,
  stopSpeaking,
  type Accent,
} from "@/lib/speech"
import { SetNavigator } from "@/components/SetNavigator"

interface SpeakingSectionProps {
  items: SpeakingItem[]
  speakingDone: Record<string, boolean>
  bookmarks: Record<string, boolean>
  onToggleDone: (id: string) => void
  onToggleBookmark: (id: string) => void
}

const SET_SIZE = 10

export function SpeakingSection({
  items,
  speakingDone,
  bookmarks,
  onToggleDone,
  onToggleBookmark,
}: SpeakingSectionProps) {
  const [activeSetIdx, setActiveSetIdx] = useState(0)
  const [search, setSearch] = useState("")
  const [accent, setAccent] = useState<Accent>("en-GB")
  const [revealed, setRevealed] = useState<Record<string, boolean>>({})
  const [speakingId, setSpeakingId] = useState<string | null>(null)
  const [recordingId, setRecordingId] = useState<string | null>(null)
  const [transcripts, setTranscripts] = useState<Record<string, string>>({})
  const recognizerRef = useRef<{ start: () => void; stop: () => void } | null>(
    null
  )

  const totalSets = Math.ceil(items.length / SET_SIZE)

  const navItems = useMemo(() => {
    return Array.from({ length: totalSets }, (_, idx) => {
      const slice = items.slice(idx * SET_SIZE, (idx + 1) * SET_SIZE)
      return {
        id: `spk-set-${idx}`,
        label: String(idx + 1).padStart(2, "0"),
        answeredCount: slice.filter((x) => speakingDone[x.id]).length,
        totalCount: slice.length,
      }
    })
  }, [items, speakingDone, totalSets])

  const visibleItems = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (q) {
      return items.filter(
        (item) =>
          item.question.toLowerCase().includes(q) ||
          item.vietnameseMeaning.toLowerCase().includes(q) ||
          item.topic.toLowerCase().includes(q) ||
          String(item.number) === q
      )
    }
    return items.slice(activeSetIdx * SET_SIZE, (activeSetIdx + 1) * SET_SIZE)
  }, [items, activeSetIdx, search])

  const handlePlay = (id: string, text: string) => {
    if (speakingId === id) {
      stopSpeaking()
      setSpeakingId(null)
      return
    }
    speakText(text, {
      accent,
      rate: 0.96,
      onStart: () => setSpeakingId(id),
      onEnd: () => setSpeakingId(null),
      onError: () => setSpeakingId(null),
    })
  }

  const handleRecord = (itemId: string) => {
    if (recordingId === itemId) {
      recognizerRef.current?.stop()
      setRecordingId(null)
      return
    }
    recognizerRef.current?.stop()
    const rec = createSpeechRecognizer(accent, {
      onTranscript: (text) => {
        setTranscripts((prev) => ({ ...prev, [itemId]: text }))
      },
      onError: () => setRecordingId(null),
      onEnd: () => setRecordingId(null),
    })
    if (!rec) return
    recognizerRef.current = rec
    setRecordingId(itemId)
    rec.start()
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3 px-1">
        <div>
          <p className="text-xs font-medium tracking-wider text-[var(--gold)] uppercase">
            Speaking · 200 câu hỏi phản xạ (20 bộ × 10 câu)
          </p>
          <h2 className="mt-0.5 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            {search.trim()
              ? `Kết quả tìm kiếm (${visibleItems.length} câu)`
              : `Bộ đề Speaking ${String(activeSetIdx + 1).padStart(2, "0")} (Câu ${activeSetIdx * SET_SIZE + 1}–${Math.min(items.length, (activeSetIdx + 1) * SET_SIZE)})`}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm câu hỏi / chủ đề..."
              className="h-9 w-48 rounded-full border border-border bg-secondary/55 pr-3 pl-8 text-xs text-foreground placeholder:text-muted-foreground outline-none focus:border-[var(--gold)] sm:w-56"
            />
          </div>

          <div className="flex items-center rounded-full border border-border/70 bg-secondary/50 p-0.5 text-xs">
            {(["en-GB", "en-US"] as const).map((acc) => (
              <button
                key={acc}
                type="button"
                onClick={() => setAccent(acc)}
                className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${
                  accent === acc
                    ? "bg-background/85 text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {acc === "en-GB" ? "UK" : "US"}
              </button>
            ))}
          </div>
        </div>
      </div>

      {!search.trim() && (
        <SetNavigator
          items={navItems}
          activeIndex={activeSetIdx}
          onSelect={setActiveSetIdx}
          itemPrefix="Bộ"
        />
      )}

      <div className="grid gap-3.5 md:grid-cols-2">
        {visibleItems.map((item) => {
          const isOpen = Boolean(revealed[item.id])
          const isDone = Boolean(speakingDone[item.id])
          const isBookmarked = Boolean(bookmarks[item.id])
          const spoken = transcripts[item.id]

          return (
            <div
              key={item.id}
              className="liquid-glass flex flex-col justify-between rounded-3xl p-5"
            >
              <div>
                <div className="mb-2.5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 min-w-6 items-center justify-center rounded-lg bg-[var(--gold-soft)] px-1.5 font-mono text-xs font-semibold text-[var(--gold)]">
                      #{item.number}
                    </span>
                    <span className="rounded-full border border-border/60 bg-secondary/55 px-2.5 py-0.5 text-[11px] text-muted-foreground">
                      {item.topic}
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onToggleDone(item.id)}
                      title="Đánh dấu đã luyện xong"
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
                        isDone
                          ? "bg-[var(--success-soft)] text-[var(--success)]"
                          : "bg-secondary/55 text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <CheckCircle2Icon className="size-3.5" />
                      {isDone ? "Đã thuộc" : "Đánh dấu"}
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(item.id)}
                      aria-label="Lưu câu hỏi"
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

                <h3 className="text-[15px] font-semibold leading-snug text-foreground">
                  {item.question}
                </h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  {item.vietnameseMeaning}
                </p>
              </div>

              {/* Action Row */}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {isTtsSupported() && (
                  <button
                    type="button"
                    onClick={() => handlePlay(`q-${item.id}`, item.question)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-border/70 bg-secondary/55 px-3 py-1.5 text-xs font-medium text-foreground hover:bg-secondary"
                  >
                    {speakingId === `q-${item.id}` ? (
                      <SquareIcon className="size-3 fill-current text-[var(--gold)]" />
                    ) : (
                      <Volume2Icon className="size-3.5 text-[var(--gold)]" />
                    )}
                    Nghe câu hỏi
                  </button>
                )}

                {isSttSupported() && (
                  <button
                    type="button"
                    onClick={() => handleRecord(item.id)}
                    className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                      recordingId === item.id
                        ? "border-[var(--error)] bg-[var(--error-soft)] text-[var(--error)]"
                        : "border-border/70 bg-secondary/55 text-foreground hover:bg-secondary"
                    }`}
                  >
                    <MicIcon
                      className={`size-3.5 ${
                        recordingId === item.id ? "animate-pulse" : "text-[var(--gold)]"
                      }`}
                    />
                    {recordingId === item.id ? "Đang nghe..." : "Tập nói"}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() =>
                    setRevealed((prev) => ({
                      ...prev,
                      [item.id]: !prev[item.id],
                    }))
                  }
                  className="ml-auto inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[var(--gold-soft)] px-3.5 py-1.5 text-xs font-semibold text-[var(--gold)] transition-colors hover:brightness-110"
                >
                  <EyeIcon className="size-3.5" />
                  {isOpen ? "Ẩn gợi ý" : "Đáp án mẫu"}
                </button>
              </div>

              {spoken && (
                <div className="mt-3 rounded-2xl border border-border/60 bg-secondary/40 px-3 py-2 text-xs text-foreground/90">
                  <span className="font-semibold text-[var(--gold)]">
                    Bạn vừa nói:{" "}
                  </span>
                  “{spoken}”
                </div>
              )}

              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-3 space-y-2 rounded-2xl border border-[var(--gold)]/25 bg-background/45 p-3.5">
                      <p className="text-sm leading-relaxed text-foreground">
                        “{item.sampleAnswer}”
                      </p>
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        <span className="text-[11px] text-muted-foreground">
                          Cụm từ ăn điểm:{" "}
                          <strong className="text-[var(--gold)]">
                            {item.keyPhrase}
                          </strong>
                        </span>
                        {isTtsSupported() && (
                          <button
                            type="button"
                            onClick={() =>
                              handlePlay(`a-${item.id}`, item.sampleAnswer)
                            }
                            className="inline-flex items-center gap-1 rounded-full border border-border/70 bg-secondary/60 px-2.5 py-1 text-[11px] font-medium text-foreground hover:bg-secondary"
                          >
                            <Volume2Icon className="size-3 text-[var(--gold)]" />
                            {speakingId === `a-${item.id}`
                              ? "Dừng"
                              : "Nghe câu mẫu"}
                          </button>
                        )}
                      </div>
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
