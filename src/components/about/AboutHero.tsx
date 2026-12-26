import Image from "next/image";
import { CHIPS } from "@/data/about";
import { Band } from "@/components/ui/Band";

const STICKERS = [
  ["</> Code", "s-code"], ["Community", "s-community"], ["Content", "s-content"], ["AI", "s-ai"], ["Since age 14", "s-since"],
];

export function AboutHero() {
  return (
    <Band tone="white">
      <div className="hero-split">
        <div>
          <p className="kick">ABOUT ARIF ALMAS</p>
          <h1>
            A Curious Mind.
            <br />
            A Journey <mark>Still Unfolding.</mark>
          </h1>
          <p className="t">
            I&apos;m a young professional from Bangladesh, driven by{" "}
            <em className="hl">curiosity about technology, people and learning</em>.
          </p>
        </div>
        <div className="portrait">
          <div className="portrait-arch">
            <Image src="/images/arif.png" alt="Portrait of Arif Almas" fill sizes="(max-width: 700px) 60vw, 220px" priority />
          </div>
          <span className="portrait-ask" aria-hidden="true">?</span>
          {STICKERS.map(([text, className]) => (
            <span key={text} className={`portrait-tag ${className}`}>
              {text}
            </span>
          ))}
        </div>
      </div>
      <div className="two">
        <p className="t">
          My journey: <em className="hl">programming, education, community, content strategy and business growth</em>.
        </p>
        <p className="t">
          What shapes it: <em className="hl">curiosity, courage and continuous learning</em>.
        </p>
      </div>
      <nav className="chips" aria-label="On this page">
        {CHIPS.map(([label, id]) => (
          <a key={id} href={`#${id}`}>
            {label}
          </a>
        ))}
      </nav>
    </Band>
  );
}
