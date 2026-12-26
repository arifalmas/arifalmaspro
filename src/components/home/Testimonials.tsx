"use client";

import { useRef, useState, type CSSProperties } from "react";
import { SeatAvatar } from "@/components/art/testimonials";
import { SEAT_STARTERS, SEATS } from "@/data/home";
import { copyAndOpenLinkedIn } from "@/lib/copy";

const total = SEATS.length;

function Deck() {
  const [active, setActive] = useState(0);
  const show = (index: number) => setActive((index + total) % total);

  return (
    <div className="tm-stage" data-reveal>
      <div className="tm-tabs" role="group" aria-label="Who is speaking">
        {SEATS.map((seat, i) => (
          <button key={seat.tab} type="button" className="tm-tab" aria-pressed={active === i} onClick={() => show(i)}>
            {seat.tab}
          </button>
        ))}
      </div>
      <div className="tm-deck">
        {SEATS.map((seat, i) => {
          const position = (i - active + total) % total;
          const style = { "--p": position, "--r": position ? (position % 2 ? 2.5 : -2.5) : 0 } as CSSProperties;
          return (
            <figure key={seat.tab} className={`tm-card c${i}`} style={style} aria-hidden={position !== 0} onClick={() => show(active + 1)}>
              <p className="tm-tag">Seat {i + 1} · waiting for a real voice</p>
              <p className="tm-mark" aria-hidden="true">
                “
              </p>
              <blockquote>{seat.question}</blockquote>
              <figcaption>
                <SeatAvatar className="tm-av" aria-hidden="true" />
                <span>
                  <b>{seat.who}</b>
                  <em>{seat.context}</em>
                </span>
              </figcaption>
            </figure>
          );
        })}
      </div>
      <div className="tm-nav">
        <button type="button" aria-label="Previous" onClick={() => show(active - 1)}>
          ←
        </button>
        <button type="button" aria-label="Next" onClick={() => show(active + 1)}>
          →
        </button>
      </div>
    </div>
  );
}

function AddYourWords() {
  const [words, setWords] = useState("");
  const [status, setStatus] = useState("");
  const field = useRef<HTMLTextAreaElement>(null);

  const addStarter = (starter: string) => {
    setWords((current) => `${current.trim()} ${starter} `.trimStart());
    field.current?.focus();
  };

  const send = async () => {
    if (!words.trim()) {
      setStatus("Please write a few words first.");
      field.current?.focus();
      return;
    }
    if (await copyAndOpenLinkedIn(`Testimonial for Arif: ${words.trim()}`)) {
      setStatus("Copied. Paste it into a LinkedIn message.");
    } else {
      field.current?.select();
      setStatus("Could not copy automatically. Copy the selected text and send it on LinkedIn.");
    }
  };

  return (
    <div className="tm-add" data-reveal>
      <div>
        <h3>Worked with me? Take a seat.</h3>
        <p>Write two or three honest lines. The button copies them and opens my LinkedIn, so you can send them to me.</p>
      </div>
      <div className="tm-box">
        <div className="tm-starts">
          {SEAT_STARTERS.map((starter) => (
            <button key={starter} type="button" className="tm-start" onClick={() => addStarter(starter)}>
              {starter}…
            </button>
          ))}
        </div>
        <label htmlFor="tm-words">Your words</label>
        <textarea id="tm-words" ref={field} rows={4} placeholder="Start typing, or pick a starter" value={words} onChange={(e) => setWords(e.target.value)} />
        <button type="button" className="tm-send" onClick={send}>
          Copy &amp; open LinkedIn ➔
        </button>
        <p className="tm-status" role="status">
          {status}
        </p>
      </div>
    </div>
  );
}

export function Testimonials() {
  return (
    <div className="pg-tm">
      <div className="we-wrap">
        <section id="testimonials">
          <div className="tm-head">
            <p className="we-kick">TESTIMONIALS</p>
            <h2 className="tm-h">
              Don&apos;t take my word. <mark>Take theirs.</mark>
            </h2>
            <p className="tm-lead">
              Four seats for people who have actually worked or learned with me. Only real words, shared with permission.
            </p>
          </div>
          <Deck />
          <AddYourWords />
        </section>
      </div>
    </div>
  );
}
