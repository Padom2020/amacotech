import { notFound } from "next/navigation";

import { isSitePageSlug, StandardPage } from "@/features/site/standard-page";

export default async function Page({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;

  if (!isSitePageSlug(slug)) notFound();

  return <StandardPage slug={slug} />;
}
