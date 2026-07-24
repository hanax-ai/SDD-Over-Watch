# Three-Project Program Roadmap

**Roadmap version:** 1.0.0-rc.1  
**Date:** 2026-07-24  
**Author:** Codex  
**Status:** Execution baseline candidate aligned to PAD-001-RC1; no implementation authority  
**Governing decision:** `PAD-001: Three Independent Projects`, version 1.0.0-rc.1  
**PAD source:** `C:\Users\JarvisRichardson\Desktop\SDD\Final\program-architecture-decision-three-independent-projects-1.0.0-rc.1-codex.md`  
**PAD SHA-256 at roadmap authoring:** `062421D280F84B6298695764937927B16CC8959D1DBEFB31F49A305719088AE2`  
**Planning authority:** None  
**Implementation authority:** None

## 1. Purpose

This roadmap turns PAD-001-RC1 into sequenced, verifiable work without weakening its governance boundaries.

PAD-001 contains durable architecture decisions, invariants, consequences, and ratification criteria. This roadmap contains volatile execution details: current repository baselines, follow-up status, OAuth work, execution lanes, migration checklists, task sequencing, and operational definitions of done.

Status values in this roadmap are planning observations as of 2026-07-24. They must be reverified against the authoritative repositories and directives before action.

## 2. Fixed Program Guardrails

All lanes must preserve these accepted decisions:

- SDD-Core, CENTCOM, and Agent Workflow remain independent repositories and lifecycles.
- Every project installs and pins the mandatory SDD-Core methodology locally.
- Structured specifications are the primary source of truth.
- Every feature follows `spec.md` → `plan.md` → `tasks.md` → execute → validate.
- Goals authorize and scope that lifecycle; they do not replace its canonical artifacts.
- Gate 1 promotes planning work; Gate 2 authorizes implementation. Neither gate is inferred from workflow state.
- SDD-Core owns methodology.
- CENTCOM owns PostgreSQL/Supabase product state.
- Agent Workflow owns SQLite coordination state within the approved boundary.
- No shared operational database or direct cross-project database writes are permitted.
- No active specification has two canonical implementation homes.
- Human authority cannot be minted by an agent, CI, a review, a merge, a release, or workflow state.
- Agent Workflow uses a single-writer service boundary.
- Interim Agent Workflow records cut over to SQLite once, without dual authority.
- If Agent Workflow uses WAL, it uses SQLite 3.51.3 or later or an explicitly identified official patched backport and passes concurrent checkpoint/write testing.

Any task that conflicts with these guardrails stops and returns to Agent Zero.

## 3. Planning Baseline

| Project | Repository | Observed `main` baseline | Planning interpretation |
|---|---|---|---|
| SDD-Core | `hanax-ai/sdd-core` | `30548482d85987a1059ecb5bda593f445bc392ad` | Current constitution predates the required v3.0.0 Articles I, II, and IV pivot |
| CENTCOM Dashboard | `hanax-ai/sdd-core-centcom-dashboard` | `49f05bb266c18fb5e7bddf69005eb8f0def1af15` | Phase 1 baseline exists; Phase 2 authorization and live-ingestion work remain separate |
| Agent Workflow | `hanax-ai/sdd-core-agent-workflow` | `dd46eb827aeae5051133f946479ae9af7696be6d` | Governance/publication scaffolding exists; the SQLite workflow runtime is not established by that baseline |

Before any repository write:

1. Reverify remote identity, default branch, head commit, branch protection, required checks, and authenticated operator.
2. Compare the requested base commit with the authoritative directive.
3. Stop if exact equality is required and any integrity pin differs.
4. Record non-material drift in the lane evidence manifest; do not silently substitute a new baseline.

## 4. Program Sequence

| Lane | Outcome | May begin after | Blocks |
|---|---|---|---|
| A — PAD publication and portfolio adoption | PAD-001 v1.0.0 is canonical and each repository has a pinned pointer/adoption obligation | Exact governance-publication goal | Canonical program record |
| B — SDD-Core v3.0.0 | Consolidated Articles I, II, and IV amendment is ratified, released, and installable | Exact SDD-Core amendment goal | Final v3 adoption pins |
| C — CENTCOM governance and Phase 2 | CENTCOM adopts the pinned baseline, dispositions G-05, completes review, and receives a separate implementation decision | PAD direction; selected work can run in parallel with B if deviations are explicit | CENTCOM Phase 2 execution |
| D — Agent Workflow governance and walking skeleton | Agent Workflow adopts the pinned baseline, completes the canonical lifecycle, and validates the SQLite service | PAD canonical governance; v3 release before final adoption | Coordinated workflow runtime |

