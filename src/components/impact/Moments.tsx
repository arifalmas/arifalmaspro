/* eslint-disable @next/next/no-img-element */
import { MOMENTS } from "@/data/moments";
import { photos } from "@/lib/photos";

export function Moments() {
  return (
    <section className="pf mo" id="stories" aria-labelledby="mo-title">
      <p className="ip-kick">BEYOND THE DESK</p>
      <h2 id="mo-title">
        Some of my best work <mark>never shipped as a file.</mark>
      </h2>
      <div className="mo-path">
      {MOMENTS.map((moment, index) => {
        const shots = photos(`events/${moment.folder}`);
        return (
          <article key={moment.folder} className={`mo-row${shots.length ? "" : " bare"}`} data-reveal>
            <span className="mo-node" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="mo-text">
              <p className="mo-kick">{moment.kicker}</p>
              <h3>{moment.hook}</h3>
              <p>{moment.text}</p>
              {moment.tags && (
                <ul className="mo-tags">
                  {moment.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              )}
              {moment.link && (
                <a className="mo-link" href={moment.link.href} target="_blank" rel="noopener">
                  {moment.link.label}
                </a>
              )}
              {moment.quote && (
                <figure className="mo-quote">
                  <blockquote>{moment.quote}</blockquote>
                  <figcaption>{moment.by}</figcaption>
                </figure>
              )}
            </div>
            {shots.length === 0 && moment.stamp && (
              <p className="mo-stamp">
                <strong>{moment.stamp[0]}</strong>
                <span>{moment.stamp[1]}</span>
              </p>
            )}
            {shots.length > 0 && (
              <div className="mo-photos">
                {shots.map((src, i) => (
                  <a key={src} href={src} target="_blank" rel="noopener">
                    <img src={src} alt={i ? `${moment.alt}, photo ${i + 1}` : moment.alt} loading="lazy" />
                  </a>
                ))}
              </div>
            )}
          </article>
        );
      })}
      </div>
    </section>
  );
}
