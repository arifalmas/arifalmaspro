import { JsonLd } from "@/components/ui/JsonLd";
import { HIRE_FAQ, HIRE_STEPS, SERVICES } from "@/data/services";
import { SITE } from "@/data/site";
import { breadcrumbSchema, PERSON_ID, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import "@/styles/hire.css";
import Link from "next/link";

const title = "Hire Arif Almas for Your Brand";
const description =
  "Hire Arif Almas for SEO, content, and website development services. Explore the services offered, how i work, and frequently asked questions.";

export const metadata = pageMetadata({ title, description, path: "/hire-me" });

const byId = Object.fromEntries(SERVICES.map((service) => [service.id, service]));
const mail = (subject: string) => `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}`;

export default function HirePage() {
  return (
    <div className="hr">
      <header className="shell hr-hero">
        <p className="hr-kick">HIRE ME</p>
        <h1>
          What is <mark>stuck</mark> right now?
        </h1>
        <p className="hr-lead">
          I&apos;m Arif Almas, an SEO and content professional from Bangladesh who also builds websites. Pick the line that
          sounds like you.
        </p>
        <nav aria-label="Services">
          <ol className="hr-picker">
            {SERVICES.map((service, i) => (
              <li key={service.id}>
                <a href={`#${service.id}`}>
                  <i>{String(i + 1).padStart(2, "0")}</i>
                  <strong>&ldquo;{service.problem}&rdquo;</strong>
                  <span>{service.name} ↓</span>
                </a>
              </li>
            ))}
            <li className="hr-other">
              <a href={mail("Something else")}>
                <strong>Something else?</strong>
                <span>Email me ➔</span>
              </a>
            </li>
          </ol>
        </nav>
      </header>

      <div className="shell">
        {SERVICES.map((service, i) => (
          <section key={service.id} id={service.id} className="hr-svc" data-reveal>
            <div>
              <p className="hr-num" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h2>{service.name}</h2>
              <p className="hr-sum">{service.summary}</p>
              <p className="hr-pairs">
                Pairs well with{" "}
                {service.pairs.map((id) => (
                  <a key={id} href={`#${id}`}>
                    {byId[id].name}
                  </a>
                ))}
              </p>
            </div>
            <div className="hr-card">
              <h3>What you get</h3>
              <ul>
                {service.gets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="hr-proof">
                <p>{service.proof}</p>
                <p className="hr-links">
                  {service.links.map((link) => (
                    <Link key={link.label} href={link.href}>
                      {link.label} ➔
                    </Link>
                  ))}
                </p>
              </div>
              <a className="hr-ask" href={mail(`Hire: ${service.name}`)}>
                Ask about this
              </a>
            </div>
          </section>
        ))}

        <section className="hr-block">
          <h2>How we would work</h2>
          <ol className="hr-steps">
            {HIRE_STEPS.map(([name, text], i) => (
              <li key={name}>
                <i>{i + 1}</i>
                <h3>{name}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="hr-block">
          <h2>Questions before hiring</h2>
          <div className="hr-faq">
            {HIRE_FAQ.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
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
