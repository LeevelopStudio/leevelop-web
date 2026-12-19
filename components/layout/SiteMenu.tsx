"use client";

import Link from "next/link";
import { useRef } from "react";
import { contactHref, navigation } from "./navigation";
import styles from "./Header.module.css";

export function SiteMenu() {
  const menu = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);

  function closeMenu() {
    if (menu.current) menu.current.open = false;
  }

  return (
    <details
      ref={menu}
      className={styles.menu}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          closeMenu();
          trigger.current?.focus();
        }
      }}
    >
      <summary ref={trigger} aria-label="Menu de navegação" className={styles.menuTrigger}>
        <span aria-hidden="true" />
        <span aria-hidden="true" />
      </summary>
      <nav className={styles.menuLinks} aria-label="Navegação principal">
        {navigation.map((item) => (
          <Link key={item.href} href={item.href} onClick={closeMenu}>
            {item.label}
          </Link>
        ))}
        <Link className={styles.menuCta} href={contactHref} onClick={closeMenu}>
          Vamos conversar <span aria-hidden="true">→</span>
        </Link>
      </nav>
    </details>
  );
}
