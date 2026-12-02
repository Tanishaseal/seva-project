import { Playfair_Display } from "next/font/google";
import { AboutUs } from "@/components/home/AboutUs";
import { PhotoCarousel } from "@/components/home/PhotoCarousel";
import styles from "./page.module.css";

const serviceFont = Playfair_Display({ subsets: ["latin"], weight: "900", display: "swap" });

export default function Home() {
  return (
    <>
      <PhotoCarousel />
      <div className={styles.serviceStrip}>
        <div className={styles.serviceTrack}>
          <p className={`${styles.serviceMessage} ${serviceFont.className}`}>
            <span className={styles.sparkle} aria-hidden="true">✦</span>
            <span className={styles.shimmer}>53 YEARS OF SERVICE TO THE SOCIETY</span>
            <span className={styles.sparkle} aria-hidden="true">✦</span>
          </p>
        </div>
      </div>
      <AboutUs />
    </>
  );
}
