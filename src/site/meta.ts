import type { Metadata } from "next";

/** Canonical origin. Every absolute URL on the site is built from this. */
export const SITE_URL = "https://wingtics.com";

export const SITE_NAME = "Wingtics";

export const SITE_TAGLINE = "One dashboard. Any analytics tool.";

export const SITE_DESCRIPTION =
  "Provider-agnostic analytics widgets for React. Connect Vercel, Plausible, GA4, Umami, or PostHog and keep the same dashboard.";

export const REPO_URL = "https://github.com/educlopez/wingtics";

export const SITE_OPEN_GRAPH = {
  images: [
    {
      alt: "Wingtics — one dashboard, any analytics tool",
      height: 630,
      url: `${SITE_URL}/opengraph-image`,
      width: 1200,
    },
  ],
  type: "website",
} satisfies NonNullable<Metadata["openGraph"]>;
