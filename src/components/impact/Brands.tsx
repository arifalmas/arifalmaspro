/* eslint-disable @next/next/no-img-element */
import { CONTRIBUTIONS, ZARIN } from "@/data/brands";
import { IMPACT } from "@/data/impact";

const external = { target: "_blank", rel: "noopener" };

export function Brands() {
  return (
    <section className="pf br" id="brands" aria-labelledby="br-title">
      <p className="ip-kick">PERSONAL BRANDING</p>
      <h2 id="br-title">
        I write the words. <mark>Other people become the brand.</mark>
      </h2>

      <article className="br-main" data-reveal>
        <div>
          <h3>{ZARIN.name}</h3>
          <p>
            I helped establish her personal brand with the content strategy and content scripts, and custom built her
            website.
          </p>
          <p className="br-growth">
            <span>{IMPACT.audience.from.toLocaleString("en-US")}</span>
            <i aria-hidden="true">→</i>
            <strong>{IMPACT.audience.to.toLocaleString("en-US")}</strong>
            <small>approximate organic audience during the collaboration</small>
          </p>
          <a className="br-btn" href={ZARIN.site} {...external}>
            Visit the website I built ↗
          </a>
        </div>
        <ul className="br-videos">
          {ZARIN.videos.map((video, index) => (
            <li key={video.id}>
              <a href={video.url} {...external}>
                <img
                  src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                  alt={`${ZARIN.name} video ${index + 1} on YouTube`}
                  loading="lazy"
                />
                <span>▶ Watch video {index + 1}</span>
              </a>
            </li>
          ))}
        </ul>
      </article>

      <div className="br-more">
        {CONTRIBUTIONS.map((item) => (
          <article key={item.name} data-reveal>
            <p className="mo-kick">{item.kind}</p>
            <h3>{item.name}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
