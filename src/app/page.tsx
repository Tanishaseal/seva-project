"use client";

import Image from "next/image";
import { useState } from "react";
import { PhotoCarousel } from "@/components/home/PhotoCarousel";
import banner from "../../public/home-service-banner.png";
import styles from "./page.module.css";

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  return (
    <>
    <PhotoCarousel />
    <div className={styles.serviceStrip}>
      <p className={styles.serviceMessage}>
        <span aria-hidden="true">✦</span>
        53 years of service to the society
        <span aria-hidden="true">✦</span>
      </p>
    </div>
    <section className={styles.hero} data-loaded={loaded} aria-labelledby="service-heading">
      <Image src={banner} alt="Sri Ajay Kumar Das" placeholder="blur" sizes="100vw" className={styles.image} onLoad={() => setLoaded(true)} />
      <div className={styles.content}>
        <h2 id="service-heading">
          Serving the community{" "}
          <span className={styles.date}>since 1974</span>
        </h2>
      </div>
    </section>
    <div className={styles.tagline} data-loaded={loaded}>
      <p>&ldquo;SEVA KARMA, SEVA DHARMA&rdquo;</p>
    </div>
    </>
  );
}