Lane A, the amendment authoring portion of Lane B, and the review/preparation portion of Lane C may proceed in parallel under separately scoped directives. Repository adoption must pin an immutable SDD-Core release; no project may claim final v3 adoption before v3.0.0 exists.

## 5. Universal Lifecycle for Every Lane Feature

Each bounded feature or change uses this sequence:

1. **Goal directive** — identifies objective, owner, repository, paths, immutable baseline, exclusions, evidence, validation, stop conditions, and authority boundary.
2. **`spec.md`** — defines requirements, acceptance criteria, exclusions, source-of-truth impact, and user or governance outcome.
3. **Gate 1** — Agent Zero promotes the specification for planning under the repository's pinned SDD-Core process.
4. **`plan.md`** — defines architecture, data model, contracts, security, migration, rollback, risks, and validation design.
5. **`tasks.md`** — defines ordered, traceable, testable work and evidence.
6. **Independent review** — reviews the specification, plan, tasks, pins, and unresolved risks.
7. **Gate 2** — Agent Zero authorizes the exact implementation scope, repository, paths, base commit, and exclusions.
8. **Execute** — performs only the authorized tasks.
9. **Validate** — proves conformance to `spec.md`, `plan.md`, `tasks.md`, tests, security rules, source-of-truth rules, and definition of done.
10. **Handoff** — records immutable evidence, remaining risks, rollback state, and the next authority boundary.

The exact storage directory may follow the repository's pinned SDD-Core templates. The three canonical filenames remain distinct.

Optional research, data models, contracts, quickstarts, risk registers, and evidence manifests are created only when required. They support the canonical artifacts and do not replace them.

## 6. Lane A — PAD Publication and Portfolio Adoption

### 6.1 Goal

Publish PAD-001 through the settled durable acceptance mechanism and establish its pointers and repository-local adoption obligations without granting implementation authority.

### 6.2 Work plan

| ID | Task | Owner | Initial status | Dependency | Completion evidence |
|---|---|---|---|---|---|
| A-01 | Register the specific individual GitHub account representing Agent Zero | Agent Zero | Pending | Authoritative identity decision | Versioned identity record |
| A-02 | Prepare Agent Workflow's repository-local SDD-Core adoption manifest and authority order | Authorized governance author | Ready for authorization | Exact goal | `spec.md`, `plan.md`, `tasks.md`, and review |
| A-03 | Create or verify `docs/decisions/` as the canonical program-decision class | Authorized Agent Workflow operator | Blocked | A-02 and Gate 2 | Protected PR diff |
| A-04 | Stage PAD-001-RC1 at `docs/decisions/PAD-001-three-independent-projects.md` | Authorized operator | Blocked | A-03 | Commit, path, version, SHA-256 digest |
| A-05 | Independently review PAD content, adoption controls, evidence manifest, and canonical-path separation | Non-author reviewer | Blocked | A-04 | Findings and dispositions |
| A-06 | Reverify repository head, protection rules, required checks, operator identity, and artifact digest | Assigned verifier | Blocked | A-05 | Ratification evidence manifest |
| A-07 | Submit explicit acceptance from the registered Agent Zero account on the protected pull request | Agent Zero | Blocked | A-01 and A-06 | Exact review/directive |
| A-08 | Merge under the protected process and publish PAD-001 as 1.0.0 | Authorized merger | Blocked | A-07 and passing checks | Canonical commit and path |
| A-09 | Publish immutable pointer records in SDD-Core and CENTCOM | Authorized project operators | Blocked | A-08 and repository-specific authority | Repository, commit, path, version, digest |

### 6.3 Publication checklist

- RC1 content is unchanged except reviewed editorial corrections and ratification metadata.
- Version `1.0.0` is not used before authenticated acceptance.
- The canonical record is under `docs/decisions/`, not the operational decision queue.
- The Agent Zero user is a registered individual account, not inferred from organization membership.
- Acceptance binds the account, pull request, review/directive, commit, path, version, and digest.
- SDD-Core and CENTCOM pointers do not copy or fork the authoritative decision.
- Desktop and chat copies are marked non-authoritative.

### 6.4 Lane A definition of done

- PAD-001 v1.0.0 exists at the canonical Agent Workflow path.
- The protected pull request and registered Agent Zero acceptance are immutable and auditable.
- All blocking review findings are closed.
- Agent Workflow has effective local governance and a pinned SDD-Core adoption record.
- SDD-Core and CENTCOM contain immutable PAD pointers.
- No implementation, migration, OAuth, or deployment authority was inferred from publication.

