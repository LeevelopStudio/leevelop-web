import Image from "next/image";
import { ContactForm } from "./ContactForm";
import styles from "./ContactSection.module.css";

export function ContactSection() {
  return (
    <section id="contact-form" className={styles.section} aria-labelledby="contact-form-title">
      <div className={styles.container}>
        <div className={styles.heading}>
          <p className={styles.eyebrow}>O PRIMEIRO PASSO</p>
          <h2 id="contact-form-title">Conte um pouco sobre o seu desafio</h2>
        </div>
        <div className={styles.content}>
          <ContactForm />
          <Image
            className={styles.workspace}
            src="/images/contact/workspace.webp"
            alt=""
            width={819}
            height={1024}
            sizes="(max-width: 760px) 100vw, 456px"
          />
        </div>
      </div>
    </section>
  );
}
