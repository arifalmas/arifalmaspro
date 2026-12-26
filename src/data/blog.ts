/* Posts live in content/blog/*.mdx. Only the filters and teasers are set here. */
export const TOPICS = [
  { id: "all", label: "All" },
  { id: "seo", label: "SEO" },
  { id: "content", label: "Content" },
  { id: "community", label: "Community" },
  { id: "ai", label: "AI" },
  { id: "branding", label: "Branding" },
];

export type CoverTone = "orange" | "ink" | "soft";

export const UPCOMING: { topic: string; label: string; title: string; tone: CoverTone }[] = [
  { topic: "content", label: "Content", title: "How to plan a content calendar that survives real work", tone: "ink" },
  { topic: "community", label: "Community", title: "What moderating a learning community teaches you", tone: "soft" },
  { topic: "ai", label: "AI", title: "Using AI to research without publishing generic text", tone: "orange" },
  { topic: "branding", label: "Branding", title: "Personal branding: consistency before reach", tone: "ink" },
];