## 7. Lane B — SDD-Core v3.0.0 Constitutional Pivot

### 7.1 Goal

Release one consolidated SDD-Core v3.0.0 amendment that removes universal technology mandates while preserving methodology, authoritative-source grounding, reproducibility, security, and explicit project ownership.

### 7.2 Canonical lifecycle package

The amendment has its own:

- `spec.md` covering the constitutional problem, compatibility boundary, and acceptance criteria.
- `plan.md` covering affected articles, propagation, templates, validation, migration guidance, and SemVer.
- `tasks.md` covering exact files, tests, documentation updates, review, release, and adoption packaging.

### 7.3 Required amendment content

| Article | Required change | Required preservation |
|---|---|---|
| Article I | Remove Ollama as a universal inference mandate | Project-owned inference decisions, reproducibility, security, evidence |
| Article II | Remove PostgreSQL and Qdrant as universal datastore mandates | File-native SDD-Core authority and project-owned operational persistence |
| Article IV | Replace mandatory local mirrors with authoritative-source grounding | Immutable identity, provenance, source security, reproducible retrieval, content digest |

The amendment must also define explicit, version-pinned external adoption and prohibit silent omission of core lifecycle deliverables.

### 7.4 Work plan

| ID | Task | Owner | Initial status | Dependency | Completion evidence |
|---|---|---|---|---|---|
| B-01 | Issue a scope-bound v3.0.0 amendment goal covering Articles I, II, and IV | Agent Zero | Ready for authorization | PAD direction | Authenticated goal |
| B-02 | Author amendment `spec.md` | Authorized SDD-Core author | Blocked | B-01 | Reviewed specification |
| B-03 | Grant Gate 1 for amendment planning | Agent Zero | Blocked | B-02 | Authenticated Gate 1 |
| B-04 | Author amendment `plan.md`, including SemVer and propagation analysis | Authorized author | Blocked | B-03 | Reviewed plan |
| B-05 | Author amendment `tasks.md` with exact files and validation | Authorized author | Blocked | B-04 | Traceable task list |
| B-06 | Independently review constitutional consistency, adoption rules, security, and compatibility | Non-author reviewers | Blocked | B-05 | Findings and dispositions |
| B-07 | Grant Gate 2 for the exact amendment commit scope | Agent Zero | Blocked | B-06 | Authenticated Gate 2 |
| B-08 | Execute the amendment and propagate canonical templates and documentation | Authorized implementer | Blocked | B-07 | Commit and test evidence |
| B-09 | Validate all three article changes and package the installable release | Independent verifier | Blocked | B-08 | Validation report and release candidate |
| B-10 | Ratify and release SDD-Core v3.0.0 | Agent Zero and authorized releaser | Blocked | B-09 | Tag, commit, paths, digests, release record |

### 7.5 Propagation checklist

- Constitution and version metadata agree on v3.0.0.
- README and lifecycle documentation retain `spec.md` → `plan.md` → `tasks.md` → execute → validate.
- Templates and validation rules require a pinned adoption manifest.
- Examples no longer imply universal Ollama, PostgreSQL, Qdrant, or local mirrors.
- Source-grounding controls require version/commit, path/URL, digest, provenance, and security review.
- Project-owned technology decisions are explicit.
- Upgrade guidance distinguishes existing SDD-Core projects, portfolio projects, and unrelated external projects.
- No amendment text silently authorizes work in CENTCOM or Agent Workflow.

### 7.6 Lane B definition of done

- SDD-Core v3.0.0 is ratified, tagged, and content-pinned.
- Articles I, II, and IV form one consistent constitutional model.
- Canonical templates, documentation, and conformance validation are updated.
- A project can install the release locally and produce a complete adoption manifest.
- The release changes methodology policy only; it grants no downstream Gate 2.

## 8. Lane C — CENTCOM Governance and Phase 2

### 8.1 Goal

Complete CENTCOM's repository-local SDD-Core adoption, re-review its Phase 2 package, disposition G-05, resolve the precise OAuth work, establish one canonical implementation home, and prepare a separate Gate 2 decision.

### 8.2 Current follow-up register

