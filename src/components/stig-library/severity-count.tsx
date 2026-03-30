import { cn } from "@/lib/utils"
import { SEVERITY_CONFIG, type SeverityLevel } from "@/lib/tokens"

interface SeverityCountProps {
  level: SeverityLevel | "total"
  count: number
  className?: string
}

const COUNT_COLORS: Record<string, string> = {
  "CAT I": "text-red-600",
  "CAT II": "text-amber-600",
  "CAT III": "text-blue-600",
  total: "text-slate-900",
}

/**
 * Severity Count Inline (#3)
 * Compact colored number for catalog rows. Not a badge — just colored text.
 * PRD ref: PRD-stig-library — "finding count | high count (red) | med count (orange)"
 */
export function SeverityCount({ level, count, className }: SeverityCountProps) {
  return (
    <span
      className={cn(
        "text-sm font-semibold tabular-nums",
        COUNT_COLORS[level],
        className
      )}
    >
      {count}
    </span>
  )
}
