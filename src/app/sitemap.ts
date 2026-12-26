import type { MetadataRoute } from "next";
import { nav, policies, siteUrl } from "@/data/site";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return [...nav.map((n) => n.href), "/book/", ...policies.map((p) => p.href)].map((p) => ({ url: siteUrl + p }));
}
