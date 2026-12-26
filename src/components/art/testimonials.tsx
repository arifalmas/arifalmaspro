import type { SVGProps } from "react";

export function SeatAvatar(props: SVGProps<SVGSVGElement>) {
  return (
    <svg className="tm-av" viewBox="0 0 56 56" aria-hidden="true" {...props}><circle cx="28" cy="28" r="28" fill="#fd5e28" /><circle cx="28" cy="22" r="9" fill="#fff" /><path d="M12 46a16 14 0 0 1 32 0Z" fill="#fff" /></svg>
  );
}

