import type { SVGProps } from "react";

export function VennArt(props: SVGProps<SVGSVGElement>) {
  return (
    <svg className="venn" viewBox="0 0 520 260" role="img" aria-label="Formal education and practical experience overlap" {...props}><circle cx="190" cy="130" r="122" fill="#fd5e28" fillOpacity=".92" /><circle cx="330" cy="130" r="122" fill="#141414" fillOpacity=".86" /><text x="125" y="122" textAnchor="middle" fontFamily="var(--font-inter)" fontSize="17" fontWeight="700" fill="#141414">{"Formal"}</text><text x="125" y="144" textAnchor="middle" fontFamily="var(--font-inter)" fontSize="17" fontWeight="700" fill="#141414">{"education"}</text><text x="138" y="168" textAnchor="middle" fontFamily="var(--font-inter)" fontSize="11" fontWeight="500" fill="#141414">{"structure, basics"}</text><text x="398" y="122" textAnchor="middle" fontFamily="var(--font-inter)" fontSize="17" fontWeight="700" fill="#fff">{"Practical"}</text><text x="398" y="144" textAnchor="middle" fontFamily="var(--font-inter)" fontSize="17" fontWeight="700" fill="#fff">{"experience"}</text><text x="388" y="168" textAnchor="middle" fontFamily="var(--font-inter)" fontSize="11" fontWeight="500" fill="#d9d4d0">{"real-world tasks"}</text><rect x="224" y="94" width="72" height="72" rx="36" fill="#fff" /><text x="260" y="126" textAnchor="middle" fontFamily="var(--font-inter)" fontSize="12" fontWeight="700" fill="#141414">{"Question"}</text><text x="260" y="142" textAnchor="middle" fontFamily="var(--font-inter)" fontSize="11" fontWeight="700" fill="#c73f0c">{"+ discover"}</text></svg>
  );
}

export function LearnAloneIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg className="ic" width="26" height="26" viewBox="0 0 26 26" aria-hidden="true" {...props}><path transform="translate(13 13)" d="M-9 -6Q-4 -9 0 -5Q4 -9 9 -6V7Q4 4 0 8Q-4 4 -9 7ZM0 -5V8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
  );
}

export function ExperimentIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg className="ic" width="26" height="26" viewBox="0 0 26 26" aria-hidden="true" {...props}><path transform="translate(13 13)" d="M-3 -9V-2L-8 8H8L3 -2V-9M-5 -9H5M-5 3H5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
  );
}

export function PeopleIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg className="ic" width="26" height="26" viewBox="0 0 26 26" aria-hidden="true" {...props}><path transform="translate(13 13)" d="M-4 -3a3 3 0 1 0 .1 0M5 -5a3 3 0 1 0 .1 0M-9 9Q-8 3 -3 3T3 9M3 1Q9 1 10 7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
  );
}

export function ShareIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg className="ic" width="26" height="26" viewBox="0 0 26 26" aria-hidden="true" {...props}><path transform="translate(13 13)" d="M-9 -2L9 -9L2 9L-1 1ZM-1 1L9 -9" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
  );
}

export function CompassIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg className="ic" width="26" height="26" viewBox="0 0 26 26" aria-hidden="true" {...props}><path transform="translate(13 13)" d="M-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0M4 -4L1 2L-4 4L-1 -2Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
  );
}

export function RouteArt(props: SVGProps<SVGSVGElement>) {
  return (
    <svg className="road" viewBox="0 0 520 170" role="img" aria-label="A route from Bangladesh to international academic environments" {...props}><path className="trail" d="M70 130Q260 -20 450 70" fill="none" stroke="#141414" strokeWidth="3" strokeDasharray="3 10" strokeLinecap="round" /><circle cx="70" cy="130" r="12" fill="#141414" stroke="#fff" strokeWidth="4" /><text x="70" y="160" textAnchor="middle" fontFamily="var(--font-inter)" fontSize="13" fontWeight="700" fill="#141414">{"Bangladesh"}</text><circle cx="450" cy="70" r="30" fill="#fff" /><path d="M420 70H480M450 40C432 55 432 85 450 100C468 85 468 55 450 40M450 40a30 30 0 1 0 .1 0" fill="none" stroke="#141414" strokeWidth="1.6" /><text x="428" y="128" textAnchor="middle" fontFamily="var(--font-inter)" fontSize="13" fontWeight="700" fill="#141414">{"International education"}</text><path d="M245 38L285 45L255 62L256 50Z" fill="#fff" stroke="#141414" strokeWidth="2" strokeLinejoin="round" /></svg>
  );
}

export function SignatureArt(props: SVGProps<SVGSVGElement>) {
  return (
    <svg className="sig" viewBox="0 0 200 60" role="img" aria-label="Arif" {...props}><text x="4" y="40" textAnchor="start" fontFamily="var(--font-inter)" fontSize="36" fontWeight="800" fill="#e8480f">{"Arif"}</text><path d="M4 52Q60 42 120 52T196 46" fill="none" stroke="#e8480f" strokeWidth="3" strokeLinecap="round" /></svg>
  );
}

export function LocationFlag(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="30" height="20" viewBox="0 0 30 20" aria-hidden="true" {...props}><rect width="30" height="20" rx="3" fill="#006a4e" /><circle cx="13.5" cy="10" r="6" fill="#f42a41" /></svg>
  );
}

