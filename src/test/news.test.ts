import { describe, expect, it } from "vitest";
import { isNewsRetryDue, NEWS_RETRY_COOLDOWN_MS } from "@/lib/news";

describe("economic calendar retry cooldown", () => {
  it("waits five minutes before retrying a failed calendar request", () => {
    const lastAttempt = Date.parse("2026-12-08T18:00:00.000Z");
    expect(NEWS_RETRY_COOLDOWN_MS).toBe(300_000);
    expect(isNewsRetryDue(lastAttempt, lastAttempt + 299_999)).toBe(false);
    expect(isNewsRetryDue(lastAttempt, lastAttempt + 300_000)).toBe(true);
  });
});