"use client"

import { useState, useCallback } from "react"
import { Star, ChevronDown, ChevronUp } from "lucide-react"
import { cn } from "@/lib/utils"
import type { StigCatalogEntry } from "@/lib/types"
import { ICON_SIZES } from "@/lib/tokens"
import { IngestionStatusBadge } from "./ingestion-status-badge"
import { SeverityCount } from "./severity-count"
import { TechnologyAreaTag } from "./technology-area-tag"
import { VersionTag } from "./version-tag"

/* ── Types ────────────────────────────────────────────────────────────── */

interface CatalogRowProps {
  stig: StigCatalogEntry
  isStarred?: boolean
  isSelected?: boolean
  isExpanded?: boolean
  multiSelectMode?: boolean
  onToggleStar?: (stigId: string) => void
  onToggleSelect?: (stigId: string) => void
  onToggleExpand?: (stigId: string) => void
  onAction?: (stigId: string, action: "view" | "ingest") => void
  className?: string
}

/* ── Component ────────────────────────────────────────────────────────── */

/**
 * Catalog Row (#10)
 * The primary data row in the STIG catalog table. 12 elements per row
 * with hierarchy audit applied: checkbox hidden by default, star subdued.
 *
 * PRD ref: PRD-stig-library — Catalog Entry Model
 */
export function CatalogRow({
  stig,
  isStarred = false,
  isSelected = false,
  isExpanded = false,
  multiSelectMode = false,
  onToggleStar,
  onToggleSelect,
  onToggleExpand,
  onAction,
  className,
}: CatalogRowProps) {
  const isReady = stig.ingestionStatus === "ready"
  const isAvailable = stig.ingestionStatus === "available"

  const handleStar = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation()
      onToggleStar?.(stig.id)
    },
    [stig.id, onToggleStar]
  )

  const handleSelect = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation()
      onToggleSelect?.(stig.id)
    },
    [stig.id, onToggleSelect]
  )

  const handleAction = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation()
      onAction?.(stig.id, isReady ? "view" : "ingest")
    },
    [stig.id, isReady, onAction]
  )

  const handleRowClick = useCallback(() => {
    onToggleExpand?.(stig.id)
  }, [stig.id, onToggleExpand])

  const releaseDate = new Date(stig.releaseDate).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })

  return (
    <div
      role="row"
      aria-selected={isSelected}
      aria-expanded={isExpanded}
      className={cn(
        "group flex items-center gap-3 px-4 py-2.5 border-b border-slate-100",
        "hover:bg-slate-50 cursor-pointer",
        "transition duration-fast",
        isSelected && "bg-brand-light/50",
        isExpanded && "bg-slate-50 border-b-0",
        className
      )}
      onClick={handleRowClick}
    >
      {/* Checkbox — hidden by default, visible on hover or multi-select */}
      <div
        className={cn(
          "flex-shrink-0 transition-opacity duration-fast",
          multiSelectMode || isSelected
            ? "opacity-100"
            : "opacity-0 group-hover:opacity-100"
        )}
        onClick={handleSelect}
      >
        <input
          type="checkbox"
          checked={isSelected}
          readOnly
          className="h-4 w-4 rounded border-slate-300 text-brand focus:ring-brand/20 cursor-pointer"
          tabIndex={-1}
          aria-label={`Select ${stig.title}`}
        />
      </div>

      {/* Star — subdued by default */}
      <button
        type="button"
        onClick={handleStar}
        className={cn(
          "flex-shrink-0 ml-0 transition duration-fast",
          isStarred
            ? "text-amber-400"
            : "text-slate-300 hover:text-amber-400"
        )}
        aria-label={isStarred ? `Unstar ${stig.title}` : `Star ${stig.title}`}
        aria-pressed={isStarred}
      >
        <Star
          className={cn(ICON_SIZES.sm, isStarred && "fill-amber-400")}
        />
      </button>

      {/* STIG name — primary content, takes remaining space */}
      <span
        className={cn(
          "flex-1 min-w-0 text-sm font-medium text-slate-900 truncate",
          "group-hover:text-brand transition duration-fast"
        )}
        title={stig.title}
      >
        {stig.title}
      </span>

      {/* Version tag */}
      <VersionTag version={stig.version} className="flex-shrink-0 ml-3" />

      {/* Technology area */}
      <TechnologyAreaTag label={stig.technologyArea} className="flex-shrink-0 ml-3" />

      {/* Publisher */}
      {stig.publisher && (
        <span
          className="flex-shrink-0 w-[120px] text-sm text-slate-500 truncate"
          title={stig.publisher}
        >
          {stig.publisher}
        </span>
      )}

      {/* Finding counts */}
      <span className="flex-shrink-0 w-[60px] text-right">
        <SeverityCount level="total" count={stig.findingCount} />
      </span>
      <span className="flex-shrink-0 w-[40px] text-right">
        <SeverityCount level="CAT I" count={stig.cat1Count} />
      </span>
      <span className="flex-shrink-0 w-[40px] text-right">
        <SeverityCount level="CAT II" count={stig.cat2Count} />
      </span>

      {/* Release date */}
      <span className="flex-shrink-0 w-[90px] text-right text-sm text-slate-500 tabular-nums">
        {releaseDate}
      </span>

      {/* Ingestion status */}
      <IngestionStatusBadge status={stig.ingestionStatus} className="flex-shrink-0 ml-3" />

      {/* Action button */}
      {(isReady || isAvailable) && (
        <button
          type="button"
          onClick={handleAction}
          className={cn(
            "flex-shrink-0 ml-3 h-8 px-3 rounded-md text-xs font-medium transition duration-fast",
            isReady
              ? "bg-brand text-white hover:bg-brand-hover"
              : "border border-slate-300 text-slate-700 hover:bg-slate-50 hover:border-slate-400"
          )}
        >
          {isReady ? "View" : "Ingest"}
        </button>
      )}

      {/* Expand indicator */}
      <span className="flex-shrink-0 ml-1 text-slate-400">
        {isExpanded ? (
          <ChevronUp className={ICON_SIZES.sm} />
        ) : (
          <ChevronDown className={cn(ICON_SIZES.sm, "opacity-0 group-hover:opacity-100 transition-opacity duration-fast")} />
        )}
      </span>
    </div>
  )
}

