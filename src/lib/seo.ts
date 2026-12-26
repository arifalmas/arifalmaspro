import type { Metadata } from "next";
import { SITE } from "@/data/site";

type PageSeo = { title: string; description: string; path: string; type?: "website" | "article" };

const OG_IMAGE = { url: "/og-cover.jpg", width: 1200, height: 630 };

/** Title, description, canonical URL and social cards for one page. */
export function pageMetadata({ title, description, path, type = "website" }: PageSeo): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type, siteName: SITE.name, locale: "en_US", images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  };
}
