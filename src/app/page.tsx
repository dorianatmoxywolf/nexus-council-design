"use client"

import { useState, useMemo, useCallback } from "react"
import type { StigLibraryTab, SortDirection } from "@/lib/types"
import {
  SAMPLE_STIGS,
  SAMPLE_STARRED_IDS,
  SAMPLE_LISTS,
  SAMPLE_TAGS,
  SAMPLE_BLOOMS,
} from "@/data/sample-stigs"

import { PageHeader } from "@/components/stig-library/page-header"
import { ThreeTabNavigation } from "@/components/stig-library/three-tab-navigation"
import { SearchBar } from "@/components/stig-library/search-bar"
import { FilterDropdown } from "@/components/stig-library/filter-dropdown"
import { CatalogRow, CatalogColumnHeader } from "@/components/stig-library/catalog-row"
import { DetailPanel } from "@/components/stig-library/detail-panel"
import { Pagination } from "@/components/stig-library/pagination"
import { ListCard } from "@/components/stig-library/list-card"
import { TagPills } from "@/components/stig-library/tag-pills"
import { FloatingActionBar } from "@/components/stig-library/floating-action-bar"
import { EmptyState } from "@/components/stig-library/empty-states"
import { Toast } from "@/components/stig-library/toast"
import { FirstVisitBanner } from "@/components/stig-library/first-visit-banner"
import { OfflineIndicator } from "@/components/stig-library/offline-indicator"

/* ── Filter Sections ──────────────────────────────────────────── */

const FILTER_SECTIONS = [
  {
    id: "technologyArea",
    label: "Technology Area",
    options: [
      { value: "Operating System", label: "Operating System" },
      { value: "Network", label: "Network" },
      { value: "Database", label: "Database" },
      { value: "Application", label: "Application" },
      { value: "Container Platform", label: "Container Platform" },
    ],
  },
  {
    id: "ingestionStatus",
    label: "Ingestion Status",
    options: [
      { value: "ready", label: "Ready" },
      { value: "pending", label: "Pending" },
      { value: "available", label: "Available" },
    ],
  },
]

/* ── Page Component ───────────────────────────────────────────── */

