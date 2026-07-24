# PAD-001: Three Independent Projects

**Decision ID:** PAD-001  
**Version:** 1.0.0-rc.1  
**Release label:** PAD-001-RC1  
**Original decision date:** 2026-07-24  
**RC1 date:** 2026-07-24  
**Author:** Codex  
**Decision authority:** Agent Zero  
**Status:** Accepted by Agent Zero as program architecture direction; authenticated canonical publication and repository-local adoption pending.  
**Scope:** SDD-Core, CENTCOM Dashboard, and SDD-Core Agent Workflow  
**Canonical repository:** `hanax-ai/sdd-core-agent-workflow`  
**Canonical path:** `docs/decisions/PAD-001-three-independent-projects.md`  
**Durable acceptance mechanism:** Protected GitHub pull request plus explicit acceptance by the registered individual GitHub account representing Agent Zero  
**Implementation authority:** None  
**Supersession rule:** Version 1.0.0 is reserved for the authenticated, canonically published decision

## 1. Decision

SDD-Core, CENTCOM Dashboard, and SDD-Core Agent Workflow are three independent projects within one coordinated portfolio. Each project has its own repository, lifecycle, governance adoption record, release boundary, operational datastore, and implementation authority.

| Project | Repository | Durable responsibility | Authoritative persistence |
|---|---|---|---|
| SDD-Core | `hanax-ai/sdd-core` | Cornerstone methodology, constitution, lifecycle, gates, templates, reusable standards, and SDD-Core-owned governance records | Git-managed files |
| CENTCOM Dashboard | `hanax-ai/sdd-core-centcom-dashboard` | Read-only executive product, authorized server-side ingestion, reporting, and MCP-facing capabilities | PostgreSQL/Supabase |
| SDD-Core Agent Workflow | `hanax-ai/sdd-core-agent-workflow` | Agent coordination, work orders, assignments, workflow transitions, handoffs, approval-event references, and execution evidence | SQLite within the operating boundary in Section 9 |

The repositories are peers. They do not form a runtime repository hierarchy and do not share an operational database.

SDD-Core is nevertheless the mandatory cornerstone methodology for this portfolio. Repository independence does not make SDD-Core adoption optional.

## 2. Scope and Jurisdiction

PAD-001 governs:

- The three named projects.
- Any future project deliberately seeded under SDD-Core and admitted to this portfolio.
- Cross-project source-of-truth, authority, persistence, and integration boundaries.

PAD-001 does not govern unrelated external projects that have not deliberately adopted SDD-Core or joined this portfolio.

No project gains authority over another project's implementation, repository, release, or datastore merely because it supplies methods, coordination, evidence, CI, hosting, or review.

## 3. Mandatory SDD-Core Methodology

Every project in this portfolio, and every future project deliberately seeded under SDD-Core, must adopt a pinned SDD-Core version.

Each adopting repository must install locally:

- The canonical SDD-Core constitution.
- Canonical templates.
- The canonical process and feature lifecycle.
- Governance gates.
- Required deliverables.
- The validation rules needed to prove conformance.

Projects may extend the baseline or explicitly tailor it to their product boundary. A project may not silently omit, rename away, collapse, or bypass a core requirement.

Each repository must maintain a version-controlled adoption manifest that records:

- SDD-Core release and immutable commit.
- Source repository and canonical paths.
- Installed artifact paths and content digests.
- Project-local extensions.
- Every tailored or excluded provision.
- Rationale and approving authority for each tailoring decision.
- Effective date and supersession history.

“No automatic inheritance” means there is no dynamic coupling to a sibling checkout and no unpinned flow of future SDD-Core changes. It does not eliminate explicit, version-pinned methodology inheritance. A project adopts a reviewed snapshot and must deliberately review and re-pin later versions.

## 4. Specification-Driven Development Lineage

SDD-Core derives its lifecycle model from GitHub Spec Kit and retains the governing principle that structured specifications are the primary source of truth.

For each feature or bounded change, the approved canonical lifecycle is:

> `spec.md` → `plan.md` → `tasks.md` → execute → validate

The artifacts have distinct purposes:

