"use client";

import { useState } from "react";
import { FAQ } from "@/data/home";

/** Every answer stays in the HTML, so crawlers can read all of them. */
export function Faq() {
  const [active, setActive] = useState(0);

  return (
    <section className="faq pg-pe" id="faq">
      <div className="shell">
        <header>
          <p className="kick">FREQUENTLY ASKED QUESTIONS</p>
          <h2>
            A Little More About <mark>My Journey.</mark>
          </h2>
        </header>
        <div className="ask">
          <ul className="qs">
            {FAQ.map(([question], i) => (
              <li key={question}>
                <button type="button" className="q" aria-pressed={active === i} onClick={() => setActive(i)}>
                  <i>{String(i + 1).padStart(2, "0")}</i>
                  <span>{question}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="chat" aria-live="polite">
            <div className="who">
              <span className="ava">AA</span>
              <div>
                <b>Ask about Arif</b>
                <small>Tap any question</small>
              </div>
              <span className="typing" aria-hidden="true">
                <em />
                <em />
                <em />
              </span>
            </div>
            {FAQ.map(([question, answer], i) => (
              <div key={question} className="ans" hidden={active !== i}>
                <p className="me">{question}</p>
                <p className="bot">{answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
