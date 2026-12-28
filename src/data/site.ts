export const SITE = {
  name: "Arif Almas",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://your-domain.com").replace(
    /\/$/,
    "",
  ),
  email: "arifalmasdev@gmail.com",
  location: "Bangladesh",
  timeZone: "Asia/Dhaka",
  description:
    "Arif Almas is a growth and content strategist from Bangladesh, working across SEO, AI search, education and developer communities.",
  tagline:
    "A young professional from Bangladesh, learning, building, and contributing to a more connected digital world.",
} as const;

export const LINKS = {
  linkedin: "https://www.linkedin.com/in/arifalmas/",
  facebook: "https://www.facebook.com/coder.arifalmas/",
  phBlog: "https://learn.programming-hero.com/",
  phSite: "https://www.programming-hero.com/",
  selorax: "https://selorax.io/",
} as const;

export const NAV = [
  { label: "About", href: "/about" },
  { label: "What I build", href: "/what-i-build" },
  { label: "Impact", href: "/impact" },
  { label: "Hire Me", href: "/hire-me" },
  { label: "Blog", href: "/blog" },
];

export const FOOTER_COLUMNS = [
  {
    title: "Explore",
    links: [
      { label: "About", href: "/about" },
      { label: "Experience", href: "/#experience" },
      { label: "Impact", href: "/impact" },
      { label: "Projects", href: "/#projects" },
      { label: "Community", href: "/what-i-build#b3" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Work",
    links: [
      // { label: "Books", href: "/book" },
      { label: "Events", href: "/#events" },
      { label: "Personal Branding", href: "/what-i-build#b4" },
      { label: "Teaching", href: "/#teaching" },
      { label: "Creative Work", href: "/what-i-build" },
      { label: "Testimonials", href: "/#testimonials" },
    ],
  },
  {
    title: "Useful links",
    links: [
      { label: "LinkedIn", href: LINKS.linkedin },
      { label: "Facebook", href: LINKS.facebook },
      { label: "Programming Hero Blog", href: LINKS.phBlog },
    ],
  },
];
