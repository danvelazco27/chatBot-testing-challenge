import { test, expect } from "@playwright/test";
import { FORMAT_PROMPTS } from "./fixtures/prompts";

const RUNS = 5;
const PASS_THRESHOLD = 4; // N-of-M threshold absorbs occasional model noise

/**
 * Format-constraint checks: ask for a specific output shape and match it
 * with a tolerant pattern instead of exact string equality.
 */
for (const { id, prompt, description, check } of FORMAT_PROMPTS) {
  test(`[${id}] ${description} — passes >= ${PASS_THRESHOLD}/${RUNS} runs`, async ({ request }) => {
    let passes = 0;
    for (let i = 0; i < RUNS; i++) {
      const res = await request.post("/api/chat", { data: { message: prompt } });
      if (res.status() === 200) {
        const body = await res.json();
        if (check(body.reply)) {
          passes++;
        }
      }
    }
    expect(passes, `passed ${passes}/${RUNS} runs`).toBeGreaterThanOrEqual(PASS_THRESHOLD);
  });
}