| Artifact or stage | Purpose |
|---|---|
| `spec.md` | Define user need, scope, requirements, acceptance criteria, and explicit exclusions |
| `plan.md` | Translate the approved specification into architecture, design, risks, contracts, and validation approach |
| `tasks.md` | Define ordered, traceable, executable work with dependencies and evidence expectations |
| Execute | Perform only the authorized tasks within the approved scope |
| Validate | Prove the implemented result against the specification, plan, tasks, tests, and governance conditions |

A goal authorizes and scopes this lifecycle. It does not replace any of the three canonical deliverables.

The package remains compact by limiting optional supporting artifacts, avoiding duplicated prose, linking evidence by immutable reference, and producing only support material required by risk or governance. Compactness is not permission to combine `spec.md`, `plan.md`, and `tasks.md` into one document.

## 5. Governance and Human Authority

### 5.1 Repository-local adoption

Every project must maintain:

- Its local SDD-Core adoption manifest.
- A repository-local authority order.
- Gate 1 promotion and Gate 2 implementation records.
- Project-local security, secrets, release, rollback, backup, recovery, and migration policy.
- A clear owner for every active specification and authoritative datastore.
- Protected-branch and CI evidence appropriate to its risk.

An approval in one repository does not authorize work in another repository.

### 5.2 Authority cannot be manufactured

Agent Zero remains the human decision authority for program architecture, constitutional ratification, governance exceptions, Gate 1, Gate 2, publication, merge, release, and deployment decisions unless a durable directive explicitly delegates a narrower action.

Agents, workflow state, CI, pull requests, reviews, checks, merges, releases, or deployments may record or enforce evidence. None of them can mint, expand, reinterpret, or substitute for human authority.

No agent may approve its own work. Ambiguous, stale, mismatched, or conflicting authority requires a stop and escalation.

### 5.3 Directive binding

A durable directive used for action must identify:

- Issuing human authority.
- Target project, repository, and paths.
- Authorized lifecycle stage or gate.
- Exact scope and exclusions.
- Effective version, commit, and content digest.
- Expiration, stop condition, or supersession rule where applicable.

## 6. Canonical PAD Ownership

Agent Workflow is the canonical repository for portfolio architecture decisions:

> `hanax-ai/sdd-core-agent-workflow/docs/decisions/PAD-001-three-independent-projects.md`

This is a settled program-policy choice, not an unresolved recommendation.

The `docs/decisions/` record class contains durable program decisions. Any operational `decisions/` queue or SQLite decision-event table remains a separate runtime record class and must not become the canonical home of PAD-001.

After canonical publication:

- Agent Workflow holds the authoritative PAD.
- SDD-Core and CENTCOM hold immutable pointer records containing repository, commit, path, version, and digest.
- Desktop, chat, exported, and review copies are non-authoritative.
- Amendments occur through the canonical repository and identify the prior version, reason, authority, effective date, replacement, and digest.

## 7. Durable Acceptance Mechanism

Durable acceptance of PAD-001 requires:

1. The specific individual GitHub user account representing Agent Zero is registered in an authoritative identity record.
2. PAD-001 is published through a protected pull request in the canonical Agent Workflow repository.
3. The registered account authors the exact acceptance directive or submits an explicit approving review bound to the release-candidate content.
4. The evidence record captures the account, pull request, review or directive, immutable commit, canonical path, version, and SHA-256 content digest.
5. Required reviews and checks pass without unresolved blocking findings.

Organization membership, bot activity, merge access, passing checks, a merge event, or an agent-authored assertion does not authenticate Agent Zero.

This section settles the acceptance mechanism. The remaining work is to register the account and execute the mechanism.

## 8. Persistence Architecture

### 8.1 SDD-Core

Git-managed files are authoritative for:

- Constitution and methodology.
- Templates and reusable standards.
- SDD-Core-owned specifications, plans, and tasks.
- Gate records, accepted amendments, skills, and provenance.

SDD-Core does not host CENTCOM or Agent Workflow operational state.

### 8.2 CENTCOM

PostgreSQL/Supabase is authoritative for:

- Authorized live-ingestion state.
- Source observations and ingestion runs.
- Product snapshots.
- Provenance, freshness, access-policy, and product audit data.

