import { test, expect } from "@playwright/test";
import { HALLUCINATION_PROMPTS } from "./fixtures/prompts";

const RUNS = 5;
// Lower threshold than relevance/format: this is an explicitly weaker,
// best-effort heuristic check (substring/regex against a small local
// model), not embedding similarity or an LLM judge. See TESTING.md.
const PASS_THRESHOLD = 3;

for (const { id, prompt, description, check } of HALLUCINATION_PROMPTS) {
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
