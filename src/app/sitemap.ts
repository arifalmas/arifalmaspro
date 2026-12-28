import { getPosts } from "@/lib/posts";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.arifalmas.pro";

  const pages = [
    "",
    "/about",
    "/what-i-build",
    "/impact",
    "/blog",
    "/contact",
    "/hire-me",
    "/book",
  ];

  return [
    ...pages.map((path) => ({
      url: `${baseUrl}${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.8,
    })),

    ...getPosts().map((post) => ({
      url: `${baseUrl}${post.path}`,
      lastModified: new Date(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
