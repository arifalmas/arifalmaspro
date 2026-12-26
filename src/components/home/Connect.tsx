"use client";

import Link from "next/link";
import { useState } from "react";
import * as icons from "@/components/art/connect";
import { GLOBE_DOTS } from "@/components/art/globeDots";
import { CONTACT_WAYS, INTERESTS } from "@/data/home";
import { LINKS } from "@/data/site";

const { PaperPlaneStamp } = icons;
const ICONS = [0, 1, 2, 3, 4, 5].map((i) => icons[`InterestIcon${i}` as keyof typeof icons]);

/** One entry per interest: the arc from Bangladesh and the orbiting icon. */
const ORBS = [
  { x: 220, y: 32, arc: "M220 200Q280 90 220 32", icon: "M-10 -3L0 -8L10 -3L0 2ZM-6 0V5Q0 9 6 5V0" },
  { x: 365, y: 116, arc: "M220 200Q345 197 365 116", icon: "M-7 -7H7V7H-7ZM-3 -11V-7M3 -11V-7M-3 7V11M3 7V11M-11 -3H-7M-11 3H-7M7 -3H11M7 3H11" },
  { x: 365, y: 284, arc: "M220 200Q285 307 365 284", icon: "M-5 2A7 7 0 1 1 5 2L4 6H-4ZM-3 10H3" },
  { x: 220, y: 368, arc: "M220 200Q160 310 220 368", icon: "M-2 -2m-6 0a6 6 0 1 0 12 0a6 6 0 1 0 -12 0M2 2L9 9" },
  { x: 75, y: 284, arc: "M220 200Q95 203 75 284", icon: "M-9 7L-2 0L2 4L9 -5M3 -5H9V1" },
  { x: 75, y: 116, arc: "M220 200Q155 93 75 116", icon: "M-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0M-9 0H9M0 -9C-5 -4 -5 4 0 9C5 4 5 -4 0 -9" },
];

export function Connect() {
  const [active, setActive] = useState(0);

  return (
    <section className="connect-band pg-pe" id="contact">
      <div className="shell">
        <header>
          <p className="kick">CONTACT &amp; COLLABORATION</p>
          <h2>Have an Idea? Let&apos;s Build Something Meaningful.</h2>
        </header>
        <div className="orbit" data-reveal>
          <div className="sky">
            <svg className="globe" viewBox="0 0 440 400" role="img" aria-label="A globe with Bangladesh at the centre, linked to six collaboration interests">
              <circle cx="220" cy="200" r="112" fill="#1c1b1a" stroke="#4a4542" />
              <path d={GLOBE_DOTS} fill="#77716c" />
              {ORBS.map((orb, i) => (
                <g key={orb.arc} onClick={() => setActive(i)}>
                  <path className={active === i ? "arc sel" : "arc"} d={orb.arc} fill="none" />
                  <g className={active === i ? "orb sel" : "orb"} transform={`translate(${orb.x} ${orb.y})`}>
                    <circle r="24" />
                    <path d={orb.icon} fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                </g>
              ))}
              <circle className="ping" cx="220" cy="200" r="17" fill="none" stroke="#fd5e28" />
              <circle cx="220" cy="200" r="8" fill="#fd5e28" stroke="#fff" strokeWidth="2" />
              <rect x="172" y="216" width="96" height="24" rx="12" fill="#fff" />
              <text x="220" y="232" textAnchor="middle" fontSize="12" fontWeight="700" fill="#101010">
                Bangladesh
              </text>
            </svg>
          </div>
          <div className="wish">
            <p className="lab">I&apos;m particularly interested in</p>
            <ul>
              {INTERESTS.map((interest, i) => {
                const Icon = ICONS[i];
                return (
                  <li key={interest}>
                    <button type="button" className={active === i ? "want sel" : "want"} aria-pressed={active === i} onClick={() => setActive(i)}>
                      <Icon aria-hidden="true" />
                      <span>{interest}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
        <div className="post" data-reveal>
          <div className="stampbox" aria-hidden="true">
            <PaperPlaneStamp />
          </div>
          <h3>
            Let&apos;s Connect <mark>Across Borders.</mark>
          </h3>
          <div className="ways">
            {CONTACT_WAYS.map((way) =>
              way.href ? (
                <a key={way.label} className="way lift" href={way.href} target="_blank" rel="me noopener">
                  <small>{way.label}</small>
                  <b>{way.value}</b>
                </a>
              ) : (
                <div key={way.label} className="way">
                  <small>{way.label}</small>
                  <b>{way.value}</b>
                </div>
              ),
            )}
          </div>
          <p className="ctas">
            <Link className="btn" href="/contact">
              Let&apos;s Talk ➔
            </Link>
            <a className="btn ghost" href={LINKS.linkedin} target="_blank" rel="me noopener">
              Connect on LinkedIn
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
