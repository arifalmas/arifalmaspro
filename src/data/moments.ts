/** Stories on /impact. Photos come from public/images/events/<folder>/. */
type Moment = { folder: string; kicker: string; hook: string; text: string; alt: string; tags?: string[]; quote?: string; by?: string; stamp?: [string, string]; link?: { href: string; label: string } };

export const MOMENTS: Moment[] = [
  {"folder": "search-record", "kicker": "GROWTH RECORD · GOOGLE SEARCH", "hook": "Good was not enough. So I sat down and rebuilt the strategy.", "text": "Six months into the project, results were below what we expected. After a month of focused research, a new strategy and clear goals, Search Console showed 1.04M impressions and 61K clicks. A team win, and a big one for me.", "tags": ["1.04M impressions", "61K clicks", "SEO strategy"], "alt": "Google Search Console performance showing 1.04M total impressions and 61K clicks"},
  {"folder": "toptal", "kicker": "RECOGNITION · TOPTAL", "hook": "One article. Then Toptal landed in my inbox.", "text": "An SEO Specialist from Toptal came across my Programming Hero article on the future of PHP, praised the content and proposed a link collaboration.", "alt": "Email from a Toptal SEO Specialist about Arif Almas's PHP article", "link": {"href": "https://learn.programming-hero.com/future-of-php-in-2026/", "label": "Read the article ↗"}},
  {
    "folder": "content-session",
    "kicker": "LIVE SESSION · CONTENT WRITING",
    "hook": "How to write words that Google loves and people click.",
    "text": "My first full-fledged live session: one hour for Programming Hero Campus Ambassadors on writing SEO-friendly content, why some pages rank and others don't, and Google's AI Mode.",
    "alt": "Arif Almas presenting a live content writing session on SEO for Programming Hero",
    "tags": [
      "Research before writing",
      "Basic SEO",
      "On-page checklist",
      "Blog anatomy",
      "E-E-A-T",
      "Google AI Mode"
    ],
    "quote": "Huge thanks to Arif Almas bhai, SEO Content Writer at Programming Hero, for conducting such a valuable and engaging session!",
    "by": "Md. Mohiminur Rahman, attendee, on LinkedIn"
  },
  {
    "folder": "tech-talkies",
    "kicker": "AWARD · TECH TALKIES",
    "hook": "I write for learners. Then my name showed up on a winner poster.",
    "text": "I secured 4th place in the Tech Talkies competition organized by Phitron.",
    "alt": "Tech Talkies winner poster: Arif Almas, 4th place, by Phitron"
  },
  {
    "folder": "devconf",
    "stamp": ["400+", "developer learners attended"],
    "kicker": "VOLUNTEER · DEVCONF 1.0",
    "hook": "400+ developers walked in. I was on the side that made it run.",
    "text": "Presented by TechnoNext and organized by Learn with Sumit. I volunteered in core areas and built a good network.",
    "alt": "Arif Almas volunteering at DevConf 1.0"
  },
  {
    "folder": "herounion",
    "stamp": ["450+", "hired students under one roof"],
    "kicker": "TEAM LEAD · HEROUNION 1.0",
    "hook": "450+ hired students, one roof, and a stage that could not wait.",
    "text": "Beta Unit Team Lead for Stage and Speaker Support at the Programming Hero Graduation Ceremony, organized by the Programming Hero Alumni Association.",
    "alt": "Arif Almas leading stage support at HeroUnion 1.0"
  },
  {
    "folder": "technovation",
    "kicker": "ON THE FLOOR · TECHNOVATION '25",
    "hook": "I walked in to watch. I ended up reading their code.",
    "text": "At St. Joseph, I talked with the teams and reviewed their projects in detail, from idea scalability to clean code and file structure.",
    "alt": "Project teams at Technovation 25 at St. Joseph"
  }
];
