import { Cover } from "@/components/blog/Cover";
import "@/styles/ph-grid.css";

const BASE = "https://learn.programming-hero.com";

/** Hand-picked career and learning reads on the Programming Hero Blog. Edit this list to change them. */
const PICKS = [
  { title: "The Roadmap to Success for University Students in the AI Era", slug: "university-student-career-roadmap", tag: "Career roadmap", tone: "orange" },
  { title: "Should I Learn Programming or AI in 2027?", slug: "should-i-learn-programming-or-ai-in-2027", tag: "Learning", tone: "ink" },
  { title: "How to Become a Better Software Engineer in 2027?", slug: "how-to-become-a-better-software-engineer-in-2027", tag: "Career growth", tone: "soft" },
  { title: "Programming in 2026: Does AI Change Everything?", slug: "programming-in-2026-ai-developer-career", tag: "Written by me", tone: "orange" },
] as const;

export function CareerPicks() {
  return (
    <section className="ph ph4" aria-labelledby="picks-title">
      <p className="ph-kick">CAREER AND LEARNING</p>
      <h2 id="picks-title">Four reads to plan your next step</h2>
      <ul>
        {PICKS.map((post) => (
          <li key={post.slug}>
            <a href={`${BASE}/${post.slug}/`} target="_blank" rel="noopener">
              <Cover tone={post.tone} label="" />
              <h3>{post.title}</h3>
              <p>
                {post.tag}
                <span>Read on PH ↗</span>
              </p>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
