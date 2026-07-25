// SDD-Over-Watch demonstration fixtures.
// NON-AUTHORITATIVE — these values are hand-crafted for the read-only
// prototype and do not represent live repository state. The GitHub
// ingestion contract (see /architecture) will replace this module.

export type Phase = {
  id: string;
  key: "spec" | "plan" | "tasks" | "execute" | "validate";
  name: string;
  sequence: number;
  status: ItemStatus;
  planned_start: string; // ISO date
  planned_end: string;
  summary: string;
};

export type ItemStatus =
  | "not_started"
  | "on_track"
  | "at_risk"
  | "blocked"
  | "awaiting_decision"
  | "complete";

export type RoadmapItem = {
  id: string;
  identifier: string;
  kind: "goal" | "work_package";
  parent_id: string | null;
  phase_key: Phase["key"];
  title: string;
  owner: string;
  status: ItemStatus;
  percent_complete: number;
  planned_date: string; // ISO date
  actual_date: string | null;
  source_path: string;
  external_dependency?: {
    label: string;
    repository: string;
    note: string;
  };
};

export type RaidType = "risk" | "assumption" | "issue" | "dependency";

export type RaidItem = {
  id: string;
  identifier: string;
  type: RaidType;
  title: string;
  description: string;
  status:
    | "open"
    | "triaged"
    | "in_progress"
    | "pending_acceptance"
    | "closed"
    | "invalidated";
  priority: "low" | "medium" | "high" | "critical";
  owner: string;
  resolver: string | null;
  roadmap_item_id: string | null;
  due_date: string | null;
  closed_date: string | null;
  awaiting_decision: boolean;
  recommended_action: string;
  closure_criteria: string;
  source_path: string;
  type_fields: Record<string, string>;
  external_dependency?: {
    label: string;
    repository: string;
  };
};

export type Decision = {
  id: string;
  identifier: string;
  title: string;
  status: "proposed" | "under_review" | "accepted" | "rejected" | "superseded";
  decided_on: string | null;
  decision_maker: string;
  context: string;
  outcome: string;
  source_path: string;
  linked_raid_ids: string[];
};

export type EvidenceLink = {
  id: string;
  label: string;
  url: string | null;
  source_path: string;
  commit: string;
  roadmap_item_id?: string;
  raid_item_id?: string;
  decision_id?: string;
};

// -------------------- provenance --------------------

export const REPO = {
  owner: "hanax-ai",
  name: "SDD-Over-Watch",
  full_name: "hanax-ai/SDD-Over-Watch",
  url: "https://github.com/hanax-ai/SDD-Over-Watch",
};

// Repository baseline pinned to a real commit on hanax-ai/SDD-Over-Watch.
// The fixture identity below is separate: it hashes the hand-crafted fixture
// content in this file and does NOT represent a reconciliation against the
// repository. Reconciliation has not been run.
export const PROVENANCE = {
  repository: REPO.full_name,
  repository_url: REPO.url,
  branch: "main",
  commit_sha: "be58552ee04b22ca0c95dfa3ff1f8426d16ecce4",
  commit_short: "be58552",
  commit_url: `${REPO.url}/commit/be58552ee04b22ca0c95dfa3ff1f8426d16ecce4`,
  commit_captured_at: "2026-07-24T08:12:22.000Z",
  // Fixture identity — hashed independently from the repository baseline.
  fixture: {
    version: "prototype-fixture-0.2.0",
    digest:
      "sha256:3d5b1e4c7a92f608b1d4e0c3a6f9821b74e5c0d8a1f2b3c4d5e6f70819a2b3c4",
    generated_at: "2026-07-24T09:00:00.000Z",
  },
  // Deterministic UTC ISO timestamps — safe for SSR + client render.
  // generated_at is used by helpers as "now" for overdue calculations.
  generated_at: "2026-07-24T09:00:00.000Z",
  imported_at: "2026-07-24T09:00:00.000Z",
  artifact_version: "prototype-fixture-0.2.0",
  digest:
    "sha256:3d5b1e4c7a92f608b1d4e0c3a6f9821b74e5c0d8a1f2b3c4d5e6f70819a2b3c4",
  reconciliation_status: "not_run" as const,
  is_live: false,
  source_paths: {
    goals: "specs/GOAL-*.md",
    work_packages: "specs/WP-*.md",
    raid: "raid/*.md",
    decisions: "decisions/*.md",
    evidence: "evidence/*.md",
  },
};

