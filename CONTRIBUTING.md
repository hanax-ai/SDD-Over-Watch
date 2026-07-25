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
6. Capture Codex and CodeRabbit review evidence and record the disposition of
   accepted findings.
7. Pass the `validate` status check.
8. Resolve all review conversations before merge.

No separate approving review is required. Agent Zero's registered GitHub
account must bind an explicit acceptance directive to the exact pull-request
head as part of the authenticated acceptance merge. That coupled record is the
durable repository-acceptance act; a merge event alone is not. Reviews, checks,
and merge state remain evidence and cannot grant Gate 1, Gate 2,
implementation, release, or deployment authority.

## Automated review findings

CodeRabbit findings are advisory review evidence. They do not create human
authority, approve scope, or authorize implementation.

- Keep line-specific findings in their pull-request review threads.
- Verify each finding against the current commit before changing an artifact.
- Fix a valid finding in the current pull request when scope and authority
  permit.
- Do not create issues for invalid, duplicate, outdated, or already resolved
  findings.
- When a verified finding cannot be fixed in the current pull request, create
  one deduplicated issue with the `CodeRabbit carryover finding` form. Include
  the originating pull request and thread, CodeRabbit run ID, severity, owner,
  reason for deferral, required authority, closure criteria, and evidence.
- Keep the review thread open until the correction is verified or the
  carryover issue is accepted and linked.
- Do not invoke CodeRabbit Autofix, direct commits, generated tests, or a
  stacked fix pull request without an authenticated, scope-specific Agent Zero
  directive.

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
