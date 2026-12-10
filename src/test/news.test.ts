import { describe, expect, it } from "vitest";
import { isNewsRetryDue, NEWS_RETRY_COOLDOWN_MS, parseFeed } from "@/lib/news";

describe("economic calendar retry cooldown", () => {
  it("waits five minutes before retrying a failed calendar request", () => {
    const lastAttempt = Date.parse("2026-12-08T18:00:00.000Z");
    expect(NEWS_RETRY_COOLDOWN_MS).toBe(300_000);
    expect(isNewsRetryDue(lastAttempt, lastAttempt + 299_999)).toBe(false);
    expect(isNewsRetryDue(lastAttempt, lastAttempt + 300_000)).toBe(true);
  });
});

describe("economic calendar feed normalization", () => {
  it("parses the alternate provider’s wrapped event format", () => {
    expect(parseFeed({
      events: [{
        title: "Core CPI MoM",
        currency: "usd",
        time: "2026-12-10T13:30:00.000Z",
        impact: "high",
        forecast: "0.2%",
        previous: "0.3%",
      }],
    })).toEqual([{
      title: "Core CPI MoM",
      country: "USD",
      time: Date.parse("2026-12-10T13:30:00.000Z"),
      impact: "High",
      forecast: "0.2%",
      previous: "0.3%",
    }]);
  });

  it("continues to parse the original array format", () => {
    expect(parseFeed([{
      title: "US CPI",
      country: "USD",
      date: "2026-12-10T13:30:00.000Z",
      impact: "High",
      forecast: "0.2%",
      previous: "0.3%",
    }])).toHaveLength(1);
  });
});