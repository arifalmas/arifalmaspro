import { evaluate } from "@mdx-js/mdx";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import * as runtime from "react/jsx-runtime";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { Cover } from "@/components/blog/Cover";
import { mdxComponents } from "@/components/blog/mdx";
import { ReadingProgress } from "@/components/blog/ReadingProgress";
import { Band } from "@/components/ui/Band";
import { JsonLd } from "@/components/ui/JsonLd";
import { SITE } from "@/data/site";
import { getPost, getPosts } from "@/lib/posts";
import { breadcrumbSchema, PERSON_ID } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return pageMetadata({ title: `${post.title} · Arif Almas`, description: post.description, path: post.path, type: "article" });
}

export default async function ArticlePage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  const { default: Content } = await evaluate(post.body, {
    ...runtime,
    remarkPlugins: [remarkGfm],
    rehypePlugins: [rehypeSlug],
  });

  const [lead, ...rest] = post.title.split(": ");
  const posting = {
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: `${SITE.url}/og-cover.jpg`,
    datePublished: post.date,
    dateModified: post.date,
    author: { "@id": PERSON_ID },
    mainEntityOfPage: `${SITE.url}${post.path}`,
    citation: post.sources.map((source) => source.url),
  };

  return (
    <div className="pg-blog bl-art">
      <ReadingProgress />
      <Band tone="white">
        <article>
          <nav className="bl-crumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link> / <Link href="/blog">Blog</Link> / <span>{post.topicLabel}</span>
          </nav>
          {post.note && <p className="bl-draft">{post.note}</p>}
          <h1>
            {rest.length ? (
              <>
                {lead}: <mark>{rest.join(": ")}</mark>
              </>
            ) : (
              lead
            )}
          </h1>
          <p className="bl-meta">
            <span className="bl-ava" aria-hidden="true">AA</span>
            <span>
              By{" "}
              <Link href="/about" rel="author">
                Arif Almas
              </Link>
              <br />
              <time dateTime={post.date}>{post.dateLabel}</time> · {post.readingTime}
            </span>
          </p>
          <Cover tone={post.cover} label="Search bar and result lines" />

          {post.contents.length > 1 && (
            <nav className="bl-toc" aria-label="Contents">
              <p className="lab">In this article</p>
              <ol>
                {post.contents.map(({ id, label }) => (
                  <li key={id}>
                    <a href={`#${id}`}>{label}</a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <div className="bl-body">
            <Content components={mdxComponents} />
          </div>

          {post.sources.length > 0 && (
            <section className="bl-src">
              <h2>Sources</h2>
              <ul>
                {post.sources.map((source) => (
                  <li key={source.url}>
                    <a href={source.url}>{source.title}</a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <aside className="bl-author">
            <span className="bl-ava" aria-hidden="true">AA</span>
            <div>
              <h3>Arif Almas</h3>
              <p>Growth and content strategist from Bangladesh, working across SEO, education and community.</p>
              <Link href="/about">More about Arif →</Link>
            </div>
          </aside>
        </article>
      </Band>
      <JsonLd graph={[posting, breadcrumbSchema([{ name: "Blog", path: "/blog" }, { name: post.title, path: post.path }])]} />
    </div>
  );
}
