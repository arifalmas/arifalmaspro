
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { RevealObserver } from "@/components/layout/RevealObserver";
import { JsonLd } from "@/components/ui/JsonLd";
import { SITE } from "@/data/site";
import { personSchema, websiteSchema } from "@/lib/schema";
import "@/styles/globals.css";
import { GoogleTagManager } from "@next/third-parties/google";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";

const display = localFont({
  src: "./space-grotesk-latin-wght-normal.woff2",
  variable: "--font-display",
  weight: "300 700",
});

export const metadata: Metadata = {
  verification: {
    google: "9mMNCCNO_INHItVmJMR4XlV_YwsEybUOlYU3_kq0xOo",
    other: {
      "msvalidate.01": "3F791BC737602A0E7B497B72279338C8",
    },
  },
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.name,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  authors: [{ name: SITE.name, url: "/about" }],
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
  icons: {
    icon: "/images/avatar-face.png",
    apple: "/images/avatar-face.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#101010",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="en"
      id="top"
      data-scroll-behavior="smooth"
      className={display.variable}
    >
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>

        <Header />

        <main id="main">{children}</main>

        <Footer />

        <RevealObserver />

        <JsonLd graph={[personSchema, websiteSchema]} />

        <GoogleTagManager gtmId="GTM-NTF9FW8K" />
      </body>
    </html>
  );
}