// -------------------- phases --------------------

export const PHASES: Phase[] = [
  {
    id: "ph-spec",
    key: "spec",
    name: "Spec",
    sequence: 1,
    status: "complete",
    planned_start: "2026-05-01",
    planned_end: "2026-05-20",
    summary: "Charter, scope, authoritative source of truth pinned.",
  },
  {
    id: "ph-plan",
    key: "plan",
    name: "Plan",
    sequence: 2,
    status: "at_risk",
    planned_start: "2026-05-21",
    planned_end: "2026-06-15",
    summary: "Architecture options, hosting decision, data-store selection.",
  },
  {
    id: "ph-tasks",
    key: "tasks",
    name: "Tasks",
    sequence: 3,
    status: "at_risk",
    planned_start: "2026-06-16",
    planned_end: "2026-07-10",
    summary: "Work-package decomposition, ownership, sequencing.",
  },
  {
    id: "ph-execute",
    key: "execute",
    name: "Execute",
    sequence: 4,
    status: "awaiting_decision",
    planned_start: "2026-07-11",
    planned_end: "2026-09-01",
    summary: "Read-only prototype build and GitHub ingestion contract.",
  },
  {
    id: "ph-validate",
    key: "validate",
    name: "Validate",
    sequence: 5,
    status: "not_started",
    planned_start: "2026-09-02",
    planned_end: "2026-09-30",
    summary: "WCAG 2.2 AA audit, reconciliation checks, executive sign-off.",
  },
];

// -------------------- roadmap items --------------------

export const ROADMAP_ITEMS: RoadmapItem[] = [
  {
    id: "goal-1",
    identifier: "GOAL-OVW-001",
    kind: "goal",
    parent_id: null,
    phase_key: "spec",
    title: "Program-governance dashboard scope pinned",
    owner: "Demo Sponsor",
    status: "complete",
    percent_complete: 100,
    planned_date: "2026-05-20",
    actual_date: "2026-05-18",
    source_path: "specs/GOAL-OVW-001.md",
  },
  {
    id: "wp-1a",
    identifier: "WP-OVW-001.1",
    kind: "work_package",
    parent_id: "goal-1",
    phase_key: "spec",
    title: "Draft charter and stakeholder register",
    owner: "Demo Sponsor",
    status: "complete",
    percent_complete: 100,
    planned_date: "2026-05-10",
    actual_date: "2026-05-09",
    source_path: "specs/WP-OVW-001.1.md",
  },
  {
    id: "goal-2",
    identifier: "GOAL-OVW-002",
    kind: "goal",
    parent_id: null,
    phase_key: "plan",
    title: "Architecture & data-store options documented",
    owner: "Demo Architect",
    status: "at_risk",
    percent_complete: 65,
    planned_date: "2026-06-15",
    actual_date: null,
    source_path: "specs/GOAL-OVW-002.md",
  },
  {
    id: "wp-2a",
    identifier: "WP-OVW-002.1",
    kind: "work_package",
    parent_id: "goal-2",
    phase_key: "plan",
    title: "Compare Postgres, D1, Turso, SQLite-on-object-store trade-offs",
    owner: "Demo Architect",
    status: "at_risk",
    percent_complete: 80,
    planned_date: "2026-06-10",
    actual_date: null,
    source_path: "specs/WP-OVW-002.1.md",
  },
  {
    id: "goal-3",
    identifier: "GOAL-OVW-003",
    kind: "goal",
    parent_id: null,
    phase_key: "tasks",
    title: "GitHub ingestion contract specified",
    owner: "Demo Integration Lead",
    status: "at_risk",
    percent_complete: 40,
    planned_date: "2026-07-05",
    actual_date: null,
    source_path: "specs/GOAL-OVW-003.md",
    external_dependency: {
      label: "GitHub App installation on hanax-ai account",
      repository: "hanax-ai/.github",
      note: "Referenced only as an installation prerequisite; not an Over-Watch domain.",
    },
  },
  {
    id: "wp-3a",
    identifier: "WP-OVW-003.1",
    kind: "work_package",
    parent_id: "goal-3",
    phase_key: "tasks",
    title: "Idempotent reconciliation algorithm & schema validation",
    owner: "Demo Integration Lead",
    status: "blocked",
    percent_complete: 20,
    planned_date: "2026-06-30",
    actual_date: null,
    source_path: "specs/WP-OVW-003.1.md",
  },
  {
    id: "goal-4",
    identifier: "GOAL-OVW-004",
    kind: "goal",
    parent_id: null,
    phase_key: "execute",
    title: "Read-only prototype with executive views",
    owner: "Demo Frontend Lead",
    status: "on_track",
    percent_complete: 55,
    planned_date: "2026-08-15",
    actual_date: null,
    source_path: "specs/GOAL-OVW-004.md",
  },
  {
    id: "wp-4a",
    identifier: "WP-OVW-004.1",
    kind: "work_package",
    parent_id: "goal-4",
    phase_key: "execute",
    title: "Overview, Roadmap, RAID, Decisions with responsive layouts",
    owner: "Demo Frontend Lead",
    status: "on_track",
    percent_complete: 70,
    planned_date: "2026-07-25",
    actual_date: null,
    source_path: "specs/WP-OVW-004.1.md",
  },
  {
    id: "wp-4b",
    identifier: "WP-OVW-004.2",
    kind: "work_package",
    parent_id: "goal-4",
    phase_key: "execute",
    title: "Provenance & freshness surface for every record",
    owner: "Demo Frontend Lead",
    status: "awaiting_decision",
    percent_complete: 40,
    planned_date: "2026-08-05",
    actual_date: null,
    source_path: "specs/WP-OVW-004.2.md",
  },
  {
    id: "goal-5",
    identifier: "GOAL-OVW-005",
    kind: "goal",
    parent_id: null,
    phase_key: "validate",
    title: "WCAG 2.2 AA compliance and reconciliation validation",
    owner: "Demo Accessibility Reviewer",
    status: "not_started",
    percent_complete: 0,
    planned_date: "2026-09-25",
    actual_date: null,
    source_path: "specs/GOAL-OVW-005.md",
  },
];

