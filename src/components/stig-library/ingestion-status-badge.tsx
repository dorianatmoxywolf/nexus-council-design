"use client"

import { cn } from "@/lib/utils"
import { INGESTION_STATUS_CONFIG, type IngestionStatus } from "@/lib/tokens"

interface IngestionStatusBadgeProps {
  status: IngestionStatus
  className?: string
}

/**
 * Ingestion Status Badge (#1)
 * Dot + label pill indicating whether a STIG is ready, pending, or available.
 * PRD ref: PRD-stig-library — "Three states: Ready / Available / Pending"
 */
export function IngestionStatusBadge({ status, className }: IngestionStatusBadgeProps) {
  const config = INGESTION_STATUS_CONFIG[status]

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium h-6",
        config.bg,
        config.text,
        className
      )}
    >
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full flex-shrink-0",
          config.dot,
          config.animate && "animate-pulse"
        )}
        aria-hidden="true"
      />
      {config.label}
    </span>
  )
}
