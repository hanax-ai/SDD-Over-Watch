# SDD-Over-Watch Agent Instructions

## Required reading order

Before changing this repository, read:

1. `docs/governance/authority-order.md`
2. `docs/governance/project-classification.md`
3. `docs/governance/sdd-core-adoption.md`
4. The applicable accepted architecture decision under `docs/decisions/`
5. The active feature `spec.md`; read its approved `plan.md` and `tasks.md`
   only when those artifacts exist and the applicable gate authorizes them
6. Any more-specific `AGENTS.md` governing the files being changed

## Authority boundary

- Agent Zero is the human directing authority.
- Codex coordinates, reviews, validates evidence, and guards repository gates.
- Claude Code — SDD-Over-Watch, using the Fable 5 model, is the registered implementation executor.
- No agent, pull request, review, check, issue, workflow, merge, or dashboard state can create human authority.
- Planning requires an explicit Gate 1 record bound to the reviewed specification.
- Implementation requires an explicit Gate 2 record bound to the approved plan, tasks, repository, base commit, paths, and exclusions.
- Until Gate 2 exists, agents may inspect, review, and author governance or lifecycle artifacts within their authorized stage, but must not change application behavior.

## Repository boundary

SDD-Over-Watch owns its application specifications, source, tests, releases, runbooks, and generated read-model definitions. It does not own the canonical portfolio PAD, another project's roadmap or RAID records, or another project's datastore.

Dashboard ingestion and presentation are read-only. Agents must not add cross-project database access, direct writes to governed source artifacts, bidirectional synchronization, or approval actions without a separately approved specification.

## Change discipline

- Work through protected branches and pull requests.
- Do not rewrite published history.
- Preserve the accepted Lovable R2 import commit as immutable provenance.
- Keep changes surgical and attributable to the approved lifecycle task.
- Record exact validation commands, outcomes, limitations, and commit identifiers.
- Stop on missing authority, an unresolved source-of-truth conflict, a digest mismatch, or a required source that cannot be retrieved.
