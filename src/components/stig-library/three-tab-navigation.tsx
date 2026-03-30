"use client"

import { useCallback } from "react"
import { Star, Globe, ListChecks } from "lucide-react"
import { cn } from "@/lib/utils"
import { ICON_SIZES } from "@/lib/tokens"
import type { StigLibraryTab } from "@/lib/types"

/* ── Types ────────────────────────────────────────────────────────────── */

interface TabConfig {
  id: StigLibraryTab
  label: string
  icon: typeof Star
}

interface ThreeTabNavigationProps {
  activeTab: StigLibraryTab
  counts: {
    "my-stigs": number
    catalog: number
    lists: number
  }
  onTabChange: (tab: StigLibraryTab) => void
  className?: string
}

/* ── Constants ────────────────────────────────────────────────────────── */

const TABS: TabConfig[] = [
  { id: "my-stigs", label: "My STIGs", icon: Star },
  { id: "catalog", label: "STIG Catalog", icon: Globe },
  { id: "lists", label: "Lists", icon: ListChecks },
]

/* ── Component ────────────────────────────────────────────────────────── */

/**
 * Three-Tab Navigation (#6)
 * Icon + label + count badge per tab. Arrow keys navigate, Enter/Space activates.
 * PRD ref: PRD-stig-library — "Tabs: My STIGs | STIG Catalog | Lists"
 */
export function ThreeTabNavigation({
  activeTab,
  counts,
  onTabChange,
  className,
}: ThreeTabNavigationProps) {
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      const currentIndex = TABS.findIndex((t) => t.id === activeTab)
      let nextIndex = currentIndex

      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault()
        nextIndex = (currentIndex + 1) % TABS.length
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault()
        nextIndex = (currentIndex - 1 + TABS.length) % TABS.length
      }

      if (nextIndex !== currentIndex) {
        onTabChange(TABS[nextIndex].id)
      }
    },
    [activeTab, onTabChange]
  )

  return (
    <nav
      role="tablist"
      aria-label="STIG Library sections"
      className={cn(
        "flex border-b border-slate-200 bg-white",
        className
      )}
      onKeyDown={handleKeyDown}
    >
      {TABS.map((tab) => {
        const isActive = activeTab === tab.id
        const Icon = tab.icon
        const count = counts[tab.id]

        return (
          <button
            key={tab.id}
            role="tab"
            type="button"
            aria-selected={isActive}
            aria-controls={`tabpanel-${tab.id}`}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onTabChange(tab.id)}
            className={cn(
              "inline-flex items-center gap-2 px-4 py-3 border-b-2 cursor-pointer transition-colors duration-fast",
              isActive
                ? "text-brand border-brand font-semibold"
                : "text-slate-500 border-transparent font-medium hover:text-slate-700 hover:border-slate-300"
            )}
          >
            <Icon className={ICON_SIZES.sm} aria-hidden="true" />
            <span>{tab.label}</span>
            <span
              className={cn(
                "ml-1.5 min-w-[20px] h-5 px-1.5 rounded-full text-[11px] font-semibold tabular-nums",
                "text-center inline-flex items-center justify-center",
                isActive
                  ? "bg-brand text-white"
                  : "bg-slate-100 text-slate-500"
              )}
            >
              {count}
            </span>
          </button>
        )
      })}
    </nav>
  )
}
