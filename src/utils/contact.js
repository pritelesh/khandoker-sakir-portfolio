/**
 * Pure helpers behind the contact form. Kept free of React/DOM so the
 * validation rules and the mailto: handoff can be unit-checked in isolation.
 */

export const CONTACT_FIELD_ORDER = ['name', 'email', 'subject', 'message'];
export const CONTACT_EMPTY_FORM = { name: '', email: '', subject: '', message: '' };
export const CONTACT_LIMITS = { name: 80, email: 120, subject: 120, message: 1500 };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(values) {
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (!name) errors.name = 'Please enter your name.';
  else if (name.length < 2) errors.name = 'Your name should be at least 2 characters.';

  if (!email) errors.email = 'Please enter your email address.';
  else if (!EMAIL_PATTERN.test(email)) errors.email = 'Enter a valid email address, like name@example.com.';

  if (!subject) errors.subject = 'Please add a subject.';
  else if (subject.length < 3) errors.subject = 'Your subject should be at least 3 characters.';

  if (!message) errors.message = 'Please write a message.';
  else if (message.length < 10) errors.message = 'Your message should be at least 10 characters.';

  return errors;
}

/**
 * Builds the mailto: URL used by the static form. The visitor's email app
 * opens with the subject filled in and the message signed with their details.
 */
export function buildContactMailto(values, to) {
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();
  const body = `${message}\n\n—\n${name}\n${email}`;

  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
