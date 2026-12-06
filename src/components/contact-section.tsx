"use client";
import { useState } from "react";
import { profile } from "@/lib/portfolio";

export function ContactSection() {
  const [service, setService] = useState("A new product");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const href = `mailto:${profile.email}?subject=${encodeURIComponent(`Project enquiry: ${service}`)}&body=${encodeURIComponent(`Hi bashirhassan10,\n\nI'm interested in ${service.toLowerCase()}.\n\n${message}\n\nMy preferred timeline:\nMy budget range:\n\nBest,\n`)}`;
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setCopyError(false);
    } catch {
      setCopyError(true);
    }
  }
  return (
    <section id="contact" className="contact-section">
      <div className="container contact-grid">
        <div>
          <p className="eyebrow">
            <span className="status-dot" /> OPEN TO PROJECTS & COLLABORATION
          </p>
          <h2>
            Have something
            <br />
            <em>worth building?</em>
          </h2>
          <p className="contact-intro">
            Tell me where you are, what you need, and what success looks like.
            Let&apos;s work out the next step.
          </p>
          <a className="email-link" href={`mailto:${profile.email}`}>
            {profile.email} ↗
          </a>
          <p className="contact-intro">
            <a className="text-link" href="https://x.com/bashirhassan10">
              Follow @bashirhassan10 on X ↗
            </a>
            <br />
            <a className="text-link" href="https://github.com/bashirhassan10">
              GitHub ↗
            </a>
          </p>
          <button className="copy-button" onClick={copy}>
            {copied ? "Email copied ✓" : "Copy email address"}
          </button>
          <span role="status" className="copy-status">
            {copyError
              ? `Copy unavailable. Email me at ${profile.email}.`
              : copied
                ? "Email address copied to clipboard."
                : ""}
          </span>
        </div>
        <div className="enquiry">
          <h3>What are you working on?</h3>
          <div className="service-options" role="group" aria-label="Project type">
            {["A new product", "An integration", "AI & automation", "An existing app"].map((option) => (
              <button key={option} type="button" aria-pressed={service === option} onClick={() => setService(option)}>
                {option}
              </button>
            ))}
          </div>
          <label htmlFor="project-brief" className="sr-only">
            A little about your project
          </label>
          <textarea
            id="project-brief"
            name="project-brief"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            maxLength={1500}
            rows={4}
            placeholder="The problem, the people it helps, and what you'd like to build…"
          ></textarea>
          <a
            href={href}
            className="button button-accent mt-4 w-full"
          >
            Let&apos;s start a conversation <span>↗</span>
          </a>
          <p className="form-note mt-2 text-zinc-400 dark:text-zinc-600">
            Opens your email app with a ready-to-edit brief. Nothing is submitted
            or stored on this website.
          </p>
        </div>
      </div>
    </section>
  );
}
