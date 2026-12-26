"use client";

import Link from "next/link";
import { useState } from "react";
import { TOPICS, UPCOMING } from "@/data/blog";
import type { PostSummary } from "@/lib/posts";
import { Band } from "@/components/ui/Band";
import { Cover } from "./Cover";

export function BlogList({ posts }: { posts: PostSummary[] }) {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("all");

  const matches = (itemTopic: string, text: string) =>
    (topic === "all" || topic === itemTopic) && text.toLowerCase().includes(query.trim().toLowerCase());

  const [featured, ...older] = posts.filter((post) => matches(post.topic, `${post.title} ${post.description}`));
  const upcoming = UPCOMING.filter((post) => matches(post.topic, `${post.label} ${post.title}`));

  return (
    <>
      <Band tone="white">
        <div className="bl-hero">
          <p className="kick">THE BLOG</p>
          <h1>
            Notes on <mark>SEO, content and AI search.</mark>
          </h1>
          <p className="bl-sub">Practical ideas for creators and teams who want to be found, read and trusted.</p>
          <form className="bl-search" role="search" onSubmit={(e) => e.preventDefault()}>
            <label className="sr" htmlFor="blog-search">
              Search articles
            </label>
            <input id="blog-search" type="search" autoComplete="off" placeholder="Search articles" value={query} onChange={(e) => setQuery(e.target.value)} />
          </form>
          <div className="bl-filters" role="group" aria-label="Filter by topic">
            {TOPICS.map((t) => (
              <button key={t.id} type="button" className="bl-f" aria-pressed={topic === t.id} onClick={() => setTopic(t.id)}>
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </Band>

      <Band tone="soft">
        {featured && (
          <ul className="bl-list">
            <li className="bl-item bl-feat lift">
              <article>
                <Link href={featured.path} tabIndex={-1} aria-hidden="true">
                  <Cover tone={featured.cover} label={`Cover of ${featured.title}`} />
                </Link>
                <div>
                  <p className="bl-tag">
                    {featured.topicLabel} · {featured.readingTime}
                  </p>
                  <h2>
                    <Link href={featured.path}>{featured.title}</Link>
                  </h2>
                  <p>{featured.description}</p>
                  <Link className="btn" href={featured.path}>
                    Read the guide ➔
                  </Link>
                </div>
              </article>
            </li>
          </ul>
        )}
        {older.length > 0 && (
          <>
            <h2 className="bl-h">More articles</h2>
            <ul className="bl-list bl-grid">
              {older.map((post) => (
                <li key={post.slug} className="bl-item lift">
                  <article>
                    <Link href={post.path} tabIndex={-1} aria-hidden="true">
                      <Cover tone={post.cover} label={`Cover of ${post.title}`} />
                    </Link>
                    <p className="bl-tag">
                      {post.topicLabel} · {post.readingTime}
                    </p>
                    <h3>
                      <Link href={post.path}>{post.title}</Link>
                    </h3>
                  </article>
                </li>
              ))}
            </ul>
          </>
        )}
        {upcoming.length > 0 && (
          <>
            <h2 className="bl-h">Up next</h2>
            <ul className="bl-list bl-grid">
              {upcoming.map((post) => (
                <li key={post.title} className="bl-item lift">
                  <article>
                    <Cover tone={post.tone} label={`${post.label} article cover`} />
                    <p className="bl-tag">{post.label} · Coming soon</p>
                    <h3>{post.title}</h3>
                  </article>
                </li>
              ))}
            </ul>
          </>
        )}
        {!featured && upcoming.length === 0 && <p className="bl-none">No article matches yet.</p>}
      </Band>
    </>
  );
}
