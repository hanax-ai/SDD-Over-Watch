# Feature Specification: SDD-Over-Watch Read-Only Portfolio Dashboard v1

**Feature folder:** `GOAL-OW-DASHBOARD-001`
**Specification version:** `0.1.0`
**Created:** 2026-07-24
**Author:** Codex
**Status:** Review candidate; Gate 1 not granted
**Decision authority:** Agent Zero
**Implementation authority:** None
**Input:** Deliver a governed, public, read-only dashboard that presents roadmap, RAID, decision, and architecture information with exact source provenance while remaining independent from CENTCOM and Agent Workflow.

## 1. Purpose

Stakeholders need one clear visual surface for understanding portfolio progress, risks, decisions, dependencies, and architecture without searching through multiple source artifacts.

SDD-Over-Watch meets that need as a read-only projection. It improves visibility but does not become the authority for records owned by SDD-Core, CENTCOM, Agent Workflow, or another admitted project.

## 2. Scope

### 2.1 In scope for v1

- A public dashboard with Overview, Roadmap, RAID, Decisions, and Architecture views.
- Deterministic presentation of supported, immutable source artifacts.
- Exact source provenance and freshness information on every view.
- A Roadmap Gantt positioned between Phase Timeline and Goals & Work Packages.
- Clear representation of record state, including unresolved and degraded-source conditions.
- Responsive desktop and mobile behavior.
- WCAG 2.2 AA accessibility.
- A read-only generated snapshot that can be reproduced and validated.
- Release, recovery, and rollback evidence for the public dashboard.

### 2.2 Explicit non-goals

v1 does not:

- Edit roadmap, RAID, decision, architecture, specification, or approval records.
- Approve, accept, reject, close, assign, or execute work.
- Grant Gate 1, Gate 2, merge, release, or deployment authority.
- Provide Agent Workflow coordination or CENTCOM operational capabilities.
- Read or write CENTCOM PostgreSQL/Supabase.
- Read or write Agent Workflow SQLite.
- Introduce an Over-Watch operational database.
- Perform bidirectional GitHub synchronization.
- Require user accounts, authenticated saved views, subscriptions, or notifications.
- Claim PAD-001 ratification before its canonical evidence supports that state.

## 3. Authority and source rules

### 3.1 Project authority

This repository is authoritative only for SDD-Over-Watch project specifications, plans, tasks, gate records, architecture decisions, source, tests, schemas, generated read-model definitions, releases, validation evidence, and runbooks.

### 3.2 External authority

- Agent Workflow is the canonical repository for portfolio PAD records.
- SDD-Core is the authority for the methodology release adopted by Over-Watch.
- Each source project remains authoritative for its own roadmap, RAID, decisions, releases, and operational state.
- GitHub Issues, Projects, checks, and pull-request states are operational evidence unless an owning specification explicitly assigns them a narrower authoritative role.

### 3.3 Projection rule

Every displayed external record must resolve to a source reference. A displayed copy, normalized record, metric, chart, filter, status, or generated snapshot never supersedes the cited source.

If two sources conflict, the dashboard must not silently choose a winner. It must identify the conflict, preserve source identities, and display a non-authoritative or invalid state according to the applicable contract.

## 4. User scenarios and acceptance

### Scenario 1 — Understand current program posture

As a stakeholder, I can open the Overview and understand roadmap health, open RAID posture, pending decisions, and source freshness without needing privileged credentials.

**Acceptance scenarios:**

1. Given a validated current snapshot, when the Overview loads, then every headline count reconciles to its named record grain.
2. Given a record contributing to a metric, when I follow its visible path, then I can reach the supporting view and source provenance.
3. Given demonstration or stale data, when the Overview loads, then that condition is visible and cannot be mistaken for current authoritative state.

### Scenario 2 — Inspect roadmap sequence and dependencies

As a program stakeholder, I can inspect phases, a Gantt timeline, goals, and work packages in one ordered Roadmap view.

**Acceptance scenarios:**

1. The Phase Timeline appears first.
2. The Gantt Timeline appears immediately below Phase Timeline.
3. Goals & Work Packages appears immediately below the Gantt Timeline.
4. Shared filters apply consistently to the three sections.
5. Expanded and filtered state survives navigation to RAID and back without a hydration error.
6. A RAID link from the Gantt navigates to the intended record, announces focus accessibly, highlights only the newest requested record, and removes the transient focus query after use.

### Scenario 3 — Distinguish RAID record types

As a reviewer, I can distinguish Risks, Assumptions, Issues, Dependencies, and Decisions and understand their owner, state, priority, closure criterion, and evidence.

**Acceptance scenarios:**

