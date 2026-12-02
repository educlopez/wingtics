import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CATALOG, catalogBySlug } from "../../../src/catalog/items";
import { componentDescription, componentTitle } from "../../../src/catalog/seo";
import { REPO_URL, SITE_OPEN_GRAPH, SITE_URL } from "../../../src/site/meta";
import { ComponentDetail } from "../../../src/views/ComponentDetail";

export function generateStaticParams() {
  return CATALOG.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = catalogBySlug(slug);
  if (!item) return { title: "Components" };
  const url = `/components/${item.slug}`;
  const title = componentTitle(item);
  const description = componentDescription(item);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      ...SITE_OPEN_GRAPH,
      title: `${title} — Wingtics`,
      description,
      url,
    },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = catalogBySlug(slug);
  if (!item) notFound();
  const url = `${SITE_URL}/components/${item.slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@id": `${url}#source`,
    "@type": "SoftwareSourceCode",
    codeRepository: REPO_URL,
    description: componentDescription(item),
    license: "https://opensource.org/licenses/MIT",
    mainEntityOfPage: { "@id": url },
    name: item.title,
    programmingLanguage: "TypeScript",
    runtimePlatform: "React",
    url,
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <ComponentDetail item={item} />
    </>
  );
}
