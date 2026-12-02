import type { Metadata } from "next";
import { SITE_OPEN_GRAPH } from "../../src/site/meta";
import { DemoPlatform } from "../../src/views/DemoPlatform";

const DESCRIPTION =
  "A working analytics platform built from Wingtics widgets. Switch the connector and watch which metrics each provider can answer.";

export const metadata: Metadata = {
  title: "Demo",
  description: DESCRIPTION,
  alternates: { canonical: "/demo" },
  openGraph: {
    ...SITE_OPEN_GRAPH,
    title: "Demo — Wingtics",
    description: DESCRIPTION,
    url: "/demo",
  },
};

export default function Page() {
  return <DemoPlatform />;
}
