import type { SVGProps } from "react";

const base = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

/** Draws a coloured sticker shape with a dark outline inside it. */
function Outlined({ d, fill, line = 2 }: { d: string; fill: string; line?: number }) {
  return (
    <>
      <path d={d} fill={fill} stroke={fill} strokeWidth={line + 5} />
      <path d={d} stroke="#141414" strokeWidth={line} />
    </>
  );
}

/** Pencil, pen nib and four diamonds beside the hero headline. */
export function ToolsSticker(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 96 56" {...base} {...props}>
      <Outlined fill="#fd6a2c" d="M15 6l9 2.5-10.5 39-7 6-2-9z" />
      <path d="M13 13l9 2.4M14.5 14l-8 30M5.500 43.5l8 4" stroke="#141414" strokeWidth="1.6" />
      <Outlined fill="#e9a11d" d="M42 6h8l3 6 14 15-9 14 1 9H33l1-9-9-14 14-15z" />
      <path d="M46 7v19" stroke="#141414" strokeWidth="2" />
      <circle cx="46" cy="31" r="5" stroke="#141414" strokeWidth="2" />
      <Outlined fill="#fd6a2c" d="M77 11l9 9-9 9-9-9zM66 22l9 9-9 9-9-9zM88 22l6 6M88 40l6-6M77 33l9 9-9 9-9-9z" />
      <Outlined fill="#fd6a2c" d="M88 22l7 9-7 9-9-9z" />
    </svg>
  );
}

/** Light bulb with a spark beside the second headline line. */
export function IdeaSticker(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 62" {...base} {...props}>
      <g transform="rotate(8 24 31)">
        <Outlined fill="#d9501c" d="M25 8c11 0 19 8 19 18 0 7-4 11-8 15l-2 7H19l-2-8C9 35 6 30 7 23 9 14 16 8 25 8z" />
        <Outlined fill="#d9501c" d="M19 48h15l-1 8-5 3h-5l-4-3z" />
        <path d="M21 52l11 1M22 30l14 2-7 9zM26 40l1 8" stroke="#141414" strokeWidth="2" />
        <Outlined fill="#d9501c" d="M12 4l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" line={1.6} />
        <path d="M38 36l7 4M40 41l3-7" stroke="#141414" strokeWidth="1.8" />
      </g>
    </svg>
  );
}

/** Amber bulb that hangs under the SSC card. */
export function BulbSticker(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 90 100" {...base} {...props}>
      <g transform="rotate(-9 45 50)">
        <Outlined fill="#ffa62b" line={4.5} d="M52 14c18 0 31 12 31 28 0 11-7 18-14 25l-3 11H42l-4-13c-12-7-17-15-16-26 2-15 14-25 30-25z" />
        <Outlined fill="#ffa62b" line={4.5} d="M43 78h23l-2 13-6 5h-8l-6-6z" />
        <path d="M45 86l19-1M40 66l5-27 10 14 11-12v26" stroke="#141414" strokeWidth="4.5" />
      </g>
      <Outlined fill="#ffa62b" line={4} d="M19 14l6 15 15 6-15 6-6 15-6-15-12-6 12-6z" />
      <Outlined fill="#ffa62b" line={2.5} d="M76 40l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" />
    </svg>
  );
}

export function WinkSticker(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 80 80" {...base} stroke="#fd6a2c" strokeWidth="4.5" {...props}>
      <circle cx="40" cy="40" r="37" fill="#fff" />
      <circle cx="40" cy="40" r="28" />
      <circle cx="31" cy="33" r="4" fill="#fd6a2c" stroke="none" />
      <path d="M46 33q6-2 9 4M26 47q13 16 29 1" />
    </svg>
  );
}

/** Thin amber wink used in the experience heading. */
export function SmileSticker(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 40 40" {...base} stroke="#f9a52b" strokeWidth="2.8" {...props}>
      <circle cx="20" cy="20" r="18" />
      <circle cx="14" cy="16" r="2.2" fill="#f9a52b" stroke="none" />
      <path d="M23 16q3-2 6 1M12 24q8 9 16 0" />
    </svg>
  );
}

export function CapSticker(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 56 50" {...base} {...props}>
      <g transform="rotate(-14 28 25)">
        <Outlined fill="#fd6a2c" d="M4 19L28 8l24 11-24 11z" />
        <Outlined fill="#fd6a2c" d="M14 27v10c8 7 20 7 28 0V27l-14 7z" />
        <path d="M9 22v15" stroke="#fd6a2c" strokeWidth="6" />
        <path d="M9 22v15" stroke="#141414" strokeWidth="1.6" />
        <circle cx="9" cy="39" r="3.5" fill="#fd6a2c" stroke="#141414" strokeWidth="1.6" />
      </g>
    </svg>
  );
}

export function BookSticker(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 52" {...base} {...props}>
      <Outlined fill="#fda42b" d="M9 9l26-5 8 35-26 6z" />
      <path d="M17 45c-5 1-8-3-4-7l25-6M16 15l15-3" stroke="#141414" strokeWidth="2" />
    </svg>
  );
}
