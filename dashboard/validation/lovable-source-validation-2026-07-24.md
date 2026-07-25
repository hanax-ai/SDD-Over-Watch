# SDD-Over-Watch — Lovable Source Validation (r2)

- **Validation date (UTC):** 2026-07-25
- **Corrected ZIP filename:** `sdd-over-watch-lovable-source-2026-07-24-r2.zip`
- **Corrected ZIP SHA-256:** _computed at packaging time; recorded in the handoff message alongside the download link_
- **Previous ZIP:** `sdd-over-watch-lovable-source-2026-07-24.zip` (SHA-256 `4b4e4d8f086f77f258d6aa8805a24d872171c275559fbb268835811ecb28e8a0`) — superseded
- **Lovable project ID:** f877bd23-cf72-42e6-a916-e29a29a57b40
- **Repository baseline (fixture-only, non-authoritative):** `hanax-ai/SDD-Over-Watch`

## Verdict

**Pass** — all executed checks succeeded, including the two new hard-reload hydration regressions.

## Packaging corrections (r2)

- Removed all Git and workspace metadata. **No `.git`, `.workspace`, or `.tanstack` entry exists at any depth of the corrected ZIP.**
- Removed generated build output (`dist/`, `.output/`, `.wrangler/`, `tsconfig.tsbuildinfo`).
- Removed `node_modules/`, `coverage/`, `playwright-report/`, and `test-results/`.
- **No credential-bearing URL or secret pattern is present.** The previous ZIP's `.workspace/.git/config` (which contained a Lovable private-storage remote URL) is not shipped.
- `.env` is excluded; `.env.example` is included with variable names only (no values).
- `.env.example` now lists `SUPABASE_SERVICE_ROLE_KEY` alongside the six previously documented Supabase names, with an explicit comment that it is server-only and must never be exposed to client code.

## Credential status

The Lovable private-storage remote URL previously embedded in
`.workspace/.git/config` was internal-only Lovable sandbox routing, not an
end-user secret. It is no longer shipped in any Lovable export because
`.workspace/` and all `.git` metadata are excluded by the corrected packaging
procedure. Lovable does not expose an operator-driven rotation control for
that internal token; if the operator considers the previously-shipped URL to
still require rotation, that request must be escalated through Lovable
support — the agent cannot rotate it from inside the sandbox.

## Hydration remediation

Two SSR/CSR mismatches were corrected without changing layout, fixtures,
navigation, visual design, or read-only scope:

1. **Roadmap Gantt persisted state** (`src/routes/roadmap.tsx`).
   Previously `useState` initializers called `readPersistedState()`, which
   reads `sessionStorage` synchronously. On hard reload the server rendered
   defaults while the client rendered persisted expanded state, causing a
   hydration mismatch. Fix: `useState` now initializes to SSR-stable defaults
   (`phaseFilter="all"`, `statusFilter="all"`, `q=""`, `expandedPhases`
   defaulted to all phase ids, `expanded=∅`). A post-mount `useEffect` reads
   `sessionStorage` and applies any persisted state, then sets a `hydrated`
   flag. The persistence-write effect is gated on `hydrated` so it cannot
   overwrite persisted state with the initial defaults.
2. **RAID focus-derived tab** (`src/routes/raid.tsx`).
   `useState<RaidItem["type"]>(focusItem?.type ?? "risk")` derived the
   initial tab from the `focus` search parameter, which produced a different
   tab on hard-reload SSR vs the first client render for non-risk targets.
   Fix: `activeTab` now initializes to the stable `"risk"` default; the
   existing focus-handling `useEffect` still switches the tab after
   hydration and continues to drive scrolling, highlighting, URL cleanup,
   and the `aria-live` announcement.

`suppressHydrationWarning` was **not** used anywhere.

Post-hydration behaviour (expansion state persistence across navigation,
smooth scroll, `aria-current` highlight, `aria-live` announcements,
missing-focus banner, URL cleanup, and race handling via `focusTokenRef`)
is unchanged.

## Runtime

- OS: Linux sandbox (kernel 4.4.0 x86_64)
- Bun 1.3.3, Node 22.22.0
- Package manager: bun (lockfile: `bun.lock`, unchanged)
- Playwright 1.56.0 (bundled Chromium; `PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1`)
- Type checker: `tsgo --noEmit` (no `typecheck` npm script defined; downstream operators may substitute `bunx tsc --noEmit`)

