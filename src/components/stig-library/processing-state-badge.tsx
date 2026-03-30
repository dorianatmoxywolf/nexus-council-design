"use client"

import {
  Circle,
  Clock,
  Loader2,
  CheckCircle2,
  XCircle,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { PROCESSING_STATE_CONFIG, ICON_SIZES, type ProcessingState } from "@/lib/tokens"

const PROCESSING_ICONS = {
  Circle,
  Clock,
  Loader2,
  CheckCircle2,
  XCircle,
} as const

interface ProcessingStateBadgeProps {
  state: ProcessingState
  className?: string
}

/**
 * Processing State Indicator (#23)
 * Tracks Streamline/Council/RAG pipeline progress after ingestion.
 * Distinct from IngestionStatusBadge — ingestion = import status, processing = pipeline progress.
 * Source: PRD-stig-lists (Tier 2 workspace view)
 */
export function ProcessingStateBadge({ state, className }: ProcessingStateBadgeProps) {
  const config = PROCESSING_STATE_CONFIG[state]
  const Icon = PROCESSING_ICONS[config.icon]

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium h-6",
        config.bg,
        config.text,
        className
      )}
    >
      <Icon
        className={cn(
          ICON_SIZES.xs,
          "flex-shrink-0",
          config.animate && "animate-spin"
        )}
        aria-hidden="true"
      />
      {config.label}
    </span>
  )
}
