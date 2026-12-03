import Image from "next/image";
import banner from "../../public/home-service-banner.png";
import styles from "./page.module.css";

export default function Home() {
  return (
    <section className={styles.hero} aria-labelledby="service-heading">
      <Image src={banner} alt="Sri Ajay Kumar Das" preload sizes="100vw" className={styles.image} />
      <div className={styles.content}>
        <h2 id="service-heading">53 Years of Service<br />to the Society</h2>
        <span className={styles.rule} aria-hidden="true" />
      </div>
    </section>
  );
}
