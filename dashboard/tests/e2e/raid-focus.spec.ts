import { test, expect, type Page } from "@playwright/test";

async function openGanttChips(page: Page, n = 1) {
  await page.goto("/roadmap");
  await page.getByRole("button", { name: /expand all/i }).click();
  const chips = page.locator("[data-raid-chip]");
  await expect.poll(() => chips.count()).toBeGreaterThanOrEqual(n);
  return chips;
}

test.describe("RAID chip navigation from Gantt", () => {
  test("clicking a chip navigates, scrolls, marks aria-current, then clears focus param", async ({
    page,
  }) => {
    const chips = await openGanttChips(page, 1);
    const chip = chips.first();
    const focusId = await chip.getAttribute("data-raid-chip");
    expect(focusId).toBeTruthy();

    await chip.click();
    await expect(page).toHaveURL(new RegExp(`/raid\\?focus=${focusId}`));

    const current = page.locator('[aria-current="true"]');
    await expect(current).toHaveCount(1);
    await expect(current).toHaveAttribute("data-raid-id", focusId!);

    const inView = await current.evaluate((el) => {
      const r = el.getBoundingClientRect();
      return r.top >= 0 && r.bottom <= window.innerHeight + 1;
    });
    expect(inView).toBe(true);

    // URL focus param is cleared shortly after the effect runs.
    await expect(page).toHaveURL(/\/raid(\?)?$/, { timeout: 3000 });
  });

  test("rapid consecutive focus URLs: newest wins, highlight matches latest, URL cleared once", async ({
    page,
  }) => {
    // Seed ids from the Gantt, then drive the /raid route directly to model
    // rapid same-page focus changes (a single chip click leaves /roadmap).
    const chips = await openGanttChips(page, 2);
    const ids = await chips.evaluateAll((els) =>
      Array.from(new Set(els.map((e) => e.getAttribute("data-raid-chip") ?? ""))).filter(Boolean),
    );
    test.skip(ids.length < 2, "Need at least 2 distinct RAID chips");
    const [a, b, c] = [ids[0], ids[1], ids[2] ?? ids[1]];

    const focusClears: string[] = [];
    page.on("framenavigated", (f) => {
      const u = f.url();
      if (/\/raid(\?|$)/.test(u) && !u.includes("focus=")) focusClears.push(u);
    });

    // First landing establishes the /raid session.
    await page.goto(`/raid?focus=${a}`);
    // Fire the next two focus changes without awaiting network — the router
    // reacts to the URL synchronously in the client.
    await page.evaluate(
      ([nextB, nextC]) => {
        history.pushState(null, "", `/raid?focus=${nextB}`);
        dispatchEvent(new PopStateEvent("popstate"));
        history.pushState(null, "", `/raid?focus=${nextC}`);
        dispatchEvent(new PopStateEvent("popstate"));
      },
      [b, c],
    );

    // Wait for the router to settle to the cleared URL.
    await expect(page).toHaveURL(/\/raid(\?)?$/, { timeout: 3000 });

    const current = page.locator('[aria-current="true"]');
    await expect(current).toHaveCount(1);
    await expect(current).toHaveAttribute("data-raid-id", c);

    // Idle briefly to make sure no delayed clear fires afterward.
    await page.waitForTimeout(500);
    expect(focusClears.length).toBeLessThanOrEqual(1);
  });
});
