import { useCallback, useEffect, useState } from "react"
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  MoonIcon,
  PanelLeftIcon,
  SparklesIcon,
  SunIcon,
} from "lucide-react"
import { LISTENING_PART_1 } from "@/data/listeningPart1"
import { LISTENING_PART_2 } from "@/data/listeningPart2"
import { LISTENING_PART_3 } from "@/data/listeningPart3"
import { READING_PART_1 } from "@/data/readingPart1"
import { READING_PART_2 } from "@/data/readingPart2"
import { SPEAKING_ITEMS } from "@/data/speaking"
import { SECTIONS, type SectionId } from "@/data/types"
import { WRITING_PART_1 } from "@/data/writingPart1"
import { WRITING_PART_2 } from "@/data/writingPart2"
import { stopSpeaking } from "@/lib/speech"
import { useStudyStore } from "@/lib/storage"
import { LiquidBackdrop } from "@/components/LiquidBackdrop"
import { LiquidGlassDock } from "@/components/LiquidGlassDock"
import { LiquidSidebar } from "@/components/LiquidSidebar"
import { LiquidSwipeStage } from "@/components/LiquidSwipeStage"
import {
  ListeningPart1View,
  ListeningPart2View,
  ListeningPart3View,
} from "@/components/sections/ListeningSection"
import { OverviewSection } from "@/components/sections/OverviewSection"
import { ReadingSection } from "@/components/sections/ReadingSection"
import { SpeakingSection } from "@/components/sections/SpeakingSection"
import { WritingPart1Section } from "@/components/sections/WritingPart1Section"
import { WritingPart2Section } from "@/components/sections/WritingPart2Section"