| Item | Planning status | Required next action |
|---|---|---|
| Phase 2 review source package | Existing roadmap records short pin `bf7415b`; full identity requires verification | Resolve to full commit, paths, versions, and digests before review or authority |
| G-05 local mirror requirement | Unresolved under the new Article IV direction | Re-review under CENTCOM governance; do not auto-transfer or auto-waive |
| G-06 `/mcp` evidence | Reported work requires authoritative pin and independent verification | Record deployed endpoint, OAuth behavior, tool inventory, provenance, tests, and immutable evidence |
| OAuth client cleanup | Exact target not established in the roadmap evidence | Identify client ID or registration location before rotation, revocation, or deletion |
| Artifact migration | Not authorized by PAD publication | Prepare source/destination manifest and prove one canonical implementation home |
| CENTCOM Gate 2 | Not granted | Submit only after local adoption, reviews, dispositions, and frozen lifecycle artifacts |

### 8.3 Canonical CENTCOM lifecycle

CENTCOM must maintain separate:

- `spec.md` for Phase 2 product and ingestion requirements.
- `plan.md` for PostgreSQL/Supabase architecture, server-side ingestion, MCP/OAuth boundaries, migration, security, observability, and rollback.
- `tasks.md` for ordered implementation and validation work.

Any existing package is mapped into these canonical artifacts without rewriting historical evidence. Supporting research, contracts, data models, quickstarts, test strategy, risk registers, and traceability remain attachments when needed.

### 8.4 Work plan

| ID | Task | Owner | Initial status | Dependency | Completion evidence |
|---|---|---|---|---|---|
| C-01 | Issue a CENTCOM governance and review goal with exact repository, paths, and source-package pin | Agent Zero | Ready for authorization | Verified full pin | Authenticated goal |
| C-02 | Install the selected pinned SDD-Core baseline locally and author the adoption manifest | Authorized CENTCOM governance author | Blocked | C-01; final v3 pin when available | Installed artifacts and digest manifest |
| C-03 | Author or reconcile Phase 2 `spec.md` | Authorized planning author | Blocked | C-01 | Requirements and acceptance criteria |
| C-04 | Grant Gate 1 for the pinned specification | Agent Zero | Blocked | C-03 | Authenticated Gate 1 |
| C-05 | Author or reconcile `plan.md` and `tasks.md` | Authorized planning author | Blocked | C-04 | Separate canonical artifacts |
| C-06 | Re-review G-05 under CENTCOM governance against Article IV authoritative-source grounding | Independent reviewer | Blocked | C-02 and C-05 | Finding and explicit disposition |
| C-07 | Produce and pin G-06 `/mcp` and OAuth evidence | CENTCOM owner | Blocked | Exact evidence work order | Endpoint, OAuth, tool, test, and provenance record |
| C-08 | Identify any OAuth client targeted for rotation or revocation | Agent Zero or named owner | Pending | Authoritative registration access | Exact client identity and approved action |
| C-09 | Independently review Phase 2 requirements, architecture, security, source grounding, and tests | Non-author reviewers | Blocked | C-05 through C-08 | Consolidated findings |
| C-10 | Prepare the artifact migration and authority map | Authorized migration planner | Blocked | C-09 dispositions | Source/destination paths, commits, digests, authority class |
| C-11 | Prove the migration leaves one canonical implementation home and preserves granting-authority evidence | Independent reviewer | Blocked | C-10 | No-dual-authority report |
| C-12 | Submit a separate CENTCOM Gate 2 request | CENTCOM owner | Blocked | C-02 through C-11 | Frozen digests and exact scope |
| C-13 | Execute only the separately authorized migration and Phase 2 tasks | Authorized operators | Blocked | C-12 approval | Commits, tests, rollback, evidence |
| C-14 | Validate Phase 2 and hand off release evidence | Independent verifier | Blocked | C-13 | Definition-of-done verdict |

### 8.5 G-05 review questions

- Which sources are authoritative, and who owns them?
- Is a local mirror required by availability, audit, licensing, security, or reproducibility risk?
- Can immutable URL/commit identity plus content digest and retained evidence satisfy the need?
- If a mirror remains necessary, what are its owner, refresh rule, integrity control, retention, and authority status?
- Does the mirror create a second source of truth?
- What exact CENTCOM authority approves the disposition?

### 8.6 OAuth checklist

- Record the tenant or provider, registration location, client ID, owner, environment, redirect URIs, and current use.
- Confirm the target is inert before revocation.
- Identify dependent services and rollback.
- Never place client secrets or tokens in the roadmap, Git, evidence widgets, or chat.
- Require a separately scoped directive for rotation, revocation, or deletion.
- Capture only non-secret evidence of completion.

### 8.7 Artifact migration rules

