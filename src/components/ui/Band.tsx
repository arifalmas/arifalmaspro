import type { ReactNode } from "react";

type Props = { tone: "white" | "soft" | "hot" | "paper" | "dark"; id?: string; children: ReactNode };

/** A full-width coloured strip with the content held at 1216px. */
export function Band({ tone, id, children }: Props) {
  return (
    <section className={`band ${tone}`} id={id}>
      <div className="wrap">
        <div className="block">{children}</div>
      </div>
    </section>
  );
}

export function Heading({ kicker, children }: { kicker: string; children: ReactNode }) {
  return (
    <header>
      <p className="kick">{kicker}</p>
      <h2>{children}</h2>
    </header>
  );
}
