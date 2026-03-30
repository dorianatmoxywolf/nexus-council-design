/**
 * TypeScript types for STIG Library data models.
 * Mirrors the Prisma schema from schema-stig-library.md.
 * These are the shapes that components consume.
 */

/* ── STIG Catalog ──────────────────────────────────────────────────── */

export interface StigCatalogEntry {
  /** DISA XCCDF benchmark ID (natural key) */
  id: string
  title: string
  version: string
  releaseDate: string // ISO date
  technologyArea: string
  platform: string | null
  publisher: string | null
  description: string | null
  findingCount: number
  cat1Count: number
  cat2Count: number
  cat3Count: number
  ingestionStatus: "ready" | "available" | "pending"
  ingestedAt: string | null // ISO timestamp
  xccdfUrl: string | null
  createdAt: string
  updatedAt: string
}

/* ── User Stars ────────────────────────────────────────────────────── */

export interface UserStigStar {
  userId: string
  stigId: string
  starredAt: string
}

/* ── STIG Lists ────────────────────────────────────────────────────── */

export interface StigList {
  id: string
  ownerId: string
  name: string
  description: string | null
  type: "system" | "user"
  shareToken: string | null
  shareMode: "private" | "view" | "edit"
  apiEnabled: boolean
  stigCount: number
  completionPct: number
  createdAt: string
  updatedAt: string
  deletedAt: string | null
}

/* ── List Items ────────────────────────────────────────────────────── */

export interface StigListItem {
  id: string
  listId: string
  stigId: string
  notes: string | null
  position: number
  processingState: "not_started" | "queued" | "processing" | "completed" | "failed"
  addedAt: string
  /** Joined STIG data for display */
  stig?: StigCatalogEntry
}

/* ── Tags ──────────────────────────────────────────────────────────── */

export interface Tag {
  id: string
  ownerId: string
  name: string
  color: string
}

/* ── Ingestion Requests ────────────────────────────────────────────── */

export interface IngestionRequest {
  id: string
  userId: string
  stigId: string
  status: "pending" | "approved" | "processing" | "completed" | "rejected"
  requestedAt: string
  processedAt: string | null
  processedBy: string | null
  adminNotes: string | null
}

/* ── Bloom's Distribution (from Streamline enrichment) ─────────────── */

export interface BloomsDistribution {
  remember: number
  understand: number
  apply: number
  analyze: number
  evaluate: number
  create: number
}

/* ── Enriched STIG (Tier 2 workspace view) ─────────────────────────── */

export interface EnrichedStig extends StigCatalogEntry {
  processingState: StigListItem["processingState"]
  blooms: BloomsDistribution | null
  mandateCount: number | null
}

/* ── Component Props Helpers ───────────────────────────────────────── */

/** Tab identifiers for the three-tab layout */
export type StigLibraryTab = "my-stigs" | "catalog" | "lists"

/** Sort options for catalog */
export type CatalogSortField = "title" | "release_date" | "finding_count" | "cat1_count"
export type SortDirection = "asc" | "desc"

/** Filter state */
export interface CatalogFilters {
  query: string
  technologyArea: string | null
  ingestionStatus: StigCatalogEntry["ingestionStatus"] | null
  sort: CatalogSortField
  sortDir: SortDirection
  page: number
  perPage: 25 | 50 | 100
}

/** Pagination response envelope */
export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  perPage: number
  totalPages: number
}
