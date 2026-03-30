"use client"

import { useState, useCallback, useRef, useEffect } from "react"
import { Search, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { ICON_SIZES } from "@/lib/tokens"

/* ── Types ────────────────────────────────────────────────────────────── */

interface SearchBarProps {
  value: string
  onSearch: (query: string) => void
  placeholder?: string
  debounceMs?: number
  className?: string
}

/* ── Component ────────────────────────────────────────────────────────── */

/**
 * Search Bar (#8)
 * Server-side search with 200ms debounce. Icon inset left, clear button right.
 * PRD ref: PRD-stig-library — "Search bar: Search STIGs by name or product..."
 */
export function SearchBar({
  value,
  onSearch,
  placeholder = "Search STIGs by name, platform, or keyword...",
  debounceMs = 200,
  className,
}: SearchBarProps) {
  const [localValue, setLocalValue] = useState(value)
  const debounceRef = useRef<ReturnType<typeof setTimeout>>(undefined)

  // Sync external value changes
  useEffect(() => {
    setLocalValue(value)
  }, [value])

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value
      setLocalValue(newValue)

      if (debounceRef.current) clearTimeout(debounceRef.current)
      debounceRef.current = setTimeout(() => {
        onSearch(newValue)
      }, debounceMs)
    },
    [onSearch, debounceMs]
  )

  const handleClear = useCallback(() => {
    setLocalValue("")
    onSearch("")
  }, [onSearch])

  // Cleanup debounce on unmount
  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
    }
  }, [])

  return (
    <div className={cn("relative flex-1", className)}>
      <Search
        className={cn(ICON_SIZES.sm, "absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none")}
        aria-hidden="true"
      />
      <input
        type="search"
        value={localValue}
        onChange={handleChange}
        placeholder={placeholder}
        className={cn(
          "w-full h-10 pl-10 pr-10 bg-slate-50 border border-slate-200 rounded-lg",
          "text-sm text-slate-900 placeholder:text-slate-400",
          "focus:ring-2 focus:ring-brand/20 focus:border-brand focus:outline-none",
          "transition duration-fast"
        )}
        aria-label="Search STIGs"
      />
      {localValue && (
        <button
          type="button"
          onClick={handleClear}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition duration-fast"
          aria-label="Clear search"
        >
          <X className={ICON_SIZES.sm} />
        </button>
      )}
    </div>
  )
}
