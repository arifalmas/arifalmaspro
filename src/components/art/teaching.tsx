import type { SVGProps } from "react";

export function StepsArt(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 620 205" role="img" aria-label="Three steps: learner, supporter, confident problem solver" {...props}><rect x="20" y="150" width="190" height="50" rx="12" fill="#3a3735" /><text x="115" y="182" textAnchor="middle" fontFamily="var(--font-inter)" fontWeight="700" fontSize="16" fill="#e6ded8">{"Learner"}</text><rect x="220" y="105" width="190" height="95" rx="12" fill="#fd5e28" /><text x="315" y="137" textAnchor="middle" fontFamily="var(--font-inter)" fontWeight="700" fontSize="16" fill="#101010">{"Supporter"}</text><rect x="420" y="60" width="190" height="140" rx="12" fill="#fda42b" /><text x="515" y="92" textAnchor="middle" fontFamily="var(--font-inter)" fontWeight="700" fontSize="16" fill="#101010">{"Confident solver"}</text><circle cx="115" cy="120" r="9" fill="#e6ded8" /><path d="M102 150q0-20 13-20t13 20z" fill="#e6ded8" /><circle cx="290" cy="75" r="9" fill="#e6ded8" /><path d="M277 105q0-20 13-20t13 20z" fill="#e6ded8" /><circle cx="345" cy="75" r="9" fill="#fda42b" /><path d="M332 105q0-20 13-20t13 20z" fill="#fda42b" /><circle cx="515" cy="30" r="9" fill="#e6ded8" /><path d="M502 60q0-20 13-20t13 20z" fill="#e6ded8" /><path className="trail" d="M140 108Q215 20 290 45T480 14" fill="none" stroke="#e6ded8" strokeWidth="3" strokeDasharray="6 8" strokeLinecap="round" /><path d="M485 14l-14-6 3 14z" fill="#e6ded8" /></svg>
  );
}

export function ReviewedStackArt(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 110" role="img" aria-label="Stack of reviewed assignments" {...props}><rect x="14" y="22" width="72" height="84" rx="8" fill="#3a3735" stroke="#101010" strokeWidth="3" /><rect x="18" y="17" width="72" height="84" rx="8" fill="#a8a29d" stroke="#101010" strokeWidth="3" /><rect x="22" y="12" width="72" height="84" rx="8" fill="#e6ded8" stroke="#101010" strokeWidth="3" /><path d="M36 34h44M36 48h44M36 62h28" stroke="#101010" strokeWidth="5" strokeLinecap="round" /><circle cx="90" cy="82" r="22" fill="#fd5e28" /><path d="M80 82l7 7 14-15" fill="none" stroke="#101010" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></svg>
  );
}

