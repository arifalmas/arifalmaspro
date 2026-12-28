import type { CoverTone } from "@/data/blog";

const TONES = {
  orange: { bg: "#fd5e28", line: "#141414", text: "#141414", icon: "#fff", accent: "#fff" },
  ink: { bg: "#141414", line: "#fff", text: "#fff", icon: "#fd5e28", accent: "#fd5e28" },
  soft: { bg: "#fff4ee", line: "#141414", text: "#141414", icon: "#fd5e28", accent: "#fd5e28" },
};

/** Article artwork: a search bar, result lines and a spark. */
export function Cover({ tone, label }: { tone: CoverTone; label: string }) {
  const c = TONES[tone];
  return (
    <svg className="bl-cover" viewBox="0 0 400 220" role={label ? "img" : undefined} aria-label={label || undefined} aria-hidden={label ? undefined : true}>
      <rect width="400" height="220" rx="20" fill={c.bg} />
      <rect x="40" y="46" width="250" height="34" rx="17" fill="none" stroke={c.line} strokeWidth="3" />
      <circle cx="62" cy="63" r="7" fill="none" stroke={c.icon} strokeWidth="3" />
      <path d="M67 68L74 74" stroke={c.icon} strokeWidth="3" strokeLinecap="round" />
      {[[104, 220], [126, 280], [148, 180]].map(([y, width]) => (
        <rect key={y} x="40" y={y} width={width} height="10" rx="5" fill={c.text} fillOpacity=".28" />
      ))}
      <rect x="40" y="176" width="78" height="20" rx="10" fill={c.accent} />
      <rect x="126" y="176" width="78" height="20" rx="10" fill={c.text} fillOpacity=".2" />
      <path d="M340 60l9 24 24 9-24 9-9 24-9-24-24-9 24-9z" fill={c.accent} />
    </svg>
  );
}
