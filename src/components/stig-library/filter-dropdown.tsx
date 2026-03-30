"use client"

import { useState, useCallback, useRef, useEffect } from "react"
import { ChevronDown, Check, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { ICON_SIZES } from "@/lib/tokens"

/* ── Types ────────────────────────────────────────────────────────────── */

interface FilterSection {
  id: string
  label: string
  options: { value: string; label: string }[]
}

interface FilterDropdownProps {
  sections: FilterSection[]
  selected: Record<string, string[]>
  onFilterChange: (sectionId: string, value: string) => void
  onClearAll: () => void
  className?: string
}

/* ── Component ────────────────────────────────────────────────────────── */

/**
 * Filter Dropdown (#9)
 * Multi-section dropdown with active variant showing applied filter count.
 * Active variant uses brand-light bg with inline dismiss.
 * PRD ref: PRD-stig-library — "All Types dropdown populated dynamically"
 */
export function FilterDropdown({
  sections,
  selected,
  onFilterChange,
  onClearAll,
  className,
}: FilterDropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Count total active filters
  const activeCount = Object.values(selected).reduce(
    (sum, vals) => sum + vals.length,
    0
  )
  const hasFilters = activeCount > 0

  // Get display label for single filter
  const singleFilterLabel = (): string | null => {
    if (activeCount !== 1) return null
    for (const section of sections) {
      const vals = selected[section.id] || []
      if (vals.length === 1) {
        const opt = section.options.find((o) => o.value === vals[0])
        return opt?.label || vals[0]
      }
    }
    return null
  }

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    if (isOpen) document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [isOpen])

  // Close on Escape
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false)
    }
    if (isOpen) document.addEventListener("keydown", handleEsc)
    return () => document.removeEventListener("keydown", handleEsc)
  }, [isOpen])

  const handleDismiss = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation()
      onClearAll()
    },
    [onClearAll]
  )

  return (
    <div ref={dropdownRef} className={cn("relative", className)}>
      {/* Trigger */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={cn(
          "h-10 px-4 inline-flex items-center gap-2 rounded-lg text-sm font-medium transition duration-fast",
          hasFilters
            ? "bg-brand-light border border-brand/30 text-brand"
            : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300"
        )}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        {hasFilters ? (
          <>
            <span>
              {activeCount === 1 ? `${singleFilterLabel()} ×` : `${activeCount} filters ×`}
            </span>
            <button
              type="button"
              onClick={handleDismiss}
              className="text-brand/50 hover:text-brand transition duration-fast"
              aria-label="Clear all filters"
            >
              <X className={ICON_SIZES.xs} />
            </button>
          </>
        ) : (
          <>
            <span>All Types</span>
            <ChevronDown className={ICON_SIZES.sm} aria-hidden="true" />
          </>
        )}
      </button>

      {/* Dropdown panel */}
      {isOpen && (
        <div
          className={cn(
            "absolute right-0 mt-1 min-w-[200px] bg-white border border-slate-200 rounded-lg",
            "shadow-dropdown py-1 z-20 animate-scale-in"
          )}
          role="listbox"
          aria-label="Filter options"
        >
          {sections.map((section, idx) => (
            <div key={section.id}>
              {idx > 0 && <div className="border-t border-slate-100 my-1" />}
              <div className="px-4 py-1.5 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                {section.label}
              </div>
              {section.options.map((option) => {
                const isSelected = (selected[section.id] || []).includes(option.value)
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      onFilterChange(section.id, option.value)
                    }}
                    className={cn(
                      "w-full flex items-center justify-between px-4 py-2 text-sm cursor-pointer transition duration-fast",
                      isSelected
                        ? "bg-brand-light text-brand font-medium"
                        : "text-slate-700 hover:bg-slate-50"
                    )}
                  >
                    <span>{option.label}</span>
                    {isSelected && (
                      <Check className={cn(ICON_SIZES.xs, "text-brand")} aria-hidden="true" />
                    )}
                  </button>
                )
              })}
            </div>
          ))}

          {hasFilters && (
            <>
              <div className="border-t border-slate-100 my-1" />
              <button
                type="button"
                onClick={() => {
                  onClearAll()
                  setIsOpen(false)
                }}
                className="w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 text-left transition duration-fast"
              >
                Clear all filters
              </button>
            </>
          )}
        </div>
      )}
    </div>
  )
}
