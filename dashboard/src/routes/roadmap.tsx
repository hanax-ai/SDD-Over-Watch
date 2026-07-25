import { useEffect, useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ChevronDown, ChevronRight, ExternalLink } from "lucide-react";

import {
  ROADMAP_ITEMS,
  PHASES,
  RAID_ITEMS,
  EVIDENCE_LINKS,
  isOverdue,
  type RoadmapItem,
  type Phase,
} from "@/lib/overwatch-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { StatusBadge, OverdueBadge } from "@/components/status-badge";
import { ProgressBar } from "@/components/progress-bar";
import { ProvenanceBar, ProvenanceLine } from "@/components/provenance";
import { GanttTimeline } from "@/components/gantt-timeline";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

export const Route = createFileRoute("/roadmap")({
  head: () => ({
    meta: [
      { title: "Roadmap — SDD-Over-Watch" },
      {
        name: "description",
        content:
          "Phase → Goal → Work-package roadmap for hanax-ai/SDD-Over-Watch with responsive tables and cards.",
      },
      { property: "og:title", content: "Roadmap — SDD-Over-Watch" },
      {
        property: "og:description",
        content: "Timeline and hierarchy of SDD-Over-Watch roadmap items.",
      },
    ],
  }),
  component: RoadmapPage,
});

const STATE_KEY = "sdd-overwatch:roadmap-state:v1";
type PersistedRoadmapState = {
  phaseFilter: string;
  statusFilter: string;
  q: string;
  expanded: string[];
  expandedPhases: string[];
};

function readPersistedState(): PersistedRoadmapState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(STATE_KEY);
    return raw ? (JSON.parse(raw) as PersistedRoadmapState) : null;
  } catch {
    return null;
  }
}

