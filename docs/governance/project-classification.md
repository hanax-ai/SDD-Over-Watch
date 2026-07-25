# SDD-Over-Watch Project Classification

**Record ID:** OW-GOV-001
**Date:** 2026-07-24
**Author:** Codex
**Decision authority:** Agent Zero
**Status:** Accepted program direction; durable repository acceptance pending protected pull-request approval
**Repository:** `hanax-ai/SDD-Over-Watch`

## Classification

SDD-Over-Watch is admitted as an independent, deliberately seeded SDD-Core portfolio project.

It is not a subsystem of CENTCOM, Agent Workflow, or the SDD-Core methodology repository. It owns its repository, application lifecycle, release boundary, deployment decisions, and any future Over-Watch-owned operational services.

## Purpose

SDD-Over-Watch provides a public, read-only visual projection of governed software-design decisions, roadmaps, RAID records, architecture boundaries, and supporting provenance.

Its purpose is visibility and traceability. It does not execute work orders, approve decisions, mutate governed source artifacts, or become a second authority for records owned elsewhere.

## Ownership and roles

| Role | Assigned identity | Boundary |
|---|---|---|
| Human directing authority | Agent Zero | Architecture, governance exceptions, Gate 1, Gate 2, merge, release, and deployment unless narrowly delegated |
| Coordination and review | Codex | Integration coordination, independent review, evidence validation, and gate custody; no self-approval |
| Implementation executor | Claude Code — SDD-Over-Watch, Fable 5 | Executes only approved tasks after Gate 2; no authority to approve its own work |
| Design-source contributor | Lovable R2 export | Frozen prototype input only; no repository, governance, or release authority |

## Source-of-truth boundary

SDD-Over-Watch is authoritative for:

- Its project specifications, plans, tasks, and gate records.
- Its application source, tests, schemas, and generated read-model definitions.
- Its project-local architecture decisions, runbooks, releases, and validation evidence.

SDD-Over-Watch is not authoritative for:

- PAD-001 or later portfolio architecture decisions, whose canonical repository is Agent Workflow.
- SDD-Core methodology, constitution, templates, or releases.
- CENTCOM or Agent Workflow operational state.
- Project-owned roadmap, RAID, decision, or approval records outside this repository.

External records displayed by the dashboard remain provenance-bearing read-only projections. A projection never supersedes its cited source.

## Persistence boundary

No database is selected or required for Over-Watch v1. Governed Git artifacts remain authoritative. A deterministic generated JSON snapshot may serve as a replaceable, non-authoritative read model.

Any later database proposal is an Over-Watch-owned architecture change requiring its own specification, decision, and authority. It may not reuse CENTCOM PostgreSQL/Supabase or Agent Workflow SQLite as a shared operational database.

## Effective governance date

The classification becomes durable repository policy when the registered Agent
Zero account binds explicit acceptance to the exact pull-request head as part
of the authenticated acceptance merge. No separate approving review is
required, and a merge event alone is not acceptance. This repository-acceptance
act does not grant Gate 1, Gate 2, release, or deployment authority.