export function App() {
  const {
    state,
    progressBySection,
    bookmarkCount,
    setMcqAnswer,
    setTfAnswer,
    setGapAnswer,
    setWritingP1Draft,
    toggleSpeakingDone,
    toggleBookmark,
    setGroupChecked,
    resetGroupAnswers,
    toggleTheme,
    resetAllProgress,
  } = useStudyStore()

  const [activeSection, setActiveSection] = useState<SectionId>("overview")
  const [direction, setDirection] = useState(1)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const activeIndex = SECTIONS.findIndex((s) => s.id === activeSection)
  const activeMeta = SECTIONS[activeIndex] ?? SECTIONS[0]
  const prevSection = activeIndex > 0 ? SECTIONS[activeIndex - 1] : undefined
  const nextSection =
    activeIndex < SECTIONS.length - 1 ? SECTIONS[activeIndex + 1] : undefined

  const navigateToSection = useCallback(
    (target: SectionId) => {
      if (target === activeSection) return
      stopSpeaking()
      const currentIdx = SECTIONS.findIndex((s) => s.id === activeSection)
      const nextIdx = SECTIONS.findIndex((s) => s.id === target)
      setDirection(nextIdx >= currentIdx ? 1 : -1)
      setActiveSection(target)
      window.scrollTo({ top: 0, behavior: "smooth" })
    },
    [activeSection]
  )

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return
      }
      if (e.key === "Escape" && sidebarOpen) {
        setSidebarOpen(false)
      } else if (e.altKey && e.key === "ArrowLeft" && prevSection) {
        e.preventDefault()
        navigateToSection(prevSection.id)
      } else if (e.altKey && e.key === "ArrowRight" && nextSection) {
        e.preventDefault()
        navigateToSection(nextSection.id)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [navigateToSection, nextSection, prevSection, sidebarOpen])

  const overall = progressBySection.overview

  return (
    <div className="relative min-h-screen pb-28 sm:pb-32">
      <LiquidBackdrop />

      {/* Sticky Liquid Glass Top Bar */}
      <header className="sticky top-0 z-30 px-3 pt-3 sm:px-6">
        <div className="liquid-glass mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl px-3 py-2.5 sm:px-4">
          {/* Left: Sidebar Trigger + Brand */}
          <div className="flex min-w-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Mở menu thanh bên"
              className="flex min-h-[40px] items-center gap-2 rounded-xl border border-border/70 bg-secondary/65 px-3 py-2 text-xs font-semibold text-foreground transition-all hover:border-[var(--gold)]/45 hover:bg-secondary active:scale-95"
            >
              <PanelLeftIcon className="size-4 text-[var(--gold)]" />
              <span>Menu</span>
            </button>

            <button
              type="button"
              onClick={() => navigateToSection("overview")}
              className="flex min-w-0 items-center gap-2 text-left"
            >
              <SparklesIcon className="hidden size-4 shrink-0 text-[var(--gold)] sm:block" />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold tracking-tight text-foreground">
                  {activeMeta.label}
                </p>
                <p className="hidden truncate text-[11px] text-muted-foreground sm:block">
                  {activeMeta.subtitle}
                </p>
              </div>
            </button>
          </div>

          {/* Right: Quick Step + Progress Pill + Theme */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <div className="hidden items-center gap-1 rounded-full border border-border/70 bg-secondary/50 px-2.5 py-1 font-mono text-[11px] text-muted-foreground md:flex">
              <span className="font-semibold text-[var(--gold)]">
                {overall.answered}
              </span>
              <span>/ {overall.total} câu</span>
            </div>

            <div className="flex items-center rounded-xl border border-border/70 bg-secondary/50 p-0.5">
              <button
                type="button"
                disabled={!prevSection}
                onClick={() => prevSection && navigateToSection(prevSection.id)}
                aria-label="Chuyên mục trước"
                title={prevSection ? `Trước: ${prevSection.label}` : undefined}
                className="flex size-8 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-secondary disabled:opacity-30"
              >
                <ChevronLeftIcon className="size-4" />
              </button>
              <button
                type="button"
                disabled={!nextSection}
                onClick={() => nextSection && navigateToSection(nextSection.id)}
                aria-label="Chuyên mục tiếp theo"
                title={nextSection ? `Tiếp: ${nextSection.label}` : undefined}
                className="flex size-8 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-secondary disabled:opacity-30"
              >
                <ChevronRightIcon className="size-4" />
              </button>
            </div>

            <button
              type="button"
              data-testid="theme-toggle-header"
              onClick={toggleTheme}
              aria-label="Đổi tông màu sáng / tối"
              title={
                state.theme === "dark"
                  ? "Chuyển sang giao diện Kem Ấm"
                  : "Chuyển sang giao diện Trầm Ấm"
              }
              className="relative z-10 flex size-9 cursor-pointer items-center justify-center rounded-xl border border-border/70 bg-secondary/60 text-[var(--gold)] transition-colors hover:bg-secondary active:scale-95"
            >
              {state.theme === "dark" ? (
                <SunIcon className="size-4" />
              ) : (
                <MoonIcon className="size-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Stage with Full Liquid Glass Horizontal Swipe */}
      <main className="mx-auto max-w-6xl px-3 pt-5 sm:px-6 sm:pt-7">
        <LiquidSwipeStage
          stageKey={activeSection}
          direction={direction}
          prevLabel={prevSection?.shortLabel}
          nextLabel={nextSection?.shortLabel}
          onSwipePrev={
            prevSection ? () => navigateToSection(prevSection.id) : undefined
          }
          onSwipeNext={
            nextSection ? () => navigateToSection(nextSection.id) : undefined
          }
        >
          {activeSection === "overview" && (
            <OverviewSection
              progressBySection={progressBySection}
              bookmarkCount={bookmarkCount}
              onSelectSection={navigateToSection}
              onOpenSidebar={() => setSidebarOpen(true)}
            />
          )}

          {activeSection === "reading-p1" && (
            <ReadingSection
              part={1}
              passages={READING_PART_1}
              mcqAnswers={state.mcqAnswers}
              bookmarks={state.bookmarks}
              checkedGroups={state.checkedGroups}
              onSelectAnswer={setMcqAnswer}
              onToggleBookmark={toggleBookmark}
              onSetChecked={setGroupChecked}
              onResetGroup={resetGroupAnswers}
            />
          )}

          {activeSection === "reading-p2" && (
            <ReadingSection
              part={2}
              passages={READING_PART_2}
              mcqAnswers={state.mcqAnswers}
              bookmarks={state.bookmarks}
              checkedGroups={state.checkedGroups}
              onSelectAnswer={setMcqAnswer}
              onToggleBookmark={toggleBookmark}
              onSetChecked={setGroupChecked}
              onResetGroup={resetGroupAnswers}
            />
          )}

          {activeSection === "listening-p1" && (
            <ListeningPart1View
              tests={LISTENING_PART_1}
              mcqAnswers={state.mcqAnswers}
              bookmarks={state.bookmarks}
              checkedGroups={state.checkedGroups}
              onSelectAnswer={setMcqAnswer}
              onToggleBookmark={toggleBookmark}
              onSetChecked={setGroupChecked}
              onResetGroup={resetGroupAnswers}
            />
          )}

          {activeSection === "listening-p2" && (
            <ListeningPart2View
              tests={LISTENING_PART_2}
              tfAnswers={state.tfAnswers}
              bookmarks={state.bookmarks}
              checkedGroups={state.checkedGroups}
              onSelectAnswer={setTfAnswer}
              onToggleBookmark={toggleBookmark}
              onSetChecked={setGroupChecked}
              onResetGroup={resetGroupAnswers}
            />
          )}

          {activeSection === "listening-p3" && (
            <ListeningPart3View
              tests={LISTENING_PART_3}
              gapAnswers={state.gapAnswers}
              bookmarks={state.bookmarks}
              checkedGroups={state.checkedGroups}
              onChangeGap={setGapAnswer}
              onToggleBookmark={toggleBookmark}
              onSetChecked={setGroupChecked}
              onResetGroup={resetGroupAnswers}
            />
          )}

          {activeSection === "speaking" && (
            <SpeakingSection
              items={SPEAKING_ITEMS}
              speakingDone={state.speakingDone}
              bookmarks={state.bookmarks}
              onToggleDone={toggleSpeakingDone}
              onToggleBookmark={toggleBookmark}
            />
          )}

          {activeSection === "writing-p1" && (
            <WritingPart1Section
              items={WRITING_PART_1}
              drafts={state.writingP1Drafts}
              bookmarks={state.bookmarks}
              onChangeDraft={setWritingP1Draft}
              onToggleBookmark={toggleBookmark}
            />
          )}

          {activeSection === "writing-p2" && (
            <WritingPart2Section
              items={WRITING_PART_2}
              mcqAnswers={state.mcqAnswers}
              bookmarks={state.bookmarks}
              checkedGroups={state.checkedGroups}
              onSelectAnswer={setMcqAnswer}
              onToggleBookmark={toggleBookmark}
              onSetChecked={setGroupChecked}
              onResetGroup={resetGroupAnswers}
            />
          )}
        </LiquidSwipeStage>
      </main>

      {/* Silky Elastic Slide-Out Side Menu */}
      <LiquidSidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activeSection={activeSection}
        onSelectSection={navigateToSection}
        progressBySection={progressBySection}
        bookmarkCount={bookmarkCount}
        theme={state.theme}
        onToggleTheme={toggleTheme}
        onResetAll={resetAllProgress}
      />

      {/* iPhone iOS 26 Style Press-Hold-and-Slide Liquid Glass Floating Dock */}
      <LiquidGlassDock
        activeSection={activeSection}
        onSelectSection={navigateToSection}
      />
    </div>
  )
}

export default App
