/**
 * Design token constants for STIG Library components.
 * Mapped to standard Tailwind v4 utilities + custom brand tokens from globals.css.
 */

/* ── Icon Sizes ────────────────────────────────────────────────────── */

export const ICON_SIZES = {
  xs: "h-3 w-3",     // 12px — badge icons, severity dots
  sm: "h-4 w-4",     // 16px — button icons, table actions, tab icons
  md: "h-5 w-5",     // 20px — navigation icons, feature markers
  lg: "h-6 w-6",     // 24px — empty state icons, section headers
  xl: "h-8 w-8",     // 32px — hero callouts, onboarding illustrations
} as const

export type IconSize = keyof typeof ICON_SIZES

/* ── Severity ──────────────────────────────────────────────────────── */

export const SEVERITY_CONFIG = {
  "CAT I": {
    label: "CAT I",
    shortLabel: "High",
    bg: "bg-red-100",
    text: "text-red-800",
    border: "border-red-300",
    dot: "bg-red-500",
    countText: "text-red-600",
  },
  "CAT II": {
    label: "CAT II",
    shortLabel: "Med",
    bg: "bg-amber-100",
    text: "text-amber-800",
    border: "border-amber-300",
    dot: "bg-amber-500",
    countText: "text-amber-600",
  },
  "CAT III": {
    label: "CAT III",
    shortLabel: "Low",
    bg: "bg-blue-100",
    text: "text-blue-800",
    border: "border-blue-300",
    dot: "bg-blue-500",
    countText: "text-blue-600",
  },
} as const

export type SeverityLevel = keyof typeof SEVERITY_CONFIG

/* ── Ingestion Status ──────────────────────────────────────────────── */

export const INGESTION_STATUS_CONFIG = {
  ready: {
    label: "Ready",
    bg: "bg-emerald-100",
    text: "text-emerald-800",
    dot: "bg-emerald-500",
    animate: false,
  },
  pending: {
    label: "Pending",
    bg: "bg-yellow-50",
    text: "text-yellow-600",
    dot: "bg-yellow-400",
    animate: true,
  },
  available: {
    label: "Available",
    bg: "bg-slate-100",
    text: "text-slate-600",
    dot: "bg-slate-400",
    animate: false,
  },
} as const

export type IngestionStatus = keyof typeof INGESTION_STATUS_CONFIG

/* ── Processing State ──────────────────────────────────────────────── */

export const PROCESSING_STATE_CONFIG = {
  not_started: {
    label: "Not started",
    bg: "bg-slate-100",
    text: "text-slate-500",
    icon: "Circle" as const,
    animate: false,
  },
  queued: {
    label: "Queued",
    bg: "bg-blue-50",
    text: "text-blue-600",
    icon: "Clock" as const,
    animate: false,
  },
  processing: {
    label: "Processing...",
    bg: "bg-brand-light",
    text: "text-brand",
    icon: "Loader2" as const,
    animate: true,
  },
  completed: {
    label: "Completed",
    bg: "bg-emerald-100",
    text: "text-emerald-700",
    icon: "CheckCircle2" as const,
    animate: false,
  },
  failed: {
    label: "Failed",
    bg: "bg-red-50",
    text: "text-red-600",
    icon: "XCircle" as const,
    animate: false,
  },
} as const

export type ProcessingState = keyof typeof PROCESSING_STATE_CONFIG

/* ── Bloom's Taxonomy ──────────────────────────────────────────────── */

export const BLOOMS_CONFIG = {
  remember:    { label: "Remember",    bg: "bg-slate-100",   text: "text-slate-700",   bar: "bg-slate-400" },
  understand:  { label: "Understand",  bg: "bg-sky-100",     text: "text-sky-700",     bar: "bg-sky-500" },
  apply:       { label: "Apply",       bg: "bg-blue-100",    text: "text-blue-700",    bar: "bg-blue-500" },
  analyze:     { label: "Analyze",     bg: "bg-violet-100",  text: "text-violet-700",  bar: "bg-violet-500" },
  evaluate:    { label: "Evaluate",    bg: "bg-purple-100",  text: "text-purple-700",  bar: "bg-purple-500" },
  create:      { label: "Create",      bg: "bg-fuchsia-100", text: "text-fuchsia-700", bar: "bg-fuchsia-500" },
} as const

export type BloomsLevel = keyof typeof BLOOMS_CONFIG
