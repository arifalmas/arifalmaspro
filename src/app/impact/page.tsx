import Link from "next/link";
import type { ReactNode } from "react";
import {
  AssignmentTicks,
  ContributionDots,
  GrowthBars,
  MemberFigures,
  MonthBlocks,
  PostLines,
  PostTiles,
  SproutArt,
} from "@/components/impact/Pictograms";
import { CountUp } from "@/components/ui/CountUp";
import { JsonLd } from "@/components/ui/JsonLd";
import { IMPACT } from "@/data/impact";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import "@/styles/impact-page.css";

const title = "Impact at a Glance · Arif Almas";
const description =
  "Arif Almas in numbers: blog contributions, community support, assignment reviews, social posts and organic audience growth.";

export const metadata = pageMetadata({ title, description, path: "/impact" });

type CardProps = { tone: string; value: ReactNode; label: string; unit: string; children: ReactNode };

function StatCard({ tone, value, label, unit, children }: CardProps) {
  return (
    <article className={`ip-card ${tone}`} data-reveal>
      <div>
        <h2>
          <span className="ip-num">{value}</span>
          <span className="ip-label">{label}</span>
        </h2>
        <p className="ip-unit">{unit}</p>
      </div>
      {children}
    </article>
  );
}

const plus = (value: number) => <CountUp value={value} suffix="+" />;

export default function ImpactPage() {
  return (
    <div className="ip">
      <div className="shell">
        <header className="ip-hero">
          <div>
            <p className="ip-kick">IMPACT AT A GLANCE</p>
            <h1>
              Small beginnings. <mark>Measurable contributions.</mark>
            </h1>
          </div>
          <SproutArt />
        </header>

        <div className="ip-grid">
          <StatCard tone="soft wide" value={plus(IMPACT.contributions)} label="Educational blog contributions" unit="1 dot = 1 contribution">
            <ContributionDots />
          </StatCard>
          <StatCard tone="dark wide" value={plus(IMPACT.members)} label="Community members in a community I supported" unit="1 figure = 1,000 members">
            <MemberFigures />
          </StatCard>
          <StatCard tone="line" value={plus(IMPACT.assignments)} label="Student assignments reviewed" unit="1 tick = 100 assignments">
            <AssignmentTicks />
          </StatCard>
          <StatCard tone="line" value={plus(IMPACT.socialPosts)} label="Educational and community-focused social posts" unit="1 tile = 1 post">
            <PostTiles />
          </StatCard>
          <StatCard tone="dark" value={plus(IMPACT.lwsPosts)} label="Programming education posts for Learn with Sumit" unit="1 line = 1 post">
            <PostLines />
          </StatCard>
          <StatCard
            tone="soft"
            value={
              <>
                {plus(IMPACT.years)} <small>Years</small>
              </>
            }
            label="Community moderation and educational support"
            unit="1 block = 1 month"
          >
            <MonthBlocks />
          </StatCard>
          <StatCard
            tone="hot wide"
            value={
              <>
                {IMPACT.audience.from.toLocaleString("en-US")} → <CountUp value={IMPACT.audience.to} />
              </>
            }
            label="Approximate organic audience growth during a personal branding collaboration"
            unit="Bars drawn to scale"
          >
            <GrowthBars />
          </StatCard>
        </div>

        <p className="ip-note">
          Figures represent contributions across different roles and projects. Community membership does not imply
          individually mentoring every member.
        </p>
      </div>

      <section className="ip-cta">
        <h2>Want to build the next number together?</h2>
        <Link href="/contact">Let&apos;s Talk ➔</Link>
      </section>

      <JsonLd
        graph={[webPageSchema("WebPage", "/impact", title, description), breadcrumbSchema([{ name: "Impact", path: "/impact" }])]}
      />
    </div>
  );
}
