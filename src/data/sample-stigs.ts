/**
 * Sample STIG catalog data for development and demo.
 * Based on real DISA STIG benchmarks — titles and structure are authentic.
 */

import type {
  StigCatalogEntry,
  StigList,
  Tag,
  BloomsDistribution,
} from "@/lib/types"
import type { IngestionStatus } from "@/lib/tokens"

/* ── STIG Catalog Entries ─────────────────────────────────────── */

const TECH_AREAS = [
  "Operating System",
  "Network",
  "Database",
  "Application",
  "Container Platform",
] as const

const PUBLISHERS = ["DISA", "NIST", "CIS", "Vendor"] as const

function makeStig(
  id: string,
  title: string,
  techArea: string,
  version: string,
  findingCount: number,
  cat1: number,
  cat2: number,
  cat3: number,
  ingestionStatus: IngestionStatus,
  releaseDate: string,
  description?: string
): StigCatalogEntry {
  return {
    id,
    title,
    version,
    technologyArea: techArea,
    publisher: "DISA",
    findingCount,
    cat1Count: cat1,
    cat2Count: cat2,
    cat3Count: cat3,
    releaseDate,
    ingestionStatus,
    description: description || `Security requirements for ${title}.`,
    platform: techArea,
    ingestedAt: ingestionStatus === "ready" ? "2025-12-01T00:00:00Z" : null,
    xccdfUrl: null,
    createdAt: "2025-01-01T00:00:00Z",
    updatedAt: releaseDate + "T00:00:00Z",
  }
}

export const SAMPLE_STIGS: StigCatalogEntry[] = [
  makeStig(
    "xccdf_mil.disa.stig_benchmark_NixOS",
    "Anduril NixOS STIG",
    "Operating System",
    "V1R1",
    104, 8, 78, 18,
    "ready",
    "2025-11-15",
    "Security requirements for the Anduril NixOS operating system, covering audit, access control, authentication, session management, and cryptographic protections."
  ),
  makeStig(
    "xccdf_mil.disa.stig_benchmark_RHEL_9",
    "Red Hat Enterprise Linux 9 STIG",
    "Operating System",
    "V2R1",
    247, 14, 189, 44,
    "ready",
    "2025-10-28",
    "Security requirements for RHEL 9 covering system hardening, audit logging, access controls, and cryptographic standards for DoD environments."
  ),
  makeStig(
    "xccdf_mil.disa.stig_benchmark_Windows_Server_2022",
    "Microsoft Windows Server 2022 STIG",
    "Operating System",
    "V2R2",
    312, 22, 241, 49,
    "ready",
    "2025-12-01"
  ),
  makeStig(
    "xccdf_mil.disa.stig_benchmark_Ubuntu_22",
    "Canonical Ubuntu 22.04 LTS STIG",
    "Operating System",
    "V2R1",
    198, 11, 156, 31,
    "pending",
    "2025-09-20"
  ),
  makeStig(
    "xccdf_mil.disa.stig_benchmark_Cisco_IOS_XE",
    "Cisco IOS XE Router STIG",
    "Network",
    "V3R1",
    89, 6, 71, 12,
    "ready",
    "2025-08-15"
  ),
  makeStig(
    "xccdf_mil.disa.stig_benchmark_Palo_Alto_NGFW",
    "Palo Alto Networks NGFW STIG",
    "Network",
    "V3R2",
    134, 9, 102, 23,
    "available",
    "2025-11-01"
  ),
  makeStig(
    "xccdf_mil.disa.stig_benchmark_PostgreSQL_15",
    "PostgreSQL 15 STIG",
    "Database",
    "V1R2",
    76, 4, 58, 14,
    "ready",
    "2025-07-22"
  ),
  makeStig(
    "xccdf_mil.disa.stig_benchmark_Oracle_DB_19c",
    "Oracle Database 19c STIG",
    "Database",
    "V3R1",
    168, 12, 128, 28,
    "available",
    "2025-10-10"
  ),
  makeStig(
    "xccdf_mil.disa.stig_benchmark_Apache_Tomcat_10",
    "Apache Tomcat 10 Application Server STIG",
    "Application",
    "V1R1",
    54, 3, 42, 9,
    "available",
    "2025-06-18"
  ),
  makeStig(
    "xccdf_mil.disa.stig_benchmark_Kubernetes",
    "Kubernetes STIG",
    "Container Platform",
    "V2R1",
    91, 7, 68, 16,
    "pending",
    "2025-11-30"
  ),
  makeStig(
    "xccdf_mil.disa.stig_benchmark_Docker_Enterprise",
    "Docker Enterprise STIG",
    "Container Platform",
    "V2R2",
    67, 5, 49, 13,
    "available",
    "2025-05-14"
  ),
  makeStig(
    "xccdf_mil.disa.stig_benchmark_zOS_RACF",
    "z/OS IBM Health Checker for RACF STIG",
    "Operating System",
    "V1R4",
    12, 2, 8, 2,
    "ready",
    "2025-04-30",
    "Security requirements for z/OS RACF Health Checker, covering RACF database integrity, password policy enforcement, and privileged access controls."
  ),
  makeStig(
    "xccdf_mil.disa.stig_benchmark_SLES_15",
    "SUSE Linux Enterprise Server 15 STIG",
    "Operating System",
    "V2R1",
    211, 13, 164, 34,
    "available",
    "2025-09-05"
  ),
  makeStig(
    "xccdf_mil.disa.stig_benchmark_VMware_vSphere_8",
    "VMware vSphere 8.0 STIG",
    "Application",
    "V1R2",
    143, 10, 108, 25,
    "pending",
    "2025-10-22"
  ),
  makeStig(
    "xccdf_mil.disa.stig_benchmark_MS_SQL_2022",
    "Microsoft SQL Server 2022 STIG",
    "Database",
    "V1R1",
    122, 8, 94, 20,
    "available",
    "2025-08-28"
  ),
]

