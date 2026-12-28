"use client";

import { useRef, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import { contact, whatsappUrl } from "@/config/contact";
import styles from "./contact.module.css";

// Before hydration, prevent the browser's native form submission from
// putting the visitor's message or contact details in the URL.
const subscribe = () => () => {};
const inBrowser = () => true;
const onServer = () => false;

const amounts = [500, 1000, 2500];
const formatAmount = (value: number) => "₹" + value.toLocaleString("en-IN");

export function ContactForms({ details, photo }: { details: ReactNode; photo: ReactNode }) {
  const ready = useSyncExternalStore(subscribe, inBrowser, onServer);
  const form = useRef<HTMLFormElement>(null);
  const preview = useRef<HTMLDialogElement>(null);
  const [topic, setTopic] = useState("General enquiry");
  const [choice, setChoice] = useState<number | "other">(1000);
  const [donation, setDonation] = useState("");
  const [draft, setDraft] = useState("");
  const [feedback, setFeedback] = useState("");

  function requestDetails(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const amount = choice === "other" ? Number(new FormData(event.currentTarget).get("custom")) : choice;
    setDonation(formatAmount(amount));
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
    const subject = topic === "Donation" && donation ? `Donation enquiry — ${donation}` : topic;
    const body = [
      fields.get("message")?.toString().trim(),
      "",
      fields.get("name")?.toString().trim(),
      fields.get("email"),
      phone,
    ].join("\n").trim();
    if (!contact.email) {
      setFeedback("");
      setDraft(subject + "\n\n" + body);
      preview.current?.showModal();
    } else {
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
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
              <select value={topic} onChange={e => { setTopic(e.target.value); setDonation(""); }}>
                <option>General enquiry</option>
                <option>Volunteering</option>
                <option>Projects</option>
                <option>Partnerships</option>
                <option>Donation</option>
              </select>
            </label>
          </div>
          {topic === "Donation" && donation && (
            <p role="status" className={styles.summary}>
              Donation enquiry for {donation} <a href="#donate">Change amount</a>
            </p>
          )}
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
        <form className={styles.giving} onSubmit={requestDetails}>
          <h2 id="donate-title">Donate to Seva</h2>
          <p>Your gift can support community meals, village health services and skills training for young people.</p>
          <fieldset>
            <legend>Choose a donation amount</legend>
            <div className={styles.amounts}>
              {[...amounts, "other" as const].map(amount => (
                <label key={amount}>
                  <input type="radio" name="amount" value={amount} checked={choice === amount} onChange={() => setChoice(amount)} />
                  <span>{amount === "other" ? "Other" : formatAmount(amount)}</span>
                </label>
              ))}
            </div>
            {choice === "other" && (
              <label className={styles.custom}>Amount in rupees
                <input type="number" name="custom" min={1} step={1} max={99999999} inputMode="numeric" required placeholder="Enter an amount" />
              </label>
            )}
          </fieldset>
          <button type="submit" disabled={!ready}>Request donation details <span aria-hidden="true">↑</span></button>
          <p className={styles.note}>This fills in the enquiry form above. No payment is taken.</p>
        </form>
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
