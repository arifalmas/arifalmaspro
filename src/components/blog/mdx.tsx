import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Children = { children: ReactNode };

/** Everything a post may use on top of plain Markdown. */
export const mdxComponents = {
  a: ({ href = "", ...props }: ComponentProps<"a">) =>
    href.startsWith("/") ? <Link href={href} {...props} /> : <a href={href} {...props} />,
  table: (props: ComponentProps<"table">) => (
    <div className="bl-scroll">
      <table {...props} />
    </div>
  ),
  ShortAnswer: ({ children }: Children) => (
    <section className="bl-answer" aria-labelledby="short-answer">
      <h2 id="short-answer">The short answer</h2>
      <div>{children}</div>
    </section>
  ),
  Hl: ({ children }: Children) => <em className="hl">{children}</em>,
  Cards: ({ children }: Children) => <ul className="bl-do">{children}</ul>,
  Card: ({ title, children }: Children & { title: string }) => (
    <li className="lift">
      <h3>{title}</h3>
      <div>{children}</div>
    </li>
  ),
  Skip: ({ children }: Children) => <div className="bl-marked is-skip">{children}</div>,
  Steps: ({ children }: Children) => <div className="bl-marked is-steps">{children}</div>,
};