Implementation-canonical Phase 2 artifacts belong in CENTCOM. Human granting-authority evidence remains in the repository where it was authoritatively issued and is referenced by commit, path, version, and digest.

Migration must:

- Preserve Git history and original evidence.
- Use a reviewed source/destination map.
- Mark replaced copies historical or non-authoritative.
- Avoid a dual-active specification period.
- Avoid treating relocation as approval.
- Re-run links, digests, tests, and governance validation after movement.

### 8.8 Lane C definition of done

- CENTCOM has a local pinned SDD-Core installation and explicit adoption manifest.
- Phase 2 has separate approved `spec.md`, `plan.md`, and `tasks.md`.
- The full review baseline is immutable and verified.
- G-05 has a CENTCOM-owned disposition consistent with Article IV.
- G-06 `/mcp` and OAuth evidence is pinned and independently reviewed.
- No OAuth action occurred without an exact authenticated target and directive.
- CENTCOM contains the single canonical implementation package.
- Granting-authority evidence retains its authoritative provenance.
- A separate Gate 2 was granted before implementation.
- Phase 2 validation passes with no unresolved blocker.

## 9. Lane D — Agent Workflow Governance and Walking Skeleton

### 9.1 Goal

Establish Agent Workflow's repository-local SDD-Core adoption and deliver the smallest evidence-grade coordination service through the full canonical lifecycle.

### 9.2 Governance and repository reconciliation

| ID | Task | Owner | Initial status | Dependency | Completion evidence |
|---|---|---|---|---|---|
| D-01 | Install and pin SDD-Core v3.0.0 locally with an explicit adoption manifest | Authorized governance maintainer | Blocked | Lane B release and exact goal | Installed files, version, commit, digests |
| D-02 | Ratify the repository-local authority order and gate process | Agent Zero | Blocked | D-01 and independent review | Authenticated governance decision |
| D-03 | Reconcile README, AGENTS.md, CONTRIBUTING.md, SECURITY.md, and `.gitignore` with the accepted architecture | Authorized maintainer | Blocked | D-02 and Gate 2 | Focused commit and review |
| D-04 | Separate `docs/decisions/` program records from runtime decision events | Authorized maintainer | Blocked | D-02 | Directory and schema policy |
| D-05 | Replace sibling-path assumptions with immutable repository references | Authorized maintainer | Blocked | D-02 | Reference audit |
| D-06 | Define interim local record handling and the one-time SQLite authority cutover | Authorized planning author | Blocked | D-02 | Approved policy |
| D-07 | Register active agents and permitted roles in the authoritative identity policy | Agent Zero and coordinator | Blocked | D-02 | Identity records |

No post-ratification operational work order may be issued to an unregistered agent.

### 9.3 Walking-skeleton lifecycle

| ID | Task | Owner | Initial status | Dependency | Completion evidence |
|---|---|---|---|---|---|
| D-08 | Issue the walking-skeleton planning goal | Agent Zero | Blocked | D-01 through D-07 | Authenticated goal |
| D-09 | Author `spec.md` | Authorized planning author | Blocked | D-08 | Scope, requirements, exclusions, acceptance criteria |
| D-10 | Independently review `spec.md` and grant Gate 1 | Reviewer; Agent Zero decides | Blocked | D-09 | Findings, dispositions, Gate 1 |
| D-11 | Author `plan.md` | Authorized planning author | Blocked | D-10 | Architecture, schema, security, migration, recovery, tests |
| D-12 | Author `tasks.md` | Authorized planning author | Blocked | D-11 | Ordered traceable tasks |
| D-13 | Independently review all three canonical artifacts and freeze their digests | Non-author reviewers | Blocked | D-12 | Review record and evidence manifest |
| D-14 | Grant Gate 2 for the exact repository, paths, base commit, tasks, and exclusions | Agent Zero | Blocked | D-13 | Authenticated Gate 2 |
| D-15 | Execute only authorized tasks | Authorized builder | Blocked | D-14 | Implementation commits and task evidence |
| D-16 | Validate the walking skeleton | Independent verifier | Blocked | D-15 | Test, security, recovery, and acceptance report |

### 9.4 Required `spec.md` content

- Minimal users and coordination outcomes.
- Explicit exclusions and deferred integrations.
- Work-order states and valid transitions.
- Human directive and agent identity references.
- Single-writer service boundary.
- Interim-record import and one-time authority cutover.
- Audit-event and evidence requirements.
- Backup, recovery, integrity, and rollback outcomes.
- Performance, contention, retention, RPO, and RTO acceptance criteria.
- Source-of-truth and cross-project boundaries.

