import type { MetadataRoute } from "next";
import { siteOrigin } from "@/lib/site-metadata";
import { nav } from "@/lib/site-navigation";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = await siteOrigin();

  return nav.map(([, href]) => ({ url: new URL(href.split("#")[0] ?? "/", origin).href }));
}
