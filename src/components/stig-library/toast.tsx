"use client"

import { useEffect, useState, useCallback } from "react"
import { CheckCircle2, Info, AlertTriangle, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { ICON_SIZES } from "@/lib/tokens"

/* ── Types ────────────────────────────────────────────────────────────── */

type ToastVariant = "success" | "info" | "warning"

interface ToastProps {
  variant?: ToastVariant
  title: string
  body?: string
  duration?: number
  onDismiss: () => void
  className?: string
}

/* ── Config ───────────────────────────────────────────────────────────── */

const TOAST_ICONS = {
  success: { icon: CheckCircle2, color: "text-emerald-500" },
  info: { icon: Info, color: "text-brand" },
  warning: { icon: AlertTriangle, color: "text-amber-500" },
} as const

/* ── Component ────────────────────────────────────────────────────────── */

/**
 * Toast Notification (#17)
 * Fixed top-right notification with auto-dismiss and progress bar.
 * PRD ref: PRD-stig-library — "Toast confirmation: Ingestion requested for {STIG name}"
 */
export function Toast({
  variant = "success",
  title,
  body,
  duration = 4000,
  onDismiss,
  className,
}: ToastProps) {
  const [isVisible, setIsVisible] = useState(true)
  const { icon: Icon, color } = TOAST_ICONS[variant]

  const handleDismiss = useCallback(() => {
    setIsVisible(false)
    setTimeout(onDismiss, 200) // Wait for exit animation
  }, [onDismiss])

  useEffect(() => {
    const timer = setTimeout(handleDismiss, duration)
    return () => clearTimeout(timer)
  }, [duration, handleDismiss])

  if (!isVisible) return null

  return (
    <div
      role="alert"
      className={cn(
        "fixed top-4 right-4 z-50",
        "bg-white border border-slate-200 rounded-lg shadow-lg p-4 max-w-sm",
        "flex items-start gap-3",
        "animate-slide-right",
        className
      )}
    >
      <Icon className={cn(ICON_SIZES.md, color, "flex-shrink-0 mt-0.5")} aria-hidden="true" />

      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-slate-900">{title}</p>
        {body && <p className="text-sm text-slate-500 mt-0.5">{body}</p>}
      </div>

      <button
        type="button"
        onClick={handleDismiss}
        className="absolute top-3 right-3 text-slate-400 hover:text-slate-600 transition duration-fast"
        aria-label="Dismiss notification"
      >
        <X className={ICON_SIZES.sm} />
      </button>

      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand/20 rounded-b-lg overflow-hidden">
        <div
          className="h-full bg-brand animate-progress"
          style={{ animationDuration: `${duration}ms` }}
        />
      </div>
    </div>
  )
}
