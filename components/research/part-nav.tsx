"use client";

import { useEffect, useState } from "react";
import styles from "./article.module.css";

type Item = { id: string; label: string; title: string; date?: string };

// The research page's sidebar: one link per part, plus the short Q&A. The links
// work without JS (plain anchors); the effect only marks the part in view.
export function PartNav({ items }: { items: readonly Item[] }) {
  const [active, setActive] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    // The part whose top has most recently crossed the upper third of the screen is the one being read.
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length === 0) return;
        const top = visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        setActive(top.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav className={styles.partNav} aria-label="Research parts">
      <p className={styles.partNavHeading}>In this note</p>
      <ol className={styles.partNavList}>
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={styles.partNavLink}
              aria-current={active === item.id ? "location" : undefined}
            >
              <span className={styles.partNavLabel}>{item.label}</span>
              <span className={styles.partNavTitle}>{item.title}</span>
              {item.date ? <span className={styles.partNavDate}>{item.date}</span> : null}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
