import Link from "next/link";
import { CERTIFICATE, SCHOOLS } from "@/data/home";
import { BulbSticker, CapSticker, WinkSticker } from "./Stickers";

export function Education() {
  return (
    <section className="edu" id="education">
      <div className="shell">
        <h2 className="edu-title">
          Educational BG <CapSticker />
        </h2>
        <div className="edu-grid">
          <div className="edu-book" data-reveal>
            {SCHOOLS.map((school) => (
              <article key={school.title} className="edu-page">
                <h3>{school.title}</h3>
                <ul>
                  {school.facts.map(([label, value]) => (
                    <li key={value}>
                      {label && <b>{label}: </b>}
                      {value}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
            <div className="edu-spine" aria-hidden="true">
              {Array.from({ length: 12 }, (_, i) => (
                <i key={i} />
              ))}
            </div>
            <BulbSticker className="edu-bulb" />
          </div>
          <div className="edu-side" data-reveal>
            <article className="edu-cert lift">
              <h3>{CERTIFICATE.title}</h3>
              <p>
                {CERTIFICATE.issuer}
                <br />
                {CERTIFICATE.issued}
                <br />
                Credential ID {CERTIFICATE.credentialId}
              </p>
              <WinkSticker className="edu-wink" />
            </article>
            <div className="edu-talk">
              <Link href="/contact" className="dark-btn">
                Let&apos;s Talk <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
