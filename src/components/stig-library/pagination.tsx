"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { ICON_SIZES } from "@/lib/tokens"

/* ── Types ────────────────────────────────────────────────────────────── */

interface PaginationProps {
  page: number
  perPage: 25 | 50 | 100
  total: number
  totalPages: number
  onPageChange: (page: number) => void
  onPerPageChange: (perPage: 25 | 50 | 100) => void
  className?: string
}

/* ── Component ────────────────────────────────────────────────────────── */

/**
 * Pagination (#12)
 * Server-side pagination with page buttons and per-page selector.
 * PRD ref: PRD-stig-library — "Server-side pagination (25/50/100 per page)"
 */
export function Pagination({
  page,
  perPage,
  total,
  totalPages,
  onPageChange,
  onPerPageChange,
  className,
}: PaginationProps) {
  const start = (page - 1) * perPage + 1
  const end = Math.min(page * perPage, total)

  // Generate page numbers to show (max 5, centered on current)
  const getPageNumbers = (): (number | "ellipsis")[] => {
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1)
    }
    const pages: (number | "ellipsis")[] = [1]
    const start = Math.max(2, page - 1)
    const end = Math.min(totalPages - 1, page + 1)

    if (start > 2) pages.push("ellipsis")
    for (let i = start; i <= end; i++) pages.push(i)
    if (end < totalPages - 1) pages.push("ellipsis")
    pages.push(totalPages)

    return pages
  }

  return (
    <div
      className={cn(
        "flex items-center justify-between px-6 py-3 bg-white border-t border-slate-200",
        className
      )}
    >
      {/* Left — count summary */}
      <span className="text-sm text-slate-500">
        Showing{" "}
        <span className="tabular-nums font-medium text-slate-700">{start}</span>–
        <span className="tabular-nums font-medium text-slate-700">{end}</span> of{" "}
        <span className="tabular-nums font-medium text-slate-700">{total}</span> STIGs
      </span>

      {/* Center — page buttons */}
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          className={cn(
            "h-8 px-3 rounded-md text-sm inline-flex items-center transition duration-fast",
            page <= 1
              ? "opacity-50 cursor-not-allowed text-slate-400"
              : "text-slate-600 hover:bg-slate-100"
          )}
          aria-label="Previous page"
        >
          <ChevronLeft className={ICON_SIZES.sm} />
        </button>

        {getPageNumbers().map((p, idx) =>
          p === "ellipsis" ? (
            <span key={`ellipsis-${idx}`} className="h-8 w-8 flex items-center justify-center text-slate-400 text-sm">
              …
            </span>
          ) : (
            <button
              key={p}
              type="button"
              onClick={() => onPageChange(p)}
              className={cn(
                "h-8 w-8 rounded-md text-sm font-medium transition duration-fast",
                p === page
                  ? "bg-brand text-white"
                  : "text-slate-600 hover:bg-slate-100"
              )}
              aria-current={p === page ? "page" : undefined}
            >
              {p}
            </button>
          )
        )}

        <button
          type="button"
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
          className={cn(
            "h-8 px-3 rounded-md text-sm inline-flex items-center transition duration-fast",
            page >= totalPages
              ? "opacity-50 cursor-not-allowed text-slate-400"
              : "text-slate-600 hover:bg-slate-100"
          )}
          aria-label="Next page"
        >
          <ChevronRight className={ICON_SIZES.sm} />
        </button>
      </div>

      {/* Right — per page selector */}
      <div className="flex items-center gap-2">
        <span className="text-sm text-slate-500">Per page:</span>
        <select
          value={perPage}
          onChange={(e) => onPerPageChange(Number(e.target.value) as 25 | 50 | 100)}
          className="h-8 text-sm border border-slate-200 rounded-md px-2 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand"
        >
          <option value={25}>25</option>
          <option value={50}>50</option>
          <option value={100}>100</option>
        </select>
      </div>
    </div>
  )
}
