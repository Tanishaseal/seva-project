"use client";

import Image from "next/image";
import { useState } from "react";
import banner from "../../public/home-service-banner.png";
import styles from "./page.module.css";

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  return (
    <>
    <section className={styles.hero} data-loaded={loaded} aria-labelledby="service-heading">
      <Image src={banner} alt="Sri Ajay Kumar Das" preload sizes="100vw" className={styles.image} onLoad={() => setLoaded(true)} />
      <div className={styles.content}>
        <h2 id="service-heading">53 Years<span className={styles.mobileBreak}><br /></span><span className={styles.desktopSpace}> </span>of Service<br />to the Society</h2>
        <span className={styles.rule} aria-hidden="true" />
      </div>
    </section>
    <div className={styles.tagline} data-loaded={loaded}>
      <p>&ldquo;SEVA KARMA, SEVA DHARMA&rdquo;</p>
    </div>
    </>
  );
}