// -------------------- RAID items --------------------

export const RAID_ITEMS: RaidItem[] = [
  {
    id: "risk-1",
    identifier: "RISK-OVW-001",
    type: "risk",
    title: "Authoritative datastore selection unresolved",
    description:
      "Prototype uses in-memory fixtures. Delaying the datastore decision past the plan phase blocks GitHub ingestion work.",
    status: "in_progress",
    priority: "high",
    owner: "Demo Architect",
    resolver: "Demo Architect",
    roadmap_item_id: "goal-2",
    due_date: "2026-06-30",
    closed_date: null,
    awaiting_decision: true,
    recommended_action: "Escalate to sponsor review by 2026-06-25.",
    closure_criteria: "ADR published and referenced from plan.md.",
    source_path: "raid/RISK-OVW-001.md",
    type_fields: {
      likelihood: "medium",
      impact: "high",
      mitigation: "Keep prototype backend-agnostic; publish ADR before Execute.",
    },
  },
  {
    id: "risk-2",
    identifier: "RISK-OVW-002",
    type: "risk",
    title: "GitHub rate limits during full reconciliation",
    description:
      "Initial reconciliation across all spec/RAID/decision paths may exceed GitHub REST rate limits.",
    status: "triaged",
    priority: "medium",
    owner: "Demo Integration Lead",
    resolver: null,
    roadmap_item_id: "goal-3",
    due_date: "2026-07-15",
    closed_date: null,
    awaiting_decision: false,
    recommended_action: "Evaluate GraphQL + conditional requests; add backoff.",
    closure_criteria: "Reconciliation completes within budget on staging fixture.",
    source_path: "raid/RISK-OVW-002.md",
    type_fields: {
      likelihood: "medium",
      impact: "medium",
      mitigation: "Cache commit SHAs; only fetch changed paths.",
    },
  },
  {
    id: "issue-1",
    identifier: "ISSUE-OVW-001",
    type: "issue",
    title: "Progress bars missing accessible name & aria-valuenow",
    description:
      "Automated audit flagged progress indicators without accessible names on prototype 0.0.x.",
    status: "closed",
    priority: "high",
    owner: "Demo Accessibility Reviewer",
    resolver: "Demo Frontend Lead",
    roadmap_item_id: "wp-4a",
    due_date: "2026-07-20",
    closed_date: "2026-07-22",
    awaiting_decision: false,
    recommended_action: "Wrap Progress with labelled group; ensure valuenow set.",
    closure_criteria: "axe-core reports zero progressbar violations.",
    source_path: "raid/ISSUE-OVW-001.md",
    type_fields: {
      severity: "high",
      root_cause: "Missing aria-label / aria-valuenow on Radix Progress.",
    },
  },
  {
    id: "issue-2",
    identifier: "ISSUE-OVW-002",
    type: "issue",
    title: "Horizontal overflow on 375px and 390px widths",
    description:
      "Roadmap and RAID tables exceed viewport on iPhone-class widths; body scrolls sideways.",
    status: "closed",
    priority: "high",
    owner: "Demo Frontend Lead",
    resolver: "Demo Frontend Lead",
    roadmap_item_id: "wp-4a",
    due_date: "2026-07-22",
    closed_date: "2026-07-23",
    awaiting_decision: false,
    recommended_action: "Replace tables with responsive cards below md breakpoint.",
    closure_criteria: "No horizontal scroll at 375px / 390px on validate page.",
    source_path: "raid/ISSUE-OVW-002.md",
    type_fields: {
      severity: "high",
      root_cause: "Desktop table columns min-widths exceeded viewport.",
    },
  },
  {
    id: "issue-3",
    identifier: "ISSUE-OVW-003",
    type: "issue",
    title: "SSR / client timestamp hydration mismatch",
    description:
      "Overview page rendered locale-dependent 'last refreshed' string, causing React hydration warning.",
    status: "closed",
    priority: "medium",
    owner: "Demo Frontend Lead",
    resolver: "Demo Frontend Lead",
    roadmap_item_id: "wp-4a",
    due_date: "2026-07-22",
    closed_date: "2026-07-23",
    awaiting_decision: false,
    recommended_action: "Format timestamps deterministically in UTC on both sides.",
    closure_criteria: "No hydration warnings in console on Overview.",
    source_path: "raid/ISSUE-OVW-003.md",
    type_fields: {
      severity: "medium",
      root_cause: "toLocaleString() differs between server and browser locale.",
    },
  },
  {
    id: "assumption-1",
    identifier: "ASSUME-OVW-001",
    type: "assumption",
    title: "Manual on-demand refresh is acceptable for the MVP",
    description:
      "Executives will tolerate an explicit 'refresh' action rather than realtime sync in the first release.",
    status: "pending_acceptance",
    priority: "medium",
    owner: "Demo Sponsor",
    resolver: "Demo Sponsor",
    roadmap_item_id: "goal-3",
    due_date: "2026-07-31",
    closed_date: null,
    awaiting_decision: true,
    recommended_action: "Confirm with sponsor at 2026-07-30 review.",
    closure_criteria: "Sponsor sign-off recorded in decisions/DEC-OVW-002.md.",
    source_path: "raid/ASSUME-OVW-001.md",
    type_fields: {
      validation_method: "Sponsor interview + prototype demo.",
      validation_outcome: "Pending",
    },
  },
  {
    id: "assumption-2",
    identifier: "ASSUME-OVW-002",
    type: "assumption",
    title: "Read-only prototype does not require authentication",
    description:
      "Prototype is served to a limited internal audience; auth is deferred with the write path.",
    status: "open",
    priority: "low",
    owner: "Demo Sponsor",
    resolver: null,
    roadmap_item_id: "goal-4",
    due_date: "2026-08-10",
    closed_date: null,
    awaiting_decision: false,
    recommended_action: "Re-validate before opening to broader audience.",
    closure_criteria: "Access model documented in plan.md.",
    source_path: "raid/ASSUME-OVW-002.md",
    type_fields: {
      validation_method: "Security review.",
      validation_outcome: "Not started",
    },
  },
  {
    id: "dep-1",
    identifier: "DEP-OVW-001",
    type: "dependency",
    title: "GitHub App installation on hanax-ai account",
    description:
      "Server-side GitHub access requires an App with read-only contents scope on hanax-ai/SDD-Over-Watch.",
    status: "in_progress",
    priority: "high",
    owner: "Demo Integration Lead",
    resolver: "Demo IT Operations",
    roadmap_item_id: "goal-3",
    due_date: "2026-07-10",
    closed_date: null,
    awaiting_decision: false,
    recommended_action: "IT to install App; provide installation ID to Over-Watch.",
    closure_criteria: "App installed and installation ID stored as secret.",
    source_path: "raid/DEP-OVW-001.md",
    type_fields: {
      provider: "IT Operations (hanax-ai/.github)",
      consumer: "Over-Watch ingestion service",
      need_by: "2026-07-10",
    },
    external_dependency: {
      label: "hanax-ai account GitHub App",
      repository: "hanax-ai/.github",
    },
  },
  {
    id: "dep-2",
    identifier: "DEP-OVW-002",
    type: "dependency",
    title: "Executive sponsor availability for phase reviews",
    description:
      "Phase transitions require sponsor sign-off; calendar availability drives Validate schedule.",
    status: "open",
    priority: "medium",
    owner: "Demo Sponsor",
    resolver: null,
    roadmap_item_id: "goal-5",
    due_date: "2026-08-25",
    closed_date: null,
    awaiting_decision: false,
    recommended_action: "Pre-book sponsor review slots for Aug and Sep.",
    closure_criteria: "Two review slots confirmed on shared calendar.",
    source_path: "raid/DEP-OVW-002.md",
    type_fields: {
      provider: "Executive sponsor",
      consumer: "Over-Watch program",
      need_by: "2026-08-25",
    },
  },
];

