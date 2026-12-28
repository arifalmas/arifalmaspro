/** Roles shown on /hire-me, in order of priority. Proof lines only use work already shown on the site. */
export const MAIN_ROLES = [
  {
    id: "seo-geo-ai-search",
    name: "SEO & AI Search Specialist",
    when: "Hire me when people search, but never find you.",
    does: ["Research what your audience asks", "Fix on-page and technical SEO", "Shape content for Google and AI answers"],
    stat: "1.04M",
    statLabel: "search impressions on one team project",
    proof: { href: "/impact#stories", label: "See the work" },
  },
  {
    id: "brand-content-strategy",
    name: "Content Strategist",
    when: "Hire me when you post a lot, but nobody remembers you.",
    does: ["Set your message and content pillars", "Plan the calendar and write scripts", "Grow a personal or company brand"],
    stat: "2K → 17K",
    statLabel: "audience during one branding collaboration",
    proof: { href: "/impact#brands", label: "See the work" },
  },
];
