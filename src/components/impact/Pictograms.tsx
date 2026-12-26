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
      <rect className="grow" x="6" y="163" width="90" height="21" rx="7" fill="#fff" />
      <rect className="grow" x="186" y="5" width="90" height="179" rx="14" fill="#141414" />
      <path className="trail" d="M51 148C57 62 90 18 171 12" fill="none" stroke="#141414" strokeWidth="5" strokeLinecap="round" strokeDasharray="1 14" />
      <path d="M156 0l19 12-19 13" fill="none" stroke="#141414" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <g fontSize="15" fontWeight="700" fill="#141414" textAnchor="middle">
        <text x="51" y="211">about 2,000</text>
        <text x="231" y="211">about 17,000</text>
      </g>
    </svg>
  );
}

export function SproutArt() {
  return (
    <svg className="ip-sprout" viewBox="0 0 320 320" aria-hidden="true">
      <circle cx="160" cy="160" r="159" fill="#fff4ee" />
      {[
        [35, 240, 37, "#ffd9cb"],
        [101, 210, 67, "#ffb597"],
        [167, 174, 103, "#fd8a5c"],
        [233, 129, 148, "#fd5e28"],
      ].map(([x, y, height, fill], i) => (
        <rect key={x} className="rise" style={delay(i * 8)} x={x} y={y} width="51" height={height} rx="12" fill={fill as string} />
      ))}
      <circle className="seed" cx="61" cy="223" r="7" fill="#141414" />
      <g className="leaves">
        <path d="M258 129V68" stroke="#141414" strokeWidth="5" strokeLinecap="round" />
        <path d="M258 87c-30 0-48-15-50-42 30-3 50 14 50 42z" fill="#141414" />
        <path d="M258 70c-3-30 20-48 54-44 0 32-23 48-54 44z" fill="#fd5e28" stroke="#141414" strokeWidth="4" strokeLinejoin="round" />
      </g>
    </svg>
  );
}
