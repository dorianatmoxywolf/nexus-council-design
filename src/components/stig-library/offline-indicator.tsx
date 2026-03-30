"use client"

import { useState, useEffect } from "react"
import { WifiOff } from "lucide-react"
import { cn } from "@/lib/utils"
import { ICON_SIZES } from "@/lib/tokens"

/**
 * Offline Indicator (#19)
 * Thin persistent bar when the browser loses network connectivity.
 * Auto-dismisses on reconnection. Not manually dismissible.
 * Source: UX audit — error recovery gap
 */
export function OfflineIndicator() {
  const [isOffline, setIsOffline] = useState(false)

  useEffect(() => {
    const goOffline = () => setIsOffline(true)
    const goOnline = () => setIsOffline(false)

    // Check initial state
    if (typeof navigator !== "undefined" && !navigator.onLine) {
      setIsOffline(true)
    }

    window.addEventListener("offline", goOffline)
    window.addEventListener("online", goOnline)

    return () => {
      window.removeEventListener("offline", goOffline)
      window.removeEventListener("online", goOnline)
    }
  }, [])

  if (!isOffline) return null

  return (
    <div
      role="alert"
      className={cn(
        "fixed top-0 left-0 right-0 z-[60]",
        "h-8 bg-amber-400",
        "flex items-center justify-center gap-2",
        "animate-slide-down"
      )}
    >
      <WifiOff className={cn(ICON_SIZES.sm, "text-amber-900")} aria-hidden="true" />
      <span className="text-xs font-medium text-amber-900">
        You're offline. Some actions won't save until you reconnect.
      </span>
    </div>
  )
}
