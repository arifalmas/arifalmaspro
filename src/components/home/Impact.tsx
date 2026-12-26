import { BookIcon, CheckIcon, GlobeIcon, ImpactStar } from "@/components/art/impact";
import { CountUp } from "@/components/ui/CountUp";
import { IMPACT_CARDS } from "@/data/home";
import { PublishStats } from "./PublishStats";

const ICONS = { book: BookIcon, check: CheckIcon };

export function Impact() {
  return (
    <div className="pg-impact">
      <section className="we-wrap" id="impact">
        <h2 className="is-title">
          Impact at a glance <ImpactStar className="is-star" />
        </h2>
        <div className="is-row">
          {IMPACT_CARDS.map((card) => {
            const Icon = ICONS[card.icon];
            return (
              <article key={card.title} className="is-card lift" data-reveal>
                <header>
                  <h3>{card.title}</h3>
                  <Icon className="is-ic" aria-hidden="true" />
                </header>
                {card.stats.map((stat) => (
                  <div key={stat.label} className={`is-stat is-${card.tone}`}>
                    <b>
                      <CountUp value={stat.value} suffix={stat.suffix} />
                    </b>
                    <p>{stat.label}</p>
                  </div>
                ))}
              </article>
            );
          })}
          <article className="is-card is-or lift" data-reveal>
            <header>
              <h3>Community Impact</h3>
              <GlobeIcon className="is-ic" aria-hidden="true" />
            </header>
            <div className="is-stat is-o">
              <b>
                2,000 → <CountUp value={17000} />
              </b>
              <p>Approximate organic audience growth during a personal branding collaboration.</p>
            </div>
            <div className="is-stat is-n">
              <b>3+ Years</b>
              <p>Community moderation and educational support.</p>
            </div>
          </article>
        </div>
        <PublishStats />
      </section>
    </div>
  );
}
