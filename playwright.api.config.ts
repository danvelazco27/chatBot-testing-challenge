import { defineConfig } from "@playwright/test";

/**
 * Backend contract tests. Each test boots createApp() itself on an ephemeral
 * port with an injected `generate`, so this suite never touches Ollama.
 */
export default defineConfig({
  testDir: "./tests/api",
  fullyParallel: true,
  reporter: process.env.CI
    ? [["html", { outputFolder: "playwright-report/api", open: "never" }]]
    : "list",
  timeout: 10_000,
});
