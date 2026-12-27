import type { CSSProperties } from "react";

/* Each picture draws one shape per unit of the number beside it. */

const range = (length: number) => Array.from({ length }, (_, i) => i);

/** Staggers the pop-in from left to right and top to bottom. */
const delay = (step: number) => ({ "--d": `${step * 18}ms` }) as CSSProperties;

export function ContributionDots() {
  return (
    <svg className="ip-art" viewBox="0 0 360 118" role="img" aria-label="300 dots, one for each blog contribution">
      {range(300).map((i) => (
        <circle
          key={i}
          className="pop"
          style={delay((i % 30) + Math.floor(i / 30))}
          cx={4.5 + (i % 30) * 12.04}
          cy={4.5 + Math.floor(i / 30) * 12.04}
          r="4.3"
          fill="#fd5e28"
        />
      ))}
    </svg>
  );
}

export function MemberFigures() {
  return (
    <svg className="ip-art" viewBox="0 0 360 112" role="img" aria-label="85 figures, one for every 1,000 community members">
      {range(85).map((i) => {
        const col = i % 17;
        const row = Math.floor(i / 17);
        const x = col * 21.2;
        const y = row * 22.2;
        return (
          <g key={i} className="pop" style={delay(col + row)} fill={(col - row) % 6 === 0 ? "#fff" : "#fd5e28"}>
            <circle cx={x + 8} cy={y + 5} r="4.6" />
            <path d={`M${x} ${y + 21}c0-13 16-13 16 0z`} />
          </g>
        );
      })}
    </svg>
  );
}

export function AssignmentTicks() {
  return (
    <svg className="ip-art" viewBox="0 0 272 198" role="img" aria-label="20 ticks, one for every 100 assignments">
      {range(20).map((i) => (
        <g key={i} className="pop" style={delay((i % 5) * 3 + Math.floor(i / 5) * 3)} transform={`translate(${(i % 5) * 57} ${Math.floor(i / 5) * 52})`}>
          <rect width="44" height="42" rx="11" fill="#141414" />
          <path d="M10 22l9 9 16-18" fill="none" stroke="#fd5e28" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}
    </svg>
  );
}

const TILE_COLORS = ["#fd5e28", "#141414", "#ffd9cb"];

export function PostTiles() {
  return (
    <svg className="ip-art" viewBox="0 0 270 270" role="img" aria-label="100 tiles, one for each social post">
      {range(100).map((i) => {
        const col = i % 10;
        const row = Math.floor(i / 10);
        return (
          <rect key={i} className="pop" style={delay(col + row)} x={col * 27.5} y={row * 27.5} width="22" height="22" rx="5" fill={TILE_COLORS[(col + row) % 3]} />
        );
      })}
    </svg>
  );
}

const LINE_COLORS = ["#fd5e28", "#8b8682", "#fff"];
const LINE_WIDTHS = [38, 21, 34, 28];
const COLUMN_SHIFT = [0, 2, 1, 0, 2];

export function PostLines() {
  return (
    <svg className="ip-art" viewBox="0 0 264 156" role="img" aria-label="70 lines, one for each programming education post">
      {range(70).map((i) => {
        const col = i % 5;
        const row = Math.floor(i / 5);
        const inset = row % 4 === 1 || row % 4 === 2 ? 8 : 0;
        return (
          <rect
            key={i}
            className="pop"
            style={delay(row + col)}
            x={col * 55 + inset}
            y={row * 11.4}
            width={LINE_WIDTHS[row % 4]}
            height="6.5"
            rx="3.25"
            fill={LINE_COLORS[(row + COLUMN_SHIFT[col]) % 3]}
          />
        );
      })}
    </svg>
  );
}

export function MonthBlocks() {
  return (
    <svg className="ip-art" viewBox="0 0 274 112" role="img" aria-label="24 blocks, one for each month across two years">
      {[1, 2].map((year) => (
        <g key={year} transform={`translate(0 ${(year - 1) * 57})`}>
          <text x="137" y="11" textAnchor="middle" fontSize="12" fontWeight="700" fill="#141414">
            Year {year}
          </text>
          {range(12).map((month) => (
            <rect key={month} className="pop" style={delay((year - 1) * 12 + month)} x={month * 23} y="18" width="18" height="36" rx="6" fill="#fd5e28" />
          ))}
        </g>
      ))}
    </svg>
  );
}

export function GrowthBars() {
  return (
    <svg className="ip-art" viewBox="0 0 320 224" role="img" aria-label="Two bars drawn to scale: about 2,000 and about 17,000">
      <rect className="grow" x="6" y="163" width="90" height="21" rx="7" fill="#ffb597" />
      <rect className="grow" x="186" y="5" width="90" height="179" rx="14" fill="#fd5e28" />
      <path className="trail" d="M51 148C57 62 90 18 171 12" fill="none" stroke="#141414" strokeWidth="5" strokeLinecap="round" strokeDasharray="1 14" />
      <path d="M156 0l19 12-19 13" fill="none" stroke="#141414" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <g fontSize="15" fontWeight="700" fill="#141414" textAnchor="middle">
        <text x="51" y="211">about 2,000</text>
        <text x="231" y="211">about 17,000</text>
      </g>
    </svg>
  );
}

export function GrowthArt() {
  return (
    <svg className="ip-sprout" viewBox="0 0 320 320" role="img" aria-label="Growth from learning to writing, teaching and leading">
      <circle cx="160" cy="160" r="159" fill="#fff4ee" />
      {[
        [40, 208, 44, "#ffd9cb", "Learn"],
        [103, 180, 72, "#ffb597", "Write"],
        [166, 148, 104, "#fd8a5c", "Teach"],
        [229, 112, 140, "#fd5e28", "Lead"],
      ].map(([x, y, height, fill, label], i) => (
        <g key={label}>
          <rect className="rise" style={delay(i * 8)} x={x} y={y} width="51" height={height} rx="12" fill={fill as string} />
          <text x={Number(x) + 25.5} y="274" textAnchor="middle" fontSize="13" fontWeight="700" fill="#141414">
            {label}
          </text>
        </g>
      ))}
      <path className="trend" pathLength="1" d="M50 184 L128 152 L170 160 L262 76" fill="none" stroke="#141414" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path className="tip" d="M236 74 L266 72 L264 102" fill="none" stroke="#141414" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
