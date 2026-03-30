import { Plus } from "lucide-react"
import { cn } from "@/lib/utils"
import { ICON_SIZES } from "@/lib/tokens"

interface PageHeaderProps {
  totalCount: number
  ingestedCount: number
  onNewList?: () => void
  className?: string
}

/**
 * Page Header (#7)
 * "STIG Library" title with benchmark counts and "+ New List" CTA.
 * PRD ref: PRD-stig-library — "Header: STIG Library + {n} benchmarks available — {m} ingested"
 */
export function PageHeader({
  totalCount,
  ingestedCount,
  onNewList,
  className,
}: PageHeaderProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-between px-6 py-4 bg-white border-b border-slate-200",
        className
      )}
    >
      <div>
        <h1 className="text-xl font-semibold text-slate-900">STIG Library</h1>
        <p className="text-sm text-slate-500 mt-0.5">
          <span className="tabular-nums font-semibold text-slate-700">{totalCount}</span>
          {" benchmarks available · "}
          <span className="tabular-nums font-semibold text-slate-700">{ingestedCount}</span>
          {" ingested into pipeline"}
        </p>
      </div>

      {onNewList && (
        <button
          type="button"
          onClick={onNewList}
          className={cn(
            "inline-flex items-center gap-2 h-9 px-4 rounded-lg",
            "bg-brand text-white text-sm font-medium",
            "hover:bg-brand-hover transition duration-fast"
          )}
        >
          <Plus className={ICON_SIZES.sm} aria-hidden="true" />
          New List
        </button>
      )}
    </div>
  )
}
