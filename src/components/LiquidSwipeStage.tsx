import { useRef, useState } from "react"
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react"
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"

interface LiquidSwipeStageProps {
  stageKey: string
  direction: number
  prevLabel?: string
  nextLabel?: string
  onSwipePrev?: () => void
  onSwipeNext?: () => void
  children: React.ReactNode
}

function isInteractiveTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false
  return Boolean(
    target.closest(
      "input, textarea, select, button, a, label, audio, [data-no-swipe='true']"
    )
  )
}

export function LiquidSwipeStage({
  stageKey,
  direction,
  prevLabel,
  nextLabel,
  onSwipePrev,
  onSwipeNext,
  children,
}: LiquidSwipeStageProps) {
  const dragX = useMotionValue(0)
  const springDragX = useSpring(dragX, { stiffness: 360, damping: 32, mass: 0.78 })

  // Subtle rubber-band stretch & liquid sheen during horizontal drag
  const contentX = useTransform(springDragX, (v) => v * 0.42)
  const contentScale = useTransform(
    springDragX,
    [-160, 0, 160],
    [0.985, 1, 0.985]
  )
  const leftPillOpacity = useTransform(springDragX, [18, 90], [0, 1])
  const leftPillScale = useTransform(springDragX, [18, 110], [0.78, 1.04])
  const rightPillOpacity = useTransform(springDragX, [-18, -90], [0, 1])
  const rightPillScale = useTransform(springDragX, [-18, -110], [0.78, 1.04])

  const [dragging, setDragging] = useState(false)
  const pointerState = useRef<{
    id: number | null
    startX: number
    startY: number
    lockedAxis: "x" | "y" | null
  }>({ id: null, startX: 0, startY: 0, lockedAxis: null })

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return
    if (isInteractiveTarget(e.target)) return
    pointerState.current = {
      id: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lockedAxis: null,
    }
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = pointerState.current
    if (st.id !== e.pointerId) return
    const dx = e.clientX - st.startX
    const dy = e.clientY - st.startY

    if (!st.lockedAxis) {
      if (Math.abs(dx) < 12 && Math.abs(dy) < 12) return
      if (Math.abs(dx) > Math.abs(dy) * 1.25) {
        st.lockedAxis = "x"
        setDragging(true)
      } else {
        st.lockedAxis = "y"
        return
      }
    }

    if (st.lockedAxis === "x") {
      // Rubber-band resistance when there is no prev/next target
      let effective = dx
      if (dx > 0 && !onSwipePrev) effective = dx * 0.18
      if (dx < 0 && !onSwipeNext) effective = dx * 0.18
      const clamped = Math.max(-180, Math.min(180, effective))
      dragX.set(clamped)
    }
  }

  const endSwipe = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = pointerState.current
    if (st.id !== e.pointerId) return

    const finalDx = dragX.get()
    const threshold = 72
    if (st.lockedAxis === "x") {
      if (finalDx > threshold && onSwipePrev) {
        onSwipePrev()
      } else if (finalDx < -threshold && onSwipeNext) {
        onSwipeNext()
      }
    }

    pointerState.current = { id: null, startX: 0, startY: 0, lockedAxis: null }
    setDragging(false)
    dragX.set(0)
  }

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endSwipe}
      onPointerCancel={endSwipe}
      className={`relative min-h-[65vh] touch-pan-y ${
        dragging ? "cursor-grabbing select-none" : ""
      }`}
    >
      {/* Left Edge Liquid Glass Indicator Pill */}
      {prevLabel && (
        <motion.div
          aria-hidden="true"
          style={{ opacity: leftPillOpacity, scale: leftPillScale }}
          className="liquid-glass-pill pointer-events-none fixed top-1/2 left-4 z-30 flex -translate-y-1/2 items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium text-foreground"
        >
          <ChevronLeftIcon className="size-4 text-[var(--gold)]" />
          <span>{prevLabel}</span>
        </motion.div>
      )}

      {/* Right Edge Liquid Glass Indicator Pill */}
      {nextLabel && (
        <motion.div
          aria-hidden="true"
          style={{ opacity: rightPillOpacity, scale: rightPillScale }}
          className="liquid-glass-pill pointer-events-none fixed top-1/2 right-4 z-30 flex -translate-y-1/2 items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium text-foreground"
        >
          <span>{nextLabel}</span>
          <ChevronRightIcon className="size-4 text-[var(--gold)]" />
        </motion.div>
      )}

      <motion.div style={{ x: contentX, scale: contentScale }}>
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.div
            key={stageKey}
            custom={direction}
            initial={{
              opacity: 0,
              x: direction >= 0 ? 44 : -44,
              scale: 0.985,
              filter: "blur(6px)",
            }}
            animate={{
              opacity: 1,
              x: 0,
              scale: 1,
              filter: "blur(0px)",
            }}
            exit={{
              opacity: 0,
              x: direction >= 0 ? -36 : 36,
              scale: 0.985,
              filter: "blur(5px)",
            }}
            transition={{
              type: "spring",
              stiffness: 320,
              damping: 31,
              mass: 0.85,
            }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
