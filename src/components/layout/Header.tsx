"use client";

import { NAV, SITE } from "@/data/site";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export function Logo() {
  return (
    <Link href="/" className="logo">
      <Image src="/images/avatar-face.png" alt="" width={46} height={46} className="logo-photo" />
      <span>{SITE.name}</span>
    </Link>
  );
}

/** Hides while scrolling down and returns on the way up. Only phones use it (see layout.css). */
function useScrolledAway() {
  const [away, setAway] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const update = () => {
      const y = Math.max(0, window.scrollY);
      if (Math.abs(y - last) < 6) return;
      setAway(y > last && y > 80);
      last = y;
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return away;
}

export function Header() {
  const pathname = usePathname();
  const scrolledAway = useScrolledAway();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(close, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && close();
    const onPointer = (event: PointerEvent) => !(event.target as Element).closest(".site-header") && close();
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const className = ["site-header", pathname === "/" && "is-dark", open && "is-open", scrolledAway && !open && "is-away"]
    .filter(Boolean)
    .join(" ");

  return (
    <header className={className}>
      <div className="shell header-row">
        <Logo />
        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          <i />
          <i />
          <i />
        </button>
        <div id="site-menu" className="header-menu">
          <nav aria-label="Main" className="header-nav">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} onClick={close} aria-current={pathname === item.href ? "page" : undefined}>
                {item.label}
              </Link>
            ))}
          </nav>
          <Link href="/contact" className="header-cta" onClick={close}>
            Get in touch <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
