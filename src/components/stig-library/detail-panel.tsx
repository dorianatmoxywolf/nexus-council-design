"use client"

import { Star, Plus, ArrowRight, Upload } from "lucide-react"
import { cn } from "@/lib/utils"
import { ICON_SIZES, BLOOMS_CONFIG, type BloomsLevel } from "@/lib/tokens"
import type { StigCatalogEntry, BloomsDistribution } from "@/lib/types"
import { SeverityBadge } from "./severity-badge"
import { SeverityCount } from "./severity-count"

/* ── Types ────────────────────────────────────────────────────────────── */

interface DetailPanelProps {
  stig: StigCatalogEntry
  blooms: BloomsDistribution | null
  isStarred?: boolean
  onToggleStar?: () => void
  onAddToList?: () => void
  onViewDashboard?: () => void
  onRequestIngestion?: () => void
  className?: string
}

/* ── Bloom's Bar ──────────────────────────────────────────────────────── */

function BloomsBar({ distribution }: { distribution: BloomsDistribution }) {
  const total = Object.values(distribution).reduce((a, b) => a + b, 0)
  if (total === 0) return <p className="text-xs text-slate-400 italic">Not yet processed</p>

  const levels = Object.keys(distribution) as BloomsLevel[]

  return (
    <div className="mt-3">
      {/* Stacked bar */}
      <div className="flex h-3 rounded-full overflow-hidden">
        {levels.map((level) => {
          const pct = (distribution[level] / total) * 100
          if (pct === 0) return null
          return (
            <div
              key={level}
              className={cn(BLOOMS_CONFIG[level].bar)}
              style={{ width: `${pct}%` }}
              title={`${BLOOMS_CONFIG[level].label}: ${distribution[level]} (${Math.round(pct)}%)`}
            />
          )
        })}
      </div>
      {/* Labels */}
      <div className="flex items-center gap-3 mt-2 flex-wrap">
        {levels.map((level) => (
          <span key={level} className="inline-flex items-center gap-1 text-[11px]">
            <span className={cn("h-2 w-2 rounded-full", BLOOMS_CONFIG[level].bar)} />
            <span className={BLOOMS_CONFIG[level].text}>{BLOOMS_CONFIG[level].label}</span>
          </span>
        ))}
      </div>
    </div>
  )
}

/* ── Component ────────────────────────────────────────────────────────── */

/**
 * Detail Panel (#11)
 * Inline expand below a catalog row. Pushes rows down, doesn't overlay.
 * Shows description, metadata grid, severity breakdown, Bloom's distribution, and actions.
 * PRD ref: PRD-stig-library — "Expanding a STIG row opens an inline detail panel"
 */
export function DetailPanel({
  stig,
  blooms,
  isStarred = false,
  onToggleStar,
  onAddToList,
  onViewDashboard,
  onRequestIngestion,
  className,
}: DetailPanelProps) {
  const isIngested = stig.ingestionStatus === "ready"

  return (
    <div
      className={cn(
        "px-6 py-5 bg-slate-50 border-b border-slate-200 border-l-4 border-l-brand",
        "animate-scale-in origin-top",
        className
      )}
    >
      {/* Description */}
      {stig.description && (
        <p className="text-sm text-slate-700 leading-relaxed max-w-prose">
          {stig.description}
        </p>
      )}

      {/* Metadata grid */}
      <div className="grid grid-cols-2 gap-4 mt-4">
        <div>
          <dt className="text-xs font-medium text-slate-400 uppercase tracking-wider">
            Platform
          </dt>
          <dd className="text-sm text-slate-900 mt-0.5">
            {stig.platform || "—"}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium text-slate-400 uppercase tracking-wider">
            Publisher
          </dt>
          <dd className="text-sm text-slate-900 mt-0.5">
            {stig.publisher || "—"}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium text-slate-400 uppercase tracking-wider">
            Release Date
          </dt>
          <dd className="text-sm text-slate-900 mt-0.5">
            {new Date(stig.releaseDate).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium text-slate-400 uppercase tracking-wider">
            Benchmark ID
          </dt>
          <dd className="text-sm text-slate-900 font-mono mt-0.5">
            {stig.id}
          </dd>
        </div>
      </div>

      {/* Severity breakdown */}
      <div className="flex items-center gap-4 mt-4 flex-wrap">
        <span className="text-sm font-semibold text-slate-900">
          <SeverityCount level="total" count={stig.findingCount} /> Findings
        </span>
        <span className="inline-flex items-center gap-1.5">
          <SeverityBadge level="CAT I" />
          <SeverityCount level="CAT I" count={stig.cat1Count} />
        </span>
        <span className="inline-flex items-center gap-1.5">
          <SeverityBadge level="CAT II" />
          <SeverityCount level="CAT II" count={stig.cat2Count} />
        </span>
        <span className="inline-flex items-center gap-1.5">
          <SeverityBadge level="CAT III" />
          <SeverityCount level="CAT III" count={stig.cat3Count} />
        </span>
      </div>

      {/* Bloom's distribution */}
      {isIngested && (
        blooms ? (
          <BloomsBar distribution={blooms} />
        ) : (
          <p className="text-xs text-slate-400 italic mt-3">Not yet processed</p>
        )
      )}

      {/* Actions */}
      <div className="flex items-center gap-2 mt-4 pt-4 border-t border-slate-200">
        <button
          type="button"
          onClick={onToggleStar}
          className={cn(
            "inline-flex items-center gap-1.5 h-8 px-3 rounded-md text-xs font-medium transition duration-fast",
            isStarred
              ? "text-amber-500 bg-amber-50 hover:bg-amber-100"
              : "text-amber-500 hover:bg-amber-50"
          )}
        >
          <Star className={cn(ICON_SIZES.sm, isStarred && "fill-amber-400")} />
          {isStarred ? "Starred" : "Star"}
        </button>

        <button
          type="button"
          onClick={onAddToList}
          className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md text-xs font-medium text-slate-600 hover:bg-slate-100 transition duration-fast"
        >
          <Plus className={ICON_SIZES.sm} />
          Add to List
        </button>

        {isIngested ? (
          <button
            type="button"
            onClick={onViewDashboard}
            className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md text-xs font-medium bg-brand text-white hover:bg-brand-hover transition duration-fast ml-auto"
          >
            View Dashboard
            <ArrowRight className={ICON_SIZES.sm} />
          </button>
        ) : (
          <button
            type="button"
            onClick={onRequestIngestion}
            className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md text-xs font-medium border border-slate-300 text-slate-700 hover:bg-slate-50 transition duration-fast ml-auto"
          >
            <Upload className={ICON_SIZES.sm} />
            Request Ingestion
          </button>
        )}
      </div>
    </div>
  )
}