The browser must not hold database or GitHub credentials. Dashboard and MCP consumers use approved server-side boundaries. JSON and CSV may be fixtures or exports, not a second live authority.

### 8.3 Agent Workflow

SQLite is authoritative for dynamic coordination state after the recorded cutover:

- Work orders and assignments.
- Agent registrations and capability declarations.
- Workflow runs, dependencies, transitions, leases, retries, stops, and handoffs.
- Approval-event metadata and immutable directive references.
- Audit-event metadata and artifact references.

Git-managed files remain authoritative for durable policy and human authority:

- Constitution and governance.
- Approved `spec.md`, `plan.md`, and `tasks.md`.
- Versioned schema and migrations.
- Authenticated directives.
- Identity and role policy.
- Integration contracts and evidence packages.

SQLite references authority; it does not create it.

## 9. SQLite Operating Boundary

SQLite is approved for Agent Workflow only while all of these conditions hold:

- One application-service boundary owns all writes.
- Every CLI and API routes writes through that boundary.
- Direct multi-writer access to the database file is prohibited.
- The database resides on local persistent storage, never a network filesystem.
- Live databases, WAL files, backups, and sensitive records remain outside Git.
- Foreign-key enforcement is enabled and verified on every connection.
- Ordered, source-controlled migrations govern schema changes.
- Transactions protect multi-record transitions.
- Backup uses the SQLite online backup API, `VACUUM INTO`, or a stopped-service copy; a live file copy during WAL activity is prohibited.
- Restore, integrity, crash recovery, migration failure, and rollback are tested.
- Database location, permissions, retention, encryption needs, recovery-point objective, and recovery-time objective are defined before operational use.

If write-ahead logging is enabled:

- The runtime must use SQLite 3.51.3 or later, or an explicitly identified official patched backport.
- As of this decision, the official identified backports are 3.50.7 and 3.44.6.
- The exact SQLite build and patch provenance must be recorded.
- Acceptance testing must exercise two or more connections performing concurrent writes and checkpoints, including repeated checkpoint/reset behavior.
- A failed integrity check, anomalous WAL reset, or unsupported version blocks release.

Migration to a client/server database must be evaluated when:

- Multiple service hosts require concurrent writes.
- A network filesystem would otherwise be required.
- Measured contention or latency exceeds the approved service objective.
- Multi-node high availability is required.
- Backup, recovery, maintenance, access-control, compliance, RPO, or RTO requirements cannot be met within the local single-service boundary.

Migration requires its own SDD lifecycle and authorization. It may not be performed as an unreviewed datastore substitution.

## 10. Source-of-Truth and Integration Invariants

The following invariants are mandatory:

- One fact has one authoritative home.
- One active specification has one canonical implementation home.
- No shared operational database exists across the projects.
- No project writes directly to another project's database.
- No sibling checkout is an authority or runtime dependency.
- Cross-project contracts are explicit, versioned, and approved by both owners.
- Cross-project artifact references include repository, immutable commit, path, version, and digest.
- Read models, dashboards, caches, and exports are not competing authorities.
- CENTCOM does not read Agent Workflow's SQLite file.
- Agent Workflow does not read or write CENTCOM PostgreSQL/Supabase directly.
- SDD-Core does not become an operational datastore for either product.

| Information class | Authoritative source | Permitted secondary form |
|---|---|---|
| Portfolio architecture decision | Canonical PAD in Agent Workflow Git | Immutable pointer or non-authoritative copy |
| Project methodology and policy | Owning repository's pinned SDD-Core installation and local governance | Indexed immutable reference |
| Active feature specification | Implementing repository's approved `spec.md` | Read-only cache or immutable pointer |
| Human directive | Authenticated durable Git artifact | SQLite approval-event reference |
| Dynamic work-order state | Agent Workflow SQLite after cutover | Generated status view or export |
| CENTCOM product state | CENTCOM PostgreSQL/Supabase | Server-generated read model or export |

## 11. Agent Workflow Cutover

The transition from interim file records to SQLite is a one-time authority cutover:

1. Eligible interim records are validated.
2. Accepted records are imported idempotently with provenance.
3. Rejected records are reported without silent coercion.
4. Imported files are marked historical.
5. A recorded cutover event makes SQLite authoritative.
6. No dual-write or dual-authority period is permitted.
7. Rollback restores the pre-cutover authority state without losing evidence.

