import { unstable_cache } from "next/cache";

/** My articles on the Programming Hero Blog, read from its public WordPress API. */
const API = process.env.PH_API_URL ?? "https://learn.programming-hero.com/wp-json/wp/v2";
const AUTHOR_ID = 7;
export const PH_AUTHOR_URL = "https://learn.programming-hero.com/author/arifalmas/";

export type PhPost = { id: number; title: string; url: string; date: string; image: string };

type WpPost = { id: number; date: string; link: string; title: { rendered: string }; featured_media: number };
type WpMedia = { id: number; source_url: string };

const NAMED: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', nbsp: " " };
const decode = (text: string) =>
  text
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&(amp|lt|gt|quot|nbsp);/g, (_, name) => NAMED[name]);

async function get<T>(path: string): Promise<T> {
  const response = await fetch(`${API}${path}`, { cache: "no-store", signal: AbortSignal.timeout(10_000) });
  if (!response.ok) throw new Error(`PH blog API: ${response.status}`);
  return response.json();
}

// Only the few fields below are cached; the raw API reply is too large for the Next.js cache.
const load = unstable_cache(
  async (): Promise<PhPost[]> => {
    const posts = await get<WpPost[]>(`/posts?author=${AUTHOR_ID}&per_page=12`);
    const ids = posts.map((post) => post.featured_media).filter(Boolean);
    const media = ids.length ? await get<WpMedia[]>(`/media?include=${ids.join(",")}&per_page=12`).catch(() => []) : [];
    const images = new Map(media.map((item) => [item.id, item.source_url]));
    return posts.map((post) => ({
      id: post.id,
      title: decode(post.title.rendered),
      url: post.link,
      date: post.date,
      image: images.get(post.featured_media) ?? "",
    }));
  },
  ["ph-posts"],
  { revalidate: 3600 },
);

/** An empty list, never a broken page, if the PH blog cannot be reached. */
export const getPhPosts = () => load().catch((): PhPost[] => []);
