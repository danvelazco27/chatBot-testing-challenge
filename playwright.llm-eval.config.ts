import { defineConfig } from "@playwright/test";

/**
 * Non-deterministic evaluation suite against the real model. Requires
 * Ollama running locally with OLLAMA_MODEL pulled. Not part of CI.
 * workers=1/no-parallel to avoid overloading a local model with concurrent
 * generations on low-resource machines.
 */
export default defineConfig({
  testDir: "./tests/llm-eval",
  fullyParallel: false,
  workers: 1,
  reporter: "list",
  // Some tests loop up to 5 sequential real model calls; give slower
  // hardware room instead of racing the timeout.
  timeout: 120_000,
  use: {
    baseURL: "http://localhost:3001",
  },
  webServer: {
    command: "npm run dev:server",
    url: "http://localhost:3001/api/health",
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});
