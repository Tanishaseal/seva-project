import Image from "next/image";
import styles from "./AboutUs.module.css";

export function AboutUs() {
  return (
    <section id="about-us" className={styles.section} aria-labelledby="about-us-heading">
      <div className={styles.layout}>
        <div className={styles.content}>
          <p className={styles.eyebrow}>Devoted in social services once 1974</p>
          <h2 id="about-us-heading" className={styles.heading}>OUR JOURNEY</h2>
          <div className={styles.copy}>
            <p className={styles.lead}>
              Established in 1974, the Dakshin Kalikata Krira O Sanskriti Parishad,
              now known as <strong>&quot;Seva Pratishthan&quot;</strong>, has been
              working tirelessly for over 53 years for the welfare of the backward,
              neglected and economically weaker people of society.
            </p>
            <p>
              Under the leadership, dedication and inspiration of the founder,
              <strong> Shri Ajay Kumar Das</strong>, and guided by the ideals of
              Thakur, Maa and Swami Vivekananda, the institution has created its
              own identity in the fields of education, health, sports, culture
              and social service.
            </p>
            <p>
              With the aim of further strengthening and expanding this stream of
              social welfare and all-round development, we have now undertaken
              <strong> some important projects</strong>. The main objective of
              these projects is to build an advanced and humane society through
              rural development, expansion of education, skill enhancement,
              employment generation, health services and economic self-reliance.
            </p>
          </div>
        </div>
        <div className={styles.photoFrame}>
          <div className={styles.photoInset}>
            <Image
              src="/about-us.png"
              alt="A presentation of publications during a formal meeting, with the Indian flag in the background"
              width={1080}
              height={1063}
              sizes="(min-width: 1280px) 480px, (min-width: 1024px) 40vw, (min-width: 640px) 560px, calc(100vw - 64px)"
              className={styles.photo}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
