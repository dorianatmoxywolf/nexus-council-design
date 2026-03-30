"use client"

import { Star, Plus, Zap } from "lucide-react"
import { cn } from "@/lib/utils"
import { ICON_SIZES } from "@/lib/tokens"

/* ── Types ────────────────────────────────────────────────────────────── */

interface FloatingActionBarProps {
  selectedCount: number
  onStarAll?: () => void
  onAddToList?: () => void
  onSendToStreamline?: () => void
  onCancel: () => void
  className?: string
}

/* ── Component ────────────────────────────────────────────────────────── */

/**
 * Floating Action Bar (#15)
 * Fixed bottom bar for bulk operations when STIGs are selected.
 * PRD ref: PRD-stig-lists — "{n} STIGs selected — ★ Star All | Add to List | Cancel"
 */
export function FloatingActionBar({
  selectedCount,
  onStarAll,
  onAddToList,
  onSendToStreamline,
  onCancel,
  className,
}: FloatingActionBarProps) {
  if (selectedCount === 0) return null

  return (
    <div
      className={cn(
        "fixed bottom-6 left-1/2 -translate-x-1/2 z-50",
        "bg-slate-900 text-white rounded-xl shadow-lg",
        "px-6 py-3 flex items-center gap-4",
        "animate-slide-up",
        className
      )}
      role="toolbar"
      aria-label="Bulk actions"
    >
      <span className="text-sm font-semibold tabular-nums">
        {selectedCount} STIGs selected
      </span>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onStarAll}
          className="h-8 px-4 rounded-md text-xs font-medium bg-white/10 hover:bg-white/20 inline-flex items-center gap-1.5 transition duration-fast"
        >
          <Star className={ICON_SIZES.xs} />
          Star All
        </button>
        <button
          type="button"
          onClick={onAddToList}
          className="h-8 px-4 rounded-md text-xs font-medium bg-white/10 hover:bg-white/20 inline-flex items-center gap-1.5 transition duration-fast"
        >
          <Plus className={ICON_SIZES.xs} />
          Add to List
        </button>
        <button
          type="button"
          onClick={onSendToStreamline}
          className="h-8 px-4 rounded-md text-xs font-medium bg-white/10 hover:bg-white/20 inline-flex items-center gap-1.5 transition duration-fast"
        >
          <Zap className={ICON_SIZES.xs} />
          Send to Streamline
        </button>
      </div>

      <button
        type="button"
        onClick={onCancel}
        className="text-xs text-white/60 hover:text-white underline cursor-pointer transition duration-fast"
      >
        Cancel
      </button>
    </div>
  )
}