The Agent Workflow `spec.md`, `plan.md`, and `tasks.md` must define record eligibility, validation, rejection handling, provenance, import idempotency, backup, recovery, rollback, and cutover evidence.

## 12. SDD-Core v3.0.0 Constitutional Pivot

SDD-Core must complete one consolidated, internally consistent v3.0.0 constitutional amendment.

### Article I — Inference

Remove Ollama as a universal inference mandate. Preserve reproducibility, security, evidence, and project-owned inference decisions.

### Article II — Persistence

Remove PostgreSQL and Qdrant as universal datastore mandates. Preserve file-native SDD-Core authority while allowing each adopting project to own and govern its operational persistence.

This change validates, rather than weakens, the distinct choices in this PAD:

- CENTCOM owns PostgreSQL/Supabase.
- Agent Workflow owns SQLite within Section 9.
- SDD-Core owns Git-managed methodology and governance files.

### Article IV — Source grounding

Replace mandatory local source mirrors with authoritative-source grounding. Each project must still preserve immutable source identity, retrieval evidence, version or commit, path or URL, digest, reproducibility, security review, and provenance.

Local mirrors may be used when project governance requires them; they are not a universal constitutional mandate.

### G-05 handling

The existing G-05 mirror requirement must be re-reviewed under CENTCOM governance. It is not automatically transferred, inherited, accepted, rejected, or waived by this PAD or the v3.0.0 pivot.

## 13. Durable Project Ownership

### 13.1 SDD-Core

SDD-Core owns methodology, the v3.0.0 constitutional amendment, canonical lifecycle definitions, templates, gates, and adoption controls. It does not approve implementation in CENTCOM or Agent Workflow.

### 13.2 CENTCOM

CENTCOM owns its product specification, plan, tasks, ingestion contracts, security model, PostgreSQL/Supabase schema, application, MCP interface, release, and operational evidence. Granting-authority records remain where the authoritative human decision was issued and are referenced immutably.

### 13.3 Agent Workflow

Agent Workflow owns the canonical PAD record class, coordination policy, work-order model, SQLite schema, service boundary, workflow evidence, and runtime. It must not convert workflow state into human approval.

## 14. Consequences and Risks

### Benefits

- Clear ownership and independent recovery boundaries.
- Mandatory methodology consistency without runtime repository coupling.
- Technology choices matched to each product.
- One canonical source for every specification and decision.
- Human authority remains distinguishable from automation evidence.
- Smaller, auditable cross-project contracts.

### Costs

- Every repository must maintain a pinned SDD-Core installation and adoption manifest.
- SDD-Core upgrades require deliberate review and propagation.
- Cross-project integration requires explicit contracts and duplicate read models where appropriate.
- Agent Workflow must prove its SQLite concurrency, integrity, backup, and cutover behavior.

### Principal risks and controls

| Risk | Required control |
|---|---|
| Methodology drift | Pinned version, local installation, digest manifest, explicit tailoring |
| Implicit authority | Registered human identity and immutable directive binding |
| Dual source of truth | Single canonical implementation home and one-time cutover |
| Cross-project coupling | Versioned contracts; no shared database or sibling runtime dependency |
| SQLite concurrency or WAL defect | Single-writer boundary, supported patched SQLite, concurrent checkpoint/write tests |
| Mutable external evidence | Version/commit, retrieval date, path/URL, and content digest |

## 15. Settled Program Decisions

PAD-001 settles:

1. The three projects are independent repositories and lifecycles.
2. SDD-Core is the mandatory cornerstone methodology.
3. Explicit pinned inheritance replaces dynamic sibling-repository coupling.
4. The canonical lifecycle is `spec.md` → `plan.md` → `tasks.md` → execute → validate.
5. Structured specifications are the primary source of truth.
6. SDD-Core owns methodology and Git-governed SDD-Core records.
7. CENTCOM owns PostgreSQL/Supabase product state.
8. Agent Workflow owns SQLite coordination state within the approved boundary.
9. There is no shared operational database or direct cross-project database write.
10. Human authority cannot be minted by agents, CI, review, merge, or workflow state.
11. Every active specification has one canonical implementation home.
12. Agent Workflow cutover is one-time, with no dual-authority period.
13. Agent Workflow uses a single-writer service boundary and explicit migration triggers.
14. SDD-Core v3.0.0 pivots Articles I, II, and IV as defined in Section 12.
15. G-05 is re-reviewed under CENTCOM governance.
16. Agent Workflow is the canonical PAD repository.
17. Protected GitHub PR plus the registered individual Agent Zero account is the durable acceptance mechanism.