### 9.5 Required `plan.md` content

- Runtime and dependency pinning.
- SQLite schema and ordered migrations.
- Foreign-key enforcement on every connection.
- Transaction and state-transition design.
- Service/CLI/API write boundary.
- Lease, retry, stop, dependency, and handoff behavior.
- Logical audit immutability, correction events, sequence integrity, and digest anchoring.
- Backup, restore, crash recovery, failed-migration recovery, and rollback.
- Interim import validation, rejection handling, idempotency, and provenance.
- Database path, permissions, retention, encryption, RPO, and RTO.
- WAL choice and supported SQLite build.
- Concurrency, checkpoint, integrity, performance, security, and failure testing.
- Client/server database migration triggers.

### 9.6 Required `tasks.md` work groups

1. Pin runtime, SQLite build, dependencies, and validation toolchain.
2. Implement schema migrations and per-connection foreign-key checks.
3. Implement the single-writer service and route all writes through it.
4. Implement the minimal work-order lifecycle and invalid-transition rejection.
5. Implement identities, directive references, and self-approval prevention.
6. Implement transactions, dependencies, leases, retries, stops, and handoffs.
7. Implement append-oriented audit events, correction records, integrity sequences, and anchored digests.
8. Implement interim import, rejection reporting, idempotency, one-time cutover, and rollback.
9. Implement approved backup, restore, integrity, crash-recovery, and migration-recovery procedures.
10. Test concurrent clients and, if WAL is enabled, concurrent checkpoint/write/reset behavior.
11. Run security, secret, permission, retention, and public-repository exclusion checks.
12. Produce independent validation and handoff evidence.

### 9.7 SQLite and WAL acceptance checklist

- One service process or service boundary owns every write.
- Direct database writes from multiple CLI processes are rejected by design.
- Database files reside on local persistent storage.
- SQLite is 3.51.3 or later, or the evidence names an official patched backport such as 3.50.7 or 3.44.6.
- Build provenance and runtime-reported version agree.
- If WAL is enabled, tests use at least two connections and repeatedly overlap writes and checkpoints.
- Integrity checks pass after concurrency, crash, checkpoint, backup, restore, and rollback tests.
- A live copy during WAL activity is not used as backup.
- Foreign keys are enabled and verified on each connection.
- Migrations are ordered, repeatable as designed, and recover safely from failure.
- Live databases, WAL/SHM files, backups, and secrets are excluded from Git.
- Contention and write latency are observable.
- Approved thresholds trigger migration evaluation.

### 9.8 One-time cutover checklist

1. Freeze and hash eligible interim records.
2. Validate schema, ownership, provenance, state, and required identity fields.
3. Import in a rehearsed, idempotent transaction.
4. Report rejected records; do not silently coerce them.
5. Reconcile imported counts, identities, states, and hashes.
6. Back up and integrity-check the new database.
7. Record the cutover authority, time, version, and evidence.
8. Mark imported files historical and block further authoritative writes to them.
9. Confirm no dual-write or dual-authority period exists.
10. Exercise rollback before final acceptance.

### 9.9 Migration triggers

Start a new SDD lifecycle for a client/server database when:

- Multiple hosts require concurrent writes.
- Network filesystem placement would otherwise be required.
- Contention or write latency exceeds the approved SLO.
- Multi-node failover is required.
- Backup, maintenance, compliance, access-control, RPO, or RTO needs cannot be met locally.

### 9.10 Walking-skeleton definition of done

- Separate, approved `spec.md`, `plan.md`, and `tasks.md` are the primary source of truth.
- Gate 2 binds implementation to their immutable digests.
- All writes pass through one service boundary.
- Invalid transitions and self-approval fail closed.
- Approval events reference authenticated immutable directives.
- Audit events are logically immutable and tamper-evident.
- Interim records import once with provenance and no dual-authority period.
- Backup and restore yield an integrity-checked database.
- WAL safety requirements pass if WAL is enabled.
- Migration triggers and observable thresholds are documented.
- Required CI and independent acceptance review pass with no blocker.

## 10. Cross-Project Integration Work

Cross-project integrations are deferred until the producing lane has passed validation.

Every integration requires its own lifecycle and contract defining:

- Producer and consumer.
- Authoritative source.
- Authentication and authorization.
- Schema and semantic version.
- Freshness and staleness behavior.
- Failure, retry, and idempotency semantics.
- Rate and volume limits.
- Evidence, observability, and rollback.
- Deprecation and compatibility window.

