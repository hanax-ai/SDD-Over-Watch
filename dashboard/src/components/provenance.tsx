import { GitBranch, GitCommit, FileCode, Clock, ExternalLink, AlertTriangle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PROVENANCE, REPO, formatUtc } from "@/lib/overwatch-data";

export function ProvenanceBar() {
  return (
    <div className="rounded-md border border-amber-300 bg-amber-50 px-3 py-2 text-amber-950">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
        <span className="inline-flex items-center gap-1 font-medium">
          <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Fixture data — reconciliation not run
        </span>
        <a
          href={REPO.url}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 underline decoration-dotted underline-offset-2 hover:decoration-solid"
        >
          <FileCode className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {REPO.full_name}
          <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
        </a>
        <span className="inline-flex items-center gap-1">
          <GitBranch className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {PROVENANCE.branch}
        </span>
        <a
          href={PROVENANCE.commit_url}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 font-mono underline decoration-dotted underline-offset-2 hover:decoration-solid"
          title={`Repository baseline commit captured ${formatUtc(PROVENANCE.commit_captured_at)}`}
        >
          <GitCommit className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          repo {PROVENANCE.commit_short}
        </a>
        <span
          className="inline-flex items-center gap-1 font-mono"
          title={`Fixture digest ${PROVENANCE.fixture.digest}`}
        >
          <FileCode className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          fixture {PROVENANCE.fixture.version}
        </span>
        <span className="inline-flex items-center gap-1 tabular-nums">
          <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          fixtures generated {formatUtc(PROVENANCE.fixture.generated_at)}
        </span>
        <Badge
          variant="outline"
          className="border-amber-400 bg-amber-100 font-medium text-amber-900"
        >
          reconciliation: not run
        </Badge>
      </div>
    </div>
  );
}

export function ProvenanceLine({ sourcePath }: { sourcePath: string }) {
  const href = `${REPO.url}/blob/${PROVENANCE.commit_sha}/${sourcePath}`;
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-1 font-mono underline decoration-dotted underline-offset-2 hover:decoration-solid"
      >
        <FileCode className="h-3 w-3 shrink-0" aria-hidden="true" />
        {sourcePath}
        <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
      </a>
      <span className="inline-flex items-center gap-1 font-mono">
        <GitCommit className="h-3 w-3 shrink-0" aria-hidden="true" />
        {PROVENANCE.commit_short}
      </span>
    </div>
  );
}
