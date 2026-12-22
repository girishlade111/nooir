"use client";

import { useEffect, useRef, useState } from "react";
import type { StudioMetric } from "@/types/content";
import styles from "./MetricsBand.module.css";

interface MetricsBandProps {
  metrics: StudioMetric[];
  dark?: boolean;
}

function AnimatedNumber({ target, suffix }: { target: number; suffix: string }) {
  const [display, setDisplay] = useState(target);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(target);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const start = performance.now();
          const duration = 680;
          const tick = (now: number) => {
            const progress = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplay(Math.round(target * eased));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} aria-hidden="true">
      {display}
      {suffix}
    </span>
  );
}

export function MetricsBand({ metrics, dark = false }: MetricsBandProps) {
  return (
    <div className={`${styles.grid} ${dark ? styles.darkGrid : ""}`}>
      {metrics.map((metric) => (
        <div key={metric.id} className={styles.cell}>
          <p className={styles.value}>
            <span className="sr-only">
              {metric.value}
              {metric.suffix} {metric.unit}
            </span>
            <AnimatedNumber target={metric.value} suffix={metric.suffix} />
          </p>
          <p className={styles.label}>{metric.label}</p>
          <p className={styles.note}>{metric.note}</p>
        </div>
      ))}
    </div>
  );
}
