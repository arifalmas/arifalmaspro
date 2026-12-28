import { SERVICES } from "@/data/services";
import "@/styles/hire.css";
import Link from "next/link";

/** Shown on /about and /impact: every service, linked to its section on /hire-me. */
export function HireStrip() {
  return (
    <aside className="hs" aria-labelledby="hs-title">
      <div className="hs-box">
        <div>
          <h2 id="hs-title">Want this kind of work for your brand?</h2>
          <Link className="hs-btn" href="/hire-me">
            Hire me ➔
          </Link>
        </div>
        <ul>
          {SERVICES.map((service) => (
            <li key={service.id}>
              <Link href={`/hire-me#${service.id}`}>{service.name}</Link>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
