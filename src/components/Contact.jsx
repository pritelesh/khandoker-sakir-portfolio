import { Fragment, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
  X,
} from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { LinkedinIcon } from './icons';
import { contactCopy, contactMethods, profile } from '../data/content';
import {
  buildContactMailto,
  CONTACT_EMPTY_FORM,
  CONTACT_FIELD_ORDER,
  CONTACT_LIMITS,
  validateContactForm,
} from '../utils/contact';

const METHOD_ICONS = {
  location: MapPin,
  phone: Phone,
  email: Mail,
  linkedin: LinkedinIcon,
};

async function copyToClipboard(text) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Permission denied or an insecure context — fall through to the legacy path.
  }

  try {
    const helper = document.createElement('textarea');
    helper.value = text;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.top = '0';
    helper.style.left = '-9999px';
    helper.style.opacity = '0';
    document.body.appendChild(helper);
    helper.select();
    helper.setSelectionRange(0, text.length);
    const copied = document.execCommand('copy');
    helper.remove();
    return copied;
  } catch {
    return false;
  }
}

function FormField({ id, label, error, aside, className = '', children }) {
  return (
    <div className={`min-w-0 ${className}`}>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="contact-label">
          {label}
        </label>
        {aside}
      </div>
      <div className="mt-2">{children}</div>
      {error ? (
        <p id={`${id}-error`} className="contact-field-error">
          <AlertCircle size={13} strokeWidth={2.4} className="mt-[0.12rem] flex-none" aria-hidden="true" />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
}

function ContactToast({ toast, onClose }) {
  return createPortal(
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed inset-x-0 bottom-4 z-[120] flex justify-center px-4 sm:bottom-6 sm:justify-end sm:px-6"
    >
      {toast ? (
        <div
          className={`contact-toast pointer-events-auto ${toast.type === 'error' ? 'is-error' : ''}`}
          style={{ '--toast-duration': `${toast.duration}ms` }}
        >
          <span className="contact-toast-icon" aria-hidden="true">
            {toast.type === 'error' ? (
              <AlertCircle size={18} strokeWidth={2.3} />
            ) : (
              <Check size={18} strokeWidth={2.8} />
            )}
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-display text-[0.92rem] font-bold leading-snug tracking-[-0.015em] text-[#f4f7fb]">
              {toast.title}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#a9b6c8]">{toast.message}</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Dismiss notification" className="contact-toast-close">
            <X size={14} strokeWidth={2.4} aria-hidden="true" />
          </button>
          <span className="contact-toast-progress" aria-hidden="true" />
        </div>
      ) : null}
    </div>,
    document.body,
  );
}

export default function Contact() {
  const [copiedId, setCopiedId] = useState(null);
  const [liveMessage, setLiveMessage] = useState('');
  const [values, setValues] = useState(CONTACT_EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState(null);

  const formRef = useRef(null);
  const copyTimerRef = useRef(null);
  const toastTimerRef = useRef(null);

  useEffect(
    () => () => {
      window.clearTimeout(copyTimerRef.current);
      window.clearTimeout(toastTimerRef.current);
    },
    [],
  );

  const showToast = (next) => {
    window.clearTimeout(toastTimerRef.current);
    const duration = next.type === 'error' ? 6000 : 7000;
    setToast({ ...next, duration });
    toastTimerRef.current = window.setTimeout(() => setToast(null), duration);
  };

  const dismissToast = () => {
    window.clearTimeout(toastTimerRef.current);
    setToast(null);
  };

  const handleCopy = async (method) => {
    const copied = await copyToClipboard(method.copyValue);

    if (!copied) {
      setLiveMessage(`Couldn't copy the ${method.copyNoun.toLowerCase()} automatically.`);
      showToast({
        type: 'error',
        title: "Couldn't copy automatically",
        message: `${method.value} — select it and copy manually instead.`,
      });
      return;
    }

    setCopiedId(method.id);
    setLiveMessage(`${method.copyNoun} copied to clipboard.`);
    window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopiedId(null), 2200);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);

    if (errors[name]) {
      const nextErrors = validateContactForm(nextValues);
      setErrors((previous) => {
        const updated = { ...previous };
        if (nextErrors[name]) updated[name] = nextErrors[name];
        else delete updated[name];
        return updated;
      });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = validateContactForm(values);
    setErrors(nextErrors);

    const firstInvalid = CONTACT_FIELD_ORDER.find((field) => nextErrors[field]);
    if (firstInvalid) {
      formRef.current?.elements.namedItem(firstInvalid)?.focus();
      return;
    }

    // Static site: hand the composed message to the visitor's email client.
    window.location.href = buildContactMailto(values, profile.email);

    showToast({
      type: 'success',
      title: 'Email draft ready',
      message: `Your message to ${profile.email} is pre-filled in your email app — just press Send.`,
    });
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="section-pad relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute bottom-0 left-1/2 h-[70%] w-[85%] -translate-x-1/2 rounded-full bg-[#ff8a1f] opacity-[0.07] blur-[130px]" />
      </div>

      <div className="container-x relative z-10">
        <Reveal>
          <div className="contact-panel rounded-[1.75rem] p-4 sm:rounded-[2.5rem] sm:p-10 xl:p-14">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-12">
              {/* Invitation + direct contact */}
              <div className="min-w-0 lg:col-span-6">
                <Reveal>
                  <SectionHeading
                    id="contact-title"
                    index="05"
                    kicker="Contact"
                    title={
                      <>
                        Let&apos;s <span className="text-gradient">Connect</span>
                      </>
                    }
                    description={contactCopy.description}
                  />
                </Reveal>

                <Reveal delay={110} className="mt-9">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[var(--muted)]">
                      Direct contact
                    </h3>
                    <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/[0.08] px-3 py-1.5 text-[10.5px] font-semibold text-emerald-300">
                      <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                        <span className="status-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      </span>
                      Open to Opportunities
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2.5">
                    {contactMethods.map((method) => {
                      const Icon = METHOD_ICONS[method.id];
                      const copied = copiedId === method.id;

                      return (
                        <li
                          key={method.id}
                          className={`contact-method flex items-center gap-2.5 rounded-2xl border border-white/[0.07] bg-white/[0.035] p-3 sm:gap-3.5 sm:p-3.5 ${
                            copied ? 'is-copied' : ''
                          }`}
                        >
                          <span className="icon-tile icon-tile-sm">
                            <Icon size={17} strokeWidth={2.1} aria-hidden="true" />
                          </span>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <p className="min-w-0 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--muted)]">
                                {method.label}
                              </p>
                              <button
                                type="button"
                                onClick={() => handleCopy(method)}
                                aria-label={copied ? `${method.copyNoun} copied to clipboard` : method.copyAriaLabel}
                                className="contact-copy-btn"
                              >
                                {copied ? (
                                  <Check size={15} strokeWidth={2.7} aria-hidden="true" />
                                ) : (
                                  <Copy size={15} strokeWidth={2.1} aria-hidden="true" />
                                )}
                              </button>
                            </div>

                            <div className="mt-1 flex items-start gap-1.5">
                              {method.href ? (
                                <a
                                  href={method.href}
                                  {...(method.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                  className="contact-method-value"
                                >
                                  {method.valueParts
                                    ? method.valueParts.map((part, index) => (
                                        <Fragment key={part}>
                                          {index > 0 ? <wbr /> : null}
                                          {part}
                                        </Fragment>
                                      ))
                                    : method.value}
                                </a>
                              ) : (
                                <p className="contact-method-value">{method.value}</p>
                              )}
                              {method.external ? (
                                <ArrowUpRight
                                  size={13}
                                  strokeWidth={2.2}
                                  className="mt-[0.3rem] hidden flex-none text-[var(--muted)] sm:block"
                                  aria-hidden="true"
                                />
                              ) : null}
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>

                  <span className="sr-only" role="status" aria-live="polite" aria-atomic="true">
                    {liveMessage}
                  </span>
                </Reveal>
              </div>

              {/* Contact form */}
              <div className="min-w-0 lg:col-span-6">
                <Reveal delay={140} className="h-full">
                  <form
                    ref={formRef}
                    id="contact-form"
                    noValidate
                    onSubmit={handleSubmit}
                    aria-labelledby="contact-form-title"
                    className="contact-form-card flex h-full flex-col p-4 sm:p-8"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <p className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
                          {contactCopy.form.eyebrow}
                        </p>
                        <h3
                          id="contact-form-title"
                          className="mt-2 font-display text-[1.4rem] font-bold leading-[1.2] tracking-[-0.03em] text-[var(--text)] sm:text-[1.55rem]"
                        >
                          {contactCopy.form.heading}
                        </h3>
                      </div>
                      <span className="icon-tile icon-tile-sm flex-none" aria-hidden="true">
                        <Send size={16} strokeWidth={2.1} />
                      </span>
                    </div>
                    <p className="mt-2.5 max-w-md text-[0.88rem] leading-[1.65] text-[var(--muted)]">
                      {contactCopy.form.helper}
                    </p>

                    <div className="mt-6 grid gap-x-4 gap-y-4 sm:grid-cols-2">
                      <FormField id="contact-name" label="Name" error={errors.name}>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          placeholder="Your full name"
                          required
                          maxLength={CONTACT_LIMITS.name}
                          value={values.name}
                          onChange={handleChange}
                          aria-invalid={errors.name ? 'true' : undefined}
                          aria-describedby={errors.name ? 'contact-name-error' : undefined}
                          className="contact-field"
                        />
                      </FormField>

                      <FormField id="contact-email" label="Email" error={errors.email}>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          inputMode="email"
                          autoComplete="email"
                          autoCapitalize="none"
                          spellCheck={false}
                          placeholder="you@example.com"
                          required
                          maxLength={CONTACT_LIMITS.email}
                          value={values.email}
                          onChange={handleChange}
                          aria-invalid={errors.email ? 'true' : undefined}
                          aria-describedby={errors.email ? 'contact-email-error' : undefined}
                          className="contact-field"
                        />
                      </FormField>

                      <FormField
                        id="contact-subject"
                        label="Subject"
                        error={errors.subject}
                        className="sm:col-span-2"
                      >
                        <input
                          id="contact-subject"
                          name="subject"
                          type="text"
                          autoComplete="off"
                          placeholder="Role, project, or opportunity"
                          required
                          maxLength={CONTACT_LIMITS.subject}
                          value={values.subject}
                          onChange={handleChange}
                          aria-invalid={errors.subject ? 'true' : undefined}
                          aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                          className="contact-field"
                        />
                      </FormField>

                      <FormField
                        id="contact-message"
                        label="Message"
                        error={errors.message}
                        className="sm:col-span-2"
                        aside={
                          <span
                            className="text-[11px] font-medium tabular-nums text-[var(--muted)]"
                            aria-hidden="true"
                          >
                            {values.message.length} / {CONTACT_LIMITS.message}
                          </span>
                        }
                      >
                        <textarea
                          id="contact-message"
                          name="message"
                          rows={5}
                          placeholder="Share a little context — the role, team, and timeline…"
                          required
                          maxLength={CONTACT_LIMITS.message}
                          value={values.message}
                          onChange={handleChange}
                          aria-invalid={errors.message ? 'true' : undefined}
                          aria-describedby={errors.message ? 'contact-message-error' : undefined}
                          className="contact-field contact-field-area"
                        />
                      </FormField>
                    </div>

                    <div className="mt-6 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4">
                      <button type="submit" className="btn btn-primary group w-full flex-none sm:w-auto">
                        <Send
                          size={16}
                          strokeWidth={2.3}
                          className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                        {contactCopy.form.submitLabel}
                      </button>
                      <p className="text-xs leading-relaxed text-[var(--muted)]">{contactCopy.form.privacyNote}</p>
                    </div>
                  </form>
                </Reveal>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <ContactToast toast={toast} onClose={dismissToast} />
    </section>
  );
}
