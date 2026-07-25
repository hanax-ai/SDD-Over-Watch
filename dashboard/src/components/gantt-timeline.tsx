import { useMemo } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown, ChevronRight } from "lucide-react";
import {
  ROADMAP_ITEMS,
  RAID_ITEMS,
  PROVENANCE,
  formatUtcDate,
  isOverdue,
  type Phase,
  type RoadmapItem,
  type ItemStatus,
} from "@/lib/overwatch-data";

// Deterministic UTC day math — safe across SSR + client.
const MS_PER_DAY = 86_400_000;

function toUtcDay(iso: string): number {
  const norm = /^\d{4}-\d{2}-\d{2}$/.test(iso) ? `${iso}T00:00:00.000Z` : iso;
  return Math.floor(Date.parse(norm) / MS_PER_DAY);
}

function dayToDate(day: number): Date {
  return new Date(day * MS_PER_DAY);
}

const BAR_TINT: Record<ItemStatus, { bar: string; fill: string; ring: string }> = {
  complete: { bar: "bg-emerald-100", fill: "bg-emerald-500", ring: "ring-emerald-300" },
  on_track: { bar: "bg-sky-100", fill: "bg-sky-500", ring: "ring-sky-300" },
  at_risk: { bar: "bg-amber-100", fill: "bg-amber-500", ring: "ring-amber-300" },
  blocked: { bar: "bg-rose-100", fill: "bg-rose-500", ring: "ring-rose-300" },
  awaiting_decision: { bar: "bg-violet-100", fill: "bg-violet-500", ring: "ring-violet-300" },
  not_started: { bar: "bg-muted", fill: "bg-muted-foreground/40", ring: "ring-border" },
};

type PhaseRow = {
  kind: "phase";
  id: string;
  label: string;
  identifier: string;
  status: ItemStatus;
  start: number;
  end: number;
  overdue: boolean;
  hasChildren: boolean;
};
type ItemRow = {
  kind: "goal" | "wp";
  id: string;
  label: string;
  identifier: string;
  status: ItemStatus;
  start: number;
  end: number;
  percent: number;
  overdue: boolean;
  hasChildren: boolean;
  raid: { id: string; identifier: string; type: string }[];
};
type Row = PhaseRow | ItemRow;

