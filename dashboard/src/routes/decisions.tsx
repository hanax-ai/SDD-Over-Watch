import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";

import {
  DECISIONS,
  RAID_ITEMS,
  EVIDENCE_LINKS,
  type Decision,
} from "@/lib/overwatch-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DecisionStatusBadge } from "@/components/status-badge";
import { ProvenanceBar, ProvenanceLine } from "@/components/provenance";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

export const Route = createFileRoute("/decisions")({
  head: () => ({
    meta: [
      { title: "Decisions — SDD-Over-Watch" },
      {
        name: "description",
        content:
          "Decision register for hanax-ai/SDD-Over-Watch: proposed, under review, accepted, rejected, and superseded.",
      },
      { property: "og:title", content: "Decisions — SDD-Over-Watch" },
      {
        property: "og:description",
        content: "Decision register with source records and linked RAID items.",
      },
    ],
  }),
  component: DecisionsPage,
});

function DecisionsPage() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = DECISIONS.find((d) => d.id === selectedId) ?? null;
  const selectedRaid = selected
    ? RAID_ITEMS.filter((r) => selected.linked_raid_ids.includes(r.id))
    : [];
  const selectedEvidence = selected
    ? EVIDENCE_LINKS.filter((e) => e.decision_id === selected.id)
    : [];

  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-[1400px]">
      <div className="space-y-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Decisions</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Governance decisions and their status. Each record is pinned to an immutable source
            path and commit.
          </p>
        </div>
        <ProvenanceBar />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            Register
            <span className="ml-2 text-xs font-normal text-muted-foreground">
              {DECISIONS.length} decisions
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {DECISIONS.map((d) => (
              <li key={d.id}>
                <button
                  type="button"
                  onClick={() => setSelectedId(d.id)}
                  className="w-full text-left rounded-md border p-3 hover:bg-muted/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-mono text-xs text-muted-foreground shrink-0">
                        {d.identifier}
                      </span>
                      <span className="font-medium truncate">{d.title}</span>
                    </div>
                    <DecisionStatusBadge status={d.status} />
                  </div>
                  <div className="mt-2 grid grid-cols-1 sm:grid-cols-3 gap-x-4 gap-y-1 text-xs text-muted-foreground">
                    <div className="truncate">
                      <span className="font-medium">Decided by:</span> {d.decision_maker}
                    </div>
                    <div className="truncate tabular-nums">
                      <span className="font-medium">Decided on:</span>{" "}
                      {d.decided_on ?? "—"}
                    </div>
                    <div className="truncate">
                      <span className="font-medium">Linked RAID:</span>{" "}
                      {d.linked_raid_ids.length}
                    </div>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                    {d.outcome}
                  </p>
                </button>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Sheet open={!!selected} onOpenChange={(o) => !o && setSelectedId(null)}>
        <SheetContent className="w-full sm:max-w-xl overflow-y-auto">
          {selected && (
            <DecisionDetail
              d={selected}
              linkedRaid={selectedRaid}
              evidence={selectedEvidence}
            />
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}

function DecisionDetail({
  d,
  linkedRaid,
  evidence,
}: {
  d: Decision;
  linkedRaid: (typeof RAID_ITEMS)[number][];
  evidence: (typeof EVIDENCE_LINKS)[number][];
}) {
  return (
    <>
      <SheetHeader>
        <SheetTitle className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs text-muted-foreground">{d.identifier}</span>
          <span className="min-w-0">{d.title}</span>
        </SheetTitle>
        <SheetDescription>
          {d.decision_maker} · {d.decided_on ?? "pending"}
        </SheetDescription>
      </SheetHeader>
      <div className="mt-6 space-y-4 px-4">
        <DecisionStatusBadge status={d.status} />
        <div>
          <div className="text-xs font-medium text-muted-foreground mb-1">Context</div>
          <p className="text-sm whitespace-pre-wrap">{d.context}</p>
        </div>
        <div>
          <div className="text-xs font-medium text-muted-foreground mb-1">Outcome</div>
          <p className="text-sm whitespace-pre-wrap">{d.outcome}</p>
        </div>
        <div>
          <div className="text-xs font-medium text-muted-foreground mb-1">Source</div>
          <ProvenanceLine sourcePath={d.source_path} />
        </div>
        <div>
          <div className="text-xs font-medium text-muted-foreground mb-2">Linked RAID</div>
          {linkedRaid.length === 0 ? (
            <div className="text-sm italic text-muted-foreground">None linked.</div>
          ) : (
            <ul className="space-y-1">
              {linkedRaid.map((r) => (
                <li key={r.id} className="text-sm flex flex-wrap items-center gap-2">
                  <Badge variant="outline" className="uppercase">
                    {r.type}
                  </Badge>
                  <span className="font-mono text-xs text-muted-foreground">
                    {r.identifier}
                  </span>
                  <span className="min-w-0 truncate">{r.title}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div>
          <div className="text-xs font-medium text-muted-foreground mb-2">Evidence</div>
          {evidence.length === 0 ? (
            <div className="text-sm italic text-muted-foreground">No evidence linked.</div>
          ) : (
            <ul className="space-y-1">
              {evidence.map((e) => (
                <li key={e.id} className="text-sm">
                  {e.url ? (
                    <a
                      href={e.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-primary hover:underline"
                    >
                      {e.label}
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ) : (
                    e.label
                  )}
                  <span className="ml-2 font-mono text-xs text-muted-foreground">
                    {e.source_path}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </>
  );
}
