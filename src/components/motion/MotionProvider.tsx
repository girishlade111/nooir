"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    const html = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

    if (reduced || typeof IntersectionObserver === "undefined") {
      html.classList.remove("motion-ready");
      for (const el of targets) {
        el.setAttribute("data-reveal", "visible");
      }
      return;
    }

    html.classList.add("motion-ready");

    for (const el of targets) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        el.setAttribute("data-reveal", "visible");
      } else {
        el.setAttribute("data-reveal", "pending");
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-reveal", "visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );

    for (const el of targets) {
      if (el.getAttribute("data-reveal") === "pending") {
        observer.observe(el);
      }
    }

    return () => {
      observer.disconnect();
    };
  }, [pathname]);

  return <>{children}</>;
}
