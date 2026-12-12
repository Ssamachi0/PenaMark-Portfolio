"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import { site } from "../data/site";

export default function Contact() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [opened, setOpened] = useState(false);
  const [copied, setCopied] = useState("");

  // There is no server behind this site, so the visitor's own email app sends
  // the message. Their text stays in the form in case no app opens.
  function handleSubmit(event) {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${name.trim()}`);
    const body = encodeURIComponent(`${message.trim()}\n\n${name.trim()}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setOpened(true);
  }

  async function copy(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(`${label} copied`);
    } catch {
      setCopied("Copying is blocked in this browser. Select the text instead.");
    }
  }

  return (
    <section id="contact" className="section section-night">
      <Reveal className="wrap contact">
        <div>
          <h2>Contact me</h2>
          <p className="project-lead">
            Have a role, a project, or a question? Email me.
          </p>
          <p className="contact-email">
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
          <div className="actions">
            <button
              type="button"
              className="button button-quiet"
              onClick={() => copy(site.email, "Email address")}
            >
              Copy email address
            </button>
            <a className="button button-quiet" href={site.github}>
              GitHub
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <label htmlFor="name">Your name</label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
          />

          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            rows="5"
            required
            value={message}
            onChange={(event) => setMessage(event.target.value)}
          />

          <button type="submit" className="button">
            Open in my email app
          </button>

          {opened && (
            <div className="form-note">
              <p>
                Your email app should open with this message. Press send there to
                deliver it. If nothing opened, copy your message and email it to
                me.
              </p>
              <button
                type="button"
                className="link-button"
                onClick={() => copy(message, "Message")}
              >
                Copy my message
              </button>
            </div>
          )}
        </form>

        <p className="copy-status" role="status">
          {copied}
        </p>
      </Reveal>
    </section>
  );
}
