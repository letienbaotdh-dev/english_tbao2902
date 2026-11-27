import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"

interface SetItem {
  id: string
  label: string
  answeredCount: number
  totalCount: number
}

interface SetNavigatorProps {
  items: SetItem[]
  activeIndex: number
  onSelect: (index: number) => void
  itemPrefix?: string
}

export function SetNavigator({
  items,
  activeIndex,
  onSelect,
  itemPrefix = "Bài",
}: SetNavigatorProps) {
  const canPrev = activeIndex > 0
  const canNext = activeIndex < items.length - 1

  return (
    <div className="liquid-glass rounded-2xl p-2.5 sm:p-3">
      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={!canPrev}
          onClick={() => canPrev && onSelect(activeIndex - 1)}
          aria-label="Bài trước"
          className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-border/70 bg-secondary/50 text-foreground transition-colors hover:bg-secondary disabled:opacity-35"
        >
          <ChevronLeftIcon className="size-4" />
        </button>

        <div
          data-no-swipe="true"
          className="no-scrollbar flex flex-1 items-center gap-1.5 overflow-x-auto py-0.5"
        >
          {items.map((item, idx) => {
            const isActive = idx === activeIndex
            const isComplete =
              item.totalCount > 0 && item.answeredCount >= item.totalCount
            const isPartial =
              item.answeredCount > 0 && item.answeredCount < item.totalCount

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelect(idx)}
                className={`relative flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium transition-all ${
                  isActive
                    ? "bg-[var(--gold)] text-[var(--primary-foreground)] shadow-sm"
                    : isComplete
                      ? "border border-[var(--success)]/35 bg-[var(--success-soft)] text-[var(--success)] hover:brightness-110"
                      : isPartial
                        ? "border border-[var(--gold)]/35 bg-[var(--gold-soft)] text-foreground"
                        : "border border-border/60 bg-secondary/45 text-muted-foreground hover:text-foreground"
                }`}
              >
                <span>
                  {itemPrefix} {item.label}
                </span>
                <span
                  className={`font-mono text-[10px] ${
                    isActive ? "opacity-80" : "opacity-75"
                  }`}
                >
                  {item.answeredCount}/{item.totalCount}
                </span>
              </button>
            )
          })}
        </div>

        <button
          type="button"
          disabled={!canNext}
          onClick={() => canNext && onSelect(activeIndex + 1)}
          aria-label="Bài tiếp theo"
          className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-border/70 bg-secondary/50 text-foreground transition-colors hover:bg-secondary disabled:opacity-35"
        >
          <ChevronRightIcon className="size-4" />
        </button>
      </div>
    </div>
  )
}
