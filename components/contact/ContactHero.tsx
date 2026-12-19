import Image from "next/image";
import styles from "./ContactHero.module.css";

export function ContactHero() {
  return (
    <section className={styles.hero} aria-labelledby="contact-title">
      <h1
        id="contact-title"
        className={styles.title}
        aria-label="Todo começa com uma boa conversa"
      >
        <span className={styles.row}>
          <span>Todo</span>
          <Image
            className={styles.image}
            src="/images/contact/hero-business.avif"
            alt=""
            width={81}
            height={64}
            preload
          />
          <span className={styles.blue}>começa</span>
        </span>
        <span className={styles.row}>
          <span>com uma</span>
          <span className={styles.cyan}>boa</span>
        </span>
        <span className={styles.row}>
          <span className={styles.indigo}>conversa</span>
          <Image
            className={styles.image}
            src="/images/contact/hero-team.avif"
            alt=""
            width={81}
            height={64}
            preload
          />
        </span>
      </h1>
      <p className={styles.description}>
        Você não precisa ter a solução pronta. A gente encontra o caminho junto.
      </p>
    </section>
  );
}
