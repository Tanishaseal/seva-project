"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { photos } from "./photos";
import styles from "./gallery.module.css";

const categories = ["All photos", ...new Set(photos.map(photo => photo.category))];

export function Gallery() {
  const [category, setCategory] = useState(categories[0]);
  const [index, setIndex] = useState<number | null>(null);
  const viewer = useRef<HTMLDialogElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const items = category === categories[0] ? photos : photos.filter(photo => photo.category === category);
  const current = index === null ? null : items[index];

  function step(direction: number) {
    setIndex(i => i === null ? null : (i + direction + items.length) % items.length);
  }

  return (
    <section className={styles.gallery}>
      <h1>Photo Gallery</h1>
      <div className={styles.filters} role="group" aria-label="Filter photographs">
        {categories.map(name => (
          <button key={name} aria-pressed={category === name} onClick={() => setCategory(name)}>
            {name}
          </button>
        ))}
      </div>
      <div className={styles.grid}>
        {items.map(({ image, alt }, i) => {
          const ratio = image.width / image.height;
          return (
            <button key={image.src} className={styles.tile}
              style={{ aspectRatio: ratio, flexGrow: ratio, flexBasis: `${ratio * 15.5}cqw` }}
              aria-label={`Enlarge photograph: ${alt}`}
              onClick={() => {
                setIndex(i);
                viewer.current?.showModal();
              }}>
              <Image src={image} alt={alt} fill placeholder="blur"
                loading={i === 0 ? "eager" : "lazy"}
                sizes="(max-width: 640px) 94vw, (max-width: 1050px) 70vw, 50vw" />
            </button>
          );
        })}
      </div>
      <dialog ref={viewer} className={styles.viewer} aria-label="Photo viewer"
        onClose={() => setIndex(null)}
        onClick={e => { if (e.target === e.currentTarget) viewer.current?.close(); }}
        onKeyDown={e => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        onTouchStart={e => {
          const point = e.touches[0];
          touch.current = e.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null;
        }}
        onTouchEnd={e => {
          if (!touch.current) return;
          const point = e.changedTouches[0];
          const dx = point.clientX - touch.current.x;
          const dy = point.clientY - touch.current.y;
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
          touch.current = null;
        }}>
        <button className={styles.close} aria-label="Close photograph" onClick={() => viewer.current?.close()}>×</button>
        <div className={styles.frame} aria-live="polite">
          {current && <Image key={current.image.src} src={current.image} alt={current.alt} fill unoptimized loading="eager" />}
        </div>
        {items.length > 1 && (
          <div className={styles.controls}>
            <button aria-label="Previous photograph" onClick={() => step(-1)}>←</button>
            <button aria-label="Next photograph" onClick={() => step(1)}>→</button>
          </div>
        )}
      </dialog>
    </section>
  );
}
