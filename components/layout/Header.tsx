import Image from "next/image";
import Link from "next/link";
import { SiteMenu } from "./SiteMenu";
import styles from "./Header.module.css";

export function Header() {
  return (
    <header id="top" className={styles.header}>
      <div className={styles.availability}>
        <span className={styles.statusDot} aria-hidden="true" />
        Agenda aberta a novos projetos
      </div>
      <div className={styles.inner}>
        <Link className={styles.brand} href="/" aria-label="Leevelop — início">
          <Image
            src="/images/brand/leevelop-logo.avif"
            alt=""
            width={117}
            height={48}
            preload
          />
        </Link>
        <SiteMenu />
      </div>
    </header>
  );
}
