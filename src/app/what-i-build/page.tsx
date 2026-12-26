import Link from "next/link";
import { AiArt, BlockStack, BrandArt, CommunityArt, ContentArt, ExperimentStepIcon, IdeasArt, PeopleStepIcon, PlatformArt, StrategyStepIcon, ValueStepIcon } from "@/components/art/build";
import { Band } from "@/components/ui/Band";
import { JsonLd } from "@/components/ui/JsonLd";
import { APPROACH, BUILDS } from "@/data/build";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const title = "What I Build · Content systems, platforms, communities and AI · Arif Almas";
const description =
  "Content and growth systems, knowledge hubs, learning communities, personal brands, AI business experiences and independent experiments by Arif Almas.";

export const metadata = pageMetadata({ title, description, path: "/what-i-build" });

const ART = [ContentArt, PlatformArt, CommunityArt, BrandArt, AiArt, IdeasArt];
const STEP_ICONS = [PeopleStepIcon, StrategyStepIcon, ExperimentStepIcon, ValueStepIcon];

export default function WhatIBuildPage() {
  return (
    <div className="pg-wib">
      <Band tone="white">
        <div className="w-hero">
          <div>
            <p className="kick">WHAT I BUILD</p>
            <h1>
              Turning Ideas Into <mark>Things That Matter.</mark>
            </h1>
            <p className="w-lead">
              I work where <em className="hl">technology, content, business growth and community</em> meet, turning ideas
              into experiences and platforms that move people and businesses forward.
            </p>
            <p className="w-hint">Tap a block to jump in.</p>
          </div>
          <BlockStack className="stack" />
        </div>
      </Band>

      <Band tone="soft">
        <div className="w-grid">
          {BUILDS.map((build, i) => {
            const Art = ART[i];
            const [before, highlight, after] = build.intro;
            return (
              <article key={build.title} id={`b${i + 1}`} className={build.dark ? "w-card w-ink" : "w-card"} data-reveal>
                <Art className="w-art" aria-label={build.artLabel} />
                <p className="w-n">{String(i + 1).padStart(2, "0")}</p>
                <h2>{build.title}</h2>
                <p className="w-d">
                  {before}
                  <em className="hl">{highlight}</em>
                  {after}
                </p>
                <h3>{build.listTitle}</h3>
                <ul>
                  {build.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </Band>

      <Band tone="dark">
        <h2 className="w-h">
          How I Approach <mark>Building</mark>
        </h2>
        <ol className="w-how">
          {APPROACH.map(([heading, text], i) => {
            const Icon = STEP_ICONS[i];
            return (
              <li key={heading} className="lift" data-reveal>
                <span className="w-ic">
                  <Icon aria-hidden="true" />
                </span>
                <h3>{heading}</h3>
                <p>{text}</p>
              </li>
            );
          })}
        </ol>
      </Band>

      <Band tone="hot">
        <h2 className="w-h">Ideas Are Better When They Create Something Meaningful.</h2>
        <p className="w-c">I&apos;m always curious about new challenges, ambitious ideas and chances to build something useful.</p>
        <p className="w-c w-big">Have something worth building? Let&apos;s talk.</p>
        <p className="w-c">
          <Link className="btn" href="/contact">
            Get in Touch ➔
          </Link>
        </p>
      </Band>

      <JsonLd graph={[webPageSchema("CollectionPage", "/what-i-build", title, description), breadcrumbSchema([{ name: "What I Build", path: "/what-i-build" }])]} />
    </div>
  );
}
