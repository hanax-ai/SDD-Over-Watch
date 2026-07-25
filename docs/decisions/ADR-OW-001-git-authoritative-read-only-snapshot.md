# ADR-OW-001: Git-Authoritative Sources and Generated Read-Only Snapshot

**Date:** 2026-07-24
**Author:** Codex
**Decision authority:** Agent Zero
**Status:** Accepted direction; durable repository acceptance pending protected pull-request approval
**Implementation authority:** None

## Context

SDD-Over-Watch must present portfolio information without becoming a competing authority or gaining write access to another project's records. Its displayed information must be reproducible, source-backed, and usable without browser-held privileged credentials.

## Decision

Governed Git artifacts remain authoritative. Over-Watch may transform explicitly supported, immutable source versions into a deterministic, versioned JSON snapshot used only as a read model.

Each imported artifact and generated snapshot records:

- Source repository.
- Immutable commit.
- Source path.
- Artifact version where applicable.
- SHA-256 digest.
- Parser and schema version.
- Import time in UTC.
- Reconciliation result, warnings, and rejected-record count.

The dashboard is read-only. It does not update source files, close RAID items, approve decisions, grant gates, or perform bidirectional synchronization.

## Failure behavior

- Invalid schemas, missing required sources, and digest mismatches fail closed.
- A failed refresh must not replace the last validated snapshot.
- Stale, partial, invalid, source-unavailable, and demonstration states are visibly distinct.
- Malformed records are reported; they are never silently dropped.

## Consequences

This design preserves authority and makes releases reproducible and rollback-friendly. It trades real-time mutation and high-frequency updates for a simpler, lower-privilege v1 boundary.

## Rejected alternatives

- Direct browser access to GitHub with a privileged token: rejected because credentials would cross into the public client boundary.
- Direct writes to source repositories: rejected because Over-Watch is a projection, not a workflow authority.
- Shared access to CENTCOM or Agent Workflow databases: rejected because it violates project ownership and source-of-truth boundaries.
