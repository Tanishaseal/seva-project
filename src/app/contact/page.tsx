import Image from "next/image";
import { contact } from "@/config/contact";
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
    label: "Email",
    value: contact.email,
    href: `mailto:${contact.email}`,
    icon: <><rect x="2.5" y="4.5" width="19" height="15" rx="2.5" /><path d="m3 6 9 7 9-7" /></>,
  },
  {
    label: "Phone",
    value: contact.phone,
    href: `tel:${contact.phone.replace(/\s/g, "")}`,
    icon: <path d="M5 3h3l2 5-2.5 2a15 15 0 0 0 6.5 6.5l2-2.5 5 2v3c0 1.2-1 2.1-2.2 2A18 18 0 0 1 3 5.2C2.9 4 3.8 3 5 3Z" />,
  },
  {
    label: "WhatsApp",
    value: contact.whatsapp,
    href: `https://wa.me/${contact.whatsapp.replace(/\D/g, "")}`,
    icon: <>
      <path d="M3.9 16.4a9.4 9.4 0 1 1 3.8 3.8L2 22Z" />
      <path d="M8.4 7.2h1.5l1.2 2.7-1.3 1.2a8.4 8.4 0 0 0 3.3 3.3l1.2-1.4 2.7 1.2v1.5c0 1-1.1 1.6-2.3 1.4a10 10 0 0 1-7.5-7.5c-.2-1.3.4-2.4 1.2-2.4Z" fill="currentColor" stroke="none" />
    </>,
  },
];

export default function ContactPage() {
  return (
    <div className={styles.page}>
      <ContactForms
        details={
          <section aria-labelledby="contact-title" className={styles.details}>
            <h1 id="contact-title">Contact Us</h1>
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
                  <dd>{contact.preview ? value : <a href={href}>{value}</a>}</dd>
                </div>
              ))}
            </dl>
            {contact.preview && <p className={styles.note}>These contact details are examples.</p>}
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
