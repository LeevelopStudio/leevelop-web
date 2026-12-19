export const contactEmail = "contato@leevelop.com.br";

export const contactTopics = [
  "Quero organizar ou melhorar um processo",
  "Quero automatizar tarefas",
  "Preciso criar ou melhorar um sistema",
  "Tenho uma ideia e quero entender como viabilizá-la",
  "Preciso melhorar uma experiência digital",
  "Ainda não sei exatamente do que preciso",
] as const;

export type ContactTopic = (typeof contactTopics)[number];

export type ContactMessage = {
  name: string;
  email: string;
  topic: ContactTopic;
  details: string;
};

/** Prepare a message for review in the visitor's email client; does not send it. */
export function createContactMailto(message: ContactMessage): string {
  const subject = "Novo contato — Leevelop";
  const body = [
    "Olá, Leevelop!",
    "",
    `Nome: ${message.name.trim()}`,
    `E-mail: ${message.email.trim()}`,
    `Como podemos ajudar: ${message.topic}`,
    "",
    message.details.trim(),
  ].join("\r\n");

  return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function isContactTopic(value: string): value is ContactTopic {
  return contactTopics.some((topic) => topic === value);
}
