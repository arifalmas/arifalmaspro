import Image from "next/image";
import Link from "next/link";
import { IdeaSticker, ToolsSticker } from "./Stickers";

export function Hero() {
  return (
    <section className="hero">
      <svg className="hero-blocks" viewBox="0 0 917 140" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 83H65V42H150V83H204V0H693V80H776V42H861V80H917V140H0Z" fill="#141414" />
      </svg>
      <div className="shell">
        <h1>
          The World{" "}
          <span className="hero-stickers" aria-hidden="true">
            <ToolsSticker className="sticker" />
            <Image src="/images/avatar-hero.png" alt="" width={44} height={44} className="sticker sticker-photo" priority />
          </span>{" "}
          Is Bigger Than
          <br />
          My <IdeaSticker className="sticker sticker-idea" /> Beginning.
        </h1>
        <p className="hero-sub">
          I&apos;m <mark className="mark-orange">Arif Almas</mark> From Bangl<span className="flag-a">a</span>desh to
          the world - turning tech into impactful ideas and <mark className="mark-green">communities.</mark>
        </p>
        <Link href="/about" className="pill-btn">
          About Me <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </section>
  );
}
