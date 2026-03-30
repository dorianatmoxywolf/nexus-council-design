import { ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { ICON_SIZES } from "@/lib/tokens"

/* ── Types ────────────────────────────────────────────────────────────── */

interface BreadcrumbSegment {
  label: string
  href?: string
}

interface BreadcrumbProps {
  segments: BreadcrumbSegment[]
  onNavigate?: (href: string) => void
  className?: string
}

/* ── Component ────────────────────────────────────────────────────────── */

/**
 * Breadcrumb (#21)
 * Simple text breadcrumb for sub-pages (list detail, future STIG dashboard).
 * Only renders when 2+ segments are provided.
 * Source: UX flow spec — navigation requirement for pages 2+ levels deep
 */
export function Breadcrumb({ segments, onNavigate, className }: BreadcrumbProps) {
  // Only show on pages 2+ levels deep
  if (segments.length < 2) return null

  return (
    <nav
      aria-label="Breadcrumb"
      className={cn(
        "flex items-center gap-1.5 px-6 py-2 bg-white border-b border-slate-100 text-sm",
        className
      )}
    >
      {segments.map((segment, idx) => {
        const isLast = idx === segments.length - 1
        const displayLabel =
          segment.label.length > 30
            ? `${segment.label.slice(0, 30)}…`
            : segment.label

        return (
          <span key={idx} className="inline-flex items-center gap-1.5">
            {idx > 0 && (
              <ChevronRight
                className={cn(ICON_SIZES.xs, "text-slate-300")}
                aria-hidden="true"
              />
            )}
            {isLast ? (
              <span className="text-slate-900 font-medium" aria-current="page">
                {displayLabel}
              </span>
            ) : (
              <button
                type="button"
                onClick={() => segment.href && onNavigate?.(segment.href)}
                className="text-slate-500 hover:text-brand transition duration-fast"
                title={segment.label}
              >
                {displayLabel}
              </button>
            )}
          </span>
        )
      })}
    </nav>
  )
}
