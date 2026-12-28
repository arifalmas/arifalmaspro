import { SERVICES } from "@/data/services";
import { SITE } from "@/data/site";
import { getPosts } from "@/lib/posts";

export const dynamic = "force-static";

/** llms.txt: a short, plain map of the site for AI tools. Blog posts and services add themselves. */
export function GET() {
  const link = (name: string, path: string, note: string) => `- [${name}](${SITE.url}${path}): ${note}`;

  const text = [
    `# ${SITE.name}`,
    "",
    "> Arif Almas is an SEO and content professional from Bangladesh who also builds websites.",
    "",
    "## Main pages",
    link("About", "/about", "Story, education, interests and principles"),
    link("Impact", "/impact", "Work results, recommendations, certificates and reader feedback"),
    link("What I build", "/what-i-build", "Areas of work and projects"),
    link("Hire me", "/hire-me", "Services, what each includes and how to start"),
    link("Contact", "/contact", "How to get in touch"),
    "",
    "## Services",
    ...SERVICES.map((service) => link(service.name, `/hire-me#${service.id}`, service.summary)),
    "",
    "## Writing",
    ...getPosts().map((post) => link(post.title, post.path, post.description)),
    link("The Making of You", "/book", "A PDF ebook for ages 18 to 25 by Arif Almas"),
    "",
    "## Contact",
    `- Email: ${SITE.email}`,
    "",
  ].join("\n");

  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
