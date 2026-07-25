import {
  Check,
  AlertTriangle,
  Ban,
  Clock,
  Circle,
  CircleDot,
  Loader2,
  AlertOctagon,
  ThumbsUp,
  Archive,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  STATUS_LABEL,
  RAID_STATUS_LABEL,
  DECISION_STATUS_LABEL,
  type ItemStatus,
  type RaidItem,
  type Decision,
} from "@/lib/overwatch-data";

type IconCfg = { icon: typeof Check; className: string };

const ITEM_ICONS: Record<ItemStatus, IconCfg> = {
  complete: { icon: Check, className: "text-emerald-700 border-emerald-300 bg-emerald-50" },
  on_track: { icon: CircleDot, className: "text-sky-800 border-sky-300 bg-sky-50" },
  at_risk: { icon: AlertTriangle, className: "text-amber-800 border-amber-300 bg-amber-50" },
  blocked: { icon: Ban, className: "text-rose-800 border-rose-300 bg-rose-50" },
  awaiting_decision: { icon: Clock, className: "text-violet-800 border-violet-300 bg-violet-50" },
  not_started: { icon: Circle, className: "text-foreground border-border bg-muted" },
};

export function StatusBadge({ status }: { status: ItemStatus | string }) {
  const cfg = ITEM_ICONS[status as ItemStatus] ?? ITEM_ICONS.not_started;
  const Icon = cfg.icon;
  const label = STATUS_LABEL[status as ItemStatus] ?? status;
  return (
    <Badge variant="outline" className={`gap-1 font-medium ${cfg.className}`}>
      <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </Badge>
  );
}

const RAID_ICONS: Record<RaidItem["status"], IconCfg> = {
  open: { icon: Circle, className: "text-foreground border-border bg-muted" },
  triaged: { icon: CircleDot, className: "text-sky-800 border-sky-300 bg-sky-50" },
  in_progress: { icon: Loader2, className: "text-indigo-800 border-indigo-300 bg-indigo-50" },
  pending_acceptance: { icon: Clock, className: "text-violet-800 border-violet-300 bg-violet-50" },
  closed: { icon: Check, className: "text-emerald-800 border-emerald-300 bg-emerald-50" },
  invalidated: { icon: Ban, className: "text-foreground border-border bg-muted" },
};

export function RaidStatusBadge({ status }: { status: RaidItem["status"] }) {
  const cfg = RAID_ICONS[status] ?? RAID_ICONS.open;
  const Icon = cfg.icon;
  return (
    <Badge variant="outline" className={`gap-1 font-medium ${cfg.className}`}>
      <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />
      <span>{RAID_STATUS_LABEL[status] ?? status}</span>
    </Badge>
  );
}

export function PriorityBadge({ priority }: { priority: string }) {
  const cls =
    priority === "critical"
      ? "border-rose-400 bg-rose-50 text-rose-900"
      : priority === "high"
        ? "border-amber-400 bg-amber-50 text-amber-900"
        : priority === "medium"
          ? "border-sky-300 bg-sky-50 text-sky-900"
          : "border-border bg-muted text-foreground";
  const Icon =
    priority === "critical" ? AlertOctagon : priority === "high" ? AlertTriangle : Circle;
  return (
    <Badge variant="outline" className={`gap-1 font-medium capitalize ${cls}`}>
      <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />
      <span>{priority}</span>
    </Badge>
  );
}

const DECISION_ICONS: Record<Decision["status"], IconCfg> = {
  proposed: { icon: Circle, className: "text-foreground border-border bg-muted" },
  under_review: { icon: Clock, className: "text-violet-800 border-violet-300 bg-violet-50" },
  accepted: { icon: ThumbsUp, className: "text-emerald-800 border-emerald-300 bg-emerald-50" },
  rejected: { icon: Ban, className: "text-rose-800 border-rose-300 bg-rose-50" },
  superseded: { icon: Archive, className: "text-foreground border-border bg-muted" },
};

export function DecisionStatusBadge({ status }: { status: Decision["status"] }) {
  const cfg = DECISION_ICONS[status];
  const Icon = cfg.icon;
  return (
    <Badge variant="outline" className={`gap-1 font-medium ${cfg.className}`}>
      <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />
      <span>{DECISION_STATUS_LABEL[status]}</span>
    </Badge>
  );
}

export function OverdueBadge() {
  return (
    <Badge
      variant="outline"
      className="gap-1 border-rose-400 bg-rose-50 font-medium text-rose-900"
    >
      <AlertOctagon className="h-3 w-3 shrink-0" aria-hidden="true" />
      <span>Overdue</span>
    </Badge>
  );
}
