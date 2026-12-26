"use client";

import { useState } from "react";
import { INTERESTS } from "@/data/about";

const CENTER = { x: 260, y: 160 };
const PAIRS = INTERESTS.flatMap((from, i) => INTERESTS.slice(i + 1).map((to) => [from, to]));

/** The constellation and the cards share one selection. */
export function Curiosities() {
  const [active, setActive] = useState(0);

  return (
    <>
      <svg className="star" viewBox="0 0 520 320" role="img" aria-label="Six connected interests">
        {PAIRS.map(([a, b]) => (
          <path key={`${a.title}-${b.title}`} d={`M${a.x} ${a.y}L${b.x} ${b.y}`} stroke="#4a4542" strokeDasharray="3 5" />
        ))}
        {INTERESTS.map((item, i) => (
          <path key={item.title} className={active === i ? "ray sel" : "ray"} d={`M${CENTER.x} ${CENTER.y}L${item.x} ${item.y}`} strokeWidth="2" />
        ))}
        <circle cx={CENTER.x} cy={CENTER.y} r="30" fill="#fff" />
        <text x={CENTER.x} y={CENTER.y + 11} textAnchor="middle" fontSize="30" fontWeight="800" fill="#e8480f">
          ?
        </text>
        {INTERESTS.map((item, i) => (
          <g key={item.title} className={active === i ? "pt sel" : "pt"} onClick={() => setActive(i)}>
            <circle cx={item.x} cy={item.y} r="21" />
            <text x={item.x} y={item.y + 5} textAnchor="middle" fontSize="14" fontWeight="800">
              {i + 1}
            </text>
          </g>
        ))}
      </svg>
      <div className="ints">
        {INTERESTS.map((item, i) => (
          <button key={item.title} type="button" className={active === i ? "int sel" : "int"} aria-pressed={active === i} onClick={() => setActive(i)} onMouseEnter={() => setActive(i)}>
            <b>
              <i>{i + 1}</i>
              {item.title}
            </b>
            <span>{item.text}</span>
          </button>
        ))}
      </div>
    </>
  );
}
