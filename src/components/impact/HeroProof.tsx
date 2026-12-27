import { IMPACT } from "@/data/impact";
import Link from "next/link";

const BRANCHES = [
  {
    href: "#stories",
    y: 20,
    path: "M196 250 C262 250 236 84 312 84",
    big: "1.04M",
    name: "Readers",
    note: "search impressions",
    icon: "M-13 0q13-14 26 0q-13 14-26 0zM0-4a4 4 0 1 0 .1 0",
  },
  {
    href: "#pf-recs",
    y: 186,
    path: "M196 250 C250 250 260 250 312 250",
    big: "2,000+",
    name: "Students",
    note: "assignments reviewed",
    icon: "M-15-5L0-12L15-5L0 2ZM-9-1v8q9 7 18 0v-8M15-5v11",
  },
  {
    href: "#brands",
    y: 352,
    path: "M196 250 C262 250 236 416 312 416",
    big: `${IMPACT.audience.from / 1000}K→${IMPACT.audience.to / 1000}K`,
    name: "Brands",
    note: "audience growth",
    icon: "M-13 11L-4 0L3 5L13-9M5-10h9v9",
  },
];

/** Words being written, and where they travel: readers, students, brands. */
export function HeroProof() {
  return (
    <svg className="bi" viewBox="0 0 520 500" role="group" aria-label="Words reaching readers, students and brands">
      {BRANCHES.map((b, i) => (
        <g key={b.name} aria-hidden="true">
          <path className="bi-track" d={b.path} />
          <path className="bi-flow" d={b.path} />
          {[0, 1.2].map((offset) => (
            <circle key={offset} className="bi-dot" r="6">
              <animateMotion dur="2.4s" begin={`${i * 0.4 + offset}s`} repeatCount="indefinite" path={b.path} />
            </circle>
          ))}
        </g>
      ))}

      <g className="bi-post" aria-hidden="true">
        <rect className="bi-sheet" x="6" y="128" width="190" height="244" rx="20" />
        <circle cx="32" cy="154" r="5" fill="#fd5d28" />
        <circle cx="48" cy="154" r="5" fill="#ffc2a8" />
        <circle cx="64" cy="154" r="5" fill="#ffe3d6" />
        <text className="bi-h" x="28" y="200">It starts</text>
        <text className="bi-h" x="28" y="226">with words.</text>
        {[150, 128, 142, 96, 134, 70].map((width, i) => (
          <rect key={i} className="bi-line" x="28" y={248 + i * 18} width={width} height="7" rx="3.5" style={{ animationDelay: `${i * 0.35}s` }} />
        ))}
      </g>

      {BRANCHES.map((b) => (
        <Link key={b.name} href={b.href} className="bi-node" aria-label={`${b.name}: ${b.big} ${b.note}`}>
          <rect x="312" y={b.y} width="202" height="128" rx="20" />
          <g transform={`translate(344 ${b.y + 32})`}>
            <circle r="21" />
            <path d={b.icon} />
          </g>
          <text className="bi-name" x="374" y={b.y + 39}>{b.name}</text>
          <text className="bi-big" x="328" y={b.y + 91}>{b.big}</text>
          <text className="bi-note" x="328" y={b.y + 114}>{b.note}</text>
        </Link>
      ))}
    </svg>
  );
}
