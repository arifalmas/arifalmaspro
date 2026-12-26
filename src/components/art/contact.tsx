import type { SVGProps } from "react";

export function PaperPlaneArt(props: SVGProps<SVGSVGElement>) {
  return (
    <svg className="c-art" viewBox="0 0 400 340" role="img" aria-label="A paper plane flying from Bangladesh toward your inbox" {...props}><circle cx="200" cy="170" r="160" fill="#fff4ee" /><path className="flow" d="M82 262C40 150 170 240 190 160S240 70 292 92" fill="none" stroke="#fd5e28" strokeWidth="4" strokeLinecap="round" strokeDasharray="2 12" /><circle cx="82" cy="262" r="13" fill="#141414" stroke="#ffffff" strokeWidth="5" /><rect x="34" y="286" width="96" height="28" rx="14" fill="#ffffff" /><text x="82" y="305" textAnchor="middle" fontFamily="var(--font-inter)" fontSize="12" fontWeight="700" fill="#141414">{"Bangladesh"}</text><g className="fly"><path d="M280 82L368 44L338 128L318 102Z" fill="#fd5e28" stroke="#141414" strokeWidth="3" strokeLinejoin="round" /><path d="M318 102L368 44" stroke="#141414" strokeWidth="3" /></g><g className="bob"><rect x="196" y="206" width="160" height="92" rx="16" fill="#141414" /><path d="M208 220L276 264L344 220" fill="none" stroke="#fd5e28" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /><text x="276" y="288" textAnchor="middle" fontFamily="var(--font-inter)" fontSize="12" fontWeight="700" fill="#ffffff">{"Your message"}</text></g></svg>
  );
}

