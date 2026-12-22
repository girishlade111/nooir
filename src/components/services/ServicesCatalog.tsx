"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import type { Service } from "@/types/content";
import styles from "./ServicesCatalog.module.css";

interface ServicesCatalogProps {
  services: Service[];
}

export function ServicesCatalog({ services }: ServicesCatalogProps) {
  const [activeId, setActiveId] = useState(services[0]?.id ?? "");
  const active = services.find((s) => s.id === activeId) ?? services[0];

  if (!active) return null;

  return (
    <div className={styles.grid}>
      <div className={styles.indexList}>
        {services.map((service) => {
          const isOpen = service.id === activeId;
          const panelId = `service-panel-${service.id}`;
          const btnId = `service-btn-${service.id}`;

          return (
            <div key={service.id} className={styles.row}>
              <h3>
                <button
                  id={btnId}
                  type="button"
                  className={styles.trigger}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setActiveId(service.id)}
                >
                  <span className={styles.idx}>{service.index}</span>
                  <span className={styles.title}>{service.title}</span>
                  <span className={styles.chevron} aria-hidden="true">
                    <ArrowRight size={15} />
                  </span>
                </button>
              </h3>

              <div
                id={panelId}
                role="region"
                aria-labelledby={btnId}
                hidden={!isOpen}
                className={styles.panel}
              >
                <p className={styles.desc}>{service.description}</p>
                <ul className={styles.deliverables}>
                  {service.deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div>
                  <Link
                    href={`/contact?service=${service.inquiryKey}`}
                    className="btn btn-secondary"
                  >
                    Inquire about {service.title}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <aside className={styles.preview} aria-label="Selected service preview">
        <div className={styles.previewMedia}>
          <Image
            src={active.media.src}
            alt={active.media.alt}
            fill
            sizes="(min-width: 960px) 40vw, 100vw"
            quality={82}
          />
        </div>
        <div className={styles.previewBody}>
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            Discipline {active.index}
          </span>
          <h3 className="heading-sm">{active.title}</h3>
          <p className={styles.desc}>{active.summary}</p>
          <div className={styles.chips}>
            {active.categories.map((cat) => (
              <span key={cat} className={styles.chip}>
                {cat}
              </span>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
