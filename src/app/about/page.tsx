import { AboutHero } from "@/components/about/AboutHero";
import { Curiosities } from "@/components/about/Curiosities";
import { CompassIcon, ExperimentIcon, LearnAloneIcon, PeopleIcon, RouteArt, ShareIcon, SignatureArt, VennArt } from "@/components/art/about";
import { WinkSticker } from "@/components/home/Stickers";
import { PressFeature } from "@/components/press/PressFeature";
import { Band, Heading } from "@/components/ui/Band";
import { JsonLd } from "@/components/ui/JsonLd";
import { ASPIRATIONS, BELIEFS, LEARNING, QUESTIONS } from "@/data/about";
import { EXPERIENCE } from "@/data/experience";
import { LINKS, SITE } from "@/data/site";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";

const title = "About Arif Almas - A curious mind from Bangladesh";
const description =
  "Arif Almas started exploring programming around age 14. His story, education, curiosities, academic direction and the principles behind his work.";

export const metadata = pageMetadata({ title, description, path: "/about" });

const ICONS = [LearnAloneIcon, ExperimentIcon, PeopleIcon, ShareIcon, CompassIcon];

export default function AboutPage() {
  return (
    <div className="pg-about">
      <AboutHero />

      <Band tone="soft" id="start">
        <Heading kicker="MY EARLY BEGINNINGS">
          It All Started With <mark>Curiosity.</mark>
        </Heading>
        <div className="proof" data-reveal>
          <p>
            <em>Delivering Creative and Scalable Solutions</em> While Contributing to Excellence at{" "}
            <em>Bangladesh&apos;s Top Organizations</em>
          </p>
          <ul aria-label="Organizations">
            {EXPERIENCE.filter((company) => company.name !== "Connected").map((company) => (
              <li key={company.name}>
                <Image src={company.logo} alt="" width={32} height={32} />
                {company.name}
              </li>
            ))}
          </ul>
        </div>
        <div className="split">
          <div data-reveal>
            <p className="t">I didn&apos;t know what I wanted to become. What I had was curiosity.</p>
            <p className="t">
              <em className="hl">At around 14</em>, I started exploring programming.
            </p>
            <p className="t">
              I learned from <em className="hl">online resources, code experiments and communities</em>.
            </p>
          </div>
          <div className="term" data-reveal>
            <WinkSticker className="term-wink" aria-hidden="true" />
            <p className="dotsx" aria-hidden="true">
              <i />
              <i />
              <i />
            </p>
            <code>&gt; start with a question</code>
            <code>&gt; explore the possibilities</code>
            <code>&gt; learn by doing</code>
            <blockquote>
              I didn&apos;t start with a perfect plan. I started with a question: <b>What else is possible?</b>
              <span className="caret" aria-hidden="true" />
            </blockquote>
          </div>
        </div>
      </Band>

      <PressFeature />

      <Band tone="white" id="edu">
        <Heading kicker="EDUCATION & LEARNING JOURNEY">
          Education Is More Than a <mark>Qualification.</mark>
        </Heading>
        <VennArt className="venn" />
        <div className="two">
          <p className="t">
            <em className="hl">HSC in 2026</em> from Santahar Government College, alongside real exposure to technology
            and digital projects.
          </p>
          <p className="t">
            <em className="hl">Formal education gives structure</em>. <em className="hl">Practice brings real challenges</em>. I want both.
          </p>
        </div>
        <p className="pull">Not just to learn what is known, but to question, explore and discover.</p>
      </Band>

      <Band tone="soft" id="learn">
        <Heading kicker="HOW I LEARN">
          Curiosity Is My Favourite <mark>Starting Point.</mark>
        </Heading>
        <div className="loop">
          {LEARNING.map((item, i) => {
            const Icon = ICONS[i];
            return (
              <div key={item.title} className="step2 lift" data-reveal>
                <span className="badge">
                  <Icon className="ic" aria-hidden="true" />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            );
          })}
        </div>
      </Band>

      <Band tone="dark" id="curious">
        <Heading kicker="BEYOND MY PROFESSIONAL WORK">
          Things That Keep Me <mark>Curious.</mark>
        </Heading>
        <Curiosities />
        <p className="lead">My biggest questions live where these overlap.</p>
      </Band>

      <Band tone="white" id="tech">
        <Heading kicker="MY PERSPECTIVE ON TECHNOLOGY">
          Technology Matters Most When It <mark>Helps People.</mark>
        </Heading>
        <p className="pull">
          Technology should expand what people can <em className="hl">learn, create, communicate and accomplish</em>.
        </p>
        <p className="lab">Questions I want to explore</p>
        <ol className="ql">
          {QUESTIONS.map((question) => (
            <li key={question} className="lift" data-reveal>
              <i aria-hidden="true">?</i>
              <span>{question}</span>
            </li>
          ))}
        </ol>
      </Band>

      <Band tone="paper" id="direction">
        <Heading kicker="MY ACADEMIC DIRECTION">
          From Practical Experience to <mark>Deeper Understanding.</mark>
        </Heading>
        <RouteArt className="road" />
        <div className="two">
          <p className="t">
            Next step: structured study in <em className="hl">Computer Science</em> and related fields, with growing
            curiosity about <em className="hl">AI and computing systems</em>.
          </p>
          <p className="t">
            I see <em className="hl">international education</em> as a way to think critically, exchange ideas and connect
            across cultures.
          </p>
        </div>
        <p className="pull">Practical experience, plus the depth and discipline of higher education.</p>
      </Band>

      <Band tone="soft" id="towards">
        <Heading kicker="WHAT I'M WORKING TOWARDS">
          A Bigger Vision, <mark>One Step at a Time.</mark>
        </Heading>
        <p className="pull">
          Not one job title: <em className="hl">technology, innovation, education and entrepreneurship</em>.
        </p>
        <p className="lab">My long-term aspirations include</p>
        <ol className="stairs">
          {ASPIRATIONS.map((item, i) => (
            <li key={item} style={{ marginLeft: `${i * 6}%` }} data-reveal>
              <i>{String(i + 1).padStart(2, "0")}</i>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      </Band>

      <Band tone="white" id="beliefs">
        <Heading kicker="A FEW THINGS I BELIEVE IN">
          Principles That Shape <mark>My Journey.</mark>
        </Heading>
        <div className="bel">
          {BELIEFS.map(([heading, text], i) => (
            <div key={heading} className={`b b${i} lift`} data-reveal>
              <i>{i + 1}</i>
              <h3>{heading}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </Band>

      <Band tone="dark" id="note">
        <Heading kicker="A NOTE FROM ME">
          The Beginning Is Only One Part of the <mark>Story.</mark>
        </Heading>
        <div className="paper" data-reveal>
          <p className="t">
            My journey began in Bangladesh with <em className="hl">curiosity</em>. I learned from communities and grew
            through responsibility.
          </p>
          <p className="t">
            I don&apos;t see it as finished. I&apos;m still becoming a{" "}
            <em className="hl">better learner, thinker and contributor</em>.
          </p>
          <p className="pull">The world is bigger than my beginning, and I&apos;m just getting started.</p>
          <SignatureArt className="sig" />
        </div>
        <div className="connect">
          <h3>Connect With Me</h3>
          <p>
            Open to <em className="hl">academic opportunities and collaborations</em> in learning and innovation.
          </p>
          <p className="ctas">
            <a className="btn" href={LINKS.linkedin} target="_blank" rel="me noopener">
              Connect on LinkedIn ➔
            </a>
          </p>
          <p className="meta">
            Email: <a href={`mailto:${SITE.email}`}>{SITE.email}</a> · Based in Bangladesh.
          </p>
        </div>
      </Band>

      <JsonLd graph={[webPageSchema("AboutPage", "/about", title, description), breadcrumbSchema([{ name: "About", path: "/about" }])]} />
    </div>
  );
}
