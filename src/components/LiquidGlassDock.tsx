import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react"
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react"
import {
  BookOpenIcon,
  HeadphonesIcon,
  HomeIcon,
  MicIcon,
  PenLineIcon,
} from "lucide-react"
import type { SectionId } from "@/data/types"

interface DockTab {
  id: SectionId
  label: string
  shortLabel: string
  icon: typeof HomeIcon
}

const DOCK_TABS: DockTab[] = [
  { id: "overview", label: "Tổng quan", shortLabel: "Home", icon: HomeIcon },
  { id: "reading-p1", label: "Reading 1", shortLabel: "R1", icon: BookOpenIcon },
  { id: "reading-p2", label: "Reading 2", shortLabel: "R2", icon: BookOpenIcon },
  { id: "listening-p1", label: "Listen 1", shortLabel: "L1", icon: HeadphonesIcon },
  { id: "listening-p2", label: "Listen 2", shortLabel: "L2", icon: HeadphonesIcon },
  { id: "listening-p3", label: "Listen 3", shortLabel: "L3", icon: HeadphonesIcon },
  { id: "speaking", label: "Speaking", shortLabel: "Spk", icon: MicIcon },
  { id: "writing-p1", label: "Writing 1", shortLabel: "W1", icon: PenLineIcon },
  { id: "writing-p2", label: "Writing 2", shortLabel: "W2", icon: PenLineIcon },
]

interface LiquidGlassDockProps {
  activeSection: SectionId
  onSelectSection: (section: SectionId) => void
}

