"use client"

import { Trash2, MoreHorizontal } from "lucide-react"
import { cn } from "@/lib/utils"
import { ICON_SIZES } from "@/lib/tokens"
import type { StigList } from "@/lib/types"

/* ── Types ────────────────────────────────────────────────────────────── */

interface ListCardProps {
  list: StigList
  onOpen?: (listId: string) => void
  onDelete?: (listId: string) => void
  onToggleApi?: (listId: string) => void
  className?: string
}

/* ── Component ────────────────────────────────────────────────────────── */

/**
 * List Card (#13)
 * Summary card for a STIG list: name, shared badge, description, stats.
 * PRD ref: PRD-stig-lists — "Card summary per list"
 */
export function ListCard({
  list,
  onOpen,
  onDelete,
  onToggleApi,
  className,
}: ListCardProps) {
  const createdDate = new Date(list.createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })

  return (
    <div
      className={cn(
        "bg-white rounded-lg border border-slate-200 p-4",
        "hover:shadow-sm transition duration-fast",
        className
      )}
    >
      {/* Header row */}
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-slate-900 truncate">
            {list.name}
          </h3>
          {list.shareMode !== "private" && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-brand-light text-brand text-xs font-medium rounded-full mt-1">
              Shared
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 flex-shrink-0 ml-3">
          {/* API toggle pill */}
          {list.apiEnabled !== undefined && (
            <button
              type="button"
              onClick={() => onToggleApi?.(list.id)}
              className={cn(
                "inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-medium rounded-full transition duration-fast",
                list.apiEnabled
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-slate-100 text-slate-400"
              )}
            >
              <MoreHorizontal className={ICON_SIZES.xs} />
              API
            </button>
          )}

          {/* Open button */}
          <button
            type="button"
            onClick={() => onOpen?.(list.id)}
            className="h-8 px-4 bg-brand text-white text-xs font-medium rounded-md hover:bg-brand-hover transition duration-fast"
          >
            Open
          </button>

          {/* Delete */}
          {list.type !== "system" && (
            <button
              type="button"
              onClick={() => onDelete?.(list.id)}
              className="text-slate-300 hover:text-red-500 transition duration-fast"
              aria-label={`Delete ${list.name}`}
            >
              <Trash2 className={ICON_SIZES.sm} />
            </button>
          )}
        </div>
      </div>

      {/* Description */}
      {list.description && (
        <p className="text-sm text-slate-500 mt-1 line-clamp-2">
          {list.description}
        </p>
      )}

      {/* Stats row */}
      <div className="flex items-center gap-3 mt-3 text-xs text-slate-400 flex-wrap">
        <span>
          <span className="font-semibold text-slate-600 tabular-nums">{list.stigCount}</span> STIGs
        </span>
        <span>·</span>
        <span>Created {createdDate}</span>
        {list.completionPct > 0 && (
          <>
            <span>·</span>
            <span>
              completion:{" "}
              <span className="font-semibold text-slate-600 tabular-nums">
                {Math.round(list.completionPct)}%
              </span>
            </span>
          </>
        )}
      </div>
    </div>
  )
}
