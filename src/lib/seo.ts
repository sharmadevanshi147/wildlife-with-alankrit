import type { Metadata } from "next";
import { siteName } from "@/data/site";

export function meta(title: string, description: string, path: string): Metadata {
  return {
    title, description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | ${siteName}`, description, url: path, siteName, type: "website", locale: "en_IN", images: [{ url: "/og.jpg", width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image" },
  };
}
