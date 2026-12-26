"use client";

import { useState } from "react";
import { DevConfArt, HeroUnionArt, LanyardCord, LanyardCordDark } from "@/components/art/flagship";
import { EVENTS } from "@/data/home";

const ART = [
  { Cord: LanyardCord, Picture: DevConfArt, hang: "fv-a" },
  { Cord: LanyardCordDark, Picture: HeroUnionArt, hang: "fv-b" },
];

/** A two-sided backstage pass. The hidden side is inert for keyboard and screen readers. */
function Pass({ event, index }: { event: (typeof EVENTS)[number]; index: number }) {
  const [flipped, setFlipped] = useState(false);
  const { Cord, Picture, hang } = ART[index];

  return (
    <div className={`fv-hang ${hang}`} data-reveal>
      <Cord className="fv-cord" aria-hidden="true" />
      <div className={flipped ? "fv-card on" : "fv-card"}>
        <div className="fv-in">
          <div className="fv-face fv-front" inert={flipped}>
            <p className="fv-pass">BACKSTAGE PASS · {event.pass}</p>
            <Picture className="fv-em" aria-label={`${event.name} illustration`} />
            <h3>{event.name}</h3>
            <p className="fv-role">{event.role}</p>
            <p className="fv-num">
              <b>{event.count}</b>
              <span>{event.countLabel}</span>
            </p>
            <button type="button" className="fv-flip" onClick={() => setFlipped(true)}>
              Flip the pass ↻
            </button>
          </div>
          <div className="fv-face fv-back" inert={!flipped}>
            <p className="fv-pass">{event.name.toUpperCase()}</p>
            <p className="fv-sub">{event.host}</p>
            <ul>
              {event.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <p className="fv-tags">{event.tags}</p>
            <button type="button" className="fv-flip" onClick={() => setFlipped(false)}>
              Flip back ↻
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Volunteering() {
  return (
    <section className="fv-sec" id="events">
      <p className="we-kick">VOLUNTEER EXPERIENCE</p>
      <h2 className="fv-h">
        Behind the scenes. <mark>In real life.</mark>
      </h2>
      <p className="fv-lead">Two developer community events, two backstage passes. Flip a pass to read the story.</p>
      <div className="fv-floor">
        {EVENTS.map((event, i) => (
          <Pass key={event.name} event={event} index={i} />
        ))}
      </div>
    </section>
  );
}