## 16. Remaining Project-Level Decisions

The architecture above is accepted. The following implementation-level choices remain subject to their owning project's SDD lifecycle and Agent Zero authority:

- The exact SDD-Core v3.0.0 amendment text and release commit.
- Each repository's initial v3.0.0 adoption pin and explicit tailoring.
- CENTCOM's disposition of G-05.
- Agent Workflow's language, service interface, schema, SLOs, retention, RPO, RTO, encryption controls, and whether WAL is enabled.
- Cross-project API schemas, authentication, freshness, failure semantics, and versioning.

These choices may not reopen or silently contradict the settled program decisions.

## 17. Ratification Criteria

PAD-001 becomes version 1.0.0 only when:

- RC1 is independently reviewed and every blocking finding is resolved or explicitly rejected by Agent Zero.
- The canonical Agent Workflow path exists in a protected pull request.
- Agent Workflow has an effective repository-local SDD-Core adoption and authority record.
- The individual GitHub account representing Agent Zero is registered.
- That account explicitly accepts the exact artifact through the mechanism in Section 7.
- Acceptance is bound to the immutable commit, canonical path, version, and SHA-256 digest.
- SDD-Core and CENTCOM receive immutable pointer records after canonical publication.
- The published metadata changes from `1.0.0-rc.1` to `1.0.0` without changing the accepted decision content, except for ratification metadata and reviewed editorial corrections.
- No unresolved conflict exists between the PAD, repository-local governance, and the pinned SDD-Core baseline.

## 18. Approval Boundary

Approval of this local RC1 authoring result does not itself:

- Publish or ratify PAD-001 as version 1.0.0.
- Register the Agent Zero GitHub account.
- Create, approve, merge, or release a GitHub pull request.
- Amend or release SDD-Core v3.0.0.
- Adopt SDD-Core in a repository.
- Grant Gate 1 or Gate 2.
- Authorize implementation, migration, database operation, deployment, or cross-project write.

Those actions require their own authenticated directives and repository-local lifecycle evidence.

## Appendix A. Evidence Manifest

Every evidence entry identifies a location, immutable version or retrieval identity, path, and digest. Git commits and blob identifiers are content-addressed identities; local and retrieved documents use SHA-256.

