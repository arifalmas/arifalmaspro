import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";
import { getPosts } from "@/lib/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/what-i-build", "/impact", "/blog", "/contact"];
  return [
    ...pages.map((path) => ({ url: `${SITE.url}${path}` })),
    ...getPosts().map((post) => ({ url: `${SITE.url}${post.path}`, lastModified: post.date })),
  ];
}
