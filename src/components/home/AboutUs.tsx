import Image from "next/image";
import styles from "./AboutUs.module.css";

export function AboutUs() {
  return (
    <section id="about-us" className={styles.section} aria-labelledby="about-us-heading">
      <div className={styles.layout}>
        <div className={styles.content}>
          <p className={styles.eyebrow}>Serving the community since 1974</p>
          <h2 id="about-us-heading" className={styles.heading}>OUR JOURNEY</h2>
          <div className={styles.copy}>
            <p className={styles.lead}>
              DKKOSP frequently referred to `as <strong>SEVA PRATISTHAN</strong>, now a days,
              was established single handedly by Sri Ajoy Kumar Das, way back in 1974.
              The organization has been working tirelessly for the welfare of the
              under-priviledged and economically weaker section of the society.
            </p>
            <p>
              After the untimely demise of Ajoy in 2023 his most able successor
              Sri Sebabrata Das took up the baton and off late has been offered with
              a bunch of new projects, to be executed in collaboration with
              State Govt. and Universities.
            </p>
            <p>
              The organization thankfully acknowledges the generous support of the
              honourable sponsors and well wishers in these projects, without which
              the poroject could never have been initiated. Yet there is a long way
              to go and the ornization is working hard on it.
            </p>
            <p>
              These projects will provide training to youngsters with a promise to
              provide jobs to all successful candidates. The projects are briefly
              narrated below:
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
