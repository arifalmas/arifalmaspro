"use client";

import { CountUp } from "@/components/ui/CountUp";
import { BLOG_METRICS } from "@/data/home";
import { LINKS } from "@/data/site";
import { prefersReducedMotion, useInView } from "@/lib/useInView";
import { useEffect, useState } from "react";

export function PublishStats() {
  const [active, setActive] = useState(0);
  const [taps, setTaps] = useState(0);
  const [ref, inView] = useInView < HTMLElement > (0.3);

  // Rotate through the numbers until the visitor picks one.
  useEffect(() => {
    if (!inView || taps > 0 || prefersReducedMotion()) return;
    const timer = setInterval(() => setActive((i) => (i + 1) % BLOG_METRICS.length), 3500);
    return () => clearInterval(timer);
  }, [inView, taps]);

  return (
    <article ref={ref} className="is-big" data-reveal>
      <div className="is-top">
        <p className="is-pill">PROGRAMMING HERO BLOG · CORE AUTHOR</p>
        <a href={LINKS.phBlog} target="_blank" rel="noopener">
          Read the blog ➜
        </a>
      </div>
      <h3 className="is-hook">
        I hit publish. <mark>Then what?</mark>
      </h3>
      <p className="is-sub">Someone in search of an answer finds it. Tap a number to watch it add up.</p>
      <div className="is-tabs" role="group" aria-label="Blog statistics">
        {BLOG_METRICS.map((metric, i) => (
          <button
            key={metric.name}
            type="button"
            className="is-tab"
            aria-pressed={active === i}
            onClick={() => {
              setActive(i);
              setTaps((count) => count + 1);
            }}
          >
            <em>{metric.name}</em>
            <b>
              <CountUp key={active === i ? taps : 0} value={metric.value} decimals={metric.decimals} suffix={metric.suffix} />
            </b>
            <span>{metric.label}</span>
          </button>
        ))}
      </div>
      <p className="is-note">
        Reported figures for the whole blog, which I contribute to as a core author. Not attributable to me or to any
        single article.
      </p>
    </article>
  );
}
