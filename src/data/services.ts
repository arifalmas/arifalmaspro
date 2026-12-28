/** Services on /hire-me. Proof lines only use work that is already shown elsewhere on the site. */
type Link = { href: string; label: string };
export type Service = {
  id: string;
  problem: string;
  name: string;
  summary: string;
  gets: string[];
  proof: string;
  links: Link[];
  pairs: string[];
};

export const SERVICES: Service[] = [
  {
    id: "seo-geo-ai-search",
    problem: "People search, but they never find us.",
    name: "SEO, GEO and AI Search Visibility",
    summary: "I help your pages get found on Google and understood by AI answer engines, starting with what your audience actually asks.",
    gets: ["Keyword and question research", "On-page and technical SEO checks", "Answer-first content for AI search", "Structured data and internal linking", "Search Console reporting"],
    proof: "On one project, a team effort reached 1.04M impressions and 61K clicks in Google Search Console.",
    links: [
      { href: "/impact#stories", label: "See the search record" },
      { href: "/blog/seo-aeo-geo", label: "Read: SEO, AEO and GEO" },
    ],
    pairs: ["web-content-development", "brand-content-strategy"],
  },
  {
    id: "growth-marketing",
    problem: "We post a lot, but nothing grows.",
    name: "Growth and Marketing",
    summary: "I look for where your audience already is, set a clear goal, then plan content and distribution around it.",
    gets: ["Audience and channel review", "Growth goals you can measure", "Content and campaign calendar", "Monthly review of what worked"],
    proof: "During a personal branding collaboration, the organic audience grew from about 2,000 to 17,000.",
    links: [
      { href: "/impact#brands", label: "See the collaboration" },
      { href: "/impact#numbers", label: "Impact in numbers" },
    ],
    pairs: ["visualization-social-growth", "sales-leads"],
  },
  {
    id: "web-content-development",
    problem: "Our website looks fine, but it says nothing.",
    name: "Web Content and Development",
    summary: "Words and website built together: page structure, copy and a fast, search friendly Next.js site.",
    gets: ["Page structure and copywriting", "Personal and business websites", "Blog setup that is easy to publish to", "Mobile layout and speed care"],
    proof: "I custom built Zarin Rafah's personal website, and I build and write this portfolio too.",
    links: [
      { href: "https://zarinrafah.vercel.app/", label: "Visit the client website" },
      { href: "/what-i-build", label: "What I build" },
    ],
    pairs: ["seo-geo-ai-search", "brand-content-strategy"],
  },
  {
    id: "brand-content-strategy",
    problem: "People can't tell what we stand for.",
    name: "Brand Strategy and Content Strategy",
    summary: "I shape what you want to be known for, who you are talking to and what you should keep saying.",
    gets: ["Positioning and message", "Content pillars and topics", "Scripts and writing direction", "A plan your team can follow"],
    proof: "Content strategy and scripts for Zarin Rafah, plus contributions to Jhankar Mahbub's personal brand and Programming Hero's page content.",
    links: [
      { href: "/impact#brands", label: "Brand work" },
      { href: "/about", label: "How I think and work" },
    ],
    pairs: ["visualization-social-growth", "seo-geo-ai-search"],
  },
  {
    id: "visualization-social-growth",
    problem: "Our ideas are good, but people scroll past.",
    name: "Content Visualization and Social Media Growth",
    summary: "I turn complex ideas into clear visuals, short scripts and posts that people stop for and reply to.",
    gets: ["Post and carousel concepts", "Video hooks and scripts", "Visual explainers and design direction", "Community replies and engagement plan"],
    proof: "100+ educational and community social posts, including 70+ programming education posts for Learn with Sumit.",
    links: [
      { href: "/impact#numbers", label: "Posting numbers" },
      { href: "/impact#brands", label: "Watch the videos" },
    ],
    pairs: ["growth-marketing", "brand-content-strategy"],
  },
  {
    id: "sales-leads",
    problem: "We get views, but no enquiries.",
    name: "Sales and Leads",
    summary: "I connect your content to a next step, so an interested reader knows how to ask, book or buy.",
    gets: ["Offer and landing page copy", "Lead capture forms and calls to action", "Follow-up message and email drafts", "A simple lead tracking sheet"],
    proof: "We first agree on what counts as a good lead, then measure that instead of views.",
    links: [{ href: "/contact", label: "Talk about your offer" }],
    pairs: ["growth-marketing", "web-content-development"],
  },
  {
    id: "team-lead-direction",
    problem: "The team is busy, but not moving together.",
    name: "Team Lead and Direction",
    summary: "I set priorities, split the work clearly and support people while they get it done.",
    gets: ["Content and web project direction", "Task plan and review routine", "Writer and volunteer guidance", "Community and event coordination"],
    proof: "Team lead for Stage and Speaker Support at HeroUnion 1.0, and support work for a community of 85,000+ members.",
    links: [
      { href: "/impact#stories", label: "Events and community" },
      { href: "/#experience", label: "My experience" },
    ],
    pairs: ["brand-content-strategy", "growth-marketing"],
  },
];

export const HIRE_STEPS = [
  ["Tell me the problem", "A short message about what is stuck."],
  ["I look and listen", "I review your pages, content and goal."],
  ["You get a plan", "Scope, deliverables and timeline in writing."],
  ["We build and review", "Ship in small steps and check the numbers."],
];

export const HIRE_FAQ = [
  ["What can I hire Arif Almas for?", "SEO, GEO and AI search visibility, growth and marketing, web content and development, brand and content strategy, content visualization and social media growth, sales and lead content, and team direction."],
  ["Do I need all seven services?", "No. Start with the one problem that hurts most. Other parts are added only if they help."],
  ["Can you guarantee a Google ranking or AI citation?", "No. Nobody controls search or AI results. I can improve the things that help your pages get found, and report what changes."],
  ["Where do you work from?", "I am based in Bangladesh."],
];
