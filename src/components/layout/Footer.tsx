import Link from "next/link";
import { FOOTER_COLUMNS, SITE } from "@/data/site";
import { Logo } from "./Header";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo />
            <p>{SITE.tagline}</p>
            <Link href="/contact" className="footer-cta">
              Let&apos;s Talk <span aria-hidden="true">➔</span>
            </Link>
          </div>
          {FOOTER_COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title} className="footer-col">
              <h2>{column.title}</h2>
              {column.links.map((link) =>
                link.href.startsWith("http") ? (
                  <a key={link.label} href={link.href} target="_blank" rel="me noopener">
                    {link.label} <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <Link key={link.label} href={link.href}>
                    {link.label}
                  </Link>
                ),
              )}
            </nav>
          ))}
        </div>
        <div className="footer-legal">
          <span>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </span>
          <span>Made with curiosity and a commitment to continuous learning.</span>
          <a href="#top">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
