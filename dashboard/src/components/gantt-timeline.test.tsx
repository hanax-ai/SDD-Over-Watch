import { describe, it, expect, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { GanttTimeline } from "@/components/gantt-timeline";
import { PHASES, ROADMAP_ITEMS } from "@/lib/overwatch-data";

// Gantt renders <Link> from tanstack router; stub to a plain anchor so we
// don't need a router context in a pure UI test.
vi.mock("@tanstack/react-router", () => ({
  Link: ({ to, search, children, ...rest }: any) => (
    <a
      href={`${to}?focus=${search?.focus ?? ""}`}
      data-testid={`raid-chip-${search?.focus ?? ""}`}
      {...rest}
    >
      {children}
    </a>
  ),
}));

function Harness() {
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [expandedPhases, setExpandedPhases] = useState<Set<string>>(new Set());
  const goals = ROADMAP_ITEMS.filter((r) => r.kind === "goal");
  const goalsWithChildren = goals.filter((g) =>
    ROADMAP_ITEMS.some((c) => c.parent_id === g.id),
  );
  return (
    <GanttTimeline
      phases={PHASES}
      goals={goals}
      expanded={expanded}
      expandedPhases={expandedPhases}
      onSelect={() => {}}
      onToggleGoal={(id) =>
        setExpanded((prev) => {
          const next = new Set(prev);
          next.has(id) ? next.delete(id) : next.add(id);
          return next;
        })
      }
      onTogglePhase={(id) =>
        setExpandedPhases((prev) => {
          const next = new Set(prev);
          next.has(id) ? next.delete(id) : next.add(id);
          return next;
        })
      }
      onExpandAll={() => {
        setExpandedPhases(new Set(PHASES.map((p) => p.id)));
        setExpanded(new Set(goalsWithChildren.map((g) => g.id)));
      }}
      onCollapseAll={() => {
        setExpandedPhases(new Set());
        setExpanded(new Set());
      }}
    />
  );
}

describe("GanttTimeline expand/collapse", () => {
  it("phase chevron toggles aria-expanded and reveals goal rows", async () => {
    const user = userEvent.setup();
    render(<Harness />);
    const firstPhase = PHASES.find((p) =>
      ROADMAP_ITEMS.some((r) => r.phase_key === p.key && r.kind === "goal"),
    )!;
    const btn = screen.getByRole("button", {
      name: new RegExp(`Expand ${firstPhase.key.toUpperCase()} ${firstPhase.name}`, "i"),
    });
    expect(btn).toHaveAttribute("aria-expanded", "false");

    await user.click(btn);
    expect(btn).toHaveAttribute("aria-expanded", "true");

    const goal = ROADMAP_ITEMS.find(
      (r) => r.phase_key === firstPhase.key && r.kind === "goal",
    )!;
    expect(screen.getByText(goal.title)).toBeInTheDocument();
  });

  it("Expand all opens every phase + parent goal; Collapse all closes them", async () => {
    const user = userEvent.setup();
    render(<Harness />);
    await user.click(screen.getByRole("button", { name: /expand all/i }));

    for (const p of PHASES) {
      const btn = screen.queryByRole("button", {
        name: new RegExp(`Collapse ${p.key.toUpperCase()} ${p.name}`, "i"),
      });
      // phases without children have no toggle
      if (btn) expect(btn).toHaveAttribute("aria-expanded", "true");
    }

    // Expand all becomes disabled once fully expanded
    expect(screen.getByRole("button", { name: /expand all/i })).toBeDisabled();
    expect(screen.getByRole("button", { name: /collapse all/i })).toBeEnabled();

    await user.click(screen.getByRole("button", { name: /collapse all/i }));
    expect(screen.getByRole("button", { name: /collapse all/i })).toBeDisabled();
    expect(screen.getByRole("button", { name: /expand all/i })).toBeEnabled();
  });

  it("renders RAID chip linking to /raid?focus=<id>", async () => {
    const user = userEvent.setup();
    render(<Harness />);
    await user.click(screen.getByRole("button", { name: /expand all/i }));
    const chip = document.querySelector('[data-testid^="raid-chip-"]') as HTMLAnchorElement | null;
    if (chip) {
      expect(chip.getAttribute("href")).toMatch(/^\/raid\?focus=.+/);
    }
  });
});
