"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { projects } from "@/config/projects";
import styles from "./Navbar.module.css";

export function ProjectMenu({ onNavigate }: { onNavigate: () => void }) {
  const [expanded, setExpanded] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const openedByHover = useRef(false);
  const id = useId();
  useEffect(() => {
    function dismiss(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setExpanded(false);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, []);
  return (
    <div ref={root} className={styles.projectMenu}
      onPointerEnter={event => { if (event.pointerType === "mouse") { openedByHover.current = true; setExpanded(true); } }}
      onPointerLeave={event => { if (event.pointerType === "mouse") { openedByHover.current = false; setExpanded(false); } }}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(false); }}
      onKeyDown={event => {
        if (event.key === "Escape") { event.stopPropagation(); setExpanded(false); trigger.current?.focus(); }
      }}>
      <button ref={trigger} type="button" className={`${styles.link} ${styles.projectTrigger}`}
        aria-expanded={expanded} aria-controls={id} onClick={() => {
          if (openedByHover.current) { openedByHover.current = false; setExpanded(true); }
          else setExpanded(value => !value);
        }}>
        <span>Activities and Projects</span>
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 7 5 5 5-5" /></svg>
      </button>
      <div id={id} className={styles.projectPanel} data-open={expanded} inert={!expanded}>
        <div className={styles.projectItems}>
          {projects.map(project => <Link key={project.slug} href={`/activities-and-projects/${project.slug}`}
            onClick={() => { setExpanded(false); onNavigate(); }}>{project.name}</Link>)}
        </div>
      </div>
    </div>
  );
}
