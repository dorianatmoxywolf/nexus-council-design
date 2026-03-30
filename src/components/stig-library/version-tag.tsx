import { cn } from "@/lib/utils"

interface VersionTagProps {
  version: string
  className?: string
}

/**
 * Version Tag (#5)
 * Monospace version label (e.g., "V2R3").
 * PRD ref: PRD-stig-library — "version tag"
 */
export function VersionTag({ version, className }: VersionTagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md bg-slate-50 px-2 py-0.5 text-[11px] font-mono font-medium text-slate-500 h-5",
        className
      )}
    >
      {version}
    </span>
  )
}