export function GanttTimeline({
  phases,
  goals,
  expanded,
  expandedPhases,
  onSelect,
  onToggleGoal,
  onTogglePhase,
  onExpandAll,
  onCollapseAll,
}: {
  phases: Phase[];
  goals: RoadmapItem[];
  expanded: Set<string>;
  expandedPhases: Set<string>;
  onSelect: (id: string) => void;
  onToggleGoal: (id: string) => void;
  onTogglePhase: (id: string) => void;
  onExpandAll: () => void;
  onCollapseAll: () => void;
}) {
  const rows = useMemo<Row[]>(() => {
    const out: Row[] = [];
    for (const ph of phases) {
      const phaseGoals = goals.filter((g) => g.phase_key === ph.key);
      out.push({
        kind: "phase",
        id: ph.id,
        label: ph.name,
        identifier: ph.key.toUpperCase(),
        status: ph.status,
        start: toUtcDay(ph.planned_start),
        end: toUtcDay(ph.planned_end),
        overdue: isOverdue(ph.planned_end, ph.status === "complete"),
        hasChildren: phaseGoals.length > 0,
      });
      if (!expandedPhases.has(ph.id)) continue;
      for (const g of phaseGoals) {
        const gStart = toUtcDay(g.planned_date);
        const children = ROADMAP_ITEMS.filter((c) => c.parent_id === g.id);
        const raid = RAID_ITEMS.filter((r) => r.roadmap_item_id === g.id).map((r) => ({
          id: r.id,
          identifier: r.identifier,
          type: r.type,
        }));
        out.push({
          kind: "goal",
          id: g.id,
          label: g.title,
          identifier: g.identifier,
          status: g.status,
          start: gStart,
          end: gStart,
          percent: g.percent_complete,
          overdue: isOverdue(g.planned_date, g.status === "complete"),
          hasChildren: children.length > 0,
          raid,
        });
        if (!expanded.has(g.id)) continue;
        for (const c of children) {
          const cStart = toUtcDay(c.planned_date);
          const cRaid = RAID_ITEMS.filter((r) => r.roadmap_item_id === c.id).map((r) => ({
            id: r.id,
            identifier: r.identifier,
            type: r.type,
          }));
          out.push({
            kind: "wp",
            id: c.id,
            label: c.title,
            identifier: c.identifier,
            status: c.status,
            start: cStart,
            end: cStart,
            percent: c.percent_complete,
            overdue: isOverdue(c.planned_date, c.status === "complete"),
            hasChildren: false,
            raid: cRaid,
          });
        }
      }
    }
    return out;
  }, [phases, goals, expanded, expandedPhases]);

  const today = toUtcDay(PROVENANCE.generated_at);

  const domain = useMemo(() => {
    let min = Infinity;
    let max = -Infinity;
    // Always use phase span for domain, so collapsing doesn't shrink the axis.
    for (const ph of phases) {
      min = Math.min(min, toUtcDay(ph.planned_start));
      max = Math.max(max, toUtcDay(ph.planned_end));
    }
    for (const g of goals) {
      const d = toUtcDay(g.planned_date);
      min = Math.min(min, d);
      max = Math.max(max, d);
    }
    if (!isFinite(min)) {
      min = today - 30;
      max = today + 30;
    }
    min = Math.min(min, today) - 3;
    max = Math.max(max, today) + 3;
    const startDate = dayToDate(min);
    startDate.setUTCDate(1);
    const endDate = dayToDate(max);
    endDate.setUTCMonth(endDate.getUTCMonth() + 1, 1);
    return {
      start: Math.floor(startDate.getTime() / MS_PER_DAY),
      end: Math.floor(endDate.getTime() / MS_PER_DAY),
    };
  }, [phases, goals, today]);

  const totalDays = Math.max(1, domain.end - domain.start);
  const pxPerDay = 6;
  const trackWidth = totalDays * pxPerDay;

  const months = useMemo(() => {
    const out: { label: string; leftDay: number; widthDays: number }[] = [];
    let cursor = dayToDate(domain.start);
    while (Math.floor(cursor.getTime() / MS_PER_DAY) < domain.end) {
      const next = new Date(cursor);
      next.setUTCMonth(next.getUTCMonth() + 1, 1);
      const startDay = Math.floor(cursor.getTime() / MS_PER_DAY);
      const endDay = Math.min(domain.end, Math.floor(next.getTime() / MS_PER_DAY));
      out.push({
        label: cursor.toLocaleString("en-US", {
          month: "short",
          year: "2-digit",
          timeZone: "UTC",
        }),
        leftDay: startDay - domain.start,
        widthDays: endDay - startDay,
      });
      cursor = next;
    }
    return out;
  }, [domain]);

  const todayLeft = (today - domain.start) * pxPerDay;
  const todayInRange = today >= domain.start && today <= domain.end;
  const rowHeight = 32;

  const allExpanded =
    phases.every((p) => expandedPhases.has(p.id)) &&
    goals
      .filter((g) => ROADMAP_ITEMS.some((c) => c.parent_id === g.id))
      .every((g) => expanded.has(g.id));
  const noneExpanded = expandedPhases.size === 0 && expanded.size === 0;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Legend />
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onExpandAll}
            disabled={allExpanded}
            className="text-xs rounded border px-2 py-1 hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Expand all
          </button>
          <button
            type="button"
            onClick={onCollapseAll}
            disabled={noneExpanded}
            className="text-xs rounded border px-2 py-1 hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Collapse all
          </button>
        </div>
      </div>
      <div
        className="overflow-x-auto overflow-y-hidden rounded-md border"
        role="region"
        aria-label="Gantt timeline of phases, goals, and work packages"
        tabIndex={0}
      >
        <div className="grid grid-cols-[220px_minmax(0,1fr)] sm:grid-cols-[280px_minmax(0,1fr)]">
          <div className="sticky left-0 z-10 bg-background border-r border-b px-3 py-2 text-xs font-medium text-muted-foreground">
            Item
          </div>
          <div className="border-b bg-muted/30" style={{ width: trackWidth }}>
            <div className="relative h-8" aria-hidden="true">
              {months.map((m, i) => (
                <div
                  key={i}
                  className="absolute top-0 h-full border-l border-border/60 px-1 text-[10px] tabular-nums text-muted-foreground"
                  style={{
                    left: m.leftDay * pxPerDay,
                    width: m.widthDays * pxPerDay,
                  }}
                >
                  {m.label}
                </div>
              ))}
            </div>
          </div>

          {rows.length === 0 ? (
            <div className="col-span-2 px-3 py-8 text-center text-sm italic text-muted-foreground">
              No items match the current filters.
            </div>
          ) : (
            rows.map((r) => (
              <RowPair
                key={`${r.kind}-${r.id}`}
                row={r}
                expanded={
                  r.kind === "phase"
                    ? expandedPhases.has(r.id)
                    : r.kind === "goal"
                      ? expanded.has(r.id)
                      : false
                }
                onToggle={
                  r.kind === "phase"
                    ? () => onTogglePhase(r.id)
                    : r.kind === "goal"
                      ? () => onToggleGoal(r.id)
                      : undefined
                }
                domainStart={domain.start}
                pxPerDay={pxPerDay}
                trackWidth={trackWidth}
                rowHeight={rowHeight}
                todayLeft={todayInRange ? todayLeft : null}
                onSelect={onSelect}
                monthTicks={months}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

function RowPair({
  row,
  expanded,
  onToggle,
  domainStart,
  pxPerDay,
  trackWidth,
  rowHeight,
  todayLeft,
  onSelect,
  monthTicks,
}: {
  row: Row;
  expanded: boolean;
  onToggle?: () => void;
  domainStart: number;
  pxPerDay: number;
  trackWidth: number;
  rowHeight: number;
  todayLeft: number | null;
  onSelect: (id: string) => void;
  monthTicks: { leftDay: number }[];
}) {
  const isPhase = row.kind === "phase";
  const isWp = row.kind === "wp";
  const tint = BAR_TINT[row.status];
  const leftDay = row.start - domainStart;
  const spanDays = Math.max(1, row.end - row.start + 1);
  const barLeft = leftDay * pxPerDay;
  const barWidth = spanDays * pxPerDay;
  const isPoint = !isPhase && row.start === row.end;
  const percent = isPhase ? null : (row as ItemRow).percent;
  const raid = isPhase ? [] : (row as ItemRow).raid;

  const rowLabel = `${row.identifier} ${row.label}${
    percent !== null ? `, ${percent}% complete` : ""
  }${row.overdue ? ", overdue" : ""}`;

  return (
    <>
      <div
        className={`sticky left-0 z-10 bg-background border-r border-b px-2 flex items-center gap-1.5 min-w-0 ${
          isPhase ? "bg-muted/40" : ""
        }`}
        style={{ height: rowHeight }}
      >
        {onToggle && row.hasChildren ? (
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={expanded}
            aria-label={
              expanded
                ? `Collapse ${row.identifier} ${row.label}`
                : `Expand ${row.identifier} ${row.label}`
            }
            className="inline-flex h-5 w-5 items-center justify-center rounded hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring shrink-0"
          >
            {expanded ? (
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        ) : (
          <span className="inline-block h-5 w-5 shrink-0" aria-hidden="true">
            {isWp ? <span className="pl-1 text-muted-foreground text-xs">↳</span> : null}
          </span>
        )}
        <span className="font-mono text-[10px] text-muted-foreground shrink-0">
          {row.identifier}
        </span>
        {isPhase ? (
          <span className="truncate text-xs font-medium">{row.label}</span>
        ) : (
          <button
            type="button"
            onClick={() => onSelect(row.id)}
            className="truncate text-xs text-left hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring min-w-0"
          >
            {row.label}
          </button>
        )}
        {raid.length > 0 && (
          <span className="ml-auto flex items-center gap-1 shrink-0">
            {raid.map((r) => (
              <Link
                key={r.id}
                to="/raid"
                search={{ focus: r.id }}
                title={`${r.identifier} — open in RAID register`}
                aria-label={`Open ${r.type} ${r.identifier} in RAID register`}
                data-raid-chip={r.id}
                className="font-mono text-[10px] rounded border px-1 py-px text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {r.identifier}
              </Link>
            ))}
          </span>
        )}
      </div>
      <div
        className="relative border-b bg-background"
        style={{ height: rowHeight, width: trackWidth }}
      >
        {monthTicks.map((m, i) => (
          <div
            key={i}
            aria-hidden="true"
            className="absolute top-0 h-full border-l border-border/40"
            style={{ left: m.leftDay * pxPerDay }}
          />
        ))}
        {todayLeft !== null && (
          <div
            aria-hidden="true"
            className="absolute top-0 h-full w-px bg-primary/70"
            style={{ left: todayLeft }}
          />
        )}
        {isPoint ? (
          <button
            type="button"
            onClick={() => onSelect(row.id)}
            aria-label={rowLabel}
            className={`absolute top-1/2 -translate-y-1/2 h-3 w-3 rotate-45 ${tint.fill} ring-2 ${tint.ring} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
              row.overdue ? "ring-rose-500" : ""
            }`}
            style={{ left: barLeft - 6 }}
            title={rowLabel}
          />
        ) : (
          <div
            role="img"
            aria-label={rowLabel}
            title={rowLabel}
            className={`absolute top-1/2 -translate-y-1/2 h-4 rounded ${tint.bar} ${
              row.overdue ? "ring-1 ring-rose-500" : ""
            } overflow-hidden`}
            style={{ left: barLeft, width: barWidth }}
          >
            {percent !== null && percent > 0 && (
              <div
                className={`h-full ${tint.fill}`}
                style={{ width: `${Math.max(0, Math.min(100, percent))}%` }}
                aria-hidden="true"
              />
            )}
          </div>
        )}
      </div>
    </>
  );
}

function Legend() {
  const items: { label: string; status: ItemStatus }[] = [
    { label: "On track", status: "on_track" },
    { label: "At risk", status: "at_risk" },
    { label: "Blocked", status: "blocked" },
    { label: "Awaiting decision", status: "awaiting_decision" },
    { label: "Complete", status: "complete" },
    { label: "Not started", status: "not_started" },
  ];
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
      <div className="flex items-center gap-1.5">
        <span className="inline-block h-3 w-3 rotate-45 bg-sky-500 ring-2 ring-sky-300" aria-hidden="true" />
        <span>Milestone (point date)</span>
      </div>
      <div className="flex items-center gap-1.5">
        <span className="inline-block h-3 w-6 rounded bg-sky-100" aria-hidden="true">
          <span className="block h-full w-1/2 bg-sky-500 rounded-l" />
        </span>
        <span>Phase span with % complete</span>
      </div>
      <div className="flex items-center gap-1.5">
        <span className="inline-block h-3 w-px bg-primary/70" aria-hidden="true" />
        <span>Today ({formatUtcDate(PROVENANCE.generated_at)} UTC)</span>
      </div>
      <div className="flex items-center gap-1.5">
        <span className="inline-block h-3 w-3 rounded ring-1 ring-rose-500" aria-hidden="true" />
        <span>Overdue</span>
      </div>
      <div className="flex flex-wrap items-center gap-1.5">
        {items.map((i) => (
          <span key={i.status} className="inline-flex items-center gap-1">
            <span className={`inline-block h-2.5 w-2.5 rounded-sm ${BAR_TINT[i.status].fill}`} aria-hidden="true" />
            <span>{i.label}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export { toUtcDay };