export default function StigLibraryPage() {
  // Tab state
  const [activeTab, setActiveTab] = useState<StigLibraryTab>("catalog")

  // Search & filter
  const [searchQuery, setSearchQuery] = useState("")
  const [filters, setFilters] = useState<Record<string, string[]>>({})
  const [sortField, setSortField] = useState<string>("title")
  const [sortDir, setSortDir] = useState<SortDirection>("asc")

  // Pagination
  const [page, setPage] = useState(1)
  const [perPage, setPerPage] = useState<25 | 50 | 100>(25)

  // Selection & expansion
  const [starredIds, setStarredIds] = useState(new Set(SAMPLE_STARRED_IDS))
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [activeTags, setActiveTags] = useState<Set<string>>(new Set())

  // Toast
  const [toast, setToast] = useState<{
    variant: "success" | "info"
    title: string
    body?: string
  } | null>(null)

  // ── Derived data ──────────────────────────────────────────────

  const filteredStigs = useMemo(() => {
    let result = [...SAMPLE_STIGS]

    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      result = result.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.technologyArea.toLowerCase().includes(q) ||
          s.id.toLowerCase().includes(q)
      )
    }

    const techFilters = filters.technologyArea || []
    if (techFilters.length > 0) {
      result = result.filter((s) => techFilters.includes(s.technologyArea))
    }
    const statusFilters = filters.ingestionStatus || []
    if (statusFilters.length > 0) {
      result = result.filter((s) => statusFilters.includes(s.ingestionStatus))
    }

    result.sort((a, b) => {
      let cmp = 0
      switch (sortField) {
        case "title":
          cmp = a.title.localeCompare(b.title)
          break
        case "finding_count":
          cmp = a.findingCount - b.findingCount
          break
        case "cat1_count":
          cmp = a.cat1Count - b.cat1Count
          break
        case "release_date":
          cmp =
            new Date(a.releaseDate).getTime() -
            new Date(b.releaseDate).getTime()
          break
        default:
          cmp = a.title.localeCompare(b.title)
      }
      return sortDir === "desc" ? -cmp : cmp
    })

    return result
  }, [searchQuery, filters, sortField, sortDir])

  const starredStigs = useMemo(
    () => SAMPLE_STIGS.filter((s) => starredIds.has(s.id)),
    [starredIds]
  )

  const totalPages = Math.ceil(filteredStigs.length / perPage)
  const paginatedStigs = filteredStigs.slice(
    (page - 1) * perPage,
    page * perPage
  )
  const ingestedCount = SAMPLE_STIGS.filter(
    (s) => s.ingestionStatus === "ready"
  ).length

  const tabCounts = {
    "my-stigs": starredIds.size,
    catalog: SAMPLE_STIGS.length,
    lists: SAMPLE_LISTS.length,
  }

  // ── Handlers ──────────────────────────────────────────────────

  const handleToggleStar = useCallback((id: string) => {
    setStarredIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
        setToast({ variant: "info", title: "STIG unstarred" })
      } else {
        next.add(id)
        const stig = SAMPLE_STIGS.find((s) => s.id === id)
        setToast({
          variant: "success",
          title: "STIG starred",
          body: stig ? `${stig.title} added to My STIGs` : undefined,
        })
      }
      return next
    })
  }, [])

  const handleToggleSelect = useCallback((id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  const handleToggleExpand = useCallback((id: string) => {
    setExpandedId((prev) => (prev === id ? null : id))
  }, [])

  const handleSort = useCallback((field: string) => {
    setSortField((prev) => {
      if (prev === field) {
        setSortDir((d) => (d === "asc" ? "desc" : "asc"))
        return prev
      }
      setSortDir("asc")
      return field
    })
  }, [])

  const handleFilterChange = useCallback((sectionId: string, value: string) => {
    setFilters((prev) => {
      const current = prev[sectionId] || []
      const next = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value]
      return { ...prev, [sectionId]: next }
    })
    setPage(1)
  }, [])

  const handleClearFilters = useCallback(() => {
    setFilters({})
    setPage(1)
  }, [])

  const handleAction = useCallback((id: string, action: "view" | "ingest") => {
    const stig = SAMPLE_STIGS.find((s) => s.id === id)
    if (action === "ingest" && stig) {
      setToast({
        variant: "success",
        title: "Ingestion requested",
        body: `${stig.title} has been queued for processing.`,
      })
    }
  }, [])

  const handleCancelSelection = useCallback(() => {
    setSelectedIds(new Set())
  }, [])

  const handleStarAll = useCallback(() => {
    setStarredIds((prev) => {
      const next = new Set(prev)
      selectedIds.forEach((id) => next.add(id))
      return next
    })
    setToast({ variant: "success", title: `${selectedIds.size} STIGs starred` })
    setSelectedIds(new Set())
  }, [selectedIds])

  // ── Render ────────────────────────────────────────────────────

  return (
    <div className="flex h-screen flex-col bg-white">
      <OfflineIndicator />

      <PageHeader
        totalCount={SAMPLE_STIGS.length}
        ingestedCount={ingestedCount}
        onNewList={() =>
          setToast({ variant: "info", title: "Create List modal coming soon" })
        }
      />

      <ThreeTabNavigation
        activeTab={activeTab}
        counts={tabCounts}
        onTabChange={(tab) => {
          setActiveTab(tab)
          setSelectedIds(new Set())
          setExpandedId(null)
        }}
      />

      {/* ── Catalog Tab ───────────────────────────────────────── */}
      {activeTab === "catalog" && (
        <div className="flex flex-1 flex-col overflow-hidden">
          <FirstVisitBanner
            hasStars={starredIds.size > 0}
            hasLists={SAMPLE_LISTS.length > 0}
          />

          {/* Search + Filter bar */}
          <div className="flex items-center gap-3 px-6 py-3 border-b border-slate-100 bg-white sticky top-0 z-10">
            <SearchBar
              value={searchQuery}
              onSearch={(q) => {
                setSearchQuery(q)
                setPage(1)
              }}
            />
            <FilterDropdown
              sections={FILTER_SECTIONS}
              selected={filters}
              onFilterChange={handleFilterChange}
              onClearAll={handleClearFilters}
            />
          </div>

          {/* Column headers */}
          <CatalogColumnHeader
            sortField={sortField}
            sortDir={sortDir}
            onSort={handleSort}
          />

          {/* Rows */}
          <div
            className="flex-1 overflow-y-auto"
            role="table"
            aria-label="STIG catalog"
          >
            {paginatedStigs.length === 0 ? (
              <EmptyState variant="search" onAction={handleClearFilters} />
            ) : (
              paginatedStigs.map((stig) => (
                <div key={stig.id}>
                  <CatalogRow
                    stig={stig}
                    isStarred={starredIds.has(stig.id)}
                    isSelected={selectedIds.has(stig.id)}
                    isExpanded={expandedId === stig.id}
                    multiSelectMode={selectedIds.size > 0}
                    onToggleStar={handleToggleStar}
                    onToggleSelect={handleToggleSelect}
                    onToggleExpand={handleToggleExpand}
                    onAction={handleAction}
                  />
                  {expandedId === stig.id && (
                    <DetailPanel
                      stig={stig}
                      blooms={SAMPLE_BLOOMS[stig.id] || null}
                      isStarred={starredIds.has(stig.id)}
                      onToggleStar={() => handleToggleStar(stig.id)}
                      onAddToList={() =>
                        setToast({
                          variant: "info",
                          title: "Add to List popover coming soon",
                        })
                      }
                      onViewDashboard={() =>
                        setToast({
                          variant: "info",
                          title: "Dashboard navigation coming soon",
                        })
                      }
                      onRequestIngestion={() =>
                        handleAction(stig.id, "ingest")
                      }
                    />
                  )}
                </div>
              ))
            )}
          </div>

          {/* Pagination */}
          {filteredStigs.length > 0 && (
            <Pagination
              page={page}
              perPage={perPage}
              total={filteredStigs.length}
              totalPages={totalPages}
              onPageChange={setPage}
              onPerPageChange={(pp) => {
                setPerPage(pp)
                setPage(1)
              }}
            />
          )}
        </div>
      )}

      {/* ── My STIGs Tab ──────────────────────────────────────── */}
      {activeTab === "my-stigs" && (
        <div className="flex-1 overflow-y-auto">
          {starredStigs.length === 0 ? (
            <EmptyState
              variant="my-stigs"
              onAction={() => setActiveTab("catalog")}
            />
          ) : (
            <div className="p-6">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {starredStigs.map((stig) => (
                  <div
                    key={stig.id}
                    className="bg-white rounded-lg border border-slate-200 p-4 hover:shadow-sm transition"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-semibold text-slate-900 truncate">
                        {stig.title}
                      </h3>
                      <span className="text-[11px] font-mono text-slate-400 ml-2 flex-shrink-0">
                        {stig.version}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 mt-2 text-xs text-slate-500">
                      <span>
                        <span className="font-semibold text-slate-700 tabular-nums">
                          {stig.findingCount}
                        </span>{" "}
                        Findings
                      </span>
                      <span className="text-red-600 font-semibold tabular-nums">
                        {stig.cat1Count} High
                      </span>
                      <span className="text-amber-600 font-semibold tabular-nums">
                        {stig.cat2Count} Med
                      </span>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                          stig.ingestionStatus === "ready"
                            ? "bg-emerald-100 text-emerald-800"
                            : stig.ingestionStatus === "pending"
                              ? "bg-yellow-50 text-yellow-600"
                              : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            stig.ingestionStatus === "ready"
                              ? "bg-emerald-500"
                              : stig.ingestionStatus === "pending"
                                ? "bg-yellow-400 animate-pulse"
                                : "bg-slate-400"
                          }`}
                        />
                        {stig.ingestionStatus === "ready"
                          ? "Ready"
                          : stig.ingestionStatus === "pending"
                            ? "Pending"
                            : "Available"}
                      </span>
                      {stig.ingestionStatus === "ready" && (
                        <button className="text-xs text-brand font-medium hover:underline">
                          View Dashboard →
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── Lists Tab ─────────────────────────────────────────── */}
      {activeTab === "lists" && (
        <div className="flex-1 overflow-y-auto">
          <TagPills
            tags={SAMPLE_TAGS}
            activeTags={activeTags}
            onToggle={(id) =>
              setActiveTags((prev) => {
                const next = new Set(prev)
                if (next.has(id)) next.delete(id)
                else next.add(id)
                return next
              })
            }
          />
          {SAMPLE_LISTS.length === 0 ? (
            <EmptyState
              variant="lists"
              onAction={() =>
                setToast({
                  variant: "info",
                  title: "Create List modal coming soon",
                })
              }
            />
          ) : (
            <div className="p-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {SAMPLE_LISTS.map((list) => (
                <ListCard
                  key={list.id}
                  list={list}
                  onOpen={() =>
                    setToast({
                      variant: "info",
                      title: `Opening ${list.name}...`,
                    })
                  }
                  onDelete={() =>
                    setToast({ variant: "info", title: `Delete ${list.name}` })
                  }
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Floating Action Bar */}
      <FloatingActionBar
        selectedCount={selectedIds.size}
        onStarAll={handleStarAll}
        onAddToList={() =>
          setToast({
            variant: "info",
            title: "Add to List popover coming soon",
          })
        }
        onSendToStreamline={() =>
          setToast({
            variant: "success",
            title: `${selectedIds.size} STIGs sent to Streamline`,
          })
        }
        onCancel={handleCancelSelection}
      />

      {/* Toast */}
      {toast && (
        <Toast
          variant={toast.variant}
          title={toast.title}
          body={toast.body}
          onDismiss={() => setToast(null)}
        />
      )}
    </div>
  )
}
