import assert from "node:assert/strict";
import { test } from "node:test";
import {
  contactEmail,
  contactTopics,
  createContactMailto,
  isContactTopic,
} from "../components/contact/contact-message.ts";

test("the contact form preserves the six original topic options", () => {
  assert.equal(contactTopics.length, 6);
  for (const topic of contactTopics) assert.equal(isContactTopic(topic), true);
  assert.equal(isContactTopic(""), false);
  assert.equal(isContactTopic("not an approved topic"), false);
});

test("the email draft trims text and safely encodes reserved characters", () => {
  const subjectUrl = new URL(createContactMailto({
    name: "  Ana & João  ",
    email: " ana+teste@example.com ",
    topic: contactTopics[0],
    details: "  Preciso de ajuda? Planejar #1 & #2.  ",
  }));

  assert.equal(subjectUrl.protocol, "mailto:");
  assert.equal(subjectUrl.pathname, contactEmail);
  assert.equal(subjectUrl.searchParams.get("subject"), "Novo contato — Leevelop");
  assert.equal(subjectUrl.searchParams.get("body"), [
    "Olá, Leevelop!",
    "",
    "Nome: Ana & João",
    "E-mail: ana+teste@example.com",
    `Como podemos ajudar: ${contactTopics[0]}`,
    "",
    "Preciso de ajuda? Planejar #1 & #2.",
  ].join("\r\n"));
  assert.deepEqual([...subjectUrl.searchParams.keys()], ["subject", "body"]);
});
