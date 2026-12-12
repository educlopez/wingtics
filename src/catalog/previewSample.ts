import { mockQuery } from "@wingtics/connector-mock";
import { resolveRange, type AnalyticsQuery } from "@wingtics/core";

const SAMPLE_DATE = "2026-09-01T12:00:00Z";

export function queryPreviewSample(query: AnalyticsQuery) {
  // Static HTML can be hydrated on a different UTC day. Resolve presets against
  // the sample date so the date labels and mock seed agree on both sides.
  const { from, to } = resolveRange(query.range, new Date(SAMPLE_DATE));
  return mockQuery({ ...query, range: { from, to } }, { profile: "full", seed: 11 });
}