1. Each record is visibly and semantically typed.
2. Decision records are not presented as Dependencies.
3. An issue or Project state alone does not imply human acceptance or governed closure.
4. Overdue calculations use one documented rule consistently across Overview, Roadmap, and RAID.
5. A missing focused record produces an accessible unavailable state and no false highlight.

### Scenario 4 — Verify decision state and architecture boundaries

As an architecture reviewer, I can distinguish candidate, accepted-direction, ratified, superseded, and historical decisions and can see project and datastore boundaries.

**Acceptance scenarios:**

1. PAD-001 is displayed as accepted program direction with canonical publication and ratification pending until canonical evidence changes.
2. Architecture content identifies SDD-Over-Watch as independent from SDD-Core, CENTCOM, and Agent Workflow.
3. No database is presented as selected for Over-Watch v1.
4. An architecture-options note may describe future choices but must not imply selection.

### Scenario 5 — Verify provenance and freshness

As an auditor, I can determine exactly which sources and transformations produced the displayed data.

**Acceptance scenarios:**

1. Every page contains a provenance bar.
2. Every displayed source-backed record exposes repository, immutable commit, path, version where applicable, and SHA-256 digest.
3. The view exposes import time in UTC, parser/schema version, reconciliation result, warnings, and rejected-record count.
4. A digest mismatch, unsupported schema, or missing required source cannot be labeled current or valid.

### Scenario 6 — Use the dashboard accessibly

As a keyboard, screen-reader, low-vision, or mobile user, I can use every v1 view without losing information or control.

**Acceptance scenarios:**

1. A skip-to-main link is available.
2. Interactive controls are keyboard reachable and have visible focus.
3. Status is not conveyed by color alone.
4. Progress indicators expose accessible names and numeric values.
5. Page-level horizontal overflow does not occur at supported mobile widths.
6. Automated and manual review find no unresolved WCAG 2.2 AA blocker.

## 5. Functional requirements

### 5.1 Common application requirements

- **FR-001:** The application must expose Overview, Roadmap, RAID, Decisions, and Architecture as distinct navigable views.
- **FR-002:** Every view must display the same snapshot identity and provenance status.
- **FR-003:** The public application must not require a privileged credential.
- **FR-004:** The browser must not receive a GitHub token, database credential, service-role key, private key, or other server-side secret.
- **FR-005:** The application must not provide a mutation path for displayed governed records.
- **FR-006:** Dates and times must be presented deterministically in UTC.
- **FR-007:** Record counts, progress values, and overdue values must reconcile across views at the labeled grain.

### 5.2 Overview

- **FR-008:** Overview must summarize roadmap volume and status, open RAID, overdue records, decision backlog, and source freshness.
- **FR-009:** Every headline metric must name its grain or provide an adjacent explanation sufficient to reproduce the count.
- **FR-010:** Overview must provide a path to the underlying filtered records when the source contract supports it.

### 5.3 Roadmap

- **FR-011:** Roadmap must render Phase Timeline, Gantt Timeline, and Goals & Work Packages in that order.
- **FR-012:** The Gantt must show work timing, state, progress, dependencies, and associated RAID references when present.
- **FR-013:** Roadmap filters and expanded state must be consistent across its three sections.
- **FR-014:** Persisted Roadmap state must be restored only after client hydration.
- **FR-015:** Navigation away from and back to Roadmap must restore the last valid view state.

### 5.4 RAID

- **FR-016:** RAID must preserve the five record types Risk, Assumption, Issue, Dependency, and Decision.
- **FR-017:** Each RAID record must show its source ID, type, title, priority, state, owner role, closure criterion, and evidence reference when supplied.
- **FR-018:** A focused RAID link must scroll to and identify the intended record without leaving a stale query parameter.
- **FR-019:** When focus changes rapidly, only the latest request may remain highlighted or announced.
- **FR-020:** An unknown focus ID must produce an accessible unavailable message and no current-record marker.

### 5.5 Decisions and architecture

- **FR-021:** Decisions must distinguish at least candidate, accepted direction, ratified, superseded, and historical states.
- **FR-022:** A state transition must be supported by the cited source; dashboard or GitHub workflow state alone is insufficient.
- **FR-023:** Architecture must show project ownership, integration direction, and datastore boundaries without implying cross-project authority.
- **FR-024:** Architecture must state that Over-Watch v1 has no operational database.

### 5.6 Provenance and degraded states

