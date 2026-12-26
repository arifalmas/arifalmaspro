"use client";

import { useState, type FormEvent } from "react";
import { copyAndOpenLinkedIn } from "@/lib/copy";

const TOPICS = ["Collaboration", "Academic opportunity", "SEO & content", "Community", "AI project", "Just saying hi"];

/** No server needed: the message is copied and sent by the visitor on LinkedIn. */
export function MessageForm() {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  const send = async (event: FormEvent) => {
    event.preventDefault();
    if (!message.trim()) return setStatus("Please write a message first.");
    const text = [`Topic: ${topic}`, message.trim(), name.trim()].filter(Boolean).join("\n\n");
    if (await copyAndOpenLinkedIn(text)) setStatus("Copied. Paste it into a LinkedIn message.");
    else setStatus("Could not copy automatically. Copy your message, then open LinkedIn from the card above.");
  };

  return (
    <form className="c-form" onSubmit={send}>
      <div className="c-chips" role="group" aria-label="Topic">
        {TOPICS.map((item) => (
          <button key={item} type="button" className="c-t" aria-pressed={topic === item} onClick={() => setTopic(item)}>
            {item}
          </button>
        ))}
      </div>
      <label htmlFor="name">Your name</label>
      <input id="name" autoComplete="name" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
      <label htmlFor="message">Message</label>
      <textarea id="message" rows={5} placeholder="Tell me about your idea" value={message} onChange={(e) => setMessage(e.target.value)} />
      <button type="submit" className="btn">
        Copy message &amp; open LinkedIn ➔
      </button>
      <p className="c-status" role="status">
        {status}
      </p>
    </form>
  );
}
