"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import styles from "./village.module.css";

type Props = {
  layout: "cover" | "gallery" | "classroom" | "infrastructure";
  images: [string, string][];
};

export function Photos({ layout, images }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [file, description] = images[index];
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
            sizes="(max-width: 850px) 94vw, (max-width: 1440px) 48vw, 680px" />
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
          <Image src={`/village/${file}.webp`} alt={description} fill unoptimized />
        </div>
        {images.length > 1 && (
          <div className={styles.controls}>
            <button aria-label="Previous photograph" onClick={() => step(-1)}>←</button>
            <button aria-label="Next photograph" onClick={() => step(1)}>→</button>
          </div>
        )}
      </dialog>
    </div>
  );
}
