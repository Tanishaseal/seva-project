import type { Metadata } from "next";
import { AboutUs } from "@/components/home/AboutUs";
import { PhotoCarousel } from "@/components/home/PhotoCarousel";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Seva Pratishthan | About Us",
};

export default function Home() {
  return (
    <>
      <PhotoCarousel />
      <div className={styles.serviceStrip}>
        <div className={styles.serviceTrack}>
          <p className={styles.serviceMessage}>15 YEARS OF SERVICE</p>
        </div>
      </div>
      <AboutUs />
    </>
  );
}
