# GOAL-OW-DASHBOARD-001 Evidence Manifest

**Manifest ID:** OW-EVIDENCE-001
**Date:** 2026-07-25
**Author:** Codex
**Status:** Review-candidate evidence manifest; Gate 1 not granted
**Evidence repository:** `https://github.com/hanax-ai/SDD-Over-Watch`

## Bound artifacts

| ID | Artifact | Repository | Immutable commit | Path | Version | SHA-256 |
|---|---|---|---|---|---|---|
| `OW-EV-001` | PAD-001 RC1 evidence copy | `https://github.com/hanax-ai/SDD-Over-Watch` | `4090243e3fdb49629f6208c3badbb54275705394` | `program-architecture-decision-three-independent-projects-1.0.0-rc.1-codex.md` | `1.0.0-rc.1` | `062421D280F84B6298695764937927B16CC8959D1DBEFB31F49A305719088AE2` |
| `OW-EV-002` | Three-project roadmap RC1 evidence copy | `https://github.com/hanax-ai/SDD-Over-Watch` | `4090243e3fdb49629f6208c3badbb54275705394` | `three-project-program-roadmap-1.0.0-rc.1-codex.md` | `1.0.0-rc.1` | `2F2D3970B4B342559A6D711E5965B5F1DE52E91F1C556519BF0621A77A965692` |
| `OW-EV-003` | PAD-001 RAID log evidence copy | `https://github.com/hanax-ai/SDD-Over-Watch` | `4090243e3fdb49629f6208c3badbb54275705394` | `PAD-001-RC1-RAID-Log-2026-07-24.xlsx` | `RC1` | `F493CA1F766C1B54E691E1FEEC2C78006EC2909EB369A3989B625FCCC6A1F6C8` |
| `OW-EV-004` | Project classification | `https://github.com/hanax-ai/SDD-Over-Watch` | `cf0082a12434d186ac400fa7aaffc7b86dd0df76` | `docs/governance/project-classification.md` | `N/A` | `AEEA0885DAF37316D742ADB05FED1E0995648A3C190154D032278476758F8420` |
| `OW-EV-005` | Authority order | `https://github.com/hanax-ai/SDD-Over-Watch` | `cf0082a12434d186ac400fa7aaffc7b86dd0df76` | `docs/governance/authority-order.md` | `N/A` | `7C3128833ADC90EAEDEFED4908C4778FEF6868FD64342EC5D8783E5E13B67858` |
| `OW-EV-006` | SDD-Core adoption record | `https://github.com/hanax-ai/SDD-Over-Watch` | `84e78ec2ad9f7ccee05b7598919e1b2906cfea1f` | `docs/governance/sdd-core-adoption.md` | `N/A` | `112760A9A07B43852CF5B4DDE7E9953756635F8CE3ED415470C87F4D73AC48FB` |
| `OW-EV-007` | ADR-OW-001 | `https://github.com/hanax-ai/SDD-Over-Watch` | `cf0082a12434d186ac400fa7aaffc7b86dd0df76` | `docs/decisions/ADR-OW-001-git-authoritative-read-only-snapshot.md` | `N/A` | `45424C08D6793451F9FB32F1C09FE6414CA94EF9C4EF9AC5C34085CE25B0BCDE` |
| `OW-EV-008` | ADR-OW-002 | `https://github.com/hanax-ai/SDD-Over-Watch` | `cf0082a12434d186ac400fa7aaffc7b86dd0df76` | `docs/decisions/ADR-OW-002-no-operational-database-v1.md` | `N/A` | `4E8300AF11C234090276677F88CBAEB51DB81DE6B6CCCAA6731D05C9577DAC9A` |
| `OW-EV-009` | Agent roster and public identity display allowlist | `https://github.com/hanax-ai/SDD-Over-Watch` | `901fbcdd356d7f339c16ac47c4895f4761a8c0ed` | `docs/governance/agent-roster.md` | `N/A` | `5B1DC10DCDE5A565E6DD5EC6446B7FF320DADC57F21395BBAAA843C505011841` |
| `OW-EV-010` | GOAL-OW-DASHBOARD-001 specification v0.1.0 | `https://github.com/hanax-ai/SDD-Over-Watch` | `901fbcdd356d7f339c16ac47c4895f4761a8c0ed` | `docs/sdd/GOAL-OW-DASHBOARD-001/spec.md` | `0.1.0` | `01AC78B0EE2A9463D62203C7D02A5F8506C6F9FBAFF0FE8A41CDA4ED1BF1A0B0` |

## Authority and self-reference notes

- `OW-EV-001` through `OW-EV-003` bind the reviewed copies in this repository.
  Agent Workflow remains the canonical PAD repository; these evidence copies
  do not transfer authority.
- `OW-EV-009` and `OW-EV-010` bind the final artifact bytes committed before
  this manifest was created.
- The commit containing this manifest and the manifest's SHA-256 must be
  recorded externally by the protected pull request and any later Gate 1
  record. The manifest does not embed its own digest.