Allowed direction is through approved APIs, messages, or immutable artifact references. Direct database access and sibling-checkout authority dependencies remain prohibited.

Potential later work includes:

- Agent adapters for approved planning and execution tools.
- A read-only Agent Workflow status interface.
- CENTCOM consumption of an approved read model, never the SQLite file.
- Controlled cross-project pilots.
- Multi-user or network deployment.
- Client/server datastore migration.

None of these items is pre-authorized.

## 11. Goal Package Register

Each package starts or advances a canonical lifecycle; it is not itself a substitute for `spec.md`, `plan.md`, or `tasks.md`.

| Goal ID | Project | Purpose | Earliest state |
|---|---|---|---|
| `GOAL-PAD-PUBLICATION-001` | Agent Workflow / portfolio | Publish and ratify PAD-001 through the protected mechanism | Ready for exact authorization |
| `GOAL-SDD-V3-CONSTITUTION-001` | SDD-Core | Amend Articles I, II, and IV and release v3.0.0 | Ready for exact authorization |
| `GOAL-CENTCOM-PHASE2-REVIEW-001` | CENTCOM | Pin and re-review the Phase 2 package, including G-05 and G-06 | Requires full baseline pin |
| `GOAL-CENTCOM-ADOPTION-MIGRATION-001` | CENTCOM | Adopt SDD-Core and establish one canonical implementation home | Depends on reviewed adoption baseline |
| `GOAL-CENTCOM-PHASE2-IMPLEMENTATION-001` | CENTCOM | Execute approved Phase 2 tasks | Depends on separate Gate 2 |
| `GOAL-AW-GOVERNANCE-ADOPTION-001` | Agent Workflow | Adopt SDD-Core and reconcile repository governance | Depends on selected immutable release |
| `GOAL-AW-WALKING-SKELETON-PLANNING-001` | Agent Workflow | Produce and approve separate canonical artifacts | Depends on local governance |
| `GOAL-AW-WALKING-SKELETON-IMPLEMENTATION-001` | Agent Workflow | Execute the frozen walking-skeleton tasks | Depends on separate Gate 2 |

Every goal must name objective, owner, repository, paths, immutable baseline, exclusions, deliverables, acceptance criteria, validation, dependencies, authority, evidence, handoff, and stop conditions.

## 12. Program Metrics

| Metric | Required result |
|---|---|
| Unauthorized repository writes | `0` |
| Unauthorized or cross-project database writes | `0` |
| Active specifications with two canonical homes | `0` |
| Features missing `spec.md`, `plan.md`, or `tasks.md` | `0` |
| Unregistered agents receiving work orders | `0` |
| Self-approval events | `0` |
| Accepted invalid transitions | `0` |
| Approval events missing an immutable authenticated target | `0` |
| State transitions with required audit coverage | `100%` |
| Required backup/restore and integrity tests passing | `100%` |
| WAL-enabled releases on unsupported SQLite builds | `0` |
| Unresolved blocking review findings at Gate 2 | `0` |

## 13. Mandatory Stop Conditions

Stop and escalate when:

- Agent Zero identity or directive authentication is missing.
- Repository, path, base commit, version, digest, scope, or exclusion cannot be proven.
- An exact integrity pin differs.
- The project lacks an effective pinned SDD-Core adoption or required local governance.
- A canonical lifecycle artifact is missing, silently collapsed, or contradicted.
- Gate 1 or Gate 2 is absent for the requested stage.
- An agent is unregistered or asked to approve its own work.
- A directive is ambiguous, stale, conflicting, or wider than the work order.
- An OAuth or credential action lacks an exact non-secret target.
- A database integrity, migration, restore, or audit-digest check fails.
- An unsupported SQLite version is proposed with WAL.
- An integration attempts a direct cross-project database write.
- A migration would create dual-active specifications or dual-authority records.
- A secret or live operational database would enter Git.

## 14. Program Definition of Done

The roadmap reaches its first program completion milestone when:

- PAD-001 v1.0.0 is canonically published and authenticated.
- SDD-Core v3.0.0 is ratified and released with Articles I, II, and IV corrected.
- All three repositories have effective, pinned SDD-Core adoption manifests and local authority orders.
- CENTCOM has dispositioned G-05, pinned G-06 evidence, resolved exact OAuth actions, and established one canonical Phase 2 implementation home.
- CENTCOM implementation, if authorized, passes its separate lifecycle and validation.
- Agent Workflow has separate approved `spec.md`, `plan.md`, and `tasks.md`.
- The Agent Workflow walking skeleton passes its single-writer, authority, audit, backup, recovery, cutover, WAL, and migration-trigger requirements.
- Cross-project integrations remain contract-based and datastore-isolated.
- Every completed task has immutable evidence and no unresolved blocker.

