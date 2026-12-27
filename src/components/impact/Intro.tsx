import Link from "next/link";

const SOURCES = [
  ["#stories", "Stories"],
  ["#brands", "Personal brands"],
  ["#pf-report", "Course result"],
  ["#pf-recs", "Recommendations"],
  ["#pf-readers", "Readers"],
];

/** The hero answers "who is Arif Almas?" the way an answer engine would, with page sections as its sources. */
export function Intro() {
  return (
    <div className="in">
      <p className="in-search">
        <span aria-hidden="true">⌕</span>
        <span className="in-typed">who is Arif Almas?</span>
      </p>
      <div className="in-answer">
        <p className="in-label">✦ Short answer</p>
        <p>
          Arif Almas is an SEO and content professional from Bangladesh who also <strong>builds websites</strong>. He has
          written <strong>300+ educational blogs</strong>, reviewed <strong>2,000+ student assignments</strong> and helps
          people grow their <strong>personal brands</strong>.
        </p>
        <nav aria-label="Proof on this page">
          <span>Sources:</span>
          {SOURCES.map(([href, label]) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
