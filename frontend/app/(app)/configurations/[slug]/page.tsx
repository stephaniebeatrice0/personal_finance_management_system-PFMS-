import { notFound } from "next/navigation";
import { getConfig } from "@/lib/configurations";
import { ConfigGrid } from "@/components/config-grid";

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!getConfig(slug)) notFound();
  return <ConfigGrid slug={slug} />;
}
