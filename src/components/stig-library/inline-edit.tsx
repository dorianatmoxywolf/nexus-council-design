"use client"

import { useState, useCallback, useRef, useEffect } from "react"
import { Pencil } from "lucide-react"
import { cn } from "@/lib/utils"
import { ICON_SIZES } from "@/lib/tokens"

/* ── Types ────────────────────────────────────────────────────────────── */

interface InlineEditProps {
  value: string
  onSave: (newValue: string) => Promise<void> | void
  /** "single" = input, "multi" = textarea */
  mode?: "single" | "multi"
  maxLength?: number
  required?: boolean
  placeholder?: string
  displayClassName?: string
  className?: string
}

/* ── Component ────────────────────────────────────────────────────────── */

/**
 * Inline Edit (#22)
 * Click-to-edit pattern with optimistic save, Escape cancel, and validation.
 * Source: UX flow spec — Flow 9 (list detail page, name/description editing)
 */
export function InlineEdit({
  value,
  onSave,
  mode = "single",
  maxLength = mode === "single" ? 100 : 500,
  required = false,
  placeholder = "Click to edit...",
  displayClassName,
  className,
}: InlineEditProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(value)
  const [error, setError] = useState<string | null>(null)
  const [isSaving, setIsSaving] = useState(false)
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null)

  // Sync external value changes
  useEffect(() => {
    if (!isEditing) setEditValue(value)
  }, [value, isEditing])

  // Auto-focus and select on edit
  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [isEditing])

  const validate = (val: string): string | null => {
    if (required && !val.trim()) return "This field is required"
    if (val.length > maxLength) return `Maximum ${maxLength} characters`
    return null
  }

  const handleSave = useCallback(async () => {
    const trimmed = editValue.trim()
    const validationError = validate(trimmed)
    if (validationError) {
      setError(validationError)
      return
    }

    if (trimmed === value) {
      setIsEditing(false)
      setError(null)
      return
    }

    setIsSaving(true)
    setError(null)
    try {
      await onSave(trimmed)
      setIsEditing(false)
    } catch {
      setEditValue(value) // Revert
      setError("Couldn't save changes. Try again.")
      setIsEditing(false)
    } finally {
      setIsSaving(false)
    }
  }, [editValue, value, onSave, required, maxLength])

  const handleCancel = useCallback(() => {
    setEditValue(value)
    setError(null)
    setIsEditing(false)
  }, [value])

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault()
        handleCancel()
      }
      if (e.key === "Enter" && mode === "single") {
        e.preventDefault()
        handleSave()
      }
    },
    [handleCancel, handleSave, mode]
  )

  // Display mode
  if (!isEditing) {
    return (
      <div className={cn("group relative inline-flex items-center gap-1", className)}>
        <span
          onClick={() => setIsEditing(true)}
          className={cn(
            "cursor-text transition duration-fast",
            displayClassName,
            !value && "text-slate-400 italic"
          )}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") setIsEditing(true)
          }}
        >
          {value || placeholder}
        </span>
        <Pencil
          className={cn(
            ICON_SIZES.xs,
            "text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity duration-fast cursor-pointer"
          )}
          onClick={() => setIsEditing(true)}
          aria-hidden="true"
        />
      </div>
    )
  }

  // Edit mode
  const sharedInputClass = cn(
    "bg-white border border-brand rounded-md px-2 py-1",
    "focus:ring-2 focus:ring-brand/20 focus:outline-none",
    "transition duration-fast",
    displayClassName
  )

  return (
    <div className={cn("inline-flex flex-col", className)}>
      {mode === "single" ? (
        <input
          ref={inputRef as React.RefObject<HTMLInputElement>}
          type="text"
          value={editValue}
          onChange={(e) => {
            setEditValue(e.target.value)
            setError(null)
          }}
          onBlur={handleSave}
          onKeyDown={handleKeyDown}
          maxLength={maxLength}
          disabled={isSaving}
          className={sharedInputClass}
          aria-invalid={!!error}
        />
      ) : (
        <textarea
          ref={inputRef as React.RefObject<HTMLTextAreaElement>}
          value={editValue}
          onChange={(e) => {
            setEditValue(e.target.value)
            setError(null)
          }}
          onBlur={handleSave}
          onKeyDown={handleKeyDown}
          maxLength={maxLength}
          disabled={isSaving}
          rows={3}
          className={cn(sharedInputClass, "resize-none")}
          aria-invalid={!!error}
        />
      )}
      {error && (
        <span className="text-xs text-red-600 mt-1" role="alert">
          {error}
        </span>
      )}
    </div>
  )
}
