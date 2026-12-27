import { Connect } from "@/components/home/Connect";
import { Education } from "@/components/home/Education";
import { Experience } from "@/components/home/Experience";
import { Faq } from "@/components/home/Faq";
import { Flagship } from "@/components/home/Flagship";
import { Hero } from "@/components/home/Hero";
import { Impact } from "@/components/home/Impact";
import { SectionEnd } from "@/components/home/SectionEnd";
import { Teaching } from "@/components/home/Teaching";
import { Testimonials } from "@/components/home/Testimonials";
import { Volunteering } from "@/components/home/Volunteering";
import { PressFeature } from "@/components/press/PressFeature";
import { JsonLd } from "@/components/ui/JsonLd";
import { webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const title = "Arif Almas - Building Beyond Borders";
const description =
  "Meet Arif Almas, a Bangladeshi entrepreneur and technology enthusiast building digital experiences, communities and ideas with global ambitions.";

export const metadata = pageMetadata({ title, description, path: "/" });

export default function HomePage() {
  return (
    <>
      <Hero />
      <Impact />
      <PressFeature />
      <Education />
      <Experience />
      <div className="pg-fv">
        <div className="we-wrap">
          <Flagship />
          <Volunteering />
          <SectionEnd text="Organizing something for developers?" />
        </div>
      </div>
      <Teaching />
      <Testimonials />
      <Faq />
      <Connect />
      <JsonLd graph={[webPageSchema("ProfilePage", "/", title, description)]} />
    </>
  );
}
