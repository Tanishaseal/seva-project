"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./PhotoCarousel.module.css";

const photos = [
  "Guests presenting a bouquet at a formal gathering",
  "Representatives presenting documents at a meeting",
  "Guests lighting a ceremonial lamp on a decorated stage",
  "An award presentation at a community ceremony",
  "A group receiving a framed award on stage",
  "Participants lighting a lamp together at an event",
  "An award presentation during a community programme",
  "A group displaying certificates at a meeting",
  "Recipients displaying certificates at the Swami Vivekananda Seva Excellence Award ceremony",
  "Representatives displaying documents at a community event",
].map((alt, index) => ({ src: `/carousel/${index + 1}.jpeg`, alt }));

// Clones at both ends keep the last-to-first transition moving in the same direction.
const slides = [photos[photos.length - 1], ...photos, photos[0]];
const INTERVAL_MS = 3000;
const TRANSITION_MS = 600;

export function PhotoCarousel() {
  const [position, setPosition] = useState({ index: 1, animate: false });
  const [focused, setFocused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const moving = useRef(false);
  const carousel = useRef<HTMLElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const activeIndex = (position.index - 1 + photos.length) % photos.length;
  const playing = !focused && !hovered && !hidden && !reducedMotion;

  useEffect(() => {
    const header = document.querySelector("header");
    if (!header) return;
    const syncHeight = () => {
      carousel.current?.style.setProperty("--site-header-height", `${header.getBoundingClientRect().height}px`);
    };
    syncHeight();
    const observer = new ResizeObserver(syncHeight);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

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
    if (moving.current) return;
    moving.current = !reducedMotion;
    setPosition((current) => ({
      index: reducedMotion
        ? ((current.index - 1 + direction + photos.length) % photos.length) + 1
        : current.index + direction,
      animate: !reducedMotion,
    }));
  }, [reducedMotion]);

  const finishTransition = useCallback(() => {
    moving.current = false;
    setPosition((current) => {
      if (current.index === 0) return { index: photos.length, animate: false };
      if (current.index === photos.length + 1) return { index: 1, animate: false };
      return current;
    });
  }, []);

  useEffect(() => {
    if (!position.animate) return;
    // Also release the transition lock if the browser cancels transitionend.
    const timeout = window.setTimeout(finishTransition, TRANSITION_MS + 80);
    return () => window.clearTimeout(timeout);
  }, [position, finishTransition]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => move(1), INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [playing, move]);

  return (
    <section
      ref={carousel}
      className={styles.carousel}
      aria-label="Seva Pratishthan photo highlights"
      aria-roledescription="carousel"
      aria-describedby="photo-carousel-instructions"
      tabIndex={0}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowRight" ? 1 : -1);
        }
      }}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}
    >
      <p id="photo-carousel-instructions" className="sr-only">
        Photos advance every three seconds. Hover or focus the slideshow to pause.
        Use the left and right arrow keys or swipe to change photos.
      </p>
      <div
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
        <div
          className={styles.track}
          style={{
            transform: `translateX(-${position.index * 100}%)`,
            transitionDuration: position.animate ? `${TRANSITION_MS}ms` : "0ms",
          }}
          onTransitionEnd={(event) => {
            if (event.target === event.currentTarget && event.propertyName === "transform") {
              finishTransition();
            }
          }}
        >
          {slides.map((photo, index) => {
            const clone = index === 0 || index === slides.length - 1;
            return (
              <div
                key={`${photo.src}-${index}`}
                className={styles.slide}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index} of ${photos.length}`}
                aria-hidden={clone || index !== activeIndex + 1}
              >
                <div className={styles.imageFrame}>
                  <Image
                    src={photo.src}
                    alt={clone ? "" : photo.alt}
                    fill
                    sizes="100vw"
                    loading={Math.abs(index - position.index) <= 1 ? "eager" : "lazy"}
                    fetchPriority={index === 1 ? "high" : "auto"}
                    className={styles.image}
                    draggable={false}
                  />
                </div>
              </div>
            );
          })}
        </div>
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
