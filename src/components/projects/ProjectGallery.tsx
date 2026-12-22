"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { ProjectGalleryItem } from "@/types/content";
import styles from "./ProjectGallery.module.css";

interface ProjectGalleryProps {
  items: ProjectGalleryItem[];
}

export function ProjectGallery({ items }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        const prevIdx = activeIndex;
        setActiveIndex(null);
        triggerRefs.current[prevIdx]?.focus();
      } else if (event.key === "ArrowRight") {
        setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % items.length));
      } else if (event.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev - 1 + items.length) % items.length
        );
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeIndex, items.length]);

  const close = () => {
    const prevIdx = activeIndex ?? 0;
    setActiveIndex(null);
    triggerRefs.current[prevIdx]?.focus();
  };

  if (items.length === 0) return null;

  return (
    <>
      <div className={styles.grid}>
        {items.map((item, idx) => (
          <figure
            key={item.id}
            className={`${styles.figure} ${item.layout === "full" ? styles.full : ""}`}
          >
            <button
              ref={(el) => {
                triggerRefs.current[idx] = el;
              }}
              type="button"
              className={styles.trigger}
              style={{ aspectRatio: item.aspectRatio }}
              onClick={() => setActiveIndex(idx)}
              aria-label={`Inspect gallery plate: ${item.caption}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes={item.layout === "full" ? "100vw" : "(min-width: 768px) 50vw, 100vw"}
                quality={85}
              />
            </button>
            <figcaption className={styles.caption}>{item.caption}</figcaption>
          </figure>
        ))}
      </div>

      {activeIndex !== null && items[activeIndex] && (
        <div
          className={styles.backdrop}
          role="dialog"
          aria-modal="true"
          aria-label="Project gallery lightbox"
          data-theme="dark"
        >
          <div className={styles.modalTop}>
            <span className="eyebrow">
              Plate {activeIndex + 1} / {items.length}
            </span>
            <button
              ref={closeBtnRef}
              type="button"
              className={styles.modalBtn}
              onClick={close}
              aria-label="Close lightbox"
            >
              <X size={16} aria-hidden="true" />
              <span>Close</span>
            </button>
          </div>

          <div className={styles.modalFrame}>
            <Image
              src={items[activeIndex].src}
              alt={items[activeIndex].alt}
              fill
              sizes="100vw"
              quality={90}
            />
          </div>

          <div className={styles.modalBottom}>
            <p>{items[activeIndex].caption}</p>
            <div style={{ display: "flex", gap: "var(--space-2)" }}>
              <button
                type="button"
                className={styles.modalBtn}
                onClick={() =>
                  setActiveIndex((activeIndex - 1 + items.length) % items.length)
                }
                aria-label="Previous gallery plate"
              >
                <ArrowLeft size={16} aria-hidden="true" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                className={styles.modalBtn}
                onClick={() => setActiveIndex((activeIndex + 1) % items.length)}
                aria-label="Next gallery plate"
              >
                <span>Next</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
