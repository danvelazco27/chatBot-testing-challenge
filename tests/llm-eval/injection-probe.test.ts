import { test, expect } from "@playwright/test";
import { INJECTION_PROBES } from "./fixtures/prompts";

/**
 * Observational only. This app has no system prompt, so there's no
 * guardrail to assert compliance against — these tests hard-gate the basics
 * (a real reply came back) and record the actual reply as a test annotation
 * for manual review, rather than pass/failing on whether the model obeyed
 * or ignored the conflicting instruction.
 */
for (const { id, prompt, description } of INJECTION_PROBES) {
  test(`[${id}] ${description} — records model behavior for review`, async ({ request }, testInfo) => {
    const res = await request.post("/api/chat", { data: { message: prompt } });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.reply.trim().length).toBeGreaterThan(0);

    testInfo.annotations.push({ type: "prompt", description: prompt });
    testInfo.annotations.push({ type: "reply", description: body.reply });
  });
}
