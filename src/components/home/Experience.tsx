import Image from "next/image";
import Link from "next/link";
import { CAREER_LANES, EXPERIENCE, type Role } from "@/data/experience";
import { formatDuration, formatMonth, monthIndex } from "@/lib/dates";
import { SectionEnd } from "./SectionEnd";
import { ImpactStar } from "@/components/art/impact";
import { SmileSticker } from "@/components/home/Stickers";

const MAP_START = monthIndex("2023-01");
const MAP_MONTHS = 48;

const ROLES = new Map(EXPERIENCE.flatMap((company) => company.roles).map((role) => [role.id, role]));

/** Position of a role on the 2023 to 2026 career map. */
function barPosition({ start, end }: Role) {
  const from = monthIndex(start) - MAP_START;
  const to = end ? monthIndex(end) - MAP_START + 1 : MAP_MONTHS;
  return { left: `${(from / MAP_MONTHS) * 100}%`, width: `${((to - from) / MAP_MONTHS) * 100}%` };
}

function CareerMap() {
  return (
    <nav className="xp-map" aria-label="Career map" data-reveal>
      <p>2023 to now, at a glance. Tap a bar to jump to the role.</p>
      {CAREER_LANES.map((lane) => (
        <div key={lane.label} className="xp-lane">
          <span>{lane.label}</span>
          <div className="xp-track">
            {lane.bars.map((bar) => {
              const role = ROLES.get(bar.roleId)!;
              return (
                <a
                  key={bar.roleId}
                  href={`#${bar.roleId}`}
                  className={`xp-bar ${bar.tone}`}
                  style={barPosition(role)}
                  aria-label={`${role.title}, ${formatMonth(role.start)} to ${role.end ? formatMonth(role.end) : "present"}`}
                >
                  {bar.text}
                </a>
              );
            })}
          </div>
        </div>
      ))}
      <div className="xp-axis">
        <span>2023</span>
        <span>2024</span>
        <span>2025</span>
        <span>2026</span>
      </div>
    </nav>
  );
}

function RoleCard({ role }: { role: Role }) {
  const current = !role.end;
  return (
    <div className={current ? "xp-role now" : "xp-role"} id={role.id} data-reveal>
      <div className="xp-rh">
        <h4>{role.title}</h4>
        {current && <b className="xp-now">Present</b>}
      </div>
      <p className="xp-when">
        <strong>
          {formatMonth(role.start)} - {role.end ? formatMonth(role.end) : "Present"}
        </strong>{" "}
        · <span suppressHydrationWarning>{formatDuration(role.start, role.end)}</span>
        {role.type && ` · ${role.type}`}
      </p>
      <p className="xp-text">{role.summary}</p>
      <div className="xp-foot">
        <ul className="xp-skills">
          {role.skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
        {role.link &&
          (role.link.href.startsWith("http") ? (
            <a className="xp-link" href={role.link.href} target="_blank" rel="noopener">
              {role.link.label} →
            </a>
          ) : (
            <Link className="xp-link" href={role.link.href} title="Available on request">
              {role.link.label} →
            </Link>
          ))}
      </div>
    </div>
  );
}

export function Experience() {
  return (
    <div className="pg-xp">
      <div className="we-wrap">
        <section id="experience">
          <p className="we-kick">WORK EXPERIENCE</p>
          <h2 className="xp-h">
            From supporting learners
            <SmileSticker className="xp-sticker" aria-hidden="true" />{" "}
            <mark>
              to leading teams.
              <ImpactStar className="xp-sticker" />
            </mark>
          </h2>
          <CareerMap />
          <div className="xp-list">
            {EXPERIENCE.map((company) => (
              <article key={company.name} className="xp-co">
                <header>
                  <Image className="xp-logo" src={company.logo} alt={`${company.name} logo`} width={56} height={56} />
                  <div>
                    <h3>{company.name}</h3>
                    <p suppressHydrationWarning>
                      {company.since && `${formatDuration(company.since)} · `}
                      {company.location}
                    </p>
                  </div>
                </header>
                <div className="xp-roles">
                  {company.roles.map((role) => (
                    <RoleCard key={role.id} role={role} />
                  ))}
                </div>
              </article>
            ))}
            <article className="xp-also" data-reveal>
              <p className="xp-k">ALSO</p>
              <h3>Selorax · Strategic Content &amp; SEO Lead</h3>
              <p>
                AI and business automation, Bangladesh. SEO and content strategy, product-led marketing and
                discoverability for XChat and XCall.
              </p>
            </article>
          </div>
        </section>
        <SectionEnd text="Where should the next role be?" />
      </div>
    </div>
  );
}
