import { afterEach, beforeEach, vi } from "vitest";
import { cleanup } from "@testing-library/react";

process.env.TZ = "America/Sao_Paulo";

// Posts date themselves from "today" at import time, so every test starts
// from the same clock, an empty phone and a known refresh seed.
export const NOW = "2026-12-07T12:00:00Z";
export const SEED = "12345";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
  useRouter: () => ({ back: vi.fn(), push: vi.fn() }),
}));

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date(NOW));
  localStorage.clear();
  sessionStorage.clear();
  sessionStorage.setItem("eternos-seed", SEED);
  window.scrollTo = vi.fn() as never;
  vi.resetModules();
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});
