export const CONTACT_PLACEHOLDER = "[контакт приховано]";

// Order matters: links and e-mails go first so their parts are not
// re-matched as @handles or digit runs.
const LINK_PATTERN =
  /\b(?:https?:\/\/|www\.)\S+|\b(?:t\.me|telegram\.me|wa\.me|viber\.click|instagram\.com|facebook\.com|fb\.com|vk\.com|tiktok\.com)\/\S*/gi;
const EMAIL_PATTERN = /[\w.+-]+@[\w-]+\.[\w.-]+/g;
// 9+ digits with up to two separators between them: catches phone numbers in
// any common format while leaving ages, dates and Bible references alone.
const PHONE_PATTERN = /\+?\(?\d(?:[\s\-().]{0,2}\d){8,}/g;
// "11.12.2026 18:00" or "2026-12-11 14:00" are 9+ digit runs too; people
// arranging a first meeting write exactly this, so date shapes are not phones.
const DATE_SHAPE = /(?<!\d)(?:\d{1,2}[./]\d{1,2}[./]\d{2,4}|\d{4}-\d{1,2}-\d{1,2})(?!\d)/;
const HANDLE_PATTERN = /(^|[^\w.@])@[A-Za-z0-9_]{4,}/g;

export interface RedactionResult {
  text: string;
  redacted: boolean;
}

/**
 * Hides contact details (phones, e-mails, @handles, messenger/social links)
 * during the safe period, so scammers can't pull people off-platform early.
 * Not meant to be unbeatable — spelled-out numbers get through by design.
 */
export function redactContacts(text: string): RedactionResult {
  const redactedText = text
    .replace(LINK_PATTERN, CONTACT_PLACEHOLDER)
    .replace(EMAIL_PATTERN, CONTACT_PLACEHOLDER)
    .replace(PHONE_PATTERN, (match) => (DATE_SHAPE.test(match) ? match : CONTACT_PLACEHOLDER))
    .replace(HANDLE_PATTERN, `$1${CONTACT_PLACEHOLDER}`);

  return { text: redactedText, redacted: redactedText !== text };
}
