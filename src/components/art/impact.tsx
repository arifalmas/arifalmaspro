import type { SVGProps } from "react";

export function ImpactStar(props: SVGProps<SVGSVGElement>) {
  return (
    <svg className="is-star" viewBox="0 0 40 40" aria-hidden="true" {...props}><circle cx="20" cy="20" r="20" fill="#fd5e28" /><path d="M20 7v26M7 20h26M11 11l18 18M29 11L11 29" stroke="#141414" strokeWidth="3.4" strokeLinecap="round" /></svg>
  );
}

export function BookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg className="is-ic" viewBox="0 0 32 32" aria-hidden="true" {...props}><rect width="32" height="32" rx="10" fill="#f2faf5" /><g fill="none" stroke="#22a35a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 10c-3-2-6-2-9-1v13c3-1 6-1 9 1c3-2 6-2 9-1V9c-3-1-6-1-9 1zM16 10v13" /></g></svg>
  );
}

export function CheckIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg className="is-ic" viewBox="0 0 32 32" aria-hidden="true" {...props}><rect width="32" height="32" rx="10" fill="#f8f5ff" /><g fill="none" stroke="#8b5cf6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 8h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2zM11 15l4 4l7-8" /></g></svg>
  );
}

export function GlobeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg className="is-ic" viewBox="0 0 32 32" aria-hidden="true" {...props}><rect width="32" height="32" rx="10" fill="#131a2e" /><g fill="none" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="16" cy="16" r="9" /><path d="M7 16h18M16 7c-6 6-6 12 0 18M16 7c6 6 6 12 0 18" /></g></svg>
  );
}

