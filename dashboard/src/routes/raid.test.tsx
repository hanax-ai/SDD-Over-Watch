import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, act, fireEvent } from "@testing-library/react";

import { RAID_ITEMS } from "@/lib/overwatch-data";

const useSearchMock = vi.fn<() => { focus?: string }>(() => ({}));
const navigateMock = vi.fn();

vi.mock("@tanstack/react-router", () => ({
  createFileRoute: () => (config: any) => ({
    ...config,
    useSearch: () => useSearchMock(),
  }),
  useNavigate: () => navigateMock,
  Link: ({ children, ...rest }: any) => <a {...rest}>{children}</a>,
}));

// Import after the mock so createFileRoute picks it up.
import { Route } from "@/routes/raid";

const RaidPage = (Route as any).component as React.ComponentType;

beforeEach(() => {
  useSearchMock.mockReset();
  navigateMock.mockReset();
  useSearchMock.mockReturnValue({});
});

describe("RAID focus handling", () => {
  it("focuses, highlights, scrolls, and clears the focus param", async () => {
    vi.useFakeTimers();
    const target = RAID_ITEMS[0];
    useSearchMock.mockReturnValue({ focus: target.id });
    const scrollSpy = vi.fn();
    Element.prototype.scrollIntoView = scrollSpy;

    render(<RaidPage />);

    // Brief loading indicator appears immediately while the row is located.
    expect(screen.getByTestId("raid-focus-loading")).toBeTruthy();

    // scrollIntoView + highlight applied after the 220ms delay.
    await act(async () => {
      vi.advanceTimersByTime(230);
    });
    expect(scrollSpy).toHaveBeenCalled();
    const highlighted = document.querySelector('[aria-current="true"]');
    expect(highlighted).not.toBeNull();
    expect(highlighted!.textContent).toContain(target.identifier);

    // URL param cleared shortly after
    await act(async () => {
      vi.advanceTimersByTime(100);
    });
    expect(navigateMock).toHaveBeenCalledWith(
      expect.objectContaining({ search: {}, replace: true }),
    );

    // Highlight fades after ~2.8s
    await act(async () => {
      vi.advanceTimersByTime(3000);
    });
    expect(document.querySelector('[aria-current="true"]')).toBeNull();

    vi.useRealTimers();
  });

  it("shows unavailable state and clears URL when focus id is unknown", async () => {
    vi.useFakeTimers();
    useSearchMock.mockReturnValue({ focus: "does-not-exist" });

    render(<RaidPage />);

    const banner = screen.getByTestId("raid-focus-missing");
    expect(banner).toHaveTextContent("does-not-exist");
    expect(banner).toHaveTextContent(/unavailable/i);

    // No RAID card should be marked current
    expect(document.querySelector('[aria-current="true"]')).toBeNull();

    await act(async () => {
      vi.advanceTimersByTime(50);
    });
    expect(navigateMock).toHaveBeenCalledWith(
      expect.objectContaining({ search: {}, replace: true }),
    );

    // Dismiss button removes the banner
    fireEvent.click(screen.getByRole("button", { name: /dismiss/i }));
    expect(screen.queryByTestId("raid-focus-missing")).toBeNull();

    vi.useRealTimers();
  });

  it("handles rapid consecutive focus changes: only the newest wins, URL cleared once", async () => {
    vi.useFakeTimers();
    const risks = RAID_ITEMS.filter((r) => r.type === "risk");
    const [a, b, c] = [risks[0], risks[1] ?? risks[0], risks[2] ?? risks[0]];

    useSearchMock.mockReturnValue({ focus: a.id });
    const { rerender } = render(<RaidPage />);

    // Rapid consecutive focus changes before any timer fires.
    useSearchMock.mockReturnValue({ focus: b.id });
    rerender(<RaidPage />);
    useSearchMock.mockReturnValue({ focus: c.id });
    rerender(<RaidPage />);

    // Advance past the 220ms scroll/highlight timer so the newest focus lands.
    await act(async () => {
      vi.advanceTimersByTime(230);
    });

    // Only the newest focus is highlighted.
    const highlighted = document.querySelectorAll('[aria-current="true"]');
    expect(highlighted).toHaveLength(1);
    expect(highlighted[0].textContent).toContain(c.identifier);

    // Advance past the URL clear timer; only the latest effect's timer survives.
    await act(async () => {
      vi.advanceTimersByTime(300);
    });

    // Simulate the router consuming the cleared search.
    useSearchMock.mockReturnValue({});
    rerender(<RaidPage />);

    // URL cleared exactly once — earlier timers were cancelled by cleanup.
    expect(navigateMock).toHaveBeenCalledTimes(1);
    expect(navigateMock).toHaveBeenCalledWith(
      expect.objectContaining({ search: {}, replace: true }),
    );

    vi.useRealTimers();
  });
});
