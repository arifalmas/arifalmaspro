import { PaperPlaneArt } from "@/components/art/contact";
import { LocalTime } from "@/components/contact/LocalTime";
import { MessageForm } from "@/components/contact/MessageForm";
import { Band } from "@/components/ui/Band";
import { JsonLd } from "@/components/ui/JsonLd";
import { LINKS, SITE } from "@/data/site";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const title = "Contact Arif Almas · LinkedIn, email and Facebook";
const description =
  "Contact Arif Almas in Bangladesh for collaboration, academic opportunities, SEO, content and AI projects.";

export const metadata = pageMetadata({ title, description, path: "/contact" });

export default function ContactPage() {
  return (
    <div className="pg-contact">
      <Band tone="white">
        <div className="c-hero">
          <div>
            <p className="kick">CONTACT</p>
            <h1>
              Let&apos;s Connect <mark>Across Borders.</mark>
            </h1>
            <p className="c-lead">
              Have an idea? I&apos;m glad to hear from <em className="hl">professors, researchers, founders and fellow learners</em>.
            </p>
            <LocalTime />
          </div>
          <PaperPlaneArt className="c-art" />
        </div>
      </Band>

      <Band tone="soft">
        <h2 className="c-h">
          Find me on <mark>social.</mark>
        </h2>
        <div className="c-socs">
          <a className="c-soc c-li lift" href={LINKS.linkedin} target="_blank" rel="me noopener">
            <span className="c-mark" aria-hidden="true">in</span>
            <h3>LinkedIn</h3>
            <p className="c-handle">in/arifalmas</p>
            <p>Best for work, academic and collaboration messages.</p>
            <p className="c-go">Open profile ↗</p>
          </a>
          <a className="c-soc c-fb lift" href={LINKS.facebook} target="_blank" rel="me noopener">
            <span className="c-mark" aria-hidden="true">f</span>
            <h3>Facebook</h3>
            <p className="c-handle">coder.arifalmas</p>
            <p>Follow along and say hello.</p>
            <p className="c-go">Open profile ↗</p>
          </a>
        </div>
        <div className="c-mail">
          <div>
            <p className="lab">Email</p>
            <p className="c-big">
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </p>
          </div>
          <div>
            <p className="lab">Location</p>
            <p className="c-big">{SITE.location}</p>
          </div>
        </div>
      </Band>

      <Band tone="dark">
        <h2 className="c-h">
          Write it here, <mark>send on LinkedIn.</mark>
        </h2>
        <p className="c-c">Pick a topic and write your message. The button copies it and opens my profile, so you can paste it there.</p>
        <MessageForm />
      </Band>

      <Band tone="white">
        <h2 className="c-h">
          Also <mark>find my work.</mark>
        </h2>
        <div className="c-else">
          <a className="lift" href={LINKS.phBlog} target="_blank" rel="noopener">
            <b>Programming Hero Blog</b>
            <span>Where I contribute as an author ↗</span>
          </a>
          <a className="lift" href={LINKS.selorax} target="_blank" rel="noopener">
            <b>SeloraX</b>
            <span>AI automation for Bangladeshi businesses ↗</span>
          </a>
        </div>
      </Band>

      <JsonLd graph={[webPageSchema("ContactPage", "/contact", title, description), breadcrumbSchema([{ name: "Contact", path: "/contact" }])]} />
    </div>
  );
}
