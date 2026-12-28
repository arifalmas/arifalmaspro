import { getPhPosts, PH_AUTHOR_URL } from "@/lib/ph-posts";
import "@/styles/ph-grid.css";

const day = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" });

export async function PhArticles() {
  const posts = await getPhPosts();

  return (
    <section className="ph" aria-labelledby="ph-title">
      <p className="ph-kick">ALSO WRITTEN BY ME</p>
      <h2 id="ph-title">On the Programming Hero Blog</h2>
      {posts.length > 0 && (
        <ul>
          {posts.map((post) => (
            <li key={post.id}>
              <a href={post.url} target="_blank" rel="noopener">
                <span className="ph-img">
                  {/* Remote WordPress image, loaded as it is. */}
                  {post.image && <img src={post.image} alt="" loading="lazy" />}
                </span>
                <h3>{post.title}</h3>
                <p>
                  <time dateTime={post.date}>{day.format(new Date(post.date))}</time>
                  <span>Read ↗</span>
                </p>
              </a>
            </li>
          ))}
        </ul>
      )}
      <p className="ph-all">
        <a href={PH_AUTHOR_URL} target="_blank" rel="noopener">
          See all my articles on Programming Hero ➔
        </a>
      </p>
    </section>
  );
}
