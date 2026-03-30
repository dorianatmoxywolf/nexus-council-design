import { cn } from "@/lib/utils"

interface TechnologyAreaTagProps {
  label: string
  className?: string
}

/**
 * Technology Area Tag (#4)
 * Neutral category tag for Operating System, Network, Database, etc.
 * Colors are intentionally neutral — category, not status. Distinguishing is by label text.
 * PRD ref: PRD-stig-library — "technology type tag"
 */
export function TechnologyAreaTag({ label, className }: TechnologyAreaTagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 h-5",
        className
      )}
    >
      {label}
    </span>
  )
}
