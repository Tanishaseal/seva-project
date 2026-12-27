"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import styles from "./village.module.css";

type Props = {
  layout: "cover" | "relief" | "farming" | "school" | "water";
  images: [string, string][];
};

export function Photos({ layout, images }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [file, caption] = images[index];
  const step = (by: number) => setIndex(i => (i + by + images.length) % images.length);

  return (
    <div className={`${styles.photos} ${styles[layout]}`}>
      {images.map(([src, alt], i) => (
        <button key={src} aria-label={`Enlarge photo: ${alt}`} onClick={() => {
          setIndex(i);
          dialog.current?.showModal();
        }}>
          <Image src={`/village/${src}.webp`} alt={alt} fill
            loading={layout === "cover" ? "eager" : "lazy"}
            sizes={layout === "cover" || layout === "farming"
              ? "(max-width: 850px) 92vw, (max-width: 1280px) 45vw, 580px"
              : "(max-width: 850px) 62vw, 360px"} />
        </button>
      ))}
      <dialog ref={dialog} className={styles.viewer} aria-label="Programme photographs"
        onClick={event => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        onKeyDown={event => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}>
        <button className={styles.close} aria-label="Close photograph" onClick={() => dialog.current?.close()}>×</button>
        <div className={styles.full}>
          <Image src={`/village/${file}.webp`} alt={caption} fill unoptimized />
        </div>
        <div className={styles.controls}>
          {images.length > 1 && <button aria-label="Previous photograph" onClick={() => step(-1)}>←</button>}
          <span aria-live="polite">{caption}</span>
          {images.length > 1 && <button aria-label="Next photograph" onClick={() => step(1)}>→</button>}
        </div>
      </dialog>
    </div>
  );
}
