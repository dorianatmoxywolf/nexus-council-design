"use client"

import { useState, useRef, useEffect } from "react"
import { CheckCircle2, Plus } from "lucide-react"
import { cn } from "@/lib/utils"
import { ICON_SIZES } from "@/lib/tokens"
import type { StigList } from "@/lib/types"

/* ── Types ────────────────────────────────────────────────────────────── */

interface AddToListPopoverProps {
  lists: StigList[]
  /** Set of list IDs that already contain this STIG */
  containingStigIds: Set<string>
  onAddToList: (listId: string) => void
  onCreateNew: () => void
  onClose: () => void
  className?: string
}

/* ── Component ────────────────────────────────────────────────────────── */

/**
 * Add-to-List Popover (#16)
 * Dropdown showing user's lists with checkmarks for those already containing the STIG.
 * PRD ref: PRD-stig-lists — "Click opens a dropdown/popover showing user's existing lists"
 */
export function AddToListPopover({
  lists,
  containingStigIds,
  onAddToList,
  onCreateNew,
  onClose,
  className,
}: AddToListPopoverProps) {
  const ref = useRef<HTMLDivElement>(null)

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose()
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [onClose])

  // Close on Escape
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    document.addEventListener("keydown", handleEsc)
    return () => document.removeEventListener("keydown", handleEsc)
  }, [onClose])

  return (
    <div
      ref={ref}
      className={cn(
        "absolute w-[280px] bg-white border border-slate-200 rounded-lg shadow-dropdown z-30",
        "animate-scale-in origin-top-left",
        className
      )}
      role="dialog"
      aria-label="Add to list"
    >
      {/* Header */}
      <div className="px-4 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
        Add to list
      </div>

      {/* List items */}
      {lists.length === 0 ? (
        <div className="px-4 py-3 text-sm text-slate-500 italic">
          No lists yet. Create one below.
        </div>
      ) : (
        <div className="max-h-[240px] overflow-y-auto">
          {lists.map((list) => {
            const alreadyAdded = containingStigIds.has(list.id)
            return (
              <button
                key={list.id}
                type="button"
                onClick={() => !alreadyAdded && onAddToList(list.id)}
                disabled={alreadyAdded}
                className={cn(
                  "w-full flex items-center justify-between px-4 py-2 text-sm transition duration-fast",
                  alreadyAdded
                    ? "text-slate-400 cursor-default"
                    : "text-slate-700 hover:bg-slate-50 cursor-pointer"
                )}
              >
                <span className="font-medium truncate">{list.name}</span>
                <span className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-xs text-slate-400">{list.stigCount}</span>
                  {alreadyAdded && (
                    <CheckCircle2 className={cn(ICON_SIZES.xs, "text-brand")} />
                  )}
                </span>
              </button>
            )
          })}
        </div>
      )}

      {/* Divider + Create new */}
      <div className="border-t border-slate-100 mx-4" />
      <button
        type="button"
        onClick={onCreateNew}
        className="w-full flex items-center gap-2 px-4 py-2 text-sm font-medium text-brand hover:bg-brand-light transition duration-fast rounded-b-lg"
      >
        <Plus className={ICON_SIZES.xs} />
        Create New List
      </button>
    </div>
  )
}
