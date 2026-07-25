# SDD-Over-Watch Authority Order

**Record ID:** OW-GOV-002
**Date:** 2026-07-24
**Author:** Codex
**Decision authority:** Agent Zero
**Status:** Candidate repository-local authority order pending protected pull-request approval

## Precedence

When instructions conflict, apply the first valid source in this order:

1. An authenticated, scope-specific Agent Zero directive.
2. The effective repository-local SDD-Core adoption record and installed constitution.
3. Accepted SDD-Over-Watch architecture and governance decisions.
4. An approved active feature specification and its Gate 1 record.
5. The approved feature plan and tasks plus their Gate 2 record.
6. Repository agent instructions, contribution rules, and runbooks.
7. Application source, tests, generated snapshots, GitHub Issues, Projects, checks, and other execution evidence.

A lower-ranked source cannot weaken or reinterpret a higher-ranked source. Ambiguous, stale, conflicting, or unverified authority requires a stop and escalation.

## Human authority

Agent Zero retains authority for:

- Project admission and removal.
- Constitutional or methodology exceptions.
- Gate 1 and Gate 2.
- Material architecture decisions.
- Merge, release, and deployment unless an authenticated directive delegates a narrower action.

Agents, CI, reviews, issue states, project-board states, merges, releases, and dashboard states may record or enforce evidence. They cannot mint, expand, or substitute for human authority.

## Gate definitions

### Gate 1 — planning authorization

Gate 1 must identify:

- The reviewed `spec.md` repository, commit, path, version, and SHA-256 digest.
- The approved planning scope and exclusions.
- The issuing Agent Zero identity and decision date.
- Any conditions that must remain satisfied while `plan.md` and `tasks.md` are authored.

Gate 1 authorizes planning only. It does not authorize application changes.

### Gate 2 — implementation authorization

Gate 2 must identify:

- The approved `spec.md`, `plan.md`, and `tasks.md` repository, commit, paths, versions, and SHA-256 digests.
- The exact implementation repository and base commit.
- The authorized task IDs, paths, exclusions, validation, and stop conditions.
- The assigned executor and required independent reviewer.
- The issuing Agent Zero identity and decision date.

No implementation starts without Gate 2. A change to frozen scope, task content, base commit, or an authority-bearing digest requires review and renewed authorization.

## Cross-project authority

- SDD-Core is authoritative for the methodology release adopted by this project.
- Agent Workflow is authoritative for canonical portfolio PAD records.
- Each source project remains authoritative for its own roadmap, RAID, decisions, implementation, release, and operational state.
- Over-Watch may ingest immutable references or approved exports. It may not write back, silently reinterpret, or treat a projected GitHub state as human approval.

## Repository evidence

Protected branches, pull requests, reviews, checks, commits, releases, and digests provide durable evidence only when they are bound to the proper authority. Evidence without authority is not approval; authority without exact scope and immutable evidence is not execution-ready.

For repository acceptance, no separate approving review is required. The
registered Agent Zero account must bind an explicit acceptance directive to the
exact pull-request head as part of the authenticated acceptance merge. That
coupled record is durable repository acceptance. A merge event without that
authenticated, scope-specific acceptance remains evidence only.