- **FR-025:** Every source artifact must have repository, immutable commit, path, version where applicable, and SHA-256 digest.
- **FR-026:** Every generated snapshot must have a snapshot version, schema/parser version, source-set identity, reconciliation result, import timestamp in UTC, warnings, and rejected-record count.
- **FR-027:** The application must distinguish demonstration, current, stale, partial, invalid, and source-unavailable modes.
- **FR-028:** A failed refresh must not replace the last validated snapshot.
- **FR-029:** Invalid or rejected records must be counted and reported rather than silently removed.
- **FR-030:** Conflicting authority-bearing sources must be surfaced as a conflict and may not be reconciled by an undocumented precedence rule.

## 6. Non-functional requirements

### Accessibility

- **NFR-001:** v1 must meet WCAG 2.2 AA for supported application flows.
- **NFR-002:** Keyboard navigation, visible focus, semantic headings, accessible names, live announcements, contrast, progress semantics, and responsive reflow must be validated.

### Security and privacy

- **NFR-003:** No secret, token, credential-bearing URL, private source
  content, or personal data outside the approved public identity fields in
  `docs/governance/agent-roster.md` may be committed or delivered to the
  browser. Agent Zero is the approving authority. The only permitted identity
  fields are `Identity`, `Type`, `Assigned role`, and `Current authorization`.
  Ingestion must redact and report every other identity field, and release
  validation must fail if unapproved personal data reaches the generated
  snapshot or browser-delivered content.
- **NFR-004:** Dependency, static-analysis, and secret-scanning findings rated as release blocking by repository policy must be resolved or explicitly accepted by the proper human authority before release.

### Determinism and integrity

- **NFR-005:** Identical supported source bytes and the same parser/schema version must produce byte-identical normalized content, excluding an explicitly separated run timestamp.
- **NFR-006:** Source and snapshot digests must be calculated over documented byte representations.
- **NFR-007:** The release must identify its exact Git commit and snapshot identity.

### Reliability and recovery

- **NFR-008:** A failed import must preserve the last validated snapshot and expose the failure state.
- **NFR-009:** Rollback must restore the prior validated application release and snapshot without source mutation.
- **NFR-010:** Release and source freshness must be observable as separate conditions.

### Quality

- **NFR-011:** Type checking, formatting, lint, component/integration tests, functional end-to-end tests, hydration-regression tests, Linux Chromium visual regression, accessibility checks, production build, and source-integrity validation must pass from a clean checkout before release.
- **NFR-012:** Visual baselines may not be regenerated or approved automatically in CI.
- **NFR-013:** Windows and macOS require functional, hydration, accessibility, and console validation; Linux Chromium is the canonical v1 visual-certification platform.

## 7. Key entities

| Entity | Required meaning |
|---|---|
| SourceArtifact | One immutable input identified by repository, commit, path, version, digest, and owning authority |
| Snapshot | One validated, versioned, read-only projection generated from an identified source set |
| Provenance | The evidence chain connecting displayed data to source artifacts and transformation versions |
| RoadmapItem | A phase, goal, work package, milestone, or task projection with timing, state, progress, and dependencies |
| RaidItem | A Risk, Assumption, Issue, Dependency, or Decision projection with owner, closure criterion, and evidence |
| DecisionRecord | A decision projection with authority, state, effective evidence, and supersession relationship |
| ArchitectureBoundary | A project, integration, datastore, or authority boundary displayed without creating ownership |
| ReconciliationResult | Current, stale, partial, invalid, source-unavailable, or demonstration status plus warnings and rejected counts |

## 8. Governed planning inputs

The immutable evidence manifest is
`docs/sdd/GOAL-OW-DASHBOARD-001/evidence-manifest.md`. It records the source
repository URL, exact commit, artifact path, and SHA-256 digest for every row,
including this specification and the public identity allowlist. The manifest is
created after these authority-bearing files are committed so it can bind their
final bytes without a self-referential digest.

| Manifest ID | Artifact | Use in this specification |
|---|---|---|
| `OW-EV-001` | PAD-001 RC1 | Accepted program direction, authority, ownership, and lifecycle boundaries |
| `OW-EV-002` | Three-project roadmap RC1 | Program sequencing and gate definitions |
| `OW-EV-003` | PAD-001 RAID log | Open methodology, ratification, and evidence dependencies |
| `OW-EV-004` | Project classification | Over-Watch admission and ownership boundary |
| `OW-EV-005` | Authority order | Human authority and gate requirements |
| `OW-EV-006` | SDD-Core adoption record | Compatible-baseline dependency and planning hold |
| `OW-EV-007` | ADR-OW-001 | Git authority and read-model boundary |
| `OW-EV-008` | ADR-OW-002 | v1 persistence boundary |
| `OW-EV-009` | Agent roster and public identity display allowlist | Permitted public identity fields and authorization boundaries |
| `OW-EV-010` | This specification | Review-candidate identity for Gate 1 consideration |

