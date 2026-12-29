"use client";

import { useRef, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import { contact, whatsappUrl } from "@/config/contact";
import styles from "./contact.module.css";

// Before hydration, prevent the browser's native form submission from
// putting the visitor's message or contact details in the URL.
const subscribe = () => () => {};
const inBrowser = () => true;
const onServer = () => false;

export function ContactForms({ details, photo }: { details: ReactNode; photo: ReactNode }) {
  const ready = useSyncExternalStore(subscribe, inBrowser, onServer);
  const form = useRef<HTMLFormElement>(null);
  const preview = useRef<HTMLDialogElement>(null);
  const [topic, setTopic] = useState("General enquiry");
  const [draft, setDraft] = useState("");
  const [feedback, setFeedback] = useState("");

  function requestDetails() {
    setTopic("Donation");
    const target = form.current;
    if (!target) return;
    const name = target.querySelector<HTMLInputElement>("input[name=name]");
    const message = target.querySelector("textarea");
    (name?.value ? message : name)?.focus({ preventScroll: true });
    (name?.value ? message : name)?.scrollIntoView({ block: "center" });
  }

  function prepareMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const phone = fields.get("phone")?.toString().trim();
    const body = [
      fields.get("message")?.toString().trim(),
      "",
      fields.get("name")?.toString().trim(),
      fields.get("email"),
      phone,
    ].join("\n").trim();
    if (!contact.email) {
      setFeedback("");
      setDraft(topic + "\n\n" + body);
      preview.current?.showModal();
    } else {
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(topic)}&body=${encodeURIComponent(body)}`;
    }
  }

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(draft);
      setFeedback("Message copied.");
    } catch {
      setFeedback("Select the text above to copy it manually.");
    }
  }

  return (
    <>
      <div className={styles.grid}>
        {details}
        <form ref={form} className={styles.form} onSubmit={prepareMessage} aria-labelledby="message-title">
          <h2 id="message-title">Write to us</h2>
          <noscript>Enable JavaScript to use the enquiry forms.</noscript>
          <div className={styles.fields}>
            <label>Full name
              <input name="name" autoComplete="name" placeholder="Your name" maxLength={100} pattern=".*\S.*" required />
            </label>
            <label>Email address
              <input type="email" name="email" autoComplete="email" placeholder="you@example.org" maxLength={254} required />
            </label>
            <label><span>Phone <small>(optional)</small></span>
              <input name="phone" type="tel" autoComplete="tel" placeholder="+91" maxLength={25} />
            </label>
            <label>Subject
              <select value={topic} onChange={e => setTopic(e.target.value)}>
                <option>General enquiry</option>
                <option>Volunteering</option>
                <option>Projects</option>
                <option>Partnerships</option>
                <option>Donation</option>
              </select>
            </label>
          </div>
          <label>Message
            <textarea name="message" rows={4} maxLength={1200} required
              placeholder={topic === "Donation" ? "What would you like to know about donating?" : "How can we help?"}
              onChange={e => e.target.setCustomValidity(e.target.value.trim() ? "" : "Please write a message.")} />
          </label>
          <div className={styles.actions}>
            <button type="submit" disabled={!ready}>{contact.email ? "Open email app" : "Preview message"} <span aria-hidden="true">→</span></button>
            <p className={styles.note}>{contact.email ? "Review and send your message in your email app." : "Preview and copy your message, then paste it into WhatsApp."}</p>
          </div>
        </form>
      </div>

      <section className={styles.donate} id="donate" aria-labelledby="donate-title">
        {photo}
        <div className={styles.giving}>
          <h2 id="donate-title">Donate to Seva</h2>
          <p>Your gift can support community meals, village health services and skills training for young people.</p>
          <button type="button" onClick={requestDetails} disabled={!ready}>Request donation details <span aria-hidden="true">↑</span></button>
          <p className={styles.note}>This selects Donation in the enquiry form above. No payment is taken.</p>
        </div>
      </section>

      <dialog ref={preview} className={styles.preview} aria-labelledby="preview-title" onClose={() => setDraft("")}>
        <h2 id="preview-title">Message preview</h2>
        <p className={styles.note}>Nothing has been sent. Copy your message and paste it into WhatsApp to send it.</p>
        <p className={styles.draft}>{draft}</p>
        <div className={styles.actions}>
          <button type="button" onClick={() => preview.current?.close()}>Edit message</button>
          <button type="button" onClick={copyMessage}>Copy message</button>
        </div>
        <p className={styles.note} role="status">{feedback}</p>
        <a className={styles.jump} href={whatsappUrl} target="_blank" rel="noopener noreferrer">Open WhatsApp ↗</a>
      </dialog>
    </>
  );
}
