/* eslint-disable @next/next/no-img-element */
import { LINKEDIN_POSTS, LWS, READERS, RECOMMENDATIONS } from "@/data/proof";
import { photos } from "@/lib/photos";

const external = { target: "_blank", rel: "noopener" };

export function ReportCard() {
  return (
    <section className="pf pf-report" aria-labelledby="pf-report" data-reveal>
      <p className="ip-kick">PROOF, NOT ADJECTIVES</p>
      <h2 id="pf-report">
        Joined as a student. <mark>Finished as a Rock Star Performer.</mark>
      </h2>
      <div className="pf-score">
        <div className="pf-ring" style={{ background: `conic-gradient(var(--orange) ${LWS.score}%, #2b2b2b 0)` }}>
          <div>
            <strong>{LWS.score}%</strong>
            <span>Grade A+</span>
          </div>
        </div>
        <dl>
          {LWS.stats.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <a className="pf-link" href={LWS.report} {...external}>
        Verify on Learn with Sumit ↗
      </a>
    </section>
  );
}

export function Documents() {
  return (
    <section className="pf" aria-labelledby="pf-docs">
      <h2 id="pf-docs">
        The paperwork, <mark>open for checking.</mark>
      </h2>
      <ul className="pf-docs">
        {LWS.documents.map((doc) => (
          <li key={doc.title} data-reveal>
            <a href={doc.pdf} {...external}>
              <img src={doc.image} alt={`${doc.title} awarded to Arif Almas`} loading="lazy" />
              <strong>{doc.title}</strong>
              <span>{doc.note} · PDF ↗</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function marked(text: string, phrases: string[]) {
  const pattern = new RegExp(`(${phrases.join("|")})`, "g");
  return text.split(pattern).map((part, i) => (phrases.includes(part) ? <mark key={i}>{part}</mark> : part));
}

export function Recommendations() {
  return (
    <section className="pf" aria-labelledby="pf-recs">
      <p className="ip-kick">LINKEDIN RECOMMENDATIONS</p>
      <h2 id="pf-recs">
        Don&apos;t take my word for it. <mark>Take theirs.</mark>
      </h2>
      <div className="rc">
        {RECOMMENDATIONS.map((rec, index) => (
          <figure key={rec.name} className={index === 0 ? "rc-lead" : undefined} data-reveal>
            <figcaption>
              <span className="rc-avatar" aria-hidden="true">
                {rec.name
                  .split(" ")
                  .slice(0, 2)
                  .map((word) => word[0])
                  .join("")}
              </span>
              <div>
                <h3>
                  <a href={rec.url} {...external}>
                    {rec.name} ↗
                  </a>
                </h3>
                <p>{rec.role}</p>
                <small>{rec.context}</small>
              </div>
            </figcaption>
            {index === 0 && (
              <ol className="rc-path" aria-label="Journey at Learn with Sumit">
                <li>Student</li>
                <li>Top performer</li>
                <li>Team member</li>
              </ol>
            )}
            <blockquote>
              {rec.text.map((paragraph) => (
                <p key={paragraph}>{marked(paragraph, rec.highlights)}</p>
              ))}
            </blockquote>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function ReaderVoices() {
  const top = Math.max(...READERS.themes.map((theme) => theme.count));
  return (
    <section className="pf" aria-labelledby="pf-readers">
      <p className="ip-kick">READER FEEDBACK · PROGRAMMING HERO BLOG, WHERE I AM A CORE AUTHOR</p>
      <h2 id="pf-readers">
        We asked readers how the blog helped. <mark>{READERS.responses} answered.</mark>
      </h2>
      <ul className="pf-bars" data-reveal>
        {READERS.themes.map((theme) => (
          <li key={theme.label}>
            <span>{theme.label}</span>
            <i style={{ width: `${(theme.count / top) * 100}%` }} />
            <b>{theme.count}</b>
          </li>
        ))}
      </ul>
      <p className="pf-note">
        Keyword count across {READERS.written} distinct written answers. One answer can appear in more than one theme.
      </p>
      <div className="pf-wall">
        {READERS.quotes.map((quote) => (
          <blockquote key={quote} data-reveal>
            {quote}
          </blockquote>
        ))}
      </div>
    </section>
  );
}

export function Community() {
  const shots = photos("community");
  return (
    <section className="pf" aria-labelledby="pf-community">
      <h2 id="pf-community">
        I posted. <mark>People talked back.</mark>
      </h2>
      {shots.length > 0 && (
        <div className="pf-shots">
          {shots.map((src, index) => (
            <img key={src} src={src} alt={`Community feedback on LinkedIn, ${index + 1}`} loading="lazy" />
          ))}
        </div>
      )}
      <ul className="pf-posts">
        {LINKEDIN_POSTS.map((url, index) => (
          <li key={url}>
            <a href={url} {...external}>
              Post {String(index + 1).padStart(2, "0")} ↗
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
