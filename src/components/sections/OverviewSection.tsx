import { motion } from "motion/react"
import {
  ArrowRightIcon,
  BookOpenIcon,
  BookmarkIcon,
  CheckCircle2Icon,
  HandIcon,
  HeadphonesIcon,
  MicIcon,
  PenLineIcon,
  SparklesIcon,
} from "lucide-react"
import { SECTIONS, type SectionId } from "@/data/types"
import type { SectionProgress } from "@/lib/storage"

interface OverviewSectionProps {
  progressBySection: Record<SectionId, SectionProgress>
  bookmarkCount: number
  onSelectSection: (section: SectionId) => void
  onOpenSidebar: () => void
}

function getSkillIcon(group: string) {
  switch (group) {
    case "reading":
      return BookOpenIcon
    case "listening":
      return HeadphonesIcon
    case "speaking":
      return MicIcon
    case "writing":
      return PenLineIcon
    default:
      return SparklesIcon
  }
}

export function OverviewSection({
  progressBySection,
  bookmarkCount,
  onSelectSection,
  onOpenSidebar,
}: OverviewSectionProps) {
  const overall = progressBySection.overview
  const practiceSections = SECTIONS.filter((s) => s.id !== "overview")

  const accuracy =
    overall.answered > 0
      ? Math.round((overall.correct / overall.answered) * 100)
      : 0

  return (
    <div className="space-y-6">
      {/* Hero Banner — Warm Obsidian & Champagne Editorial */}
      <section className="liquid-glass overflow-hidden rounded-3xl p-6 sm:p-8">
        <div className="grid gap-6 lg:grid-cols-[1.35fr_0.85fr] lg:items-center">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--gold)]/30 bg-[var(--gold-soft)] px-3 py-1 text-xs font-medium text-[var(--gold)]">
              <SparklesIcon className="size-3.5" />
              Ngân hàng câu hỏi Tiếng Anh 1 · Đáp án đã kiểm định
            </div>

            <h1 className="text-2xl leading-tight font-semibold tracking-tight text-foreground sm:text-4xl">
              Ôn luyện trọn bộ{" "}
              <span className="font-serif text-3xl font-normal italic text-[var(--gold)] sm:text-5xl">
                830 câu hỏi
              </span>{" "}
              theo từng kỹ năng
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Phân tách rõ ràng 8 chuyên mục Reading, Listening, Speaking và
              Writing kèm giải thích chi tiết, giọng đọc AI Anh-Anh / Anh-Mỹ và
              câu trả lời mẫu chuẩn xác.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onSelectSection("reading-p1")}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--gold)] px-5 py-2.5 text-sm font-semibold text-[var(--primary-foreground)] shadow-md transition-transform hover:brightness-105 active:scale-95"
              >
                Bắt đầu ôn ngay
                <ArrowRightIcon className="size-4" />
              </button>

              <button
                type="button"
                onClick={onOpenSidebar}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-border bg-secondary/60 px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
              >
                Mở menu thanh bên
              </button>
            </div>
          </div>

          {/* Live Metrics Glass Panel */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-border/70 bg-secondary/45 p-4">
              <p className="text-xs text-muted-foreground">Đã hoàn thành</p>
              <p className="mt-1.5 font-mono text-2xl font-semibold text-foreground">
                {overall.answered}
                <span className="text-sm font-normal text-muted-foreground">
                  /{overall.total}
                </span>
              </p>
              <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-[var(--gold)] transition-all duration-500"
                  style={{ width: `${overall.percent}%` }}
                />
              </div>
            </div>

            <div className="rounded-2xl border border-border/70 bg-secondary/45 p-4">
              <p className="text-xs text-muted-foreground">Tỷ lệ chính xác</p>
              <p className="mt-1.5 font-mono text-2xl font-semibold text-[var(--success)]">
                {accuracy}%
              </p>
              <p className="mt-2 flex items-center gap-1 text-[11px] text-muted-foreground">
                <CheckCircle2Icon className="size-3 text-[var(--success)]" />
                {overall.correct} câu đạt
              </p>
            </div>

            <div className="rounded-2xl border border-border/70 bg-secondary/45 p-4">
              <p className="text-xs text-muted-foreground">Đã đánh dấu ôn</p>
              <p className="mt-1.5 font-mono text-2xl font-semibold text-[var(--gold)]">
                {bookmarkCount}
              </p>
              <p className="mt-2 flex items-center gap-1 text-[11px] text-muted-foreground">
                <BookmarkIcon className="size-3 text-[var(--gold)]" />
                Lưu tự động
              </p>
            </div>

            <div className="rounded-2xl border border-border/70 bg-secondary/45 p-4">
              <p className="text-xs text-muted-foreground">Thao tác nhanh</p>
              <p className="mt-1.5 flex items-center gap-1.5 text-sm font-semibold text-foreground">
                <HandIcon className="size-4 text-[var(--gold)]" />
                Kéo Liquid Glass
              </p>
              <p className="mt-1.5 text-[11px] leading-snug text-muted-foreground">
                Ấn giữ & trượt trên thanh dưới hoặc vuốt ngang màn hình
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8 Practice Modules Grid */}
      <section className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-base font-semibold text-foreground sm:text-lg">
            Danh mục ôn tập chi tiết
          </h2>
          <span className="text-xs text-muted-foreground">
            8 phần · Tự động lưu tiến độ
          </span>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {practiceSections.map((sec, i) => {
            const Icon = getSkillIcon(sec.group)
            const prog = progressBySection[sec.id]
            return (
              <motion.button
                key={sec.id}
                type="button"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: i * 0.04,
                  type: "spring",
                  stiffness: 320,
                  damping: 26,
                }}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.985 }}
                onClick={() => onSelectSection(sec.id)}
                className="liquid-glass liquid-interactive group flex flex-col justify-between rounded-3xl p-5 text-left"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex size-10 items-center justify-center rounded-2xl bg-[var(--gold-soft)] text-[var(--gold)] transition-transform duration-300 group-hover:scale-105">
                      <Icon className="size-4.5" />
                    </div>
                    <span className="rounded-full border border-border/70 bg-secondary/60 px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                      {sec.count} câu
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-semibold text-foreground">
                    {sec.label}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {sec.subtitle}
                  </p>
                </div>

                <div className="mt-5 space-y-2">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-muted-foreground">Tiến độ</span>
                    <span className="font-mono font-medium text-foreground">
                      {prog.answered}/{prog.total}
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-[var(--gold)] transition-all duration-500"
                      style={{ width: `${prog.percent}%` }}
                    />
                  </div>
                </div>
              </motion.button>
            )
          })}
        </div>
      </section>
    </div>
  )
}
