import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  ShieldAlert,
  Users,
  Gavel,
  GitCommit,
  Info,
} from "lucide-react";

import {
  ROADMAP_ITEMS,
  RAID_ITEMS,
  DECISIONS,
  PHASES,
  PROVENANCE,
  computeMetrics,
  formatUtc,
  isOverdue,
  RAID_TERMINAL,
} from "@/lib/overwatch-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import {
  StatusBadge,
  RaidStatusBadge,
  PriorityBadge,
  DecisionStatusBadge,
  OverdueBadge,
} from "@/components/status-badge";
import { ProgressBar } from "@/components/progress-bar";
import { ProvenanceBar } from "@/components/provenance";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Overview — SDD-Over-Watch" },
      {
        name: "description",
        content:
          "Executive overview of SDD-Over-Watch: roadmap health, RAID posture, decision backlog, and source freshness.",
      },
      { property: "og:title", content: "Overview — SDD-Over-Watch" },
      {
        property: "og:description",
        content:
          "Roadmap health, RAID posture, and decisions for hanax-ai/SDD-Over-Watch.",
      },
    ],
  }),
  component: OverviewPage,
});

function OverviewPage() {
  const metrics = computeMetrics();
  const openRaid = RAID_ITEMS.filter((r) => !RAID_TERMINAL.includes(r.status));
  const criticalHigh = openRaid.filter(
    (r) => r.priority === "critical" || r.priority === "high",
  );
  const awaiting = openRaid.filter((r) => r.awaiting_decision);
  const overdueRaid = openRaid.filter((r) => isOverdue(r.due_date, false));

  const upcoming = ROADMAP_ITEMS.filter(
    (i) => i.status !== "complete" && i.planned_date >= "2026-07-22",
  )
    .sort((a, b) => a.planned_date.localeCompare(b.planned_date))
    .slice(0, 5);

  const pendingDecisions = DECISIONS.filter(
    (d) => d.status === "proposed" || d.status === "under_review",
  );

  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-[1600px]">
      <div className="space-y-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Executive Overview</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Program-governance snapshot for hanax-ai/SDD-Over-Watch.
          </p>
        </div>
        <ProvenanceBar />
      </div>

      <Alert>
        <Info className="h-4 w-4" aria-hidden="true" />
        <AlertTitle>Read-only prototype</AlertTitle>
        <AlertDescription>
          Assignment, resolution, approvals, evidence uploads, notifications, audit-history writes,
          and role-enforced mutations are deferred until authentication and roles are resolved via
          Over-Watch's own spec → plan → tasks → execute → validate cycle.
        </AlertDescription>
      </Alert>

      {/* Headline tiles — each tile shows the grain in the sublabel so counts reconcile. */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
        <HealthTile
          label="Roadmap items"
          sublabel={`${metrics.roadmap.goals} goals · ${metrics.roadmap.workPackages} work packages`}
          value={metrics.roadmap.total}
          icon={<CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />}
        />
        <HealthTile
          label="Open RAID"
          sublabel={`of ${metrics.raid.total} total · terminal states excluded`}
          value={metrics.raid.open}
          icon={<ShieldAlert className="h-4 w-4 text-rose-700" aria-hidden="true" />}
        />
        <HealthTile
          label="Awaiting decision"
          sublabel="Open RAID flagged for sponsor sign-off"
          value={metrics.raid.awaitingDecision}
          icon={<Clock className="h-4 w-4 text-violet-700" aria-hidden="true" />}
        />
        <HealthTile
          label="Overdue"
          sublabel={`Open records past due as of ${PROVENANCE.generated_at.slice(0, 10)}`}
          value={metrics.roadmap.overdue + metrics.raid.overdue}
          icon={<AlertTriangle className="h-4 w-4 text-amber-700" aria-hidden="true" />}
          highlight={metrics.roadmap.overdue + metrics.raid.overdue > 0}
        />
      </div>

      {/* Roadmap health by phase */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Roadmap health by phase</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {PHASES.map((ph) => {
              const items = ROADMAP_ITEMS.filter((i) => i.phase_key === ph.key);
              const avg =
                items.length === 0
                  ? 0
                  : Math.round(
                      items.reduce((s, i) => s + i.percent_complete, 0) / items.length,
                    );
              return (
                <li key={ph.id} className="rounded-md border p-3 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium">{ph.name}</span>
                    <StatusBadge status={ph.status} />
                  </div>
                  <ProgressBar value={avg} label={`${ph.name} phase completion`} />
                  <div className="flex items-center justify-between text-xs text-muted-foreground tabular-nums">
                    <span>
                      {items.length} item{items.length === 1 ? "" : "s"}
                    </span>
                    <span>{avg}%</span>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2">{ph.summary}</p>
                </li>
              );
            })}
          </ul>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <ShieldAlert className="h-4 w-4" aria-hidden="true" />
              Critical &amp; high open RAID
              <Badge variant="secondary" className="ml-auto">
                {criticalHigh.length}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {criticalHigh.length === 0 && <EmptyRow text="Nothing critical or high." />}
            {criticalHigh.map((r) => (
              <RaidRow key={r.id} item={r} />
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Clock className="h-4 w-4" aria-hidden="true" />
              Awaiting sponsor decision
              <Badge variant="secondary" className="ml-auto">
                {awaiting.length}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {awaiting.length === 0 && <EmptyRow text="No decisions pending." />}
            {awaiting.map((r) => (
              <RaidRow key={r.id} item={r} />
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              Overdue open RAID
              <Badge variant="secondary" className="ml-auto">
                {overdueRaid.length}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {overdueRaid.length === 0 && <EmptyRow text="No overdue records." />}
            {overdueRaid.map((r) => (
              <RaidRow key={r.id} item={r} showDue />
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Users className="h-4 w-4" aria-hidden="true" />
              Upcoming milestones
              <Badge variant="secondary" className="ml-auto">
                {upcoming.length}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {upcoming.length === 0 && <EmptyRow text="Nothing scheduled." />}
            {upcoming.map((i) => (
              <div
                key={i.id}
                className="flex flex-wrap items-center gap-2 text-sm border-b last:border-0 pb-2 last:pb-0"
              >
                <span className="font-mono text-xs text-muted-foreground">{i.identifier}</span>
                <span className="flex-1 min-w-0 truncate font-medium">{i.title}</span>
                <StatusBadge status={i.status} />
                {isOverdue(i.planned_date, i.status === "complete") && <OverdueBadge />}
                <span className="text-xs text-muted-foreground tabular-nums">
                  {i.planned_date}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Gavel className="h-4 w-4" aria-hidden="true" />
              Pending decisions
              <Badge variant="secondary" className="ml-auto">
                {pendingDecisions.length}
              </Badge>
              <Link
                to="/decisions"
                className="text-xs font-normal text-primary underline decoration-dotted underline-offset-2 hover:decoration-solid"
              >
                view all
              </Link>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {pendingDecisions.length === 0 && <EmptyRow text="No pending decisions." />}
            {pendingDecisions.map((d) => (
              <div
                key={d.id}
                className="flex flex-wrap items-center gap-2 text-sm border-b last:border-0 pb-2 last:pb-0"
              >
                <span className="font-mono text-xs text-muted-foreground">{d.identifier}</span>
                <span className="flex-1 min-w-0 truncate font-medium">{d.title}</span>
                <DecisionStatusBadge status={d.status} />
                <span className="text-xs text-muted-foreground truncate">
                  {d.decision_maker}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <GitCommit className="h-4 w-4" aria-hidden="true" />
            Source &amp; freshness
          </CardTitle>
        </CardHeader>
        <CardContent>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
            <Row label="Repository" value={PROVENANCE.repository} />
            <Row label="Branch" value={PROVENANCE.branch} />
            <Row label="Repo commit (baseline)" value={<span className="font-mono text-xs break-all">{PROVENANCE.commit_sha}</span>} />
            <Row label="Repo commit captured" value={formatUtc(PROVENANCE.commit_captured_at)} />
            <Row label="Fixture version" value={PROVENANCE.fixture.version} />
            <Row label="Fixture digest" value={<span className="font-mono text-xs break-all">{PROVENANCE.fixture.digest}</span>} />
            <Row label="Fixtures generated" value={formatUtc(PROVENANCE.fixture.generated_at)} />
            <Row
              label="Reconciliation"
              value={
                <Badge variant="outline" className="border-amber-400 bg-amber-50 text-amber-900">
                  not run
                </Badge>
              }
            />
          </dl>
        </CardContent>
      </Card>
    </div>
  );
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[140px_1fr] gap-2">
      <dt className="text-xs font-medium text-muted-foreground pt-0.5">{label}</dt>
      <dd className="text-sm min-w-0">{value}</dd>
    </div>
  );
}

function HealthTile({
  label,
  sublabel,
  value,
  icon,
  highlight,
}: {
  label: string;
  sublabel: string;
  value: number;
  icon: React.ReactNode;
  highlight?: boolean;
}) {
  return (
    <Card className={highlight ? "border-amber-300 bg-amber-50/40" : ""}>
      <CardContent className="pt-6">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span className="truncate">{label}</span>
          <span className="shrink-0">{icon}</span>
        </div>
        <div className="text-3xl font-semibold tabular-nums mt-1">{value}</div>
        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{sublabel}</p>
      </CardContent>
    </Card>
  );
}

function EmptyRow({ text }: { text: string }) {
  return <div className="text-sm text-muted-foreground italic">{text}</div>;
}

function RaidRow({
  item,
  showDue,
}: {
  item: (typeof RAID_ITEMS)[number];
  showDue?: boolean;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-sm border-b last:border-0 pb-2 last:pb-0">
      <Badge variant="outline" className="uppercase">
        {item.type}
      </Badge>
      <span className="font-mono text-xs text-muted-foreground">{item.identifier}</span>
      <span className="flex-1 min-w-0 truncate font-medium">{item.title}</span>
      <PriorityBadge priority={item.priority} />
      <RaidStatusBadge status={item.status} />
      {showDue && item.due_date && (
        <span className="text-xs text-muted-foreground tabular-nums">due {item.due_date}</span>
      )}
    </div>
  );
}
