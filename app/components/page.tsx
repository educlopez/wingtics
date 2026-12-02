import type { Metadata } from "next";
import { CATALOG_GROUPS, catalogInGroup } from "../../src/catalog/items";
import { SITE_OPEN_GRAPH, SITE_URL } from "../../src/site/meta";
import { ComponentsIndex } from "../../src/views/ComponentsIndex";

export const metadata: Metadata = {
  title: "Components",
  description: "Wingtics charts by type — live demos, variants, and install commands.",
  alternates: { canonical: "/components" },
  openGraph: {
    ...SITE_OPEN_GRAPH,
    title: "Components — Wingtics",
    description: "Wingtics charts by type — live demos, variants, and install commands.",
    url: "/components",
  },
};

export default function Page() {
  const url = `${SITE_URL}/components`;
  const items = CATALOG_GROUPS.flatMap((group) => catalogInGroup(group.id));
  const data = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      name: item.title,
      position: index + 1,
      url: `${url}/${encodeURIComponent(item.slug)}`,
    })),
    name: "Wingtics components",
    numberOfItems: items.length,
    url,
  };

  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(data).replace(/</g, "\\u003c"),
        }}
        type="application/ld+json"
      />
      <ComponentsIndex />
    </>
  );
}
