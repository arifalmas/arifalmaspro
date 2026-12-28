import { OpenFromHash } from "@/components/hire/OpenFromHash";
import { JsonLd } from "@/components/ui/JsonLd";
import { MAIN_ROLES } from "@/data/roles";
import { HIRE_FAQ, HIRE_STEPS, SERVICES } from "@/data/services";
import { SITE } from "@/data/site";
import { breadcrumbSchema, PERSON_ID, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import "@/styles/hire.css";
import Link from "next/link";

const title = "Hire Arif Almas: SEO & AI Search Specialist, Content Strategist";
const description =
  "Hire Arif Almas as an SEO and AI search specialist or content strategist. Also open to growth marketing, website content and content team lead roles.";

export const metadata = pageMetadata({ title, description, path: "/hire-me" });

const mail = (subject: string) => `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}`;

export default function HirePage() {
  return (
    <div className="hr">
      <div className="hr-wrap">
        <header className="hr-hero">
          <p className="hr-kick">HIRE ME</p>
          <h1>
            What do you want to <mark>hire me</mark> as?
          </h1>
          <p>Two roles I do best. Pick one, or start from your problem below.</p>
        </header>

        <div className="hr-main">
          {MAIN_ROLES.map((role, i) => (
            <section key={role.id} className={i ? "hr-role" : "hr-role first"}>
              <p className="hr-rank">{i ? "Role 02" : "Role 01"}</p>
              <h2>{role.name}</h2>
              <p className="hr-when">{role.when}</p>
              <ul>
                {role.does.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="hr-stat">
                <strong>{role.stat}</strong> {role.statLabel}
              </p>
              <p className="hr-act">
                <a className="hr-btn" href={mail(`Hiring: ${role.name}`)}>
                  Hire me for this ➔
                </a>
                <a href={`#${role.id}`}>Details ↓</a>
              </p>
            </section>
          ))}
        </div>

        <section className="hr-pick" aria-labelledby="pick-title">
          <h2 id="pick-title">What is stuck right now?</h2>
          <p>Tap the line that sounds like you.</p>
          {SERVICES.map((service, i) => (
            <details key={service.id} id={service.id} name="service" className="hr-row">
              <summary>
                <i>{String(i + 1).padStart(2, "0")}</i>
                <span>
                  <strong>&ldquo;{service.problem}&rdquo;</strong>
                  <small>{service.name}</small>
                </span>
                <b aria-hidden="true">+</b>
              </summary>
              <div className="hr-open">
                <div>
                  <p>{service.summary}</p>
                  <ul aria-label="What you get">
                    {service.gets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="hr-side">
                  <p className="hr-proof">{service.proof}</p>
                  <p className="hr-links">
                    {service.links.map((link) => (
                      <Link key={link.label} href={link.href}>
                        {link.label} ➔
                      </Link>
                    ))}
                  </p>
                  <a className="hr-ask" href={mail(`Hire: ${service.name}`)}>
                    Fix this with me ➔
                  </a>
                </div>
              </div>
            </details>
          ))}
        </section>

        <ol className="hr-path" aria-label="How we would work">
          {HIRE_STEPS.map(([name]) => (
            <li key={name}>{name}</li>
          ))}
        </ol>

        <section className="hr-block hr-faq">
          <h2>Questions before hiring</h2>
          {HIRE_FAQ.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </section>

        <section className="hr-end">
          <h2>One message is enough to start.</h2>
          <p>
            See <Link href="/impact">my impact</Link>, read <Link href="/about">about me</Link>, or just say hello.
          </p>
          <p className="hr-ctas">
            <a href={mail("Hire Arif Almas")}>Email me</a>
            <Link href="/contact">Contact page ➔</Link>
          </p>
        </section>
      </div>

      <OpenFromHash />
      <JsonLd
        graph={[
          webPageSchema("WebPage", "/hire-me", title, description),
          breadcrumbSchema([{ name: "Hire me", path: "/hire-me" }]),
          ...SERVICES.map((service) => ({
            "@type": "Service",
            name: service.name,
            description: service.summary,
            url: `${SITE.url}/hire-me#${service.id}`,
            provider: { "@id": PERSON_ID },
          })),
          {
            "@type": "FAQPage",
            mainEntity: HIRE_FAQ.map(([name, text]) => ({
              "@type": "Question",
              name,
              acceptedAnswer: { "@type": "Answer", text },
            })),
          },
        ]}
      />
    </div>
  );
}
