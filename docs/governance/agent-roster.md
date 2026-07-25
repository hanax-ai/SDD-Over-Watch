# SDD-Over-Watch Agent Roster

**Record ID:** OW-GOV-004
**Date:** 2026-07-24
**Author:** Codex
**Decision authority:** Agent Zero
**Status:** Active roster for planning coordination; implementation remains gated

| Identity | Type | Assigned role | Current authorization |
|---|---|---|---|
| Agent Zero | Human directing authority | Architecture, gates, merge, release, and deployment decisions | May issue authenticated, scope-specific directives |
| Codex | Coordinating agent | Master and Commander; integration lead, reviewer, evidence validator, and repository-gate custodian | May coordinate, inspect, author authorized governance and lifecycle artifacts, and review; may not self-approve |
| Claude Code — SDD-Over-Watch | Implementation agent using Fable 5 | Dedicated task-by-task executor | Read-only orientation complete; no implementation until Gate 2 |

Lovable is not an active repository agent. The accepted R2 export is a frozen design and source input governed by its recorded digest and independent validation.

Any new agent must be registered here before receiving a governed assignment. Registration identifies the agent, project, role, scope, authority limits, and effective date; it does not grant human approval power.

## Public identity display allowlist

Agent Zero is the approving authority for public identity fields. Unless a
later authenticated directive explicitly approves more, Over-Watch may display
only these fields from the active roster:

- `Identity`
- `Type`
- `Assigned role`
- `Current authorization`

Legal names, email addresses, usernames, account identifiers, contact details,
locations, credentials, and other personal or authentication data are not
allowlisted. Ingestion must redact unapproved fields, record the rejection, and
fail release validation if an unapproved field reaches the generated snapshot
or browser-delivered content.
