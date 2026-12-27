import { LINKS, SITE } from "./site";

export const IMPACT_CARDS = [
  {
    title: "Educational Writing",
    icon: "book",
    tone: "g",
    stats: [
      { value: 300, suffix: "+", label: "Educational Blogs Written." },
      {
        value: 40,
        suffix: "+",
        label: "Programming education posts for Learn with Sumit.",
      },
    ],
  },
  {
    title: "Learning & Outreach",
    icon: "check",
    tone: "v",
    stats: [
      { value: 2000, suffix: "+", label: "Student assignments reviewed." },
      {
        value: 100,
        suffix: "+",
        label: "Educational and community-focused social media posts.",
      },
    ],
  },
] as const;

export const BLOG_METRICS = [
  {
    name: "Times seen",
    value: 2.89,
    decimals: 2,
    suffix: "M+",
    label: "reported organic search impressions",
    key: "1 dot = 10,000 impressions",
  },
  {
    name: "Clicks",
    value: 102,
    decimals: 0,
    suffix: "K+",
    label: "reported organic search clicks",
    key: "1 dot = 1,000 clicks",
  },
  {
    name: "AI search",
    value: 50,
    decimals: 0,
    suffix: "K+",
    label: "reported generative AI search impressions and citations",
    key: "1 dot = 1,000 impressions or citations",
  },
];

export const SCHOOLS = [
  {
    title: "SSC - 4.06",
    facts: [
      ["Institution", "Prannathpur Bohumukhi High School"],
      ["Group", "Science"],
      ["Result", "GPA 4.06 / 5.00"],
      ["Academic Focus", "Science with Higher Mathematics"],
      ["", "Scholarship Recipient"],
      ["", "Vice President (VP)"],
      ["", "Served as Class Captain for 5 consecutive years"],
    ],
  },
  {
    title: "HSC - Loading",
    facts: [
      ["Institution", "Santahar Government College"],
      ["Group", "Science"],
      ["Result", "GPA 3.25 / 5.00"],
      ["Academic Level", "Higher Secondary Certificate (HSC)"],
      [
        "Academic Focus",
        "Science, with an interest in Technology and Computer Science",
      ],
    ],
  },
];

export const CERTIFICATE = {
  title: "Think In A Redux Way - A Professional Redux Course",
  issuer: "Learn with Sumit - LWS",
  issued: "Issued Sep 2022",
  credentialId: "LWSCTXN-FO12LDGO",
};

export const BUILD_STEPS = [
  {
    title: "Plan",
    text: "Educational content planning: what a beginner needs to know next.",
  },
  {
    title: "Write",
    text: "Programming tutorials and career-focused articles, plus AI agent educational content.",
  },
  {
    title: "Optimize",
    text: "SEO, organic search strategy, product-led content and business automation communication.",
  },
  {
    title: "Discover",
    text: "Visibility across traditional and AI-powered search.",
  },
];

export const EVENTS = [
  {
    pass: "01",
    name: "DevConf 1.0",
    role: "Volunteer · The 2023 Developer Conference",
    count: "400+",
    countLabel: "developer learners attended",
    host: "Presented by TechnoNext, organized by Learn with Sumit (LWS).",
    points: [
      "The biggest developer event in Dhaka, Bangladesh, with YouTubers, well-known personalities and industry people from abroad.",
      "I volunteered in core areas and built a good network.",
    ],
    tags: "Volunteering · Core Team · Networking",
  },
  {
    pass: "02",
    name: "HeroUnion 1.0",
    role: "Beta Unit Team Lead · Stage & Speaker Support",
    count: "450+",
    countLabel: "hired students under one roof",
    host: "The Programming Hero Graduation Ceremony, organized by the Programming Hero Alumni Association.",
    points: [
      "Hired graduates came together to celebrate their journey and community.",
      "I led a motivated team from pre-event planning to live execution, on and off the stage.",
    ],
    tags: "Team Leadership · Live Execution",
  },
];

export const TEACHING_POINTS = [
  "Reviewed 2,000+ student assignments.",
  "Supported beginner programmers.",
  "Helped learners understand programming concepts.",
  "Shared educational resources and visual explanations.",
  "Contributed to online learning communities.",
  "Provided feedback to students working through programming challenges.",
];

/** Real testimonials only: each seat stays a prompt until someone shares their words. */
export const SEATS = [
  {
    tab: "Lead",
    question:
      "I can confidently say he’s one of the most efficient and reliable people I’ve worked with.",
    who: "Sumit Saha",
    context: "Founder of Analyzen and Learn with Sumit, managed me directly",
  },
  {
    tab: "Teammate",
    question:
      "He doesn’t just focus on creating content; he thinks about the bigger picture, search intent, audience needs, brand visibility, and how content can contribute to overall growth.",
    who: "Mehedi Hasan Sagar",
    context: "Growth Marketing Lead, worked with me on the same team",
  },
  {
    tab: "Developer",
    question:
      "His skillful execution and attention to detail consistently result in visually stunning and user-friendly websites.",
    who: "Ferdous Sohag",
    context: "Software Developer at Analyzen",
  },
  {
    tab: "Learner",
    question:
      "It made complex concepts easy to understand and provided clear guidance to start using AI.",
    who: "A blog reader",
    context: "Programming Hero Blog reader survey",
  },
  {
    tab: "Reader",
    question:
      "Apnader blog amader sikhar sahos jogay. Ami apnader course a joine hoyechi blog dekhe.",
    who: "A blog reader",
    context: "Programming Hero Blog reader survey",
  },
];

export const SEAT_STARTERS = [
  "You helped me",
  "Working with you felt",
  "One thing I noticed",
];

export const FAQ = [
  [
    "Who is Arif Almas?",
    "Arif Almas is a Bangladeshi growth and content strategist with experience in technology education, SEO, community building, personal branding, and AI-focused business content.",
  ],
  [
    "What does Arif specialize in?",
    "SEO, content strategy, business growth, educational content, community development, and personal branding.",
  ],
  [
    "What industries has Arif worked in?",
    "Technology education, digital marketing, programming education, and AI-powered business solutions.",
  ],
  [
    "What is his experience in SEO and content strategy?",
    "He has contributed approximately 300 educational articles, developed content strategies, and worked on organic search and AI search visibility initiatives.",
  ],
  [
    "What has he contributed to Programming Hero Blog?",
    "He has contributed to educational content production, SEO strategy, content management, and the platform's discoverability.",
  ],
  [
    "Has he worked with international teams or businesses?",
    "His documented professional experience is primarily rooted in Bangladesh's technology and education ecosystem. His portfolio highlights transferable skills and an interest in international collaboration.",
  ],
  [
    "Is Arif open to international collaborations?",
    "Yes. He is interested in connecting with universities, educators, researchers, technology professionals, and organizations working on meaningful initiatives.",
  ],
  [
    "How can someone connect with Arif?",
    `Through LinkedIn (${"in/arifalmas"}) or email at ${SITE.email}.`,
  ],
];

export const INTERESTS = [
  "Academic opportunities and international education.",
  "Technology and AI initiatives.",
  "Educational innovation.",
  "Research and learning communities.",
  "Entrepreneurship and digital growth.",
  "Meaningful global collaborations.",
];

export const CONTACT_WAYS = [
  { label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
  { label: "LinkedIn", value: "in/arifalmas", href: LINKS.linkedin },
  { label: "Facebook", value: "coder.arifalmas", href: LINKS.facebook },
  { label: "Location", value: SITE.location },
];
