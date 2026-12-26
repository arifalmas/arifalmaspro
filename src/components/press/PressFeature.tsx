import { PRESS } from "@/data/press";
import { Clipping } from "./Clipping";
import { BicycleArt, CodeArt, JobArt } from "./StoryArt";
import "@/styles/press.css";

/* The three turning points in the article. */
const JOURNEY = [
  { text: "Sold my bicycle", Art: BicycleArt },
  { text: "Learned to code", Art: CodeArt },
  { text: "Got my first job", Art: JobArt },
];

export function PressFeature() {
  return (
    <section className="press" id="press" aria-labelledby="press-title">
      <div className="shell" data-reveal>
        <div className="press-head">
          <div>
            <p className="press-kick">
              {PRESS.outlet} · <time dateTime={PRESS.date}>{PRESS.dateLabel}</time>
            </p>
            <h2 id="press-title">
              I sold my bicycle <mark>to learn to code.</mark>
            </h2>
          </div>
          <Clipping />
        </div>
        <ol className="press-road" aria-label="The journey">
          {JOURNEY.map(({ text, Art }) => (
            <li key={text}>
              <Art />
              <span>{text}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