## Commands & results

| Command | Exit | Result |
| --- | --- | --- |
| `tsgo --noEmit` | 0 | Pass — no type errors |
| `bun run test` (Vitest) | 0 | 2 files, 6 tests passed, 0 failed |
| `bun run test:e2e` (Playwright) | 0 | 8 tests passed, 0 failed — includes 2 hydration + 2 functional focus + 4 visual |
| `bun run build` (vite build + nitro) | 0 | Production build succeeded |

### Vitest detail

- `src/components/gantt-timeline.test.tsx` — 3 tests passed
- `src/routes/raid.test.tsx` — 3 tests passed

### Playwright detail

- `tests/e2e/hydration.spec.ts` — **2 new hard-reload tests passed**
  - `roadmap with persisted expanded Gantt state hydrates without errors`
  - `/raid?focus=assumption-1 hard reload hydrates without errors`
  - Both attach `console`/`pageerror` listeners scanning for hydration
    markers (`Hydration failed`, `did not match`, `Text content does not match`,
    minified React error #418/#423/#425). **Zero hydration errors observed
    in the browser console for either scenario.**
- `tests/e2e/raid-focus.spec.ts` — 2 functional tests passed
- `tests/e2e/visual.spec.ts` — 4 visual tests passed against the checked-in
  Linux baselines. **Baselines were not regenerated.**

### Playwright server requirement

`playwright.config.ts` does not declare a `webServer` block. Running
`bun run test:e2e` therefore assumes an application server is already
listening on `http://localhost:8080`. In the Lovable sandbox the Vite dev
server is supervised on port 8080 for the lifetime of the project, so no
separate start step is required inside Lovable; external operators must
start `bun run dev` (or `bun run preview` against a prior `bun run build`)
before invoking the E2E suite.

## Environment variables (complete inventory)

Names only. See `.env.example` for descriptions.

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`
- `VITE_SUPABASE_PROJECT_ID`
- `SUPABASE_URL`
- `SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_PROJECT_ID`
- `SUPABASE_SERVICE_ROLE_KEY` — server-only (referenced by
  `src/integrations/supabase/client.server.ts`); MUST NEVER be exposed to
  client code. The fixture-only UI does not read it at runtime. Removal of
  the admin client is a separate decision and out of scope for this
  packaging correction.

The read-only fixture MVP does not read any of the above at runtime.

## Visual-regression scope

- Supplied baselines under `tests/e2e/visual.spec.ts-snapshots/` are
  **Linux-specific** (`*-chromium-linux.png`) and were produced inside the
  Lovable sandbox.
- Baselines were not regenerated in this validation run
  (`--update-snapshots` was not passed).
- **No Windows or macOS visual-regression certification is claimed.**
  Operators running the E2E suite on other platforms should expect
  platform-specific font/anti-aliasing drift and should regenerate
  baselines locally if needed.

## Corrected archive inspection checklist

- [x] No absolute or parent-traversal paths
- [x] No `.git` entry at any depth
- [x] No `.workspace` entry
- [x] No `.tanstack` entry
- [x] No generated build output (`dist/`, `.output/`, `.wrangler/`, `tsconfig.tsbuildinfo`)
- [x] No `.env` containing values
- [x] `.env.example` present, names-only, `SUPABASE_SERVICE_ROLE_KEY` included
- [x] Validation record present (this file)
- [x] All expected tests present (`src/**/*.test.tsx`, `tests/e2e/*.spec.ts`)
- [x] All Linux visual baselines present
- [x] Secret-scan pass (`sb_secret_`, `sk_live`, `AKIA`, `BEGIN PRIVATE KEY`, `xoxb-`, `ghp_`, `ghs_`, credential-bearing URLs — none found)

## Behavior & baseline integrity

- Application behaviour was changed **only** to remove the two hydration
  defects. Approved layout, navigation, fixtures, visual design, and
  read-only scope are unchanged.
- No visual baselines were regenerated.
- No existing tests were weakened, skipped, or removed. Two new E2E tests
  were added to enforce the hydration requirement.