function RoadmapPage() {
  // Initialize with SSR-stable defaults so the server render and the first
  // client render produce identical markup. Persisted state (from
  // sessionStorage) is applied AFTER hydration in the effect below.
  const [phaseFilter, setPhaseFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [q, setQ] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set());
  const [expandedPhases, setExpandedPhases] = useState<Set<string>>(
    () => new Set(PHASES.map((p) => p.id)),
  );
  const [hydrated, setHydrated] = useState(false);

  // Post-hydration: restore any persisted view state. Runs once on mount so
  // it cannot cause a hydration mismatch (server render never sees storage).
  useEffect(() => {
    const persisted = readPersistedState();
    if (persisted) {
      setPhaseFilter(persisted.phaseFilter);
      setStatusFilter(persisted.statusFilter);
      setQ(persisted.q);
      setExpanded(new Set(persisted.expanded));
      setExpandedPhases(new Set(persisted.expandedPhases));
    }
    setHydrated(true);
  }, []);

  // Persist filter + expansion state so navigating away (e.g. to /raid via a
  // Gantt chip) and returning restores the exact same view. Gated on
  // `hydrated` so we do not overwrite persisted state with initial defaults.
  useEffect(() => {
    if (!hydrated || typeof window === "undefined") return;
    try {
      window.sessionStorage.setItem(
        STATE_KEY,
        JSON.stringify({
          phaseFilter,
          statusFilter,
          q,
          expanded: Array.from(expanded),
          expandedPhases: Array.from(expandedPhases),
        } satisfies PersistedRoadmapState),
      );
    } catch {
      // ignore quota / disabled storage
    }
  }, [hydrated, phaseFilter, statusFilter, q, expanded, expandedPhases]);

  const filteredGoals = useMemo(() => {
    return ROADMAP_ITEMS.filter((i) => i.kind === "goal")
      .filter((i) => phaseFilter === "all" || i.phase_key === phaseFilter)
      .filter((i) => statusFilter === "all" || i.status === statusFilter)
      .filter(
        (i) =>
          !q ||
          `${i.identifier} ${i.title} ${i.owner}`.toLowerCase().includes(q.toLowerCase()),
      );
  }, [phaseFilter, statusFilter, q]);

  const selected = ROADMAP_ITEMS.find((i) => i.id === selectedId) ?? null;
  const selectedRaid = selected
    ? RAID_ITEMS.filter((r) => r.roadmap_item_id === selected.id)
    : [];
  const selectedEvidence = selected
    ? EVIDENCE_LINKS.filter((e) => e.roadmap_item_id === selected.id)
    : [];

  const toggle = (id: string) => {
    const s = new Set(expanded);
    if (s.has(id)) s.delete(id);
    else s.add(id);
    setExpanded(s);
  };
  const togglePhase = (id: string) => {
    const s = new Set(expandedPhases);
    if (s.has(id)) s.delete(id);
    else s.add(id);
    setExpandedPhases(s);
  };
  const expandAll = () => {
    setExpandedPhases(new Set(PHASES.map((p) => p.id)));
    setExpanded(
      new Set(
        ROADMAP_ITEMS.filter(
          (i) => i.kind === "goal" && ROADMAP_ITEMS.some((c) => c.parent_id === i.id),
        ).map((i) => i.id),
      ),
    );
  };
  const collapseAll = () => {
    setExpandedPhases(new Set());
    setExpanded(new Set());
  };


  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-[1600px]">
      <div className="space-y-3">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <h1 className="text-2xl font-semibold tracking-tight">Roadmap</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Phase → Goal → Work-package hierarchy for SDD-Over-Watch.
            </p>
          </div>
        </div>
        <ProvenanceBar />
      </div>

      {/* Filters — stack on mobile */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:max-w-3xl">
        <Input
          placeholder="Search identifier, title, owner…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          aria-label="Search roadmap items"
        />
        <Select value={phaseFilter} onValueChange={setPhaseFilter}>
          <SelectTrigger aria-label="Filter by phase">
            <SelectValue placeholder="Phase" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All phases</SelectItem>
            {PHASES.map((p) => (
              <SelectItem key={p.id} value={p.key}>
                {p.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger aria-label="Filter by status">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            <SelectItem value="on_track">On track</SelectItem>
            <SelectItem value="at_risk">At risk</SelectItem>
            <SelectItem value="blocked">Blocked</SelectItem>
            <SelectItem value="awaiting_decision">Awaiting decision</SelectItem>
            <SelectItem value="complete">Complete</SelectItem>
            <SelectItem value="not_started">Not started</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Phase timeline */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Phase timeline</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {PHASES.map((ph) => (
              <PhaseCard key={ph.id} phase={ph} />
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Gantt timeline — inserted between Phase timeline and Goals & work packages.
          Uses the same filters and expanded state as the goals table. */}
      <Card data-testid="gantt-card">
        <CardHeader>
          <CardTitle className="text-base">
            Gantt timeline
            <span className="ml-2 text-xs font-normal text-muted-foreground">
              phases + filtered goals (expand a goal to see its work packages)
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <GanttTimeline
            phases={PHASES}
            goals={filteredGoals}
            expanded={expanded}
            expandedPhases={expandedPhases}
            onSelect={setSelectedId}
            onToggleGoal={toggle}
            onTogglePhase={togglePhase}
            onExpandAll={expandAll}
            onCollapseAll={collapseAll}
          />
        </CardContent>
      </Card>



      {/* Goals & work packages: desktop table, mobile cards */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            Goals &amp; work packages
            <span className="ml-2 text-xs font-normal text-muted-foreground">
              {filteredGoals.length} goal{filteredGoals.length === 1 ? "" : "s"}
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {filteredGoals.length === 0 ? (
            <div className="text-sm italic text-muted-foreground py-8 text-center">
              No matching goals.
            </div>
          ) : (
            <>
              {/* Mobile / small: card list */}
              <ul className="space-y-3 md:hidden">
                {filteredGoals.map((goal) => (
                  <MobileGoalCard
                    key={goal.id}
                    goal={goal}
                    expanded={expanded.has(goal.id)}
                    onToggle={() => toggle(goal.id)}
                    onSelect={setSelectedId}
                  />
                ))}
              </ul>

              {/* Desktop: table */}
              <div className="hidden md:block border rounded-md divide-y">
                <div className="grid grid-cols-[24px_120px_minmax(0,1fr)_120px_140px_100px_140px] gap-2 px-3 py-2 text-xs font-medium text-muted-foreground bg-muted/50">
                  <span aria-hidden="true" />
                  <span>ID</span>
                  <span>Title</span>
                  <span>Owner</span>
                  <span>Status</span>
                  <span>Planned</span>
                  <span>Progress</span>
                </div>
                {filteredGoals.map((goal) => {
                  const children = ROADMAP_ITEMS.filter((c) => c.parent_id === goal.id);
                  const isOpen = expanded.has(goal.id);
                  return (
                    <div key={goal.id}>
                      <div className="grid grid-cols-[24px_120px_minmax(0,1fr)_120px_140px_100px_140px] gap-2 px-3 py-2 text-sm items-center hover:bg-muted/40">
                        <button
                          type="button"
                          onClick={() => toggle(goal.id)}
                          aria-expanded={isOpen}
                          aria-label={isOpen ? "Collapse work packages" : "Expand work packages"}
                          className="inline-flex h-6 w-6 items-center justify-center rounded hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                        >
                          {children.length > 0 ? (
                            isOpen ? (
                              <ChevronDown className="h-4 w-4" aria-hidden="true" />
                            ) : (
                              <ChevronRight className="h-4 w-4" aria-hidden="true" />
                            )
                          ) : (
                            <span className="inline-block h-4 w-4" />
                          )}
                        </button>
                        <span className="font-mono text-xs text-muted-foreground truncate">
                          {goal.identifier}
                        </span>
                        <button
                          type="button"
                          onClick={() => setSelectedId(goal.id)}
                          className="text-left font-medium truncate min-w-0 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                        >
                          {goal.title}
                        </button>
                        <span className="text-sm text-muted-foreground truncate">
                          {goal.owner}
                        </span>
                        <div className="flex items-center gap-1 flex-wrap">
                          <StatusBadge status={goal.status} />
                          {isOverdue(goal.planned_date, goal.status === "complete") && (
                            <OverdueBadge />
                          )}
                        </div>
                        <span className="text-xs tabular-nums text-muted-foreground">
                          {goal.planned_date}
                        </span>
                        <div className="flex items-center gap-2 min-w-0">
                          <ProgressBar
                            value={goal.percent_complete}
                            label={`${goal.identifier} progress`}
                          />
                          <span className="text-xs tabular-nums w-8 text-right shrink-0">
                            {goal.percent_complete}%
                          </span>
                        </div>
                      </div>
                      {isOpen &&
                        children.map((c) => (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => setSelectedId(c.id)}
                            className="grid w-full grid-cols-[24px_120px_minmax(0,1fr)_120px_140px_100px_140px] gap-2 px-3 py-2 text-sm text-left items-center bg-muted/20 hover:bg-muted/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                          >
                            <span className="pl-4" aria-hidden="true">
                              ↳
                            </span>
                            <span className="font-mono text-xs text-muted-foreground truncate">
                              {c.identifier}
                            </span>
                            <span className="truncate">{c.title}</span>
                            <span className="text-sm text-muted-foreground truncate">
                              {c.owner}
                            </span>
                            <div className="flex items-center gap-1 flex-wrap">
                              <StatusBadge status={c.status} />
                              {isOverdue(c.planned_date, c.status === "complete") && (
                                <OverdueBadge />
                              )}
                            </div>
                            <span className="text-xs tabular-nums text-muted-foreground">
                              {c.planned_date}
                            </span>
                            <div className="flex items-center gap-2 min-w-0">
                              <ProgressBar
                                value={c.percent_complete}
                                label={`${c.identifier} progress`}
                              />
                              <span className="text-xs tabular-nums w-8 text-right shrink-0">
                                {c.percent_complete}%
                              </span>
                            </div>
                          </button>
                        ))}
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </CardContent>
      </Card>

      <Sheet open={!!selected} onOpenChange={(o) => !o && setSelectedId(null)}>
        <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
          {selected && (
            <>
              <SheetHeader>
                <SheetTitle className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs text-muted-foreground">
                    {selected.identifier}
                  </span>
                  <span className="min-w-0">{selected.title}</span>
                </SheetTitle>
                <SheetDescription>
                  {selected.kind.replace("_", " ")} · {selected.phase_key}
                </SheetDescription>
              </SheetHeader>
              <div className="mt-6 space-y-4 px-4">
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge status={selected.status} />
                  {isOverdue(selected.planned_date, selected.status === "complete") && (
                    <OverdueBadge />
                  )}
                </div>
                <DetailField label="Owner" value={selected.owner ?? "—"} />
                <DetailField label="Planned" value={selected.planned_date} />
                <DetailField label="Actual" value={selected.actual_date ?? "—"} />
                <DetailField
                  label="Progress"
                  value={
                    <div className="flex items-center gap-2">
                      <ProgressBar
                        value={selected.percent_complete}
                        label={`${selected.identifier} progress`}
                        className="max-w-40"
                      />
                      <span className="tabular-nums text-sm">
                        {selected.percent_complete}%
                      </span>
                    </div>
                  }
                />
                <div>
                  <div className="text-xs font-medium text-muted-foreground mb-1">
                    Source
                  </div>
                  <ProvenanceLine sourcePath={selected.source_path} />
                </div>
                {selected.external_dependency && (
                  <div>
                    <div className="text-xs font-medium text-muted-foreground mb-1">
                      External dependency (linked reference only)
                    </div>
                    <div className="rounded border bg-muted/40 p-3 text-sm">
                      <div className="font-medium">{selected.external_dependency.label}</div>
                      <div className="text-xs font-mono text-muted-foreground mt-1">
                        {selected.external_dependency.repository}
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        {selected.external_dependency.note}
                      </p>
                    </div>
                  </div>
                )}
                <div>
                  <div className="text-xs font-medium text-muted-foreground mb-2">
                    Linked RAID
                  </div>
                  {selectedRaid.length === 0 ? (
                    <div className="text-sm italic text-muted-foreground">None linked.</div>
                  ) : (
                    <ul className="space-y-1">
                      {selectedRaid.map((r) => (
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
                  {selectedEvidence.length === 0 ? (
                    <div className="text-sm italic text-muted-foreground">
                      No evidence linked.
                    </div>
                  ) : (
                    <ul className="space-y-1">
                      {selectedEvidence.map((e) => (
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
                            {e.source_path}@{e.commit}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}

function PhaseCard({ phase }: { phase: Phase }) {
  return (
    <li className="rounded-md border p-3 space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-medium truncate">{phase.name}</span>
        <StatusBadge status={phase.status} />
      </div>
      <div className="text-xs text-muted-foreground tabular-nums">
        {phase.planned_start} → {phase.planned_end}
      </div>
      <p className="text-xs text-muted-foreground line-clamp-2">{phase.summary}</p>
    </li>
  );
}

function MobileGoalCard({
  goal,
  expanded,
  onToggle,
  onSelect,
}: {
  goal: RoadmapItem;
  expanded: boolean;
  onToggle: () => void;
  onSelect: (id: string) => void;
}) {
  const children = ROADMAP_ITEMS.filter((c) => c.parent_id === goal.id);
  const overdue = isOverdue(goal.planned_date, goal.status === "complete");
  return (
    <li className="rounded-md border">
      <div className="p-3 space-y-2">
        <div className="flex items-start justify-between gap-2">
          <span className="font-mono text-xs text-muted-foreground shrink-0">
            {goal.identifier}
          </span>
          <div className="flex flex-wrap items-center gap-1 justify-end">
            <StatusBadge status={goal.status} />
            {overdue && <OverdueBadge />}
          </div>
        </div>
        <button
          type="button"
          onClick={() => onSelect(goal.id)}
          className="text-left font-medium w-full hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          {goal.title}
        </button>
        <div className="text-xs text-muted-foreground">
          {goal.owner} · planned {goal.planned_date}
        </div>
        <div className="flex items-center gap-2">
          <ProgressBar value={goal.percent_complete} label={`${goal.identifier} progress`} />
          <span className="text-xs tabular-nums w-10 text-right shrink-0">
            {goal.percent_complete}%
          </span>
        </div>
        {children.length > 0 && (
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={expanded}
            className="text-xs font-medium text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {expanded ? "Hide" : "Show"} {children.length} work package
            {children.length === 1 ? "" : "s"}
          </button>
        )}
      </div>
      {expanded && children.length > 0 && (
        <ul className="border-t divide-y bg-muted/20">
          {children.map((c) => (
            <li key={c.id} className="p-3 space-y-1">
              <div className="flex items-start justify-between gap-2">
                <span className="font-mono text-xs text-muted-foreground">{c.identifier}</span>
                <div className="flex flex-wrap items-center gap-1 justify-end">
                  <StatusBadge status={c.status} />
                  {isOverdue(c.planned_date, c.status === "complete") && <OverdueBadge />}
                </div>
              </div>
              <button
                type="button"
                onClick={() => onSelect(c.id)}
                className="text-left text-sm font-medium w-full hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {c.title}
              </button>
              <div className="text-xs text-muted-foreground">
                {c.owner} · planned {c.planned_date}
              </div>
              <div className="flex items-center gap-2">
                <ProgressBar value={c.percent_complete} label={`${c.identifier} progress`} />
                <span className="text-xs tabular-nums w-10 text-right shrink-0">
                  {c.percent_complete}%
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

function DetailField({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[100px_1fr] gap-3 items-start">
      <div className="text-xs font-medium text-muted-foreground pt-0.5">{label}</div>
      <div className="text-sm min-w-0">{value}</div>
    </div>
  );
}
