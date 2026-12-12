import { mockQuery } from "@wingtics/connector-mock";
import { afterEach, expect, test, vi } from "vitest";
import { queryPreviewSample } from "./previewSample";

afterEach(() => vi.useRealTimers());

test.each(["30d", "7d", "24h"] as const)(
  "keeps the %s preview identical across UTC midnight",
  (range) => {
    vi.useFakeTimers();
    const query = { range, metrics: ["visitors"], granularity: "day" } as const;
    const sampleQuery = { ...query, metrics: [...query.metrics] };
    vi.setSystemTime(new Date("2026-12-11T23:59:53Z"));
    const before = queryPreviewSample(sampleQuery);
    const liveClockBefore = mockQuery(sampleQuery);
    vi.setSystemTime(new Date("2026-12-12T00:00:08Z"));
    expect(queryPreviewSample(sampleQuery)).toEqual(before);
    expect(before.series.length).toBeGreaterThan(0);
    if (range !== "24h") expect(mockQuery(sampleQuery).series).not.toEqual(liveClockBefore.series);
  },
);

test("keeps explicitly selected dates", () => {
  const range = { from: "2026-09-05", to: "2026-09-07" };
  const result = queryPreviewSample({ range, metrics: ["visitors"], granularity: "day" });
  expect(result.series.map((point) => point.date.slice(0, 10))).toEqual([
    "2026-09-05",
    "2026-09-06",
    "2026-09-07",
  ]);
});
