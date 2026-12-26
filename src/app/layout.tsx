import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { RevealObserver } from "@/components/layout/RevealObserver";
import { JsonLd } from "@/components/ui/JsonLd";
import { SITE } from "@/data/site";
import { personSchema, websiteSchema } from "@/lib/schema";
import "@/styles/globals.css";

const display = localFont({
  src: "./space-grotesk-latin-wght-normal.woff2",
  variable: "--font-display",
  weight: "300 700",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.name, template: `%s · ${SITE.name}` },
  description: SITE.description,
  authors: [{ name: SITE.name, url: "/about" }],
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  icons: { icon: "/images/avatar-face.png", apple: "/images/avatar-face.png" },
};

export const viewport: Viewport = { themeColor: "#101010" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" id="top" data-scroll-behavior="smooth" className={display.variable}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <RevealObserver />
        <JsonLd graph={[personSchema, websiteSchema]} />
      </body>
    </html>
  );
}
