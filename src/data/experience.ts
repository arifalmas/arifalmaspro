import { LINKS } from "./site";

/** Months are written as "YYYY-MM". Leave `end` out for a current role. */
export type Role = {
  id: string;
  title: string;
  start: string;
  end?: string;
  type?: string;
  summary: string;
  skills: string[];
  link?: { label: string; href: string };
};

export type Company = { name: string; logo: string; location: string; since?: string; roles: Role[] };

export const EXPERIENCE: Company[] = [
  {
    name: "Programming Hero",
    logo: "/images/logo-programming-hero.png",
    location: "Dhaka, Bangladesh · Remote",
    since: "2025-04",
    roles: [
      {
        id: "r-exec",
        title: "SEO & Content Executive",
        start: "2025-08",
        type: "Full-time",
        summary:
          "Creating SEO-friendly written content, engaging video content and design content, grounded in keyword research.",
        skills: ["Leadership", "Content Strategy", "+6 skills"],
        link: { label: "View Website", href: LINKS.phSite },
      },
      {
        id: "r-intern",
        title: "SEO Content Writer",
        start: "2025-04",
        end: "2025-07",
        type: "Internship",
        summary:
          "Contributed SEO-optimized writing on tech and learning topics, and assisted with keyword research and content.",
        skills: ["Content Development", "SEO Copywriting", "+3 skills"],
      },
    ],
  },
  {
    name: "Connected",
    logo: "/images/logo-connected.png",
    location: "Dhaka, Bangladesh",
    roles: [
      {
        id: "r-wac",
        title: "Head of Web Development & Digital Operations",
        start: "2025-06",
        end: "2025-08", // Delete this line if the role is still current.
        summary:
          "Planning web strategy, leading and hiring the development team, and taking products from idea to delivery.",
        skills: ["Product Management", "Development Strategy", "Leadership"],
      },
    ],
  },
  {
    name: "Stack Learner",
    logo: "/images/logo-stack-learner.png",
    location: "Dhaka, Bangladesh · Remote",
    roles: [
      {
        id: "r-sl",
        title: "Junior Content Strategist",
        start: "2025-01",
        end: "2025-03",
        type: "Full-time",
        summary: "Led content strategy through research and planning, working with the team on digital materials.",
        skills: ["Programming Content Visualization"],
        // Replace href with the letter's public URL.
        link: { label: "Experience Letter", href: "/contact" },
      },
    ],
  },
  {
    name: "Learn with Sumit - LWS",
    logo: "/images/logo-learn-with-sumit.png",
    location: "Dhaka, Bangladesh",
    roles: [
      {
        id: "r-lws",
        title: "Executive, Support",
        start: "2023-01",
        end: "2025-01",
        type: "Part-time",
        summary: "Supported learners at an EdTech company focused on quality programming content.",
        skills: ["Visual Design", "Project Planning", "+3 skills"],
        // Replace href with the letter's public URL.
        link: { label: "Recommendation Letter", href: "/contact" },
      },
    ],
  },
];

/** Rows of the career map, in the order shown. */
export const CAREER_LANES = [
  { label: "LWS", bars: [{ roleId: "r-lws", tone: "w", text: "Support" }] },
  { label: "Stack Learner", bars: [{ roleId: "r-sl", tone: "w", text: "" }] },
  {
    label: "Prog. Hero",
    bars: [
      { roleId: "r-intern", tone: "p", text: "" },
      { roleId: "r-exec", tone: "o", text: "SEO & Content" },
    ],
  },
  { label: "We Are Connected", bars: [{ roleId: "r-wac", tone: "o", text: "Head of Web" }] },
];
