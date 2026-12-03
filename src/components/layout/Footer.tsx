import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { projects } from "@/config/projects";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.grid}>
        <div className={styles.identity}>
          <Link href="/" className={styles.brand}>
            <Image src="/logo.png" alt="Seva Pratishthan home" width={449} height={510} sizes="72px" className={styles.logo} />
            <span><strong>SEVA PRATISHTHAN</strong><span>{siteConfig.orgFullName}</span></span>
          </Link>
          <p className={styles.motto}>&ldquo;SEVA KARMA, SEVA DHARMA&rdquo;</p>
          <p>Serving communities since {siteConfig.established} through education, health, culture and social welfare.</p>
        </div>
        <nav aria-label="Footer navigation">
          <h2>Explore</h2>
          <ul>{siteConfig.navLinks.map(link => <li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Footer projects">
          <h2>Our Projects</h2>
          <ul>{projects.map(project => <li key={project.slug}><Link href={`/activities-and-projects/${project.slug}`}>{project.name}</Link></li>)}</ul>
        </nav>
      </div>
      <div className={styles.bottom}>
        <p>&copy; {siteConfig.year} {siteConfig.name}. All rights reserved.</p>
        <Link href="/contact">Contact Us <span aria-hidden="true">&rarr;</span></Link>
      </div>
    </footer>
  );
}
