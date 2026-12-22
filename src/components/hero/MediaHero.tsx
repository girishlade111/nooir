"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { HeroScene } from "@/types/content";
import styles from "./MediaHero.module.css";

interface MediaHeroProps {
  scenes: HeroScene[];
}

export function MediaHero({ scenes }: MediaHeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [videoFailed, setVideoFailed] = useState<Record<string, boolean>>({});
  const [inViewport, setInViewport] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => setInViewport(entries[0]?.isIntersecting ?? true),
      { threshold: 0.1 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) {
        videoRefs.current.forEach((v) => v?.pause());
      } else if (!isPaused && !reducedMotion && inViewport) {
        const activeVideo = videoRefs.current[activeIndex];
        if (activeVideo) {
          activeVideo.play().catch(() => {
            setVideoFailed((prev) => ({ ...prev, [scenes[activeIndex].id]: true }));
          });
        }
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [activeIndex, isPaused, reducedMotion, inViewport, scenes]);

  useEffect(() => {
    videoRefs.current.forEach((video, idx) => {
      if (!video) return;
      if (idx === activeIndex && !isPaused && !reducedMotion && inViewport && !document.hidden) {
        video.play().catch(() => {
          setVideoFailed((prev) => ({ ...prev, [scenes[idx].id]: true }));
        });
      } else {
        video.pause();
      }
    });
  }, [activeIndex, isPaused, reducedMotion, inViewport, scenes]);

  function handleTabKeyDown(event: React.KeyboardEvent, idx: number) {
    let next = idx;
    if (event.key === "ArrowRight") next = (idx + 1) % scenes.length;
    else if (event.key === "ArrowLeft") next = (idx - 1 + scenes.length) % scenes.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = scenes.length - 1;
    else return;
    event.preventDefault();
    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  }

  const activeScene = scenes[activeIndex] ?? scenes[0];

  return (
    <section
      ref={sectionRef}
      className={`${styles.hero} surface-dark`}
      data-theme="dark"
      aria-label="Featured studio showcase"
    >
      <div className={styles.mediaLayer}>
        {scenes.map((scene, idx) => {
          const isActive = idx === activeIndex;
          const canPlayVideo =
            Boolean(scene.desktopVideo) && !reducedMotion && !videoFailed[scene.id];

          return (
            <div
              key={scene.id}
              id={`hero-panel-${scene.id}`}
              role="tabpanel"
              aria-labelledby={`hero-tab-${scene.id}`}
              hidden={!isActive}
              className={`${styles.panelMedia} ${isActive ? styles.panelMediaActive : ""}`}
            >
              <Image
                src={scene.poster}
                alt={scene.alt}
                fill
                priority={idx === 0}
                sizes="100vw"
                quality={85}
                className={styles.mediaImg}
              />
              {canPlayVideo && isActive && (
                <video
                  ref={(el) => {
                    videoRefs.current[idx] = el;
                  }}
                  className={styles.mediaVideo}
                  src={scene.desktopVideo}
                  poster={scene.poster}
                  muted
                  loop
                  playsInline
                  preload={idx === 0 ? "metadata" : "none"}
                  aria-hidden="true"
                  onError={() =>
                    setVideoFailed((prev) => ({ ...prev, [scene.id]: true }))
                  }
                />
              )}
            </div>
          );
        })}
        <div className={styles.scrim} aria-hidden="true" />
      </div>

      <div className={`container ${styles.content}`}>
        <div className={styles.topMeta}>
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            Creative Digital Agency
          </span>
          <span className={styles.sceneCaption}>
            Scene {activeScene.index} / {activeScene.sceneTitle}
          </span>
        </div>

        <div className={styles.headlineBlock}>
          <h1 className={styles.headline}>
            Built with grid discipline and kinetic light.
          </h1>
          <p className={styles.subtext}>
            Korta designs brand systems, editorial websites, and architectural motion for studios, cultural publishers, and product teams.
          </p>
          <div className={styles.ctaRow}>
            <Link href="/contact" className="btn btn-primary">
              Start a Project
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/projects" className="btn btn-secondary-dark">
              Explore Work
            </Link>
          </div>
        </div>
      </div>

      <div className={styles.controlsBar}>
        <div className={`container ${styles.controlsInner}`}>
          <div
            className={styles.tabList}
            role="tablist"
            aria-label="Hero showcase scenes"
          >
            {scenes.map((scene, idx) => (
              <button
                key={scene.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`hero-tab-${scene.id}`}
                role="tab"
                type="button"
                aria-selected={idx === activeIndex}
                aria-controls={`hero-panel-${scene.id}`}
                tabIndex={idx === activeIndex ? 0 : -1}
                className={styles.tabButton}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(event) => handleTabKeyDown(event, idx)}
              >
                <span className={styles.tabIndex}>{scene.index}</span>
                <span className={styles.tabLabel}>{scene.label}</span>
              </button>
            ))}
          </div>

          <div className={styles.playbackCluster}>
            <p className={styles.sceneDesc}>{activeScene.description}</p>
            <button
              type="button"
              className={styles.playToggle}
              aria-pressed={isPaused || reducedMotion}
              aria-label={isPaused || reducedMotion ? "Play background motion" : "Pause background motion"}
              disabled={reducedMotion}
              onClick={() => setIsPaused((prev) => !prev)}
            >
              {isPaused || reducedMotion ? (
                <>
                  <Play size={14} aria-hidden="true" />
                  <span>{reducedMotion ? "Still" : "Play"}</span>
                </>
              ) : (
                <>
                  <Pause size={14} aria-hidden="true" />
                  <span>Pause</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
