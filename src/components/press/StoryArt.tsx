/* The three turning points of the story, drawn: bicycle, code, first job. */
const line = { fill: "none", strokeWidth: 5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

function Wheel({ x }: { x: number }) {
  return (
    <g className="wheel" style={{ transformOrigin: `${x}px 112px` }}>
      <circle cx={x} cy="112" r="34" stroke="#fff" />
      <path d={`M${x - 34} 112h68M${x} 78v68M${x - 24} 88l48 48M${x + 24} 88l-48 48`} stroke="#6f6965" strokeWidth="2" />
      <circle cx={x} cy="112" r="5" fill="#fd5e28" stroke="none" />
    </g>
  );
}

export function BicycleArt() {
  return (
    <svg className="press-art bike" viewBox="0 0 240 160" aria-hidden="true" {...line}>
      <Wheel x={60} />
      <Wheel x={180} />
      <path d="M60 112l34-52h66l20 52M94 60l26 52 40-52M60 112h60M88 46h18M94 60l-3-14M160 60l-8-24h18" stroke="#fd5e28" />
      <g className="tag">
        <path d="M126 30v30" stroke="#fff" strokeWidth="2" />
        <rect x="93" y="4" width="66" height="28" rx="7" fill="#fff" stroke="none" />
        <text x="126" y="24" textAnchor="middle" fontSize="17" fontWeight="700" fill="#141414" stroke="none">
          ৳2,500
        </text>
      </g>
    </svg>
  );
}

export function CodeArt() {
  return (
    <svg className="press-art" viewBox="0 0 240 160" aria-hidden="true" {...line}>
      <rect x="45" y="24" width="150" height="102" rx="12" stroke="#fff" />
      <path d="M28 142h184" stroke="#fff" />
      <path d="M98 58L78 76l20 18M142 58l20 18-20 18M128 52l-16 48" stroke="#fd5e28" />
      <path className="caret" d="M62 110h22" stroke="#fd5e28" />
    </svg>
  );
}

export function JobArt() {
  return (
    <svg className="press-art" viewBox="0 0 240 160" aria-hidden="true" {...line}>
      <path d="M72 30h70l26 26v88H72zM142 30v26h26" stroke="#fff" />
      <path d="M90 74h56M90 92h56M90 110h24" stroke="#6f6965" />
      <circle cx="166" cy="120" r="24" fill="#fd5e28" stroke="none" />
      <path className="tick" d="M155 120l8 8 15-16" stroke="#141414" pathLength="1" />
      <path d="M56 40l-14-8M52 62H36M178 28l12-12" stroke="#fd5e28" />
    </svg>
  );
}
