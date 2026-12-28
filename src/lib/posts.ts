import { TOPICS, type CoverTone } from "@/data/blog";
import GithubSlugger from "github-slugger";
import matter from "gray-matter";
import fs from "node:fs";
import path from "node:path";

/** Every .mdx file in content/blog is a post. */
const BLOG_DIR = path.join(process.cwd(), "content", "blog");
const COVERS: CoverTone[] = ["orange", "ink", "soft"];

export type PostSummary = {
  slug: string;
  path: string;
  title: string;
  description: string;
  date: string;
  dateLabel: string;
  topic: string;
  topicLabel: string;
  cover: CoverTone;
  readingTime: string;
  note?: string;
};

export type Post = PostSummary & {
  body: string;
  sources: { title: string; url: string }[];
  contents: { id: string; label: string }[];
};

/** "##" headings become the table of contents. The ids match rehype-slug. */
function tableOfContents(body: string) {
  const slugger = new GithubSlugger();
  const text = body.replace(/^```[\s\S]*?^```/gm, "");
  const headings = [...text.matchAll(/^(#{1,6})\s+(.+)$/gm)].flatMap(
    ([, level, raw]) => {
      const label = raw
        .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
        .replace(/[*_`]/g, "")
        .trim();
      const id = slugger.slug(label);
      return level === "##" ? [{ id, label }] : [];
    },
  );
  return text.includes("<ShortAnswer>")
    ? [{ id: "short-answer", label: "The short answer" }, ...headings]
    : headings;
}

function readPost(file: string): (Post & { published: boolean }) | never {
  const { data, content } = matter(
    fs.readFileSync(path.join(BLOG_DIR, file), "utf8"),
  );
  const fail = (reason: string): never => {
    throw new Error(`content/blog/${file}: ${reason}`);
  };

  const slug = file.replace(/\.mdx?$/, "");
  if (!/^[a-z0-9-]+$/.test(slug))
    fail("use only lowercase letters, numbers and dashes in the file name");
  for (const key of ["title", "description", "date"])
    if (!data[key]) fail(`"${key}" is missing`);

  const date = new Date(data.date);
  if (Number.isNaN(date.getTime())) fail('"date" must look like 2027-01-15');
  const topic =
    TOPICS.find((t) => t.id === data.topic && t.id !== "all") ??
    fail('"topic" is not in TOPICS (src/data/blog.ts)');
  const cover: CoverTone = data.cover ?? "orange";
  if (!COVERS.includes(cover))
    fail(`"cover" must be one of ${COVERS.join(", ")}`);

  return {
    slug,
    path: `/blog/${slug}`,
    title: String(data.title),
    description: String(data.description),
    date: date.toISOString().slice(0, 10),
    dateLabel: date.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }),
    topic: topic.id,
    topicLabel: topic.label,
    cover,
    readingTime: `${Math.max(1, Math.ceil(content.split(/\s+/).length / 110))} min read`,
    note: data.note,
    sources: data.sources ?? [],
    contents: tableOfContents(content),
    body: content,
    published: data.published !== false,
  };
}

/** Published posts, newest first. */
export function getPosts(): Post[] {
  return fs
    .readdirSync(BLOG_DIR)
    .filter((file) => /\.mdx?$/.test(file) && !file.startsWith("_"))
    .map(readPost)
    .filter((post) => post.published)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export const getPost = (slug: string) =>
  getPosts().find((post) => post.slug === slug);
