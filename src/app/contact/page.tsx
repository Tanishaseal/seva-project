import Image from "next/image";
import { contact, whatsappUrl } from "@/config/contact";
import { pageMetadata } from "@/config/metadata";
import { siteConfig } from "@/config/site";
import meal from "../gallery/photos/meal.webp";
import { ContactForms } from "./ContactForms";
import styles from "./contact.module.css";

export const metadata = pageMetadata(
  "/contact",
  `Contact Us | ${siteConfig.orgFullName}`,
  "Contact Seva Pratishthan about community projects, volunteering, partnerships and donations.",
);

const methods = [
  {
    label: "Call our helpline",
    value: contact.phone,
    href: `tel:${contact.phone.replace(/\s/g, "")}`,
    icon: <path d="M5 3h3l2 5-2.5 2a15 15 0 0 0 6.5 6.5l2-2.5 5 2v3c0 1.2-1 2.1-2.2 2A18 18 0 0 1 3 5.2C2.9 4 3.8 3 5 3Z" />,
  },
  {
    label: "WhatsApp",
    value: contact.phone,
    href: whatsappUrl,
    icon: <>
      <path d="M3.9 16.4a9.4 9.4 0 1 1 3.8 3.8L2 22Z" />
      <path d="M8.4 7.2h1.5l1.2 2.7-1.3 1.2a8.4 8.4 0 0 0 3.3 3.3l1.2-1.4 2.7 1.2v1.5c0 1-1.1 1.6-2.3 1.4a10 10 0 0 1-7.5-7.5c-.2-1.3.4-2.4 1.2-2.4Z" fill="currentColor" stroke="none" />
    </>,
  },
  {
    label: "Landlines",
    value: contact.landlines.map(number => (
      <a key={number} href={`tel:+91${number.slice(1).replace(/\s/g, "")}`}>{number}</a>
    )),
    icon: <><rect x="3" y="4" width="6" height="16" rx="2" /><path d="M9 6h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H8m5-10h4m-4 4h.1m3.9 0h.1M13 17h.1m3.9 0h.1" /></>,
  },
  {
    label: "Email",
    value: contact.email || "Coming soon",
    href: contact.email ? `mailto:${contact.email}` : undefined,
    icon: <><rect x="2.5" y="4.5" width="19" height="15" rx="2.5" /><path d="m3 6 9 7 9-7" /></>,
  },
];

export default function ContactPage() {
  return (
    <div className={styles.page}>
      <h1>Contact Us</h1>
      <section className={styles.campuses} aria-label="Our campuses">
        {contact.campuses.map(campus => (
          <article key={campus.label}>
            <h2>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.75" />
              </svg>
              {campus.label}
            </h2>
            <address>
              <strong>{campus.name}</strong>
              {campus.building && <span className={styles.building}>{campus.building}</span>}
              {campus.address}
            </address>
          </article>
        ))}
      </section>
      <ContactForms
        details={
          <section aria-labelledby="contact-title" className={styles.details}>
            <h2 id="contact-title">Get in touch</h2>
            <p>Ask about a project, volunteer with us or find out how you can support a community.</p>
            <dl>
              {methods.map(({ label, value, href, icon }) => (
                <div key={label} className={styles.method}>
                  <dt>
                    <span className={styles.icon}>
                      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                        {icon}
                      </svg>
                    </span>
                    {label}
                  </dt>
                  <dd>{href ? <a href={href}>{value}</a> : value}</dd>
                </div>
              ))}
            </dl>
            <a href="#donate" className={styles.jump}>
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
                <path d="M12 21 3.8 12.8C-2 6.9 6.2-.9 12 5.8 17.8-.9 26 6.9 20.2 12.8Z" />
              </svg>
              Donate to Seva <span aria-hidden="true">↓</span>
            </a>
          </section>
        }
        photo={
          <Image
            src={meal}
            alt="Volunteers handing out plates at a Seva community meal"
            sizes="(max-width: 820px) 92vw, (max-width: 1280px) 42vw, 540px"
            className={styles.photo}
          />
        }
      />
    </div>
  );
}
