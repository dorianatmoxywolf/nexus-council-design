"use client"

import { useState, useEffect } from "react"
import { Lightbulb } from "lucide-react"
import { cn } from "@/lib/utils"
import { ICON_SIZES } from "@/lib/tokens"

/* ── Types ────────────────────────────────────────────────────────────── */

interface FirstVisitBannerProps {
  hasStars: boolean
  hasLists: boolean
  className?: string
}

const STORAGE_KEY = "nexus_first_visit_banner_dismissed"

/* ── Component ────────────────────────────────────────────────────────── */

/**
 * First-Visit Banner (#20)
 * Dismissible inline banner shown on first visit when user has zero stars and zero lists.
 * Dismisses permanently on "Got it" click or when user stars any STIG.
 * Source: UX flow spec — Flow 1 onboarding (contextual nudge, not a tour)
 */
export function FirstVisitBanner({
  hasStars,
  hasLists,
  className,
}: FirstVisitBannerProps) {
  const [isDismissed, setIsDismissed] = useState(true) // Start hidden to prevent flash

  // Check localStorage on mount
  useEffect(() => {
    try {
      const dismissed = globalThis.localStorage?.getItem(STORAGE_KEY)
      setIsDismissed(dismissed === "true")
    } catch {
      // localStorage unavailable, stay dismissed
    }
  }, [])

  // Auto-dismiss when user stars a STIG or creates a list
  useEffect(() => {
    if (hasStars || hasLists) {
      handleDismiss()
    }
  }, [hasStars, hasLists])

  const handleDismiss = () => {
    setIsDismissed(true)
    try {
      globalThis.localStorage?.setItem(STORAGE_KEY, "true")
    } catch {
      // localStorage unavailable
    }
  }

  // Don't show if dismissed or if user already has data
  if (isDismissed || hasStars || hasLists) return null

  return (
    <div
      className={cn(
        "mx-6 mt-3 px-4 py-3",
        "bg-brand-light border border-brand/20 rounded-lg",
        "flex items-center justify-between",
        "animate-fade-in",
        className
      )}
      role="status"
    >
      <div className="flex items-center gap-3">
        <Lightbulb className={cn(ICON_SIZES.sm, "text-brand flex-shrink-0")} aria-hidden="true" />
        <p className="text-sm text-slate-700">
          Star STIGs you're working on. They'll appear in My STIGs with severity
          breakdowns and dashboard links.
        </p>
      </div>
      <button
        type="button"
        onClick={handleDismiss}
        className="text-brand text-xs font-medium hover:bg-brand/10 rounded-md px-3 py-1 flex-shrink-0 ml-3 transition duration-fast"
      >
        Got it
      </button>
    </div>
  )
}
