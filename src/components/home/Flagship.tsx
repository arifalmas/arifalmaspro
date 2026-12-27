"use client";

import { ArticleMock } from "@/components/art/flagship";
import { BookSticker } from "@/components/home/Stickers";
import { CountUp } from "@/components/ui/CountUp";
import { BLOG_METRICS, BUILD_STEPS } from "@/data/home";
import { LINKS } from "@/data/site";
import { useState } from "react";

export function Flagship() {
  const [step, setStep] = useState(4);

  return (
    <section id="projects">
      <div className="fv-head">
        <div>
          <p className="we-kick">FLAGSHIP PROJECT · PROGRAMMING HERO BLOG</p>
          <h2 className="fv-h">
            From writing articles to <mark>building a learning ecosystem.</mark>
          </h2>
        </div>
        <p className="fv-note" aria-hidden="true">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M19 20C19 11 13 8 5 8M10 3L4 8l6 5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Biggest Bangla Programming Blog Community
        </p>
      </div>
      <p className="fv-lead">
        What began as educational writing grew into a long-term content and SEO initiative for a Bangla programming and
        technology learning resource.
      </p>
      <span className="fv-role-chip">My role: Core Author</span>
      <div className="fv-build" data-on={step} data-reveal>
        <ArticleMock className="fv-mock" />
        <div role="group" aria-label="How I contribute">
          {BUILD_STEPS.map((item, i) => (
            <button key={item.title} type="button" className="fv-step" aria-pressed={step === i + 1} onClick={() => setStep(i + 1)}>
              <i>{i + 1}</i>
              <span>
                <b>{item.title}</b>
                <em>{item.text}</em>
              </span>
            </button>
          ))}
        </div>
      </div>
      <div className="fv-impact" data-reveal>
        <BookSticker className="fv-book" aria-hidden="true" />
        <div className="fv-300">
          <b>
            <CountUp value={300} />+
          </b>
          <span>SEO-Optimized Blog Written

            Across technology, programming, career development, and education.</span>
        </div>
        <div className="fv-nums">
          {BLOG_METRICS.map((metric) => (
            <div key={metric.name}>
              <b>
                <CountUp value={metric.value} decimals={metric.decimals} suffix={metric.suffix} />
              </b>
              <span>{metric.label}</span>
            </div>
          ))}
          <p className="fv-small">
            <b>Platform reach I helped build as a core author.</b> Reported project figures. They show platform-level
            visibility, not individually attributable results from every article.
          </p>
        </div>
      </div>
      <div className="fv-foot">
        <p>The bigger achievement: making programming knowledge easier to find and understand for Bangla-speaking learners.</p>
        <a className="fv-btn" href={LINKS.phBlog} target="_blank" rel="noopener">
          Read the blog ➜
        </a>
      </div>
    </section>
  );
}