// -------------------- decisions --------------------

export const DECISIONS: Decision[] = [
  {
    id: "dec-1",
    identifier: "DEC-OVW-001",
    title: "SDD-Over-Watch is an independent application",
    status: "accepted",
    decided_on: "2026-05-15",
    decision_maker: "Demo Sponsor",
    context:
      "Early drafts co-mingled Over-Watch scope and datastores with unrelated programs.",
    outcome:
      "Over-Watch is scoped, versioned, and hosted independently. External projects appear only as linked dependencies.",
    source_path: "decisions/DEC-OVW-001.md",
    linked_raid_ids: [],
  },
  {
    id: "dec-2",
    identifier: "DEC-OVW-002",
    title: "Datastore selection deferred to Over-Watch plan phase",
    status: "under_review",
    decided_on: null,
    decision_maker: "Demo Architect",
    context:
      "No external mandate for SQLite / Postgres / D1 applies. Prototype uses fixtures.",
    outcome:
      "Datastore will be selected via Over-Watch's own spec → plan → tasks → execute cycle. Options documented on /architecture.",
    source_path: "decisions/DEC-OVW-002.md",
    linked_raid_ids: ["risk-1", "assumption-1"],
  },
  {
    id: "dec-3",
    identifier: "DEC-OVW-003",
    title: "First release is read-only; write paths deferred",
    status: "accepted",
    decided_on: "2026-07-20",
    decision_maker: "Demo Sponsor",
    context:
      "Write paths require authentication and role design not yet resolved.",
    outcome:
      "Assignment, resolution, approvals, uploads, notifications, and audit writes are out of scope for MVP.",
    source_path: "decisions/DEC-OVW-003.md",
    linked_raid_ids: ["assumption-2"],
  },
  {
    id: "dec-4",
    identifier: "DEC-OVW-004",
    title: "GitHub ingestion is one-way, on-demand for MVP",
    status: "proposed",
    decided_on: null,
    decision_maker: "Demo Integration Lead",
    context:
      "Bidirectional sync would require write scopes and reconciliation guarantees the prototype cannot yet meet.",
    outcome:
      "Ingestion is read-only, manually triggered, and idempotent. Immutable commit SHAs pin every record.",
    source_path: "decisions/DEC-OVW-004.md",
    linked_raid_ids: ["risk-2", "dep-1"],
  },
];

