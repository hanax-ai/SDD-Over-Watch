import { test, expect } from "@playwright/test";

test.describe("Visual regression — Gantt & RAID", () => {
  test.beforeEach(async ({ page }) => {
    await page.addStyleTag({
      content:
        "*,*::before,*::after{transition:none!important;animation:none!important;caret-color:transparent!important}",
    });
  });

  test("Gantt rows — collapsed default state", async ({ page }) => {
    await page.goto("/roadmap");
    const gantt = page.getByTestId("gantt-card");
    await expect(gantt).toBeVisible();
    await expect(gantt).toHaveScreenshot("gantt-collapsed.png");
  });

  test("Gantt rows — fully expanded state", async ({ page }) => {
    await page.goto("/roadmap");
    await page.getByRole("button", { name: /expand all/i }).click();
    const gantt = page.getByTestId("gantt-card");
    await expect(gantt).toBeVisible();
    await expect(gantt).toHaveScreenshot("gantt-expanded.png");
  });

  test("Expand / Collapse control states", async ({ page }) => {
    await page.goto("/roadmap");
    const expandBtn = page.getByRole("button", { name: /expand all/i });
    const collapseBtn = page.getByRole("button", { name: /collapse all/i });
    const controls = expandBtn.locator("xpath=..");
    await expect(controls).toHaveScreenshot("controls-default.png");
    await expandBtn.click();
    await expect(collapseBtn).toBeEnabled();
    await expect(controls).toHaveScreenshot("controls-all-expanded.png");
    await collapseBtn.click();
    await expect(expandBtn).toBeEnabled();
    await expect(controls).toHaveScreenshot("controls-all-collapsed.png");
  });

  test("RAID highlight ring on focused record", async ({ page }) => {
    await page.goto("/roadmap");
    await page.getByRole("button", { name: /expand all/i }).click();
    const chip = page.locator("[data-raid-chip]").first();
    const focusId = await chip.getAttribute("data-raid-chip");
    await chip.click();
    const highlighted = page.locator(`[data-raid-id="${focusId}"][aria-current="true"]`);
    await expect(highlighted).toBeVisible();
    await expect(highlighted).toHaveScreenshot("raid-highlight-ring.png");
  });
});
