"use client"

import { cn } from "@/lib/utils"
import type { Tag } from "@/lib/types"

/* ── Types ────────────────────────────────────────────────────────────── */

interface TagPillsProps {
  tags: Tag[]
  activeTags: Set<string>
  onToggle: (tagId: string) => void
  className?: string
}

/* ── Component ────────────────────────────────────────────────────────── */

/**
 * Tag Pills (#14)
 * Horizontal tag filter row below the tab bar.
 * PRD ref: PRD-stig-lists — "Tag pills rendered below tab bar"
 */
export function TagPills({ tags, activeTags, onToggle, className }: TagPillsProps) {
  if (tags.length === 0) return null

  return (
    <div
      className={cn("flex items-center gap-2 flex-wrap px-6 py-2", className)}
      role="group"
      aria-label="Filter by tag"
    >
      <span className="text-xs text-slate-400">Filter by tag:</span>

      {tags.map((tag) => {
        const isActive = activeTags.has(tag.id)
        return (
          <button
            key={tag.id}
            type="button"
            onClick={() => onToggle(tag.id)}
            className={cn(
              "h-7 px-3 rounded-full text-xs font-medium cursor-pointer transition duration-fast inline-flex items-center gap-1.5",
              isActive
                ? "bg-brand text-white hover:bg-brand-hover"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            )}
            aria-pressed={isActive}
          >
            {tag.color && (
              <span
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{ backgroundColor: tag.color }}
                aria-hidden="true"
              />
            )}
            {tag.name}
          </button>
        )
      })}
    </div>
  )
}
