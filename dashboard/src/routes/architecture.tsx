import { createFileRoute } from "@tanstack/react-router";
import { Check, Minus, X } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ProvenanceBar } from "@/components/provenance";

export const Route = createFileRoute("/architecture")({
  head: () => ({
    meta: [
      { title: "Architecture options — SDD-Over-Watch" },
      {
        name: "description",
        content:
          "Non-decisional architecture and datastore options for SDD-Over-Watch. No option is preselected or ranked.",
      },
      { property: "og:title", content: "Architecture options — SDD-Over-Watch" },
      {
        property: "og:description",
        content:
          "Options note covering datastore, hosting, and GitHub ingestion for SDD-Over-Watch.",
      },
    ],
  }),
  component: ArchitecturePage,
});

const dataStoreOptions = [
  {
    name: "PostgreSQL (managed)",
    strengths: ["Rich SQL, JSON, and full-text", "Mature ops story", "Straightforward RLS"],
    tradeoffs: ["Requires managed host and network egress budget"],
  },
  {
    name: "Cloudflare D1 (SQLite)",
    strengths: ["Colocated with Workers", "Zero-cold-start reads", "Simple ops"],
    tradeoffs: ["Regional read replicas still maturing", "Row/size limits per DB"],
  },
  {
    name: "Turso (libSQL)",
    strengths: ["SQLite semantics", "Multi-region replicas", "Edge-friendly"],
    tradeoffs: ["Newer platform; smaller ecosystem"],
  },
  {
    name: "In-repo JSON/YAML (git-as-DB)",
    strengths: [
      "No separate datastore",
      "Every change is a commit (audit built in)",
      "Trivial provenance",
    ],
    tradeoffs: [
      "Write concurrency limited to PR cadence",
      "Query patterns limited without an index layer",
    ],
  },
];

const hostingOptions = [
  {
    name: "Cloudflare Workers (edge SSR)",
    strengths: ["Low-latency SSR globally", "Simple deploys"],
    tradeoffs: ["Runtime is not full Node — some libraries unavailable"],
  },
  {
    name: "Node/Bun on a container platform",
    strengths: ["Full Node ecosystem", "Long-running work possible"],
    tradeoffs: ["More ops surface; regional latency without CDN"],
  },
];

const ingestionContract = [
  ["Trigger", "Manual / on-demand only for MVP; scheduled refresh deferred."],
  ["Direction", "Read-only. No writes back to GitHub."],
  ["Access", "Server-side GitHub App with least-privilege contents:read scope."],
  ["Idempotency", "Reconciliation keyed by (source_path, commit_sha). Reruns are safe."],
  ["Schema", "Every ingested record validated against a versioned schema before storage."],
  ["References", "Every record pins branch, commit SHA, path, and content digest."],
  ["Failure states", "Explicit stale, partial, and validation-failed states surfaced to UI."],
  ["Reconciliation", "Diff computed against last successful ingest; unresolved items flagged."],
  ["Sync direction", "One-way from GitHub to Over-Watch. Never bidirectional."],
];

function OptionCard({
  name,
  strengths,
  tradeoffs,
}: {
  name: string;
  strengths: string[];
  tradeoffs: string[];
}) {
  return (
    <li className="rounded-md border p-3 space-y-2">
      <div className="font-medium">{name}</div>
      <ul className="text-sm space-y-1">
        {strengths.map((s) => (
          <li key={s} className="flex gap-2">
            <Check
              className="h-4 w-4 shrink-0 text-emerald-700 mt-0.5"
              aria-hidden="true"
            />
            <span>{s}</span>
          </li>
        ))}
        {tradeoffs.map((t) => (
          <li key={t} className="flex gap-2">
            <Minus
              className="h-4 w-4 shrink-0 text-muted-foreground mt-0.5"
              aria-hidden="true"
            />
            <span className="text-muted-foreground">{t}</span>
          </li>
        ))}
      </ul>
    </li>
  );
}

function ArchitecturePage() {
  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-[1400px]">
      <div className="space-y-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Architecture options</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Non-decisional working note. Options are listed without ranking or preselection —
            final selection happens through Over-Watch's own spec → plan → tasks → execute →
            validate cycle.
          </p>
        </div>
        <ProvenanceBar />
      </div>

      <Alert>
        <AlertTitle>Scope</AlertTitle>
        <AlertDescription>
          SDD-Over-Watch is an independent application. It does not inherit datastore or hosting
          mandates from any other program. External projects may appear only as linked
          dependencies on individual records.
        </AlertDescription>
      </Alert>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            Datastore options (unranked, unselected)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {dataStoreOptions.map((o) => (
              <OptionCard key={o.name} {...o} />
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            Hosting options (unranked, unselected)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {hostingOptions.map((o) => (
              <OptionCard key={o.name} {...o} />
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            GitHub ingestion contract (prepared, not implemented)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <dl className="grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-x-6 gap-y-2 text-sm">
            {ingestionContract.map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="text-xs font-medium text-muted-foreground pt-0.5">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Explicitly deferred for MVP</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
            {[
              "Authentication and role design",
              "Assignment and reassignment",
              "Resolution and closure actions",
              "Approval or acceptance controls",
              "Evidence uploads",
              "Audit-history writes",
              "Email, webhook, or external notifications",
              "Role-enforced mutations",
              "Bidirectional GitHub sync",
              "Production datastore selection",
              "Production deployment",
            ].map((t) => (
              <li key={t} className="flex gap-2">
                <X className="h-4 w-4 shrink-0 text-rose-700 mt-0.5" aria-hidden="true" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