/* ── Bloom's Distributions (for ingested STIGs) ───────────────── */

export const SAMPLE_BLOOMS: Record<string, BloomsDistribution> = {
  "xccdf_mil.disa.stig_benchmark_NixOS": {
    remember: 2,
    understand: 8,
    apply: 26,
    analyze: 21,
    evaluate: 43,
    create: 4,
  },
  "xccdf_mil.disa.stig_benchmark_RHEL_9": {
    remember: 5,
    understand: 20,
    apply: 62,
    analyze: 49,
    evaluate: 98,
    create: 13,
  },
  "xccdf_mil.disa.stig_benchmark_zOS_RACF": {
    remember: 0,
    understand: 1,
    apply: 3,
    analyze: 3,
    evaluate: 5,
    create: 0,
  },
}

/* ── Starred STIGs ────────────────────────────────────────────── */

export const SAMPLE_STARRED_IDS = new Set([
  "xccdf_mil.disa.stig_benchmark_NixOS",
  "xccdf_mil.disa.stig_benchmark_RHEL_9",
  "xccdf_mil.disa.stig_benchmark_zOS_RACF",
  "xccdf_mil.disa.stig_benchmark_PostgreSQL_15",
])

/* ── STIG Lists ───────────────────────────────────────────────── */

export const SAMPLE_LISTS: StigList[] = [
  {
    id: "list-fedramp-high",
    name: "FedRAMP High Baseline",
    description: "All STIGs required for FedRAMP High authorization boundary. Includes OS, network, database, and application server benchmarks.",
    type: "user",
    ownerId: "user-dorian",
    stigCount: 8,
    completionPct: 62,
    shareMode: "private",
    shareToken: null,
    apiEnabled: false,
    deletedAt: null,
    createdAt: "2025-11-01T10:00:00Z",
    updatedAt: "2026-03-28T14:30:00Z",
  },
  {
    id: "list-q2-remediation",
    name: "Q2 Remediation Sprint",
    description: "Critical findings identified in Q1 scan that need remediation before the April 30 deadline.",
    type: "user",
    ownerId: "user-dorian",
    stigCount: 4,
    completionPct: 25,
    shareMode: "private",
    shareToken: null,
    apiEnabled: false,
    deletedAt: null,
    createdAt: "2026-01-15T09:00:00Z",
    updatedAt: "2026-03-29T16:45:00Z",
  },
  {
    id: "list-zos-ato",
    name: "z/OS Production ATO",
    description: "Mainframe STIGs for the production z/OS ATO package.",
    type: "user",
    ownerId: "user-dorian",
    stigCount: 3,
    completionPct: 85,
    shareMode: "private",
    shareToken: null,
    apiEnabled: true,
    deletedAt: null,
    createdAt: "2025-08-20T11:00:00Z",
    updatedAt: "2026-03-15T10:20:00Z",
  },
  {
    id: "list-container-hardening",
    name: "Container Hardening",
    description: "Kubernetes and Docker Enterprise STIGs for the microservices platform.",
    type: "user",
    ownerId: "user-dorian",
    stigCount: 2,
    completionPct: 0,
    shareMode: "private",
    shareToken: null,
    apiEnabled: false,
    deletedAt: null,
    createdAt: "2026-03-01T08:00:00Z",
    updatedAt: "2026-03-01T08:00:00Z",
  },
]

/* ── Tags ─────────────────────────────────────────────────────── */

export const SAMPLE_TAGS: Tag[] = [
  { id: "tag-fedramp", ownerId: "user-dorian", name: "FedRAMP", color: "#0075C9" },
  { id: "tag-q2", ownerId: "user-dorian", name: "Q2 Sprint", color: "#F77028" },
  { id: "tag-mainframe", ownerId: "user-dorian", name: "Mainframe", color: "#7C3AED" },
  { id: "tag-critical", ownerId: "user-dorian", name: "Critical", color: "#DC2626" },
  { id: "tag-containers", ownerId: "user-dorian", name: "Containers", color: "#059669" },
]
