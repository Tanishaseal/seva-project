"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import styles from "./Navbar.module.css";
import { ProjectMenu } from "./ProjectMenu";

/**
 * Responsive navigation bar rendered beneath the organization header banner.
 */
export function Navbar() {
  const pathname = usePathname();
  const drawer = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [open]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => {
      if (desktop.matches) drawer.current?.close();
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  useEffect(() => { drawer.current?.close(); }, [pathname]);

  function links() {
    return siteConfig.navLinks.map((link) => {
      if (link.href === "/activities-and-projects") return <ProjectMenu key={link.href} onNavigate={() => drawer.current?.close()} />;
      const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
      return (
        <Link
          key={link.href}
          href={link.href}
          aria-current={active ? "page" : undefined}
          className={styles.link}
          onClick={() => drawer.current?.close()}
        >
          {link.label}
        </Link>
      );
    });
  }

  return (
    <div className={styles.bar}>
      <nav aria-label="Primary navigation" className={styles.desktop}>{links()}</nav>
      <div className={styles.mobile}>
        <button
          type="button"
          className={styles.menuButton}
          aria-label="Open navigation menu"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-haspopup="dialog"
          onClick={() => { drawer.current?.showModal(); setOpen(true); }}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M3 5h18M3 12h18M3 19h18" strokeLinecap="round" />
          </svg>
          <span>Menu</span>
        </button>
      </div>
      <dialog
        ref={drawer}
        id="mobile-navigation"
        aria-labelledby="mobile-navigation-title"
        className={styles.drawer}
        onClose={() => setOpen(false)}
        onKeyDown={(event) => {
          if (event.key !== "Tab") return;
          const controls = Array.from(event.currentTarget.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")).filter(element => !element.closest("[inert]"));
          const first = controls[0];
          const last = controls[controls.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last?.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first?.focus();
          }
        }}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) {
            event.currentTarget.close();
          }
        }}
      >
        <div className={styles.drawerHeading}>
          <h2 id="mobile-navigation-title">Navigation</h2>
          <button type="button" className={styles.closeButton} aria-label="Close navigation menu" onClick={() => drawer.current?.close()}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="m6 6 12 12M6 18 18 6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <nav aria-label="Mobile navigation" className={styles.mobileLinks}>{links()}</nav>
      </dialog>
    </div>
  );
}
