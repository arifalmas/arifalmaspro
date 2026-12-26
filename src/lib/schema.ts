import { EXPERIENCE } from "@/data/experience";
import { PRESS } from "@/data/press";
import { LINKS, SITE } from "@/data/site";

const absolute = (path: string) => `${SITE.url}${path}`;
export const PERSON_ID = absolute("/#person");

/** The entity search and answer engines should connect every page to. */
export const personSchema = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: SITE.name,
  url: absolute("/about"),
  image: absolute("/images/arif.png"),
  email: `mailto:${SITE.email}`,
  description: SITE.description,
  jobTitle: "SEO & Content Executive",
  worksFor: { "@type": "Organization", name: EXPERIENCE[0].name, url: LINKS.phSite },
  address: { "@type": "PostalAddress", addressCountry: "BD" },
  knowsAbout: ["SEO", "Content strategy", "AI search visibility", "Technical education", "Developer communities"],
  sameAs: [LINKS.linkedin, LINKS.facebook],
  subjectOf: {
    "@type": "NewsArticle",
    headline: PRESS.headline,
    inLanguage: "bn",
    url: PRESS.url,
    datePublished: PRESS.date,
    publisher: { "@type": "Organization", name: PRESS.outlet },
  },
};

export const websiteSchema = {
  "@type": "WebSite",
  "@id": absolute("/#website"),
  url: SITE.url,
  name: SITE.name,
  publisher: { "@id": PERSON_ID },
};

export function webPageSchema(type: string, path: string, name: string, description: string) {
  return { "@type": type, url: absolute(path), name, description, about: { "@id": PERSON_ID } };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absolute(item.path),
    })),
  };
}
