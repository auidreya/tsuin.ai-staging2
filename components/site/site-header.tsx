import { ButtonLink } from "@/components/ui/button";
import { Logo } from "./logo";
import { HeaderShell } from "./mobile-menu";
import { NavLinks } from "./nav-links";
import styles from "./site-header.module.css";

export function SiteHeader() {
  return (
    <HeaderShell
      brand={
        <div className={styles.brand}>
          <Logo height={26} eager />
          <span className={styles.badge}>EARLY ACCESS</span>
        </div>
      }
      nav={<NavLinks />}
      // Outline so it never competes with a page's own primary button.
      cta={
        <ButtonLink href="/#waitlist" variant="outline">
          Join waitlist
        </ButtonLink>
      }
    />
  );
}
