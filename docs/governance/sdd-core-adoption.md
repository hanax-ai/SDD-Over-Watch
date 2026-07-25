# SDD-Over-Watch SDD-Core Adoption Record

**Record ID:** OW-GOV-003
**Date:** 2026-07-24
**Author:** Codex
**Decision authority:** Agent Zero
**Status:** Admission accepted; compatible methodology adoption pending
**Target repository:** `hanax-ai/SDD-Over-Watch`

## Admission posture

SDD-Over-Watch is deliberately seeded under SDD-Core and must install a reviewed, version-pinned methodology baseline locally. No sibling checkout is a runtime dependency, and no future SDD-Core release flows into this repository automatically.

## Current methodology evidence

| Field | Value |
|---|---|
| Source repository | `hanax-ai/sdd-core` |
| Reviewed commit | `30548482d85987a1059ecb5bda593f445bc392ad` |
| Constitution version at reviewed commit | `2.1.0` |
| Constitution path | `.specify/memory/constitution.md` |
| SDD lifecycle | `spec.md → plan.md → tasks.md → execute → validate` |

The reviewed v2.1.0 constitution still contains universal Article I, Article II, and Article IV technology mandates. PAD-001 RC1, RAID items I-006, R-002, and D-001, and Agent Zero's accepted program direction require the consolidated SDD-Core v3.0.0 pivot before a compatible downstream adoption can be declared effective.

## Adoption decision

This repository does not claim to have adopted SDD-Core v2.1.0. It also does not invent, pre-install, or claim authority from an unreleased v3.0.0 baseline.

The effective adoption must occur after SDD-Core publishes v3.0.0 or a later compatible release. The adoption pull request must install locally:

- The canonical constitution.
- The canonical feature templates.
- The process and gate definitions.
- Required deliverable definitions.
- The adoption manifest and immutable source evidence.

The adoption manifest must record:

- Release version and immutable SDD-Core commit.
- Source paths and SHA-256 digests.
- Local installation paths and digests.
- Non-waivable requirements.
- Every project extension or explicit tailoring decision.
- Approval authority, effective date, and supersession rule.

## Transitional operating boundary

Until compatible adoption is effective:

- Governance records and `spec.md` may be drafted and independently reviewed.
- The specification may not pass Gate 1 until the compatible v3 adoption is effective.
- `plan.md` and `tasks.md` must not be authored as approved lifecycle artifacts.
- Gate 2 and substantive implementation are prohibited.
- The accepted Lovable R2 source remains an immutable candidate implementation input, not retrospective implementation authority.

Agent Zero selected the v3-first path on 2026-07-24. No transitional v2.1.0 adoption profile will be used for Over-Watch.

## Tailoring policy

Once adopted, SDD-Over-Watch may extend or explicitly tailor the installed baseline only as the adopted release permits. It may not silently omit the constitution, canonical lifecycle, gates, templates, deliverables, source grounding, reproducibility, security, or evidence requirements.

## Completion evidence

This record changes to `Effective` only when the protected adoption pull request identifies the compatible release, immutable source and local paths, exact digests, approved tailoring, and authenticated Agent Zero acceptance.
