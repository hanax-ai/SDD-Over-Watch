import { useEffect, useMemo, useRef, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";


import {
  RAID_ITEMS,
  ROADMAP_ITEMS,
  EVIDENCE_LINKS,
  isOverdue,
  RAID_TERMINAL,
  type RaidItem,
} from "@/lib/overwatch-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { RaidStatusBadge, PriorityBadge, OverdueBadge } from "@/components/status-badge";
import { ProvenanceBar, ProvenanceLine } from "@/components/provenance";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

type RaidSearch = { focus?: string };

export const Route = createFileRoute("/raid")({
  validateSearch: (search: Record<string, unknown>): RaidSearch => ({
    focus: typeof search.focus === "string" ? search.focus : undefined,
  }),
  head: () => ({
    meta: [
      { title: "RAID Register — SDD-Over-Watch" },
      {
        name: "description",
        content:
          "Risks, Assumptions, Issues, and Dependencies for hanax-ai/SDD-Over-Watch. Filterable, mobile-friendly.",
      },
      { property: "og:title", content: "RAID Register — SDD-Over-Watch" },
      {
        property: "og:description",
        content:
          "Type-specific RAID views with owners, resolvers, and closure criteria.",
      },
    ],
  }),
  component: RaidPage,
});


const TYPES: RaidItem["type"][] = ["risk", "assumption", "issue", "dependency"];
const TYPE_LABEL: Record<RaidItem["type"], string> = {
  risk: "Risks",
  assumption: "Assumptions",
  issue: "Issues",
  dependency: "Dependencies",
};

function RaidPage() {
  const { focus } = Route.useSearch();
  const navigate = useNavigate({ from: "/raid" });
  const focusItem = focus ? RAID_ITEMS.find((r) => r.id === focus) ?? null : null;

  const [statusFilter, setStatusFilter] = useState<string>("open");
  const [priorityFilter, setPriorityFilter] = useState<string>("all");
  const [q, setQ] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  // Stable initial value so server render and first client render match.
  // Focus-derived tab selection is applied AFTER hydration in the effect below.
  const [activeTab, setActiveTab] = useState<RaidItem["type"]>("risk");
  const [highlightId, setHighlightId] = useState<string | null>(null);
  const [missingFocusId, setMissingFocusId] = useState<string | null>(null);
  const [focusLoading, setFocusLoading] = useState<string | null>(null);
  const [focusAnnouncement, setFocusAnnouncement] = useState<string>("");
  const itemRefs = useRef<Record<string, HTMLLIElement | null>>({});
  // Monotonic token: every focus effect run increments it. Async callbacks
  // check the token before touching state so stale timers from a prior focus
  // become no-ops instead of overwriting the latest highlight.
  const focusTokenRef = useRef(0);

  // React to focus= arriving in the URL: show a brief loading state, relax
  // filters that would hide the record, switch tab, open the sheet, smoothly
  // scroll to it, and animate a highlight. Rapid consecutive focus values
  // cancel prior timers via the cleanup below AND are guarded by focusToken
  // so any late-firing callback from a previous run is ignored.
  useEffect(() => {
    if (!focus) return;
    focusTokenRef.current += 1;
    const token = focusTokenRef.current;
    const isCurrent = () => focusTokenRef.current === token;

    if (!focusItem) {
      setMissingFocusId(focus);
      setFocusLoading(null);
      setHighlightId(null);
      setFocusAnnouncement(`RAID record ${focus} is unavailable.`);
      const clearUrlT = window.setTimeout(() => {
        if (isCurrent()) navigate({ search: {}, replace: true });
      }, 0);
      return () => window.clearTimeout(clearUrlT);
    }
    setFocusLoading(focusItem.identifier);
    setFocusAnnouncement(`Locating RAID record ${focusItem.identifier}…`);
    setActiveTab(focusItem.type);
    setStatusFilter("all");
    setPriorityFilter("all");
    setQ("");
    setSelectedId(focusItem.id);
    setMissingFocusId(null);
    // Clear any lingering highlight from a prior focus so the ring visibly
    // re-applies on the new record rather than appearing frozen.
    setHighlightId(null);
    const scrollT = window.setTimeout(() => {
      if (!isCurrent()) return;
      const el = itemRefs.current[focusItem.id];
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      setHighlightId(focusItem.id);
      setFocusLoading(null);
      setFocusAnnouncement(
        `Focused RAID ${focusItem.identifier}: ${focusItem.title}.`,
      );
    }, 220);
    const clearT = window.setTimeout(() => {
      if (isCurrent()) setHighlightId(null);
    }, 2800);
    const clearUrlT = window.setTimeout(() => {
      if (isCurrent()) navigate({ search: {}, replace: true });
    }, 260);
    return () => {
      window.clearTimeout(scrollT);
      window.clearTimeout(clearT);
      window.clearTimeout(clearUrlT);
    };
  }, [focus, focusItem, navigate]);


  const filtered = useMemo(() => {
    return RAID_ITEMS.filter((r) => {
      if (
        statusFilter === "open" &&
        RAID_TERMINAL.includes(r.status)
      )
        return false;
      if (
        statusFilter !== "all" &&
        statusFilter !== "open" &&
        r.status !== statusFilter
      )
        return false;
      if (priorityFilter !== "all" && r.priority !== priorityFilter) return false;
      if (
        q &&
        !`${r.identifier} ${r.title} ${r.description}`
          .toLowerCase()
          .includes(q.toLowerCase())
      )
        return false;
      return true;
    });
  }, [statusFilter, priorityFilter, q]);

  const selected = RAID_ITEMS.find((r) => r.id === selectedId) ?? null;
  const selectedLinked = selected?.roadmap_item_id
    ? ROADMAP_ITEMS.find((i) => i.id === selected.roadmap_item_id)
    : null;
  const selectedEvidence = selected
    ? EVIDENCE_LINKS.filter((e) => e.raid_item_id === selected.id)
    : [];

  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-[1600px]">
      <div className="space-y-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">RAID Register</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Risks, Assumptions, Issues, and Dependencies for SDD-Over-Watch.
          </p>
        </div>
        <ProvenanceBar />
      </div>

      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        data-testid="raid-focus-announcement"
        className="sr-only"
      >
        {focusAnnouncement}
      </div>

      {focusLoading && (
        <div
          role="status"
          aria-live="polite"
          data-testid="raid-focus-loading"
          className="flex items-center gap-2 rounded-md border border-primary/30 bg-primary/5 px-3 py-2 text-sm text-primary animate-fade-in"
        >
          <span
            aria-hidden="true"
            className="inline-block h-3 w-3 animate-spin rounded-full border-2 border-primary/30 border-t-primary"
          />
          <span>
            Locating <span className="font-mono">{focusLoading}</span>…
          </span>
        </div>
      )}

      {missingFocusId && (
        <div
          role="status"
          aria-live="polite"
          data-testid="raid-focus-missing"
          className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-900"
        >
          <span>
            RAID record{" "}
            <span className="font-mono">{missingFocusId}</span> is unavailable in
            the current demonstration fixture.
          </span>
          <button
            type="button"
            onClick={() => setMissingFocusId(null)}
            className="rounded border border-amber-400 px-2 py-0.5 text-xs hover:bg-amber-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:max-w-3xl">
        <Input
          placeholder="Search…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          aria-label="Search RAID items"
        />
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger aria-label="Filter by status">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="open">Open (not closed)</SelectItem>
            <SelectItem value="all">All statuses</SelectItem>
            <SelectItem value="triaged">Triaged</SelectItem>
            <SelectItem value="in_progress">In progress</SelectItem>
            <SelectItem value="pending_acceptance">Pending acceptance</SelectItem>
            <SelectItem value="closed">Closed</SelectItem>
            <SelectItem value="invalidated">Invalidated</SelectItem>
          </SelectContent>
        </Select>
        <Select value={priorityFilter} onValueChange={setPriorityFilter}>
          <SelectTrigger aria-label="Filter by priority">
            <SelectValue placeholder="Priority" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All priorities</SelectItem>
            <SelectItem value="critical">Critical</SelectItem>
            <SelectItem value="high">High</SelectItem>
            <SelectItem value="medium">Medium</SelectItem>
            <SelectItem value="low">Low</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as RaidItem["type"])}>
        <TabsList className="flex flex-wrap h-auto">
          {TYPES.map((t) => {
            const count = filtered.filter((r) => r.type === t).length;
            return (
              <TabsTrigger key={t} value={t}>
                {TYPE_LABEL[t]}
                <Badge variant="secondary" className="ml-2">
                  {count}
                </Badge>
              </TabsTrigger>
            );
          })}
        </TabsList>

        {TYPES.map((t) => (
          <TabsContent key={t} value={t} className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">{TYPE_LABEL[t]}</CardTitle>
              </CardHeader>
              <CardContent>
                <RaidList
                  rows={filtered.filter((r) => r.type === t)}
                  onSelect={setSelectedId}
                  highlightId={highlightId}
                  itemRefs={itemRefs}
                />
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>

      <Sheet open={!!selected} onOpenChange={(o) => !o && setSelectedId(null)}>
        <SheetContent className="w-full sm:max-w-xl overflow-y-auto">
          {selected && (
            <>
              <SheetHeader>
                <SheetTitle className="flex flex-wrap items-center gap-2">
                  <Badge variant="outline" className="uppercase">
                    {selected.type}
                  </Badge>
                  <span className="font-mono text-xs text-muted-foreground">
                    {selected.identifier}
                  </span>
                </SheetTitle>
                <SheetDescription className="text-base text-foreground font-medium mt-1">
                  {selected.title}
                </SheetDescription>
              </SheetHeader>
              <div className="mt-6 space-y-4 px-4">
                <div className="flex flex-wrap items-center gap-2">
                  <RaidStatusBadge status={selected.status} />
                  <PriorityBadge priority={selected.priority} />
                  {selected.awaiting_decision && (
                    <Badge
                      variant="outline"
                      className="border-violet-400 bg-violet-50 text-violet-900"
                    >
                      Awaiting sponsor decision
                    </Badge>
                  )}
                  {isOverdue(selected.due_date, RAID_TERMINAL.includes(selected.status)) && (
                    <OverdueBadge />
                  )}
                </div>

                <Field label="Description" value={selected.description} multiline />
                <Field label="Owner" value={selected.owner} />
                <Field label="Resolver" value={selected.resolver ?? "—"} />
                <Field label="Due" value={selected.due_date ?? "—"} />
                <Field label="Closed" value={selected.closed_date ?? "—"} />
                <Field
                  label="Recommended action"
                  value={selected.recommended_action}
                  multiline
                />
                <Field label="Closure criteria" value={selected.closure_criteria} multiline />

                <div>
                  <div className="text-xs font-medium text-muted-foreground mb-1">
                    Type-specific fields
                  </div>
                  <div className="rounded border bg-muted/40 p-3">
                    <dl className="grid grid-cols-[140px_1fr] gap-y-1 text-sm">
                      {Object.entries(selected.type_fields).map(([k, v]) => (
                        <div key={k} className="contents">
                          <dt className="text-muted-foreground capitalize">
                            {k.replace(/_/g, " ")}
                          </dt>
                          <dd className="min-w-0">{v || "—"}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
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
                    </div>
                  </div>
                )}

                {selectedLinked && (
                  <div>
                    <div className="text-xs font-medium text-muted-foreground mb-1">
                      Linked roadmap item
                    </div>
                    <div className="text-sm">
                      <span className="font-mono text-xs text-muted-foreground mr-2">
                        {selectedLinked.identifier}
                      </span>
                      {selectedLinked.title}
                    </div>
                  </div>
                )}

                <div>
                  <div className="text-xs font-medium text-muted-foreground mb-1">Source</div>
                  <ProvenanceLine sourcePath={selected.source_path} />
                </div>

                <div>
                  <div className="text-xs font-medium text-muted-foreground mb-1">Evidence</div>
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
                            {e.source_path}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="rounded border-l-2 border-muted-foreground/30 pl-3 text-xs text-muted-foreground">
                  Change history and mutations are deferred. Write paths require the
                  authentication and role design decisions tracked on the Decisions page.
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}

function RaidList({
  rows,
  onSelect,
  highlightId,
  itemRefs,
}: {
  rows: RaidItem[];
  onSelect: (id: string) => void;
  highlightId: string | null;
  itemRefs: React.MutableRefObject<Record<string, HTMLLIElement | null>>;
}) {
  if (rows.length === 0) {
    return (
      <div className="text-sm italic text-muted-foreground py-8 text-center">
        No matching items.
      </div>
    );
  }

  // Uniform responsive-card list — works cleanly at every width and
  // avoids desktop horizontal scroll on RAID.
  return (
    <ul className="space-y-2">
      {rows.map((r) => {
        const overdue = isOverdue(r.due_date, RAID_TERMINAL.includes(r.status));
        const highlighted = highlightId === r.id;
        return (
          <li
            key={r.id}
            ref={(el) => {
              itemRefs.current[r.id] = el;
            }}
          >
            <button
              type="button"
              onClick={() => onSelect(r.id)}
              aria-current={highlighted ? "true" : undefined}
              data-raid-id={r.id}
              className={`w-full text-left rounded-md border p-3 hover:bg-muted/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring transition-all duration-300 ${
                highlighted
                  ? "ring-2 ring-primary ring-offset-2 bg-primary/5 shadow-lg animate-scale-in"
                  : ""
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="font-mono text-xs text-muted-foreground shrink-0">
                    {r.identifier}
                  </span>
                  <span className="font-medium truncate">{r.title}</span>
                </div>
                <div className="flex flex-wrap items-center gap-1 justify-end">
                  <PriorityBadge priority={r.priority} />
                  <RaidStatusBadge status={r.status} />
                  {overdue && <OverdueBadge />}
                </div>
              </div>
              <div className="mt-2 grid grid-cols-1 sm:grid-cols-4 gap-x-4 gap-y-1 text-xs text-muted-foreground">
                <div className="truncate">
                  <span className="font-medium">Owner:</span> {r.owner}
                </div>
                <div className="truncate">
                  <span className="font-medium">Resolver:</span> {r.resolver ?? "—"}
                </div>
                <div className="truncate tabular-nums">
                  <span className="font-medium">Due:</span> {r.due_date ?? "—"}
                </div>
                <div className="truncate">
                  <span className="font-medium">Source:</span>{" "}
                  <span className="font-mono">{r.source_path.split("/").pop()}</span>
                </div>
              </div>
              {r.awaiting_decision && (
                <div className="mt-2 text-xs text-violet-800 font-medium">
                  Awaiting sponsor decision
                </div>
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

function Field({
  label,
  value,
  multiline,
}: {
  label: string;
  value: React.ReactNode;
  multiline?: boolean;
}) {
  return (
    <div className={multiline ? "space-y-1" : "grid grid-cols-[120px_1fr] gap-3 items-start"}>
      <div className="text-xs font-medium text-muted-foreground pt-0.5">{label}</div>
      <div className={`text-sm min-w-0 ${multiline ? "whitespace-pre-wrap" : ""}`}>
        {value}
      </div>
    </div>
  );
}
