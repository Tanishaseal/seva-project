import Image from "next/image";
import localFont from "next/font/local";
import { siteConfig } from "@/config/site";
import { Navbar } from "@/components/layout/Navbar";
import styles from "./Header.module.css";
import founderPortrait from "../../../public/dad-new.png";

const oswald = localFont({
  src: "../../../node_modules/@fontsource/oswald/files/oswald-latin-700-normal.woff2",
  weight: "700",
  display: "swap",
  variable: "--font-oswald",
});

export function Header() {
  return (
    <header className={styles.header}>
      <div className={`${styles.banner} ${oswald.variable}`}>
        <svg className={styles.ornament} viewBox="0 0 500 500" fill="none" aria-hidden="true" focusable="false">
          <circle cx="250" cy="250" r="230" strokeDasharray="6 5" />
          <circle cx="250" cy="250" r="205" />
          <circle cx="250" cy="250" r="160" strokeDasharray="4 5" />
          {Array.from({ length: 12 }, (_, index) => (
            <ellipse key={index} cx="250" cy="158" rx="49" ry="111" transform={`rotate(${index * 30} 250 250)`} />
          ))}
        </svg>
        <div className={styles.bannerContent}>
          <div className={`${styles.medallion} ${styles.logoFrame}`}>
            <Image
              src="/logo.png"
              alt="Seva Pratishthan logo"
              width={449}
              height={510}
              sizes="(max-width: 375px) 60px, (max-width: 550px) 16vw, (max-width: 639px) 88px, (max-width: 752px) 17vw, 128px"
              preload
              quality={95}
              className={styles.logo}
            />
          </div>

          <div className={styles.branding}>
            <h1 className={styles.title}>SEVA PRATISHTHAN</h1>
            <div className={styles.divider} aria-hidden="true" />
            <p className={styles.subtitle}>DAKSHIN KALIKATA</p>
            <p className={styles.subtitle}>KRIRA O SANSKRITI PARISHAD</p>
          </div>

          <div className={styles.founder}>
            <div className={`${styles.medallion} ${styles.portraitFrame}`}>
              <Image
                src={founderPortrait}
                alt={`${siteConfig.founder}, Founder`}
                sizes="(max-width: 375px) 60px, (max-width: 550px) 16vw, (max-width: 639px) 88px, (max-width: 752px) 17vw, 128px"
                preload
                quality={100}
                className={styles.portrait}
              />
            </div>
            <p className={styles.founderLabel}>
              <span>{siteConfig.founder}</span>{" "}<span className={styles.founderRole}>Founder</span>
            </p>
          </div>
        </div>
      </div>
      <Navbar />
    </header>
  );
}
