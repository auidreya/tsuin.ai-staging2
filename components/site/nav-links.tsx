"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { GITHUB_URL, NAV_LINKS } from "@/lib/site";
import { GitHubMark } from "./github-mark";
import styles from "./site-header.module.css";

export function NavLinks() {
  const pathname = usePathname();
  return (
    <nav className={styles.nav} aria-label="Main">
      {NAV_LINKS.map(({ label, href }) => (
        <Link
          key={label}
          href={href}
          className={styles.navLink}
          aria-current={pathname === href ? "page" : undefined}
        >
          {label}
        </Link>
      ))}
      <a href={GITHUB_URL} className={`${styles.navLink} ${styles.github}`}>
        <GitHubMark />
        GitHub
      </a>
    </nav>
  );
}
