import { BlogList } from "@/components/blog/BlogList";
import { CareerPicks } from "@/components/blog/CareerPicks";
import { PhArticles } from "@/components/blog/PhArticles";
import { Band } from "@/components/ui/Band";
import { JsonLd } from "@/components/ui/JsonLd";
import { LINKS, SITE } from "@/data/site";
import { getPosts } from "@/lib/posts";
import { breadcrumbSchema, PERSON_ID } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const title = "The Growth Journal | SEO, Content & AI – Arif Almas";
const description = "Insights on SEO, content strategy, AI search and community building by Arif Almas.";

export const metadata = pageMetadata({ title, description, path: "/blog" });

// Rebuild hourly so new Programming Hero articles appear without a deploy.
export const revalidate = 3600;

export default function BlogPage() {
  const posts = getPosts().map(({ body, sources, contents, ...summary }) => summary);
  const blog = {
    "@type": "Blog",
    url: `${SITE.url}/blog`,
    name: "Arif Almas Blog",
    description,
    author: { "@id": PERSON_ID },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: `${SITE.url}${post.path}`,
      datePublished: post.date,
    })),
  };

  return (
    <div className="pg-blog">
      <BlogList posts={posts} />
      <CareerPicks />
      <PhArticles />
      <Band tone="dark">
        <h2 className="bl-h">Have a topic in mind?</h2>
        <p className="bl-c">Tell me what you want explained next.</p>
        <p className="bl-c">
          <a className="btn" href={LINKS.linkedin} target="_blank" rel="me noopener">
            Message me on LinkedIn ➔
          </a>
        </p>
      </Band>
      <JsonLd graph={[blog, breadcrumbSchema([{ name: "Blog", path: "/blog" }])]} />
    </div>
  );
}
