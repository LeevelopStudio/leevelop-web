"use client";

import { useState, type FormEvent } from "react";
import { contactEmail, contactTopics, createContactMailto, isContactTopic } from "./contact-message";
import styles from "./ContactSection.module.css";

export function ContactForm() {
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const topic = String(data.get("topic") ?? "");
    const details = String(data.get("details") ?? "").trim();

    if (!name || !email || !isContactTopic(topic)) {
      setError("Preencha seu nome, e-mail e como podemos ajudar.");
      return;
    }

    window.location.href = createContactMailto({ name, email, topic, details });
  }

  return (
    <form
      className={styles.form}
      action={`mailto:${contactEmail}`}
      method="post"
      encType="text/plain"
      onSubmit={handleSubmit}
      aria-label="Conte sobre seu desafio"
    >
      <label className={styles.field}>
        <span>Como podemos chamar você?</span>
        <input name="name" placeholder="Seu nome" autoComplete="name" maxLength={100} required />
      </label>
      <label className={styles.field}>
        <span>Qual é o seu e-mail?</span>
        <input
          name="email"
          type="email"
          placeholder="seumail@empresa.com"
          autoComplete="email"
          maxLength={254}
          required
        />
      </label>
      <label className={styles.field}>
        <span>Como podemos ajudar?</span>
        <select name="topic" defaultValue="" required>
          <option value="" disabled>Selecione uma opção</option>
          {contactTopics.map((topic) => (
            <option key={topic} value={topic}>{topic}</option>
          ))}
        </select>
      </label>
      <label className={`${styles.field} ${styles.longField}`}>
        <span>Conte um pouco mais</span>
        <textarea
          name="details"
          rows={3}
          maxLength={1000}
          placeholder="Pode ser uma ideia, um problema ou algo que hoje dá mais trabalho do que deveria."
        />
      </label>
      {error && <p role="alert" className={styles.error}>{error}</p>}
      <div className={styles.submitGroup}>
        <button type="submit" aria-describedby="contact-delivery-note" className={styles.submit}>
          Enviar mensagem <span aria-hidden="true">→</span>
        </button>
        <p id="contact-delivery-note" className={styles.deliveryNote}>
          Seu aplicativo de e-mail será aberto para revisar e enviar a mensagem.
        </p>
      </div>
      <noscript>
        <p>Para entrar em contato, envie um e-mail para <a href="mailto:contato@leevelop.com.br">contato@leevelop.com.br</a>.</p>
      </noscript>
    </form>
  );
}