export function LiquidGlassDock({
  activeSection,
  onSelectSection,
}: LiquidGlassDockProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([])

  const [isDragging, setIsDragging] = useState(false)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const dragPointerId = useRef<number | null>(null)
  const dragStartX = useRef(0)
  const movedDuringPointer = useRef(false)

  // Raw motion values for liquid glass droplet position & width
  const rawX = useMotionValue(0)
  const rawWidth = useMotionValue(68)
  const isPressedScale = useMotionValue(1)

  const lensX = useSpring(rawX, { stiffness: 390, damping: 32, mass: 0.72 })
  const lensWidth = useSpring(rawWidth, { stiffness: 360, damping: 30, mass: 0.75 })
  const pressScale = useSpring(isPressedScale, { stiffness: 420, damping: 28 })

  // Velocity-driven liquid droplet squash & stretch (iPhone Liquid Glass feel!)
  const velocityX = useVelocity(lensX)
  const liquidStretchX = useTransform(velocityX, [-1600, 0, 1600], [1.18, 1, 1.18])
  const liquidSquishY = useTransform(velocityX, [-1600, 0, 1600], [0.89, 1, 0.89])
  const specularShift = useTransform(velocityX, [-1200, 0, 1200], ["-22%", "0%", "22%"])

  const activeIndex = Math.max(
    0,
    DOCK_TABS.findIndex((t) => t.id === activeSection)
  )

  const measureTab = useCallback((index: number) => {
    const el = itemRefs.current[index]
    if (!el) return null
    return {
      left: el.offsetLeft,
      width: el.offsetWidth,
      center: el.offsetLeft + el.offsetWidth / 2,
    }
  }, [])

  const snapToIndex = useCallback(
    (index: number) => {
      const m = measureTab(index)
      if (!m) return
      rawX.set(m.left)
      rawWidth.set(m.width)
    },
    [measureTab, rawWidth, rawX]
  )

  useLayoutEffect(() => {
    if (!isDragging) {
      snapToIndex(activeIndex)
    }
  }, [activeIndex, isDragging, snapToIndex])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    let rafId = 0
    const resnap = () => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(() => {
        if (!isDragging) snapToIndex(activeIndex)
      })
    }
    const observer = new ResizeObserver(resnap)
    observer.observe(track)
    window.addEventListener("resize", resnap)
    if (document.fonts?.ready) {
      document.fonts.ready.then(resnap)
    }
    return () => {
      cancelAnimationFrame(rafId)
      observer.disconnect()
      window.removeEventListener("resize", resnap)
    }
  }, [activeIndex, isDragging, snapToIndex])

  const getIndexFromClientX = useCallback((clientX: number): number => {
    const track = trackRef.current
    if (!track) return activeIndex
    const trackRect = track.getBoundingClientRect()
    const relX = clientX - trackRect.left

    let closest = 0
    let minDist = Infinity
    for (let i = 0; i < DOCK_TABS.length; i++) {
      const el = itemRefs.current[i]
      if (!el) continue
      const r = el.getBoundingClientRect()
      const center = r.left - trackRect.left + r.width / 2
      const dist = Math.abs(relX - center)
      if (dist < minDist) {
        minDist = dist
        closest = i
      }
    }
    return closest
  }, [activeIndex])

  const moveDropletToClientX = useCallback(
    (clientX: number) => {
      const track = trackRef.current
      if (!track) return
      const trackRect = track.getBoundingClientRect()
      const idx = getIndexFromClientX(clientX)
      const m = measureTab(idx)
      const w = m ? m.width : 64
      const relX = clientX - trackRect.left - w / 2
      const clampedX = Math.max(2, Math.min(trackRect.width - w - 2, relX))
      rawX.set(clampedX)
      rawWidth.set(w)
      setHoveredIndex(idx)
    },
    [getIndexFromClientX, measureTab, rawWidth, rawX]
  )

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return
    const track = trackRef.current
    if (!track) return
    dragPointerId.current = e.pointerId
    dragStartX.current = e.clientX
    movedDuringPointer.current = false
    track.setPointerCapture(e.pointerId)
    setIsDragging(true)
    isPressedScale.set(1.09)
    moveDropletToClientX(e.clientX)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || dragPointerId.current !== e.pointerId) return
    if (Math.abs(e.clientX - dragStartX.current) > 4) {
      movedDuringPointer.current = true
    }
    moveDropletToClientX(e.clientX)
  }

  const finishPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || dragPointerId.current !== e.pointerId) return
    const track = trackRef.current
    if (track?.hasPointerCapture(e.pointerId)) {
      track.releasePointerCapture(e.pointerId)
    }
    const targetIdx = getIndexFromClientX(e.clientX)
    setIsDragging(false)
    setHoveredIndex(null)
    dragPointerId.current = null
    isPressedScale.set(1)
    snapToIndex(targetIdx)
    const targetTab = DOCK_TABS[targetIdx]
    if (targetTab && targetTab.id !== activeSection) {
      onSelectSection(targetTab.id)
    }
  }

  const previewIndex = isDragging && hoveredIndex !== null ? hoveredIndex : activeIndex

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-2.5 z-40 flex flex-col items-center px-2 sm:bottom-5 sm:px-3">
      {/* Live Floating Magnifier Bubble while sliding Liquid Glass Dock */}
      <motion.div
        initial={false}
        animate={{
          opacity: isDragging ? 1 : 0,
          y: isDragging ? -10 : 6,
          scale: isDragging ? 1 : 0.88,
        }}
        transition={{ type: "spring", stiffness: 420, damping: 28 }}
        className="liquid-glass-pill mb-1.5 rounded-full px-3.5 py-1 text-xs font-medium text-foreground shadow-lg"
        aria-hidden="true"
      >
        <span className="text-[var(--gold)]">✦</span>{" "}
        {DOCK_TABS[previewIndex]?.label}
      </motion.div>

      <nav
        aria-label="Thanh điều hướng Liquid Glass"
        className="pointer-events-auto liquid-glass-pill relative w-full max-w-[374px] rounded-full p-1 select-none sm:w-auto sm:max-w-full sm:p-1.5"
      >
        <div
          ref={trackRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishPointer}
          onPointerCancel={finishPointer}
          className="relative grid grid-cols-9 items-center touch-none sm:flex sm:gap-1"
          title="Nhấn giữ và kéo trượt trái/phải để chuyển mục mượt mà như Liquid Glass"
        >
          {/* The iPhone-inspired Refracting Liquid Glass Droplet Lens */}
          <motion.div
            aria-hidden="true"
            className="liquid-lens pointer-events-none absolute top-0 bottom-0 left-0 overflow-hidden rounded-full"
            style={{
              x: lensX,
              width: lensWidth,
              scaleX: liquidStretchX,
              scaleY: liquidSquishY,
              scale: pressScale,
            }}
          >
            {/* Dynamic specular light glint inside the glass droplet */}
            <motion.div
              className="pointer-events-none absolute inset-0 rounded-full"
              style={{
                x: specularShift,
                background:
                  "radial-gradient(ellipse 70% 55% at 50% 15%, rgba(255,250,238,0.52) 0%, rgba(212,166,106,0.14) 55%, transparent 100%)",
              }}
            />
          </motion.div>

          {DOCK_TABS.map((tab, idx) => {
            const Icon = tab.icon
            const isHighlighted = previewIndex === idx
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  itemRefs.current[idx] = el
                }}
                type="button"
                onClick={() => {
                  if (!movedDuringPointer.current) {
                    onSelectSection(tab.id)
                  }
                }}
                className={`relative z-10 flex min-h-[44px] min-w-0 cursor-grab flex-col items-center justify-center gap-0.5 rounded-full px-0.5 py-1.5 text-xs font-medium transition-colors duration-200 active:cursor-grabbing sm:flex-row sm:gap-1.5 sm:px-3 sm:py-2 lg:px-3.5 ${
                  isHighlighted
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground/85"
                }`}
              >
                <Icon
                  className={`size-3.5 shrink-0 transition-transform duration-200 sm:size-4 ${
                    isHighlighted
                      ? "scale-110 text-[var(--gold)]"
                      : "opacity-80"
                  }`}
                />
                <span className="hidden lg:inline">{tab.label}</span>
                <span className="text-[9.5px] leading-none font-semibold sm:text-[11px] lg:hidden">
                  {tab.shortLabel}
                </span>
              </button>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
