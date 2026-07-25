import { test, expect, type ConsoleMessage } from "@playwright/test";

// React hydration errors are logged as console errors with specific
// substrings. We fail any hard-reload scenario that emits one.
const HYDRATION_MARKERS = [
  "Hydration failed",
  "hydrating",
  "did not match",
  "Text content does not match",
  "server-rendered HTML",
  "Minified React error #418", // hydration text mismatch
  "Minified React error #423", // hydration failed
  "Minified React error #425", // text content mismatch
];

function watchForHydrationErrors(page: import("@playwright/test").Page) {
  const errors: string[] = [];
  const handler = (msg: ConsoleMessage) => {
    if (msg.type() !== "error") return;
    const text = msg.text();
    if (HYDRATION_MARKERS.some((m) => text.includes(m))) errors.push(text);
  };
  page.on("console", handler);
  page.on("pageerror", (err) => {
    if (HYDRATION_MARKERS.some((m) => err.message.includes(m))) {
      errors.push(err.message);
    }
  });
  return errors;
}

test.describe("Hard-reload hydration", () => {
  test("roadmap with persisted expanded Gantt state hydrates without errors", async ({
    page,
  }) => {
    // Establish a non-default expanded state by driving the UI first.
    await page.goto("/roadmap", { waitUntil: "networkidle" });
    await page.getByRole("button", { name: /expand all/i }).click();
    // Poll until the persistence effect writes sessionStorage.
    const stored = await page.waitForFunction(
      () => window.sessionStorage.getItem("sdd-overwatch:roadmap-state:v1"),
      null,
      { timeout: 3000 },
    );
    expect(await stored.jsonValue()).toBeTruthy();

    // Hard reload the route so the server render sees the URL fresh while
    // sessionStorage holds the persisted expanded tree.
    const errors = watchForHydrationErrors(page);
    await page.reload({ waitUntil: "networkidle" });

    // Gantt is present and the persisted expanded state is applied post-hydration.
    await expect(page.getByTestId("gantt-card")).toBeVisible();
    await expect(
      page.getByRole("button", { name: /collapse all/i }),
    ).toBeEnabled();

    expect(errors, `hydration errors: ${errors.join(" | ")}`).toHaveLength(0);
  });

  test("/raid?focus=assumption-1 hard reload hydrates without errors", async ({
    page,
  }) => {
    const errors = watchForHydrationErrors(page);
    await page.goto("/raid?focus=assumption-1", { waitUntil: "networkidle" });

    // Focus resolves, tab switches to Assumptions, and the record is highlighted.
    const current = page.locator('[aria-current="true"]');
    await expect(current).toHaveCount(1, { timeout: 3000 });
    await expect(current).toHaveAttribute("data-raid-id", "assumption-1");

    // URL focus param is cleared after handling.
    await expect(page).toHaveURL(/\/raid(\?)?$/, { timeout: 3000 });

    expect(errors, `hydration errors: ${errors.join(" | ")}`).toHaveLength(0);
  });
});
