# ADR-OW-002: No Operational Database for v1

**Date:** 2026-07-24
**Author:** Codex
**Decision authority:** Agent Zero
**Status:** Accepted direction; durable repository acceptance pending protected pull-request approval
**Implementation authority:** None

## Context

The v1 dashboard is public and read-only. Its governed inputs change through protected Git workflows, and the dashboard does not own mutable workflow, approval, or user state. The Lovable prototype contains unused Supabase scaffolding, but no approved requirement uses it.

## Decision

SDD-Over-Watch v1 will not require SQLite, Supabase, PostgreSQL, or another operational database.

The generated JSON snapshot defined by ADR-OW-001 is a replaceable read model and build or release artifact. It is not a second source of authority.

Unused Supabase clients, middleware, types, dependencies, configuration, migrations, and environment-variable names must be removed through an approved implementation task after Gate 2.

## PostgreSQL adoption triggers

An Over-Watch-owned PostgreSQL proposal may be considered when measured requirements demonstrate one or more of:

- Multiple concurrent ingestion writers.
- Update frequency beyond the build or deployment pipeline's practical capacity.
- Material historical or cross-project analytical workloads.
- Authenticated saved views, subscriptions, or notification state.
- Query latency, build time, or source-API rate limits that the generated snapshot cannot meet.

Any database proposal requires a new architecture decision, specification, plan, tasks, and Gate 2. It must define authority, schema ownership, security, operations, migration, rollback, and evidence.

## Consequences

Benefits include fewer credentials, lower operational cost, deterministic releases, simpler rollback, and no database synchronization drift.

Tradeoffs include rebuild-based freshness, limited ad hoc querying, and deferral of authenticated personalization and high-frequency operational history.

## Rejected alternatives

- Retain Supabase in case it becomes useful: rejected because unused privileged scaffolding expands supply-chain and credential surface without a requirement.
- Use CENTCOM PostgreSQL/Supabase: rejected because CENTCOM owns that datastore and Over-Watch is independent.
- Use Agent Workflow SQLite: rejected because Agent Workflow owns that datastore and direct cross-project database reads are prohibited.
