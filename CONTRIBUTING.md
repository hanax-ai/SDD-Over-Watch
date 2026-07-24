# Contributing to SDD-Over-Watch

## Authority boundary

A GitHub issue, branch, check, review, merge, workflow state, or Project status
is evidence of activity. It does not create or widen human authority.

Contributors must identify the applicable Agent Zero directive, lifecycle
stage, repository scope, paths, base commit, exclusions, and stop conditions
before beginning governed work.

## Branches

Create branches from the current protected `main` branch:

- `feature/<description>` for new capabilities or substantial governance work.
- `docs/<description>` for document and roadmap updates.
- `fix/<description>` for bounded corrections.

Do not commit directly to `main`.

## Pull requests

Every pull request must:

1. Link the governing issue or decision.
2. Explain what changed and why.
3. Identify affected artifacts and authority boundaries.
4. Include validation evidence and any required digest updates.
5. Describe rollback or supersession behavior when applicable.
6. Receive at least one approving review.
7. Pass the `validate` status check.
8. Resolve all review conversations before merge.

Authors may not satisfy the required review of their own pull request.

## Artifact integrity

When a foundational artifact changes:

1. Recompute its SHA-256 digest.
2. Update `FOUNDATIONAL_ARTIFACTS.sha256`.
3. Update the digest shown in `README.md`.
4. Explain the version, authority, and reason for the change in the pull request.

Spreadsheet changes must also report the affected sheets, formulas, data
validations, cached results, and evidence that the workbook opens without
repair or formula errors.

## Issues and roadmap tracking

Use the repository issue forms for roadmap tasks and governance decisions.
Apply the appropriate project lane, milestone, priority, owner, dependencies,
acceptance criteria, and evidence requirements. Add accepted work to the
SDD-Over-Watch Roadmap Project.

