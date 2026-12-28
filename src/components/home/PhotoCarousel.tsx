"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./PhotoCarousel.module.css";

const photos = [
  { id: 1, focusY: 8, alt: "Guests presenting a bouquet at a formal gathering" },
  { id: 2, focusY: 15, alt: "Representatives presenting documents at a meeting" },
  { id: 3, focusY: 22, alt: "Guests lighting a ceremonial lamp on a decorated stage" },
  { id: 4, focusY: 32, alt: "An award presentation at a community ceremony" },
  { id: 5, focusY: 20, alt: "A group receiving a framed award on stage" },
  { id: 6, focusY: 7, alt: "Participants lighting a lamp together at an event" },
  { id: 8, focusY: 30, alt: "A group displaying certificates at a meeting" },
  { id: 9, focusY: 17, alt: "Recipients displaying certificates at the Swami Vivekananda Seva Excellence Award ceremony" },
  { id: 10, focusY: 23, alt: "Representatives displaying documents at a community event" },
  { id: 11, focusY: 0, alt: "Two men holding up a document beside a display of awards" },
].map(({ id, alt, focusY }) => ({
  focusY,
  src: `/carousel/${id}.webp`,
  fallback: `/carousel/${id}.jpeg`,
  alt,
}));

const INTERVAL_MS = 3000;

export function PhotoCarousel() {
  const [{ activeIndex, previousIndex }, setSlide] = useState({ activeIndex: 0, previousIndex: -1 });
  const [hidden, setHidden] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const viewport = useRef<HTMLDivElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const playing = !hidden && !reducedMotion;

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => setReducedMotion(preference.matches);
    const syncVisibility = () => setHidden(document.hidden);
    syncPreference();
    syncVisibility();
    preference.addEventListener("change", syncPreference);
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      preference.removeEventListener("change", syncPreference);
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, []);

  const move = useCallback((direction: number) => {
    const slides = viewport.current?.children;
    if (!slides || slides[activeIndex].getAnimations().some(animation => animation.playState === "running")) return;
    const next = (activeIndex + direction + photos.length) % photos.length;
    const image = slides[next].querySelector("img");
    if (image?.complete && image.naturalWidth) {
      setSlide({ activeIndex: next, previousIndex: activeIndex });
    }
  }, [activeIndex]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => move(1), INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [playing, move]);

  return (
    <section
      className={styles.carousel}
      aria-label="Seva Pratishthan photo highlights"
      aria-roledescription="carousel"
      aria-describedby="photo-carousel-instructions"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowRight" ? 1 : -1);
        }
      }}
    >
      <p id="photo-carousel-instructions" className="sr-only">
        Photos advance automatically every three seconds.
        Use the left and right arrow keys or swipe to change photos.
      </p>
      <div
        ref={viewport}
        className={styles.viewport}
        onTouchStart={(event) => {
          const touch = event.touches[0];
          touchStart.current = { x: touch.clientX, y: touch.clientY };
        }}
        onTouchCancel={() => { touchStart.current = null; }}
        onTouchEnd={(event) => {
          if (!touchStart.current) return;
          const touch = event.changedTouches[0];
          const dx = touch.clientX - touchStart.current.x;
          const dy = touch.clientY - touchStart.current.y;
          touchStart.current = null;
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
            move(dx < 0 ? 1 : -1);
          }
        }}
      >
        {photos.map((photo, index) => (
          <div
            key={photo.src}
            className={styles.slide}
            data-previous={index === previousIndex}
            data-fading={index === activeIndex && previousIndex >= 0}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${photos.length}`}
            aria-hidden={index !== activeIndex}
          >
            <Image
              src={photo.src}
              onError={({ currentTarget }) => {
                if (currentTarget.getAttribute("src") !== photo.fallback) {
                  currentTarget.src = photo.fallback;
                }
              }}
              alt={photo.alt}
              fill
              unoptimized
              loading={index === 0 || index === (activeIndex + 1) % photos.length || index === (activeIndex + photos.length - 1) % photos.length ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "auto"}
              className={styles.image}
              style={{ objectPosition: `50% ${photo.focusY}%` }}
              draggable={false}
            />
          </div>
        ))}
      </div>

      <button
        className={`${styles.arrow} ${styles.previous}`}
        type="button"
        onClick={() => move(-1)}
        aria-label="Previous photo"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
          <path d="m15 5-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <button
        className={`${styles.arrow} ${styles.next}`}
        type="button"
        onClick={() => move(1)}
        aria-label="Next photo"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
          <path d="m9 5 7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <p className="sr-only" aria-live={playing ? "off" : "polite"} aria-atomic="true">
        Photo {activeIndex + 1} of {photos.length}
      </p>
    </section>
  );
}