This milestone does not require every optional adapter, pilot, multi-user deployment, or later integration. Those remain separate project work.

## 15. Immediate Next Decision Sequence

The next safest sequence is:

1. Authorize `GOAL-PAD-PUBLICATION-001`.
2. Authorize `GOAL-SDD-V3-CONSTITUTION-001` separately.
3. Resolve the CENTCOM Phase 2 source package to a full immutable identity.
4. Authorize `GOAL-CENTCOM-PHASE2-REVIEW-001`.
5. Complete PAD publication and SDD-Core v3.0.0 release.
6. Adopt the released baseline locally in CENTCOM and Agent Workflow with explicit tailoring.
7. Advance each project's separate lifecycle only through its authenticated gates.

Combining directives is permitted only if Agent Zero deliberately names every repository, path, baseline, deliverable, exclusion, validation rule, and stop condition. Separate directives remain clearer and safer.

## 16. Roadmap Approval Boundary

Approval of this roadmap does not:

- Ratify or publish PAD-001.
- Register the Agent Zero account.
- Amend or release SDD-Core.
- Adopt SDD-Core in any repository.
- Grant Gate 1 or Gate 2.
- Authorize repository writes, migrations, implementation, OAuth changes, database operations, merges, releases, or deployments.

Those actions require exact authenticated authority through the owning repository's adopted SDD-Core lifecycle.

## Appendix A. Roadmap Evidence

| Evidence | Repository or location | Immutable version | Path | Digest |
|---|---|---|---|---|
| Governing PAD RC1 | Local Final directory | Version 1.0.0-rc.1 | `C:\Users\JarvisRichardson\Desktop\SDD\Final\program-architecture-decision-three-independent-projects-1.0.0-rc.1-codex.md` | SHA-256 `062421D280F84B6298695764937927B16CC8959D1DBEFB31F49A305719088AE2` |
| Prior roadmap | Local revision archive | Content-pinned snapshot, 2026-07-24 | `C:\Users\JarvisRichardson\Desktop\SDD\Chatgpt\revisons\three-project-program-roadmap-final-codex-2026-07-24.md` | SHA-256 `7737F9494583A950B6DDBB6786261C916E09EB9714B1FC5A8F5C769CE27ECB8F` |
| SDD-Core methodology baseline | `hanax-ai/sdd-core` | Commit `30548482d85987a1059ecb5bda593f445bc392ad` | `README.md` | SHA-256 `E9E12FA6316F0C3DBC84054FABAE846B1A634D057E8E5E4817AD8BA804158448` |
| SDD-Core constitution baseline | `hanax-ai/sdd-core` | Commit `30548482d85987a1059ecb5bda593f445bc392ad` | `.specify/memory/constitution.md` | SHA-256 `AC0C4A7BD4DF4637558DE731F00FF824EECD22D2EAACDB61D08D07D6C16C4DA6` |
| GitHub Spec Kit lifecycle lineage | `github/spec-kit` | Commit `4d3a4281bc63bd2af9f2515bb1036fc38da1294e` | `spec-driven.md` | SHA-256 `1517EBA9868E7066541FFA484009D5EB9C7D8D04BF740DBFD86E5E88C396F0C6` |
| SQLite WAL safety guidance | SQLite official documentation | Retrieved 2026-07-24 and content-pinned | `https://www.sqlite.org/wal.html` | SHA-256 `29315AAA998C5E2ACF29E3AC161E9E8BF786D0C82A85AC83EB4F4091234ACB7B` |
| SQLite 3.51.3 release | SQLite official documentation | Release 3.51.3; retrieved 2026-07-24 | `https://www.sqlite.org/releaselog/3_51_3.html` | SHA-256 `796996305C91C07D490F797D63B22A6E6E28D4D571A28E8CCAEBEF685E1BEAB8` |

## Appendix B. Supersession

If approved as the active execution baseline, this roadmap supersedes:

> `C:\Users\JarvisRichardson\Desktop\SDD\Chatgpt\revisons\three-project-program-roadmap-final-codex-2026-07-24.md`

The superseded file remains historical evidence. It must not be deleted or silently edited. PAD-001 remains the governing durable decision; where roadmap text conflicts with PAD-001, PAD-001 controls and the roadmap must be corrected before execution.