/* ── Column Header ────────────────────────────────────────────────────── */

/**
 * CatalogColumnHeader
 * Sticky header row for the catalog table. Same horizontal layout as data rows.
 */
export function CatalogColumnHeader({
  sortField,
  sortDir,
  onSort,
  className,
}: {
  sortField: string
  sortDir: "asc" | "desc"
  onSort: (field: string) => void
  className?: string
}) {
  const headerClass = "text-xs font-medium text-slate-400 uppercase tracking-wider cursor-pointer hover:text-slate-600 transition duration-fast select-none"

  const SortIndicator = ({ field }: { field: string }) =>
    sortField === field ? (
      <span className="ml-0.5 text-brand">
        {sortDir === "asc" ? "↑" : "↓"}
      </span>
    ) : null

  return (
    <div
      role="row"
      className={cn(
        "flex items-center gap-3 px-4 py-2 bg-slate-50 border-b border-slate-200 sticky top-0 z-10",
        className
      )}
    >
      {/* Spacer for checkbox + star */}
      <div className="flex-shrink-0 w-4" />
      <div className="flex-shrink-0 w-4 ml-0" />

      <span
        className={cn(headerClass, "flex-1 min-w-0")}
        onClick={() => onSort("title")}
      >
        STIG Name
        <SortIndicator field="title" />
      </span>

      <span className="flex-shrink-0 ml-3 w-[52px]" />
      <span className="flex-shrink-0 ml-3 w-[100px]" />
      <span className="flex-shrink-0 w-[120px]" />

      <span
        className={cn(headerClass, "flex-shrink-0 w-[60px] text-right")}
        onClick={() => onSort("finding_count")}
      >
        Total
        <SortIndicator field="finding_count" />
      </span>
      <span
        className={cn(headerClass, "flex-shrink-0 w-[40px] text-right")}
        onClick={() => onSort("cat1_count")}
      >
        CAT I
        <SortIndicator field="cat1_count" />
      </span>
      <span className={cn(headerClass, "flex-shrink-0 w-[40px] text-right")}>
        CAT II
      </span>

      <span
        className={cn(headerClass, "flex-shrink-0 w-[90px] text-right")}
        onClick={() => onSort("release_date")}
      >
        Released
        <SortIndicator field="release_date" />
      </span>

      <span className={cn(headerClass, "flex-shrink-0 ml-3 w-[80px]")}>
        Status
      </span>

      {/* Spacer for action btn + expand */}
      <span className="flex-shrink-0 ml-3 w-[60px]" />
      <span className="flex-shrink-0 ml-1 w-4" />
    </div>
  )
}
