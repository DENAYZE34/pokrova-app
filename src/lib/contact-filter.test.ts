import { test } from "node:test";
import assert from "node:assert/strict";
import { redactContacts, CONTACT_PLACEHOLDER } from "./contact-filter";

test("hides phone numbers in common formats", () => {
  for (const phone of ["+380 67 123 45 67", "0671234567", "(067) 123-45-67", "+1-202-555-0143"]) {
    const result = redactContacts(`мій номер ${phone} пиши`);
    assert.equal(result.redacted, true, phone);
    assert.equal(result.text, `мій номер ${CONTACT_PLACEHOLDER} пиши`, phone);
  }
});

test("hides email addresses", () => {
  const result = redactContacts("пиши на anna.k@gmail.com");
  assert.equal(result.redacted, true);
  assert.equal(result.text, `пиши на ${CONTACT_PLACEHOLDER}`);
});

test("hides @handles", () => {
  const result = redactContacts("мій телеграм @anna_kyiv");
  assert.equal(result.redacted, true);
  assert.equal(result.text, `мій телеграм ${CONTACT_PLACEHOLDER}`);
});

test("hides messenger and social links", () => {
  for (const link of ["t.me/anna_kyiv", "https://wa.me/380671234567", "instagram.com/anna", "www.example.com"]) {
    const result = redactContacts(`ось ${link}`);
    assert.equal(result.redacted, true, link);
    assert.equal(result.text, `ось ${CONTACT_PLACEHOLDER}`, link);
  }
});

test("leaves ordinary text, ages, dates and short numbers alone", () => {
  for (const text of [
    "Мені 27 років, ходжу до церкви щонеділі",
    "Зустрінемось 11.12.2026 о 18:30?",
    "Зустрінемось 11.12.2026 18:00",
    "Може 2026-12-11 14:00 біля собору?",
    "12/11/2026 19 годин",
    "Псалом 23 і Івана 3:16",
    "Telegram — зручний месенджер",
  ]) {
    const result = redactContacts(text);
    assert.equal(result.redacted, false, text);
    assert.equal(result.text, text);
  }
});

test("hides several contacts in one message", () => {
  const result = redactContacts("тел 0671234567 або @anna_kyiv");
  assert.equal(result.text, `тел ${CONTACT_PLACEHOLDER} або ${CONTACT_PLACEHOLDER}`);
});
