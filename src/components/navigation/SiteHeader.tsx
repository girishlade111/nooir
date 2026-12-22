"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BrandMark } from "@/components/ui/BrandMark";
import { siteConfig } from "@/config/site";
import styles from "./SiteHeader.module.css";

function StudioClock() {
  const [timeText, setTimeText] = useState<string>("");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: siteConfig.timezone,
    });
    const update = () => setTimeText(formatter.format(new Date()));
    update();
    const id = window.setInterval(update, 30_000);
    return () => window.clearInterval(id);
  }, []);

  if (!timeText) return null;
  return (
    <span className={styles.clock} aria-label={`Studio reference time in ${siteConfig.timezoneLabel}`}>
      {timeText} CET
    </span>
  );
}

function isRouteActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  if (href === "/projects") return pathname === "/projects" || pathname.startsWith("/project/");
  if (href === "/blogs") return pathname === "/blogs" || pathname.startsWith("/blogs/");
  return pathname === href;
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  const handleClose = () => {
    setOpen(false);
    toggleRef.current?.focus();
  };

  return (
    <>
      <header className={styles.header}>
        <div className={`container ${styles.inner}`}>
          <Link href="/" className={styles.brandLink} aria-label={`${siteConfig.brandName} home`}>
            <BrandMark />
          </Link>

          <nav className={styles.desktopNav} aria-label="Primary navigation">
            <ul className={styles.navList}>
              {siteConfig.navigation.map((item) => {
                const active = isRouteActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={styles.navLink}
                      aria-current={active ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className={styles.metaCluster}>
            <StudioClock />
            <Link href="/contact" className="btn btn-primary">
              Start a Project
            </Link>
          </div>

          <button
            ref={toggleRef}
            type="button"
            className={styles.mobileToggle}
            aria-expanded={open}
            aria-controls="mobile-navigation-drawer"
            aria-label="Open navigation menu"
            onClick={() => setOpen(true)}
          >
            <Menu size={18} aria-hidden="true" />
            <span>Menu</span>
          </button>
        </div>
      </header>

      {open && (
        <div
          id="mobile-navigation-drawer"
          className={`${styles.drawerBackdrop} surface-dark`}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          data-theme="dark"
        >
          <div className={styles.drawerTop}>
            <Link href="/" onClick={handleClose} aria-label={`${siteConfig.brandName} home`}>
              <BrandMark />
            </Link>
            <button
              ref={closeRef}
              type="button"
              className={styles.drawerClose}
              onClick={handleClose}
              aria-label="Close navigation menu"
            >
              <X size={18} aria-hidden="true" />
              <span>Close</span>
            </button>
          </div>

          <nav className={styles.drawerNav} aria-label="Mobile navigation">
            {siteConfig.navigation.map((item, idx) => {
              const active = isRouteActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={styles.drawerLink}
                  aria-current={active ? "page" : undefined}
                  onClick={handleClose}
                >
                  <span>{item.label}</span>
                  <span className={styles.drawerIndex}>0{idx + 1}</span>
                </Link>
              );
            })}
          </nav>

          <div className={styles.drawerMeta}>
            <Link href="/contact" className="btn btn-primary" onClick={handleClose}>
              Start a Project
            </Link>
            <p>{siteConfig.contactEmail}</p>
            <p>{siteConfig.tagline}</p>
          </div>
        </div>
      )}
    </>
  );
}
