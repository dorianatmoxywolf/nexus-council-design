"use client"

import { Star, ListChecks, Search } from "lucide-react"
import { cn } from "@/lib/utils"
import { ICON_SIZES } from "@/lib/tokens"
import { IngestionStatusBadge } from "./ingestion-status-badge"

/* ── Types ────────────────────────────────────────────────────────────── */

type EmptyStateVariant = "my-stigs" | "lists" | "search"

interface EmptyStateProps {
  variant: EmptyStateVariant
  onAction?: () => void
  className?: string
}

/* ── Config ───────────────────────────────────────────────────────────── */

const EMPTY_STATE_CONFIG: Record<
  EmptyStateVariant,
  { icon: typeof Star; heading: string; description: string; cta: string }
> = {
  "my-stigs": {
    icon: Star,
    heading: "No starred STIGs yet",
    description: "Star STIGs from the catalog to add them to your working set.",
    cta: "Browse the STIG Catalog",
  },
  lists: {
    icon: ListChecks,
    heading: "No lists yet",
    description:
      "Create a list to organize STIGs by project, system boundary, or compliance effort.",
    cta: "Create Your First List",
  },
  search: {
    icon: Search,
    heading: "No STIGs found",
    description: "Try adjusting your search terms or clearing filters.",
    cta: "Clear Filters",
  },
}

/* ── Ghost Preview: My STIGs ──────────────────────────────────────────── */

function MyStigsGhostPreview() {
  return (
    <div className="mt-8 opacity-40 pointer-events-none select-none max-w-md mx-auto">
      <div className="bg-slate-50 border border-dashed border-slate-200 rounded-lg p-4">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-slate-700">
            RHEL 9 STIG — V2R1
          </span>
          <IngestionStatusBadge status="ready" />
        </div>
        <div className="flex items-center gap-3 mt-2 text-xs text-slate-500">
          <span>
            <span className="font-semibold text-slate-600">104</span> Findings
          </span>
          <span className="text-red-500">
            CAT I: <span className="font-semibold">10</span>
          </span>
          <span className="text-amber-500">
            CAT II: <span className="font-semibold">78</span>
          </span>
          <span className="text-blue-500">
            CAT III: <span className="font-semibold">16</span>
          </span>
        </div>
        <div className="mt-3">
          <span className="text-xs text-brand font-medium">
            View Dashboard →
          </span>
        </div>
      </div>
      <p className="text-xs text-slate-400 italic text-center mt-3">
        Starred STIGs appear here with severity breakdowns and pipeline status.
      </p>
    </div>
  )
}

/* ── Ghost Preview: Lists ─────────────────────────────────────────────── */

function ListsGhostPreview() {
  const sampleLists = [
    { name: "FedRAMP High Baseline", count: 12 },
    { name: "Q2 Remediation Sprint", count: 6 },
    { name: "z/OS Production ATO", count: 3 },
  ]

  return (
    <div className="mt-8 opacity-40 pointer-events-none select-none max-w-2xl mx-auto">
      <div className="grid grid-cols-3 gap-4">
        {sampleLists.map((list) => (
          <div
            key={list.name}
            className="bg-slate-50 border border-dashed border-slate-200 rounded-lg p-3"
          >
            <span className="text-sm font-semibold text-slate-700 block truncate">
              {list.name}
            </span>
            <span className="text-xs text-slate-400 mt-1 block">
              {list.count} STIGs
            </span>
          </div>
        ))}
      </div>
      <p className="text-xs text-slate-400 italic text-center mt-3">
        Organize your STIG compliance work into named collections.
      </p>
    </div>
  )
}

/* ── Component ────────────────────────────────────────────────────────── */

/**
 * Empty States (#18)
 * Contextual empty states with ghost preview cards for My STIGs and Lists.
 * Shows faded example data to make the payoff concrete.
 * PRD ref: PRD-stig-lists — empty states for My STIGs and Lists
 */
export function EmptyState({ variant, onAction, className }: EmptyStateProps) {
  const config = EMPTY_STATE_CONFIG[variant]
  const Icon = config.icon

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center py-16 text-center",
        className
      )}
    >
      <Icon className={cn(ICON_SIZES.xl, "text-slate-300 mb-4")} aria-hidden="true" />
      <h3 className="text-base font-semibold text-slate-900">{config.heading}</h3>
      <p className="text-sm text-slate-500 mt-1 max-w-sm">{config.description}</p>

      {onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-4 h-9 px-4 bg-brand text-white text-sm font-medium rounded-lg hover:bg-brand-hover transition duration-fast"
        >
          {config.cta}
        </button>
      )}

      {/* Ghost preview cards */}
      {variant === "my-stigs" && <MyStigsGhostPreview />}
      {variant === "lists" && <ListsGhostPreview />}
    </div>
  )
}