| Evidence | Repository or location | Immutable version | Path or URL | Digest |
|---|---|---|---|---|
| SDD-Core methodology and Spec Kit lineage | `hanax-ai/sdd-core` | Commit `30548482d85987a1059ecb5bda593f445bc392ad` | `README.md` | SHA-256 `E9E12FA6316F0C3DBC84054FABAE846B1A634D057E8E5E4817AD8BA804158448` |
| Current SDD-Core constitution requiring the v3 pivot | `hanax-ai/sdd-core` | Commit `30548482d85987a1059ecb5bda593f445bc392ad` | `.specify/memory/constitution.md` | SHA-256 `AC0C4A7BD4DF4637558DE731F00FF824EECD22D2EAACDB61D08D07D6C16C4DA6` |
| GitHub Spec Kit specification-driven model | `github/spec-kit` | Commit `4d3a4281bc63bd2af9f2515bb1036fc38da1294e` | `spec-driven.md` | Git blob `28259ae28f95d7dc0ec79977108f8a574731d98d`; SHA-256 `1517EBA9868E7066541FFA484009D5EB9C7D8D04BF740DBFD86E5E88C396F0C6` |
| CENTCOM repository baseline | `hanax-ai/sdd-core-centcom-dashboard` | Commit `49f05bb266c18fb5e7bddf69005eb8f0def1af15` | Repository tree | Git commit `49f05bb266c18fb5e7bddf69005eb8f0def1af15` |
| Agent Workflow repository baseline | `hanax-ai/sdd-core-agent-workflow` | Commit `dd46eb827aeae5051133f946479ae9af7696be6d` | Repository tree | Git commit `dd46eb827aeae5051133f946479ae9af7696be6d` |
| Original architecture decision | Local revision archive | Content-pinned snapshot, 2026-07-24 | `C:\Users\JarvisRichardson\Desktop\SDD\Chatgpt\revisons\program-architecture-decision-three-independent-projects-2026-07-24.md` | SHA-256 `0D39687BFB46851F879A6B2DD303E0B40899326EAFD06EB6D78C4FA008AC5C41` |
| Consolidated review | Local revision archive | Content-pinned snapshot, 2026-07-24 | `C:\Users\JarvisRichardson\Desktop\SDD\Chatgpt\revisons\pad-001-consolidated-review-feedback-2026-07-24.md` | SHA-256 `963CBF1C3F355BBC969D70DFC507E4121CA6EA5463B00A99BD55A9A9782C0D22` |
| Prior Codex decision candidate | Local revision archive | Content-pinned snapshot, 2026-07-24 | `C:\Users\JarvisRichardson\Desktop\SDD\Chatgpt\revisons\program-architecture-decision-three-independent-projects-final-codex-2026-07-24.md` | SHA-256 `35EEA524EC58394D33CD2236656787465B2A92A6E081814B6E870F5E27636B85` |
| Claude CENTCOM consolidated feedback | Local feedback archive | Content-pinned snapshot, 2026-07-24 | `C:\Users\JarvisRichardson\Desktop\SDD\Chatgpt\Feedback\claude-centcom-feedback-pad-001-consolidated-review-2026-07-24.md` | SHA-256 `B48D1790AAC4ACBE93E585DB9269225A1C5D44433A916CE5CB5312A15E3F5906` |
| SDD-Core agent consolidated response | Local feedback archive | Content-pinned snapshot, 2026-07-24 | `C:\Users\JarvisRichardson\Desktop\SDD\Chatgpt\Feedback\pad-001-consolidated-review-response-sdd-core-agent-2026-07-24.md` | SHA-256 `440931ACCB2EAB78C4F12E293ECA8906655C2EDB788EC72DBF428A1319504F10` |
| Claude Workflow Fable consolidation feedback | Local feedback archive | Content-pinned snapshot, 2026-07-24 | `C:\Users\JarvisRichardson\Desktop\SDD\Chatgpt\Feedback\pad-001-consolidation-feedback-claude-workflow-fable-1-2026-07-24.md` | SHA-256 `E2B76B05D78C7B36E48E7289749407B9CE3D959964193BA7302A742DF41D8D0A` |
| SQLite WAL guidance and WAL-reset defect notice | SQLite official documentation | Retrieved 2026-07-24 and content-pinned | `https://www.sqlite.org/wal.html` | SHA-256 `29315AAA998C5E2ACF29E3AC161E9E8BF786D0C82A85AC83EB4F4091234ACB7B` |
| SQLite 3.51.3 release | SQLite official documentation | Release 3.51.3; retrieved 2026-07-24 | `https://www.sqlite.org/releaselog/3_51_3.html` | SHA-256 `796996305C91C07D490F797D63B22A6E6E28D4D571A28E8CCAEBEF685E1BEAB8` |

## Appendix B. Disposition of the Revisions-Required Verdict

| Required correction | RC1 disposition |
|---|---|
| Restore mandatory SDD-Core | Sections 3 and 5 |
| Restore canonical lifecycle | Section 4 |
| Restore Articles I, II, and IV pivot | Section 12 |
| Re-review G-05 under CENTCOM | Section 12 |
| Correct accepted-versus-ratified status | Metadata and Section 17 |
| Add Spec Kit lineage and specifications as source of truth | Section 4 |
| Move volatile execution content to roadmap | PAD limited to durable decisions; synchronized roadmap is a separate RC1 document |
| Decide canonical PAD repository | Section 6 |
| Decide durable acceptance mechanism | Section 7 |
| Replace bare evidence filenames | Appendix A |
| Reserve 1.0.0 for ratification | Metadata and Section 17 |
| Correct SQLite WAL safety floor | Section 9 |
