"use client"

import { Shield, AlertTriangle, FileText } from "lucide-react"
import { cn } from "@/lib/utils"
import { SEVERITY_CONFIG, ICON_SIZES, type SeverityLevel } from "@/lib/tokens"

const SEVERITY_ICONS = {
  "CAT I": Shield,
  "CAT II": AlertTriangle,
  "CAT III": FileText,
} as const

interface SeverityBadgeProps {
  level: SeverityLevel
  className?: string
}

/**
 * Severity Badge (#2)
 * Pill badge with icon indicating CAT I / CAT II / CAT III severity.
 * Inherited from nexus-design-system.jsx SeverityBadge.
 * PRD ref: PRD-stig-library — "high count (red) | med count (orange)"
 */
export function SeverityBadge({ level, className }: SeverityBadgeProps) {
  const config = SEVERITY_CONFIG[level]
  const Icon = SEVERITY_ICONS[level]

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold h-6",
        config.bg,
        config.text,
        config.border,
        className
      )}
    >
      <Icon className={ICON_SIZES.xs} aria-hidden="true" />
      {config.label}
    </span>
  )
}
