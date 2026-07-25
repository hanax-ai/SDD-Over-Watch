# SDD-Over-Watch

SDD-Over-Watch is an independent, public, read-only portfolio dashboard. This
repository is authoritative for the Over-Watch application's specifications,
source, tests, generated read-model definitions, releases, and operational
runbooks. Portfolio decisions, roadmaps, RAID records, and project state shown
by the dashboard remain provenance-backed projections of their owning sources.

## Foundational artifacts

| Artifact | Purpose | SHA-256 |
|---|---|---|
| [PAD-001 RC1](program-architecture-decision-three-independent-projects-1.0.0-rc.1-codex.md) | Three-project architecture and durable governance decisions | `062421D280F84B6298695764937927B16CC8959D1DBEFB31F49A305719088AE2` |
| [Program roadmap](three-project-program-roadmap-1.0.0-rc.1-codex.md) | Execution lanes, dependencies, goals, and definitions of done | `2F2D3970B4B342559A6D711E5965B5F1DE52E91F1C556519BF0621A77A965692` |
| [PAD-001 RC1 RAID log](PAD-001-RC1-RAID-Log-2026-07-24.xlsx) | Risks, assumptions, issues, dependencies, decisions, and review traceability | `F493CA1F766C1B54E691E1FEEC2C78006EC2909EB369A3989B625FCCC6A1F6C8` |

The machine-verifiable copies of these hashes are maintained in
[`FOUNDATIONAL_ARTIFACTS.sha256`](FOUNDATIONAL_ARTIFACTS.sha256).

## Governance status

PAD-001 remains a `1.0.0-rc.1` release candidate. Publishing these files does
not itself ratify PAD-001, grant Gate 1 or Gate 2, or authorize implementation,
migration, merge, release, or deployment.

Agent Workflow remains the canonical PAD repository. The foundational PAD,
roadmap, and RAID files in this repository are versioned source inputs and
review evidence; they do not make Over-Watch a competing program authority.

SDD-Over-Watch is admitted as a deliberately seeded SDD-Core project. Compatible
methodology adoption is pending the SDD-Core v3.0.0 constitutional pivot; the
repository does not claim an effective v2.1.0 adoption or implementation
authority while that dependency remains open.

Repository-local governance:

- [Project classification](docs/governance/project-classification.md)
- [Authority order](docs/governance/authority-order.md)
- [SDD-Core adoption record](docs/governance/sdd-core-adoption.md)
- [Agent roster](docs/governance/agent-roster.md)
- [Git-authoritative read-model decision](docs/decisions/ADR-OW-001-git-authoritative-read-only-snapshot.md)
- [No-operational-database v1 decision](docs/decisions/ADR-OW-002-no-operational-database-v1.md)
- [GOAL-OW-DASHBOARD-001 specification](docs/sdd/GOAL-OW-DASHBOARD-001/spec.md)

## Contribution workflow

- Protect `main`; changes enter through pull requests.
- Use `feature/`, `docs/`, or `fix/` branch prefixes.
- Require successful `validate`, resolved review conversations, and recorded
  Codex and CodeRabbit review disposition; no separate approving review is
  required.
- Require the registered Agent Zero account to bind explicit acceptance to the
  exact pull-request head when performing the acceptance merge.
- Use GitHub Issues for work items, decisions, risks, and dependencies.
- Use the linked GitHub Project for roadmap sequencing and progress.
- Update `FOUNDATIONAL_ARTIFACTS.sha256` in the same pull request whenever a
  foundational artifact changes.

See [CONTRIBUTING.md](CONTRIBUTING.md) for the complete workflow.

## Access model

| Access group | Repository role | Intended responsibility |
|---|---|---|
| `@hanax-ai` | Owner | Repository settings, releases, triage, and merge stewardship |
| Maintainers | Maintain | Day-to-day stewardship and approved merges |
| Contributors | Write | Feature branches and proposed document changes |
| Reviewers | Triage | Independent reviews, issue triage, and pull-request feedback |

Because this repository is in the `hanax-ai` user namespace, role-based access
is assigned directly to named collaborators rather than GitHub organization
teams.
