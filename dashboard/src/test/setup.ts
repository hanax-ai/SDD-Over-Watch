import "@testing-library/jest-dom/vitest";
import { vi } from "vitest";

// jsdom lacks scrollIntoView
if (!Element.prototype.scrollIntoView) {
  Element.prototype.scrollIntoView = vi.fn();
}