The three foundational artifacts remain release-candidate planning evidence in this repository. Their presence does not make Over-Watch the canonical PAD repository or grant implementation authority.

## 9. Initial candidate implementation input

The Lovable R2 prototype is a candidate implementation input preserved at:

| Field | Value |
|---|---|
| Repository | `hanax-ai/SDD-Over-Watch` |
| Commit | `3f462045a2984da43dd2000096e3251ffcd4c6d7` |
| Path | `dashboard/` |
| Source archive SHA-256 | `E211ADC8D0152F4873BD0EBEA2C68854CA9FBAE7D4FF6345E28ED86664B96546` |
| Independent validation | `validation/intake/lovable-r2/codex-independent-lovable-source-validation-r2-2026-07-24.md` |

This input establishes a visual and interaction baseline. It does not retroactively authorize its implementation choices, select Supabase, define the governed data contract, or replace this specification.

## 10. Success criteria

- **SC-001:** All five required views render from one identified validated snapshot.
- **SC-002:** Every displayed source-backed record resolves to repository, immutable commit, path, version where applicable, and SHA-256 digest.
- **SC-003:** Re-running generation from identical source bytes produces identical normalized content under NFR-005.
- **SC-004:** Invalid schemas, missing required sources, and digest mismatches fail closed and cannot display as current.
- **SC-005:** No public browser request or bundle contains privileged credentials.
- **SC-006:** No dashboard action mutates a governed source or changes approval state.
- **SC-007:** Roadmap ordering, state persistence, RAID focus behavior, and hydration acceptance scenarios pass.
- **SC-008:** All required checks in NFR-011 pass from a clean checkout.
- **SC-009:** No unresolved WCAG 2.2 AA blocker remains.
- **SC-010:** Release and rollback evidence identifies exact commits, snapshots, commands, results, and limitations.

## 11. Assumptions

- Supported source artifacts are available to the build or ingestion boundary under approved access.
- Publicly displayed records contain no prohibited secret or private content.
- v1 freshness needs can be met through merge-driven or release-driven regeneration.
- Program ratification and project-local implementation may progress on different timelines, provided the dashboard labels each source state exactly.
- Database adoption triggers may be reviewed later without changing v1 authority.

## 12. Ambiguities and clarifications

| ID | Question | Resolution | Authority | Status |
|---|---|---|---|---|
| Q-001 | Is Over-Watch part of CENTCOM or Agent Workflow? | No. It is an independent SDD-Core project. | Agent Zero | Resolved |
| Q-002 | Is SQLite, Supabase, or PostgreSQL mandatory? | No operational database is selected for v1. | Agent Zero; ADR-OW-002 | Resolved |
| Q-003 | Is the dashboard read-only or a workflow application? | v1 is read-only and has no mutation or approval actions. | Agent Zero | Resolved |
| Q-004 | Which repository owns canonical PAD records? | Agent Workflow. Over-Watch presents provenance-backed projections only. | Agent Zero | Resolved |
| Q-005 | What is the accessibility target? | WCAG 2.2 AA. | Agent Zero-approved roadmap | Resolved |
| Q-006 | Where does the Gantt appear? | Between Phase Timeline and Goals & Work Packages. | Agent Zero-approved requirement | Resolved |
| Q-007 | Which platform certifies visual regression? | Linux Chromium; Windows and macOS receive functional and accessibility validation. | Agent Zero-approved Q&A | Resolved |
| Q-008 | Who executes implementation? | Claude Code — SDD-Over-Watch using Fable 5, after Gate 2, with Codex coordination and review. | Agent Zero | Resolved |
| Q-009 | May planning proceed under SDD-Core v2.1.0 despite the v3 pivot dependency? | No. Agent Zero selected the v3-first path. A compatible v3 release and effective Over-Watch adoption are required before Gate 1. | Agent Zero; current RAID and adoption record | Resolved |

## 13. Review and Gate 1 entry criteria

This specification is ready for Gate 1 consideration only when:

- All clarification rows remain resolved.
- Independent review reports no blocking contradiction or untestable requirement.
- The project classification, authority order, and relevant architecture decisions receive durable protected-PR acceptance.
- A compatible SDD-Core v3.0.0 or later baseline is installed and its adoption record is effective.
- The reviewed specification commit, path, version, and SHA-256 digest are recorded.
- Agent Zero issues an authenticated Gate 1 directive naming the planning scope and exclusions.

Until those conditions are met, `plan.md` and `tasks.md` are intentionally absent and application implementation remains prohibited.
