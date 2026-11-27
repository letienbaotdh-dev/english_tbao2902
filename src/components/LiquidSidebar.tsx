import { AnimatePresence, motion } from "motion/react"
import {
  BookOpenIcon,
  BookmarkIcon,
  HeadphonesIcon,
  HomeIcon,
  MicIcon,
  MoonIcon,
  PenLineIcon,
  RotateCcwIcon,
  SparklesIcon,
  SunIcon,
  XIcon,
} from "lucide-react"
import { SECTIONS, type SectionId } from "@/data/types"
import type { SectionProgress } from "@/lib/storage"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

interface LiquidSidebarProps {
  open: boolean
  onClose: () => void
  activeSection: SectionId
  onSelectSection: (section: SectionId) => void
  progressBySection: Record<SectionId, SectionProgress>
  bookmarkCount: number
  theme: "dark" | "light"
  onToggleTheme: () => void
  onResetAll: () => void
}

function getGroupIcon(group: string) {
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
      return HomeIcon
  }
}

export function LiquidSidebar({
  open,
  onClose,
  activeSection,
  onSelectSection,
  progressBySection,
  bookmarkCount,
  theme,
  onToggleTheme,
  onResetAll,
}: LiquidSidebarProps) {
  const overall = progressBySection.overview

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Frosted Backdrop Dimmer */}
          <motion.div
            key="sidebar-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/45 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Silky Elastic Pop-out Liquid Glass Sidebar Drawer */}
          <motion.aside
            key="sidebar-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menu điều hướng học tập"
            initial={{ x: "-105%", opacity: 0.4, scale: 0.96 }}
            animate={{ x: 0, opacity: 1, scale: 1 }}
            exit={{ x: "-105%", opacity: 0.2, scale: 0.97 }}
            transition={{
              type: "spring",
              stiffness: 290,
              damping: 27,
              mass: 0.88,
            }}
            className="liquid-glass-elevated fixed top-3 bottom-3 left-3 z-50 flex w-[min(21rem,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-3xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border/70 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <div className="liquid-lens flex size-9 items-center justify-center rounded-2xl text-[var(--gold)]">
                  <SparklesIcon className="size-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold tracking-tight text-foreground">
                    Tiếng Anh 1
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    Ngân hàng 830 câu kiểm định
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng menu"
                className="flex size-9 items-center justify-center rounded-full bg-secondary/70 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                <XIcon className="size-4" />
              </button>
            </div>

            {/* Overall Progress Card inside Sidebar */}
            <div className="px-4 pt-4 pb-2">
              <div className="rounded-2xl border border-border/70 bg-secondary/45 p-3.5">
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span className="font-medium text-foreground/90">
                    Tiến độ tổng thể
                  </span>
                  <span className="font-mono font-medium text-[var(--gold)]">
                    {overall.answered}/{overall.total} ({overall.percent}%)
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${overall.percent}%` }}
                    transition={{ type: "spring", stiffness: 180, damping: 24 }}
                    className="h-full rounded-full bg-[var(--gold)]"
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between text-[11px] text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <BookmarkIcon className="size-3 text-[var(--gold)]" />
                    Đã đánh dấu: {bookmarkCount} câu
                  </span>
                  <span>Trượt ngang để chuyển mục</span>
                </div>
              </div>
            </div>

            {/* Scrollable Navigation Sections */}
            <nav className="no-scrollbar flex-1 space-y-1 overflow-y-auto px-3 py-2">
              {SECTIONS.map((sec, idx) => {
                const Icon = getGroupIcon(sec.group)
                const isActive = activeSection === sec.id
                const prog = progressBySection[sec.id]
                return (
                  <motion.button
                    key={sec.id}
                    type="button"
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.03 * idx,
                      type: "spring",
                      stiffness: 340,
                      damping: 26,
                    }}
                    onClick={() => {
                      onSelectSection(sec.id)
                      onClose()
                    }}
                    className={`group relative flex w-full items-center gap-3 rounded-2xl px-3.5 py-2.5 text-left transition-colors ${
                      isActive
                        ? "text-foreground"
                        : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="sidebar-active-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="liquid-lens absolute inset-0 rounded-2xl"
                      />
                    )}
                    <div
                      className={`relative z-10 flex size-8 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        isActive
                          ? "bg-[var(--gold-soft)] text-[var(--gold)]"
                          : "bg-secondary/70 text-muted-foreground group-hover:text-foreground"
                      }`}
                    >
                      <Icon className="size-4" />
                    </div>
                    <div className="relative z-10 min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-sm font-medium">
                          {sec.label}
                        </span>
                        <span className="font-mono text-[11px] text-muted-foreground">
                          {prog.answered}/{prog.total}
                        </span>
                      </div>
                      <p className="truncate text-[11px] text-muted-foreground/85">
                        {sec.subtitle}
                      </p>
                    </div>
                  </motion.button>
                )
              })}
            </nav>

            {/* Footer Controls */}
            <div className="flex items-center justify-between gap-2 border-t border-border/70 px-4 py-3.5">
              <button
                type="button"
                onClick={onToggleTheme}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-border/70 bg-secondary/55 px-3 py-2 text-xs font-medium text-foreground transition-colors hover:bg-secondary"
              >
                {theme === "dark" ? (
                  <>
                    <SunIcon className="size-3.5 text-[var(--gold)]" />
                    <span>Giao diện Kem Ấm</span>
                  </>
                ) : (
                  <>
                    <MoonIcon className="size-3.5 text-[var(--gold)]" />
                    <span>Giao diện Trầm Ấm</span>
                  </>
                )}
              </button>

              <Dialog>
                <DialogTrigger
                  render={
                    <button
                      type="button"
                      title="Đặt lại toàn bộ tiến độ"
                      aria-label="Đặt lại toàn bộ tiến độ"
                      className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-border/70 bg-secondary/55 text-muted-foreground transition-colors hover:border-destructive/40 hover:text-destructive"
                    />
                  }
                >
                  <RotateCcwIcon className="size-3.5" />
                </DialogTrigger>
                <DialogContent className="liquid-glass-elevated border-border">
                  <DialogHeader>
                    <DialogTitle>Đặt lại toàn bộ tiến độ?</DialogTitle>
                    <DialogDescription>
                      Tất cả câu trả lời đã lưu, bài viết nháp và câu đánh dấu
                      trong trình duyệt sẽ bị xóa. Hành động này không thể hoàn
                      tác.
                    </DialogDescription>
                  </DialogHeader>
                  <DialogFooter showCloseButton>
                    <Button
                      variant="destructive"
                      onClick={() => {
                        onResetAll()
                        onClose()
                      }}
                    >
                      Xác nhận đặt lại
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
