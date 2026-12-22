"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import { useRef, useState } from "react";
import styles from "./InteractiveContactSheet.module.css";

interface SheetItem {
  id: string;
  label: string;
  title: string;
  category: string;
  src: string;
  alt: string;
  href: string;
}

interface InteractiveContactSheetProps {
  items: SheetItem[];
}

export function InteractiveContactSheet({ items }: InteractiveContactSheetProps) {
  const [index, setIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startXRef = useRef(0);
  const maxIndex = Math.max(0, items.length - 1);

  const clampIndex = (val: number) => Math.max(0, Math.min(maxIndex, val));

  function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if ((event.target as HTMLElement).closest("a, button")) return;
    setIsDragging(true);
    startXRef.current = event.clientX;
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!isDragging) return;
    const delta = event.clientX - startXRef.current;
    setDragOffset(Math.max(-220, Math.min(220, delta)));
  }

  function handlePointerUp() {
    if (!isDragging) return;
    if (dragOffset < -65) setIndex((prev) => clampIndex(prev + 1));
    else if (dragOffset > 65) setIndex((prev) => clampIndex(prev - 1));
    setIsDragging(false);
    setDragOffset(0);
  }

  const translatePercent = index * -34;

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <div>
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            Interactive Contact Sheet
          </span>
          <h2 className="heading-lg" style={{ marginTop: "var(--space-3)" }}>
            Drag, swipe, or step through visual studies.
          </h2>
        </div>

        <div className={styles.controls}>
          <button
            type="button"
            className={styles.controlBtn}
            onClick={() => setIndex((prev) => clampIndex(prev - 1))}
            disabled={index === 0}
            aria-label="Previous plate"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Prev</span>
          </button>
          <button
            type="button"
            className={styles.controlBtn}
            onClick={() => setIndex((prev) => clampIndex(prev + 1))}
            disabled={index === maxIndex}
            aria-label="Next plate"
          >
            <span>Next</span>
            <ArrowRight size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            className={styles.controlBtn}
            onClick={() => setIndex(0)}
            disabled={index === 0}
            aria-label="Reset contact sheet position"
          >
            <RotateCcw size={15} aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <div
        className={`${styles.viewport} ${isDragging ? styles.viewportDragging : ""}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        role="region"
        aria-roledescription="carousel"
        aria-label="Editorial visual studies contact sheet"
      >
        <div
          className={`${styles.track} ${isDragging ? styles.trackDragging : ""}`}
          style={{
            transform: `translate3d(calc(${translatePercent}% + ${dragOffset}px), 0, 0)`,
          }}
        >
          {items.map((item) => (
            <article key={item.id} className={styles.plate}>
              <div className={styles.plateMedia}>
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1120px) 34vw, (min-width: 768px) 46vw, 82vw"
                  quality={80}
                  draggable={false}
                />
              </div>
              <div className={styles.plateMeta}>
                <span>{item.label}</span>
                <span>{item.category}</span>
              </div>
              <h3 className={styles.plateTitle}>{item.title}</h3>
              <Link href={item.href} className={styles.plateLink}>
                <span>Open reference</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </div>

      <p className={styles.hint} aria-live="polite">
        Plate {index + 1} of {items.length}. Grab horizontally on pointer or touch, or use Previous and Next controls.
      </p>
    </div>
  );
}