// -------------------- evidence --------------------

export const EVIDENCE_LINKS: EvidenceLink[] = [
  {
    id: "ev-1",
    label: "GOAL-OVW-001 spec",
    url: `${REPO.url}/blob/main/specs/GOAL-OVW-001.md`,
    source_path: "specs/GOAL-OVW-001.md",
    commit: PROVENANCE.commit_short,
    roadmap_item_id: "goal-1",
  },
  {
    id: "ev-2",
    label: "Architecture options note",
    url: null,
    source_path: "specs/WP-OVW-002.1.md",
    commit: PROVENANCE.commit_short,
    roadmap_item_id: "wp-2a",
  },
  {
    id: "ev-3",
    label: "DEC-OVW-001 decision record",
    url: `${REPO.url}/blob/main/decisions/DEC-OVW-001.md`,
    source_path: "decisions/DEC-OVW-001.md",
    commit: PROVENANCE.commit_short,
    decision_id: "dec-1",
  },
  {
    id: "ev-4",
    label: "Sponsor review notes 2026-07-20",
    url: null,
    source_path: "evidence/2026-07-20-sponsor-notes.md",
    commit: PROVENANCE.commit_short,
    decision_id: "dec-3",
  },
];

// -------------------- helpers --------------------

// Deterministic UTC formatter — identical on server and client.
// Example output: "2026-07-22 14:30 UTC".
export function formatUtc(iso: string): string {
  const d = new Date(iso);
  const yyyy = d.getUTCFullYear();
  const mm = String(d.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(d.getUTCDate()).padStart(2, "0");
  const hh = String(d.getUTCHours()).padStart(2, "0");
  const mi = String(d.getUTCMinutes()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd} ${hh}:${mi} UTC`;
}

export function formatUtcDate(iso: string): string {
  // Accepts YYYY-MM-DD or full ISO. Returns YYYY-MM-DD (UTC).
  if (/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso;
  const d = new Date(iso);
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}-${String(d.getUTCDate()).padStart(2, "0")}`;
}

// "Overdue" grain: a record is overdue when it has a due date in the past
// AND is not in a terminal state. Applied identically to roadmap and RAID.
export function isOverdue(
  dueDate: string | null,
  isTerminal: boolean,
  today = PROVENANCE.generated_at,
): boolean {
  if (!dueDate || isTerminal) return false;
  return formatUtcDate(dueDate) < formatUtcDate(today);
}

export const STATUS_LABEL: Record<ItemStatus, string> = {
  not_started: "Not started",
  on_track: "On track",
  at_risk: "At risk",
  blocked: "Blocked",
  awaiting_decision: "Awaiting decision",
  complete: "Complete",
};

export const RAID_STATUS_LABEL: Record<RaidItem["status"], string> = {
  open: "Open",
  triaged: "Triaged",
  in_progress: "In progress",
  pending_acceptance: "Pending acceptance",
  closed: "Closed",
  invalidated: "Invalidated",
};

export const DECISION_STATUS_LABEL: Record<Decision["status"], string> = {
  proposed: "Proposed",
  under_review: "Under review",
  accepted: "Accepted",
  rejected: "Rejected",
  superseded: "Superseded",
};

export const RAID_TERMINAL: RaidItem["status"][] = ["closed", "invalidated"];

// Aggregated "grain" definitions — kept in one place so headline tiles and
// list counts always reconcile.
export function computeMetrics() {
  const roadmap = ROADMAP_ITEMS;
  const raid = RAID_ITEMS;
  const openRaid = raid.filter((r) => !RAID_TERMINAL.includes(r.status));
  const overdueRoadmap = roadmap.filter((i) =>
    isOverdue(i.planned_date, i.status === "complete"),
  );
  const overdueRaid = openRaid.filter((r) => isOverdue(r.due_date, false));

  return {
    roadmap: {
      total: roadmap.length,
      goals: roadmap.filter((i) => i.kind === "goal").length,
      workPackages: roadmap.filter((i) => i.kind === "work_package").length,
      complete: roadmap.filter((i) => i.status === "complete").length,
      onTrack: roadmap.filter((i) => i.status === "on_track").length,
      atRisk: roadmap.filter((i) => i.status === "at_risk").length,
      blocked: roadmap.filter((i) => i.status === "blocked").length,
      awaitingDecision: roadmap.filter((i) => i.status === "awaiting_decision")
        .length,
      overdue: overdueRoadmap.length,
      avgCompletion:
        roadmap.length === 0
          ? 0
          : Math.round(
              roadmap.reduce((s, i) => s + i.percent_complete, 0) /
                roadmap.length,
            ),
    },
    raid: {
      total: raid.length,
      open: openRaid.length,
      critical: openRaid.filter((r) => r.priority === "critical").length,
      high: openRaid.filter((r) => r.priority === "high").length,
      awaitingDecision: openRaid.filter((r) => r.awaiting_decision).length,
      unassigned: openRaid.filter((r) => !r.resolver).length,
      overdue: overdueRaid.length,
      byType: {
        risk: openRaid.filter((r) => r.type === "risk").length,
        assumption: openRaid.filter((r) => r.type === "assumption").length,
        issue: openRaid.filter((r) => r.type === "issue").length,
        dependency: openRaid.filter((r) => r.type === "dependency").length,
      },
    },
    decisions: {
      total: DECISIONS.length,
      accepted: DECISIONS.filter((d) => d.status === "accepted").length,
      pending: DECISIONS.filter(
        (d) => d.status === "proposed" || d.status === "under_review",
      ).length,
    },
  };
}
