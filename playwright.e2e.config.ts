import { defineConfig, devices } from "@playwright/test";

/**
 * Browser-driven UI tests. Most specs mock /api/chat via page.route(), so
 * Ollama isn't required except for specs tagged @smoke (see npm scripts).
 */
export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  // Single worker: on a constrained machine (low core/RAM count, Ollama's
  // model resident in memory) two parallel Chromium workers compete hard
  // enough for CPU/RAM to make otherwise-passing tests time out. Observed
  // directly: load average hit ~19 on a 4-core box with 2 workers, causing
  // real (non-flaky-in-the-usual-sense) failures; serial execution fixed
  // it. This is the same "avoid heavy parallel processes" guidance the
  // main README already gives for low-resource machines.
  workers: 1,
  reporter: process.env.CI
    ? [["html", { outputFolder: "playwright-report/e2e", open: "never" }]]
    : "list",
  // One retry absorbs any remaining transient browser-launch flakiness; a
  // genuinely broken test still fails after retrying.
  retries: 1,
  use: {
    baseURL: "http://localhost:5173",
    ...devices["Desktop Chrome"],
  },
  webServer: {
    command: "npm run dev",
    url: "http://localhost:5173",
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});
