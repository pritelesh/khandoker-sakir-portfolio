import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import Reveal from './Reveal';
import { LinkedinIcon } from './icons';
import { profile } from '../data/content';

const exploreLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

const contactLinks = [
  { id: 'email', label: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { id: 'phone', label: profile.phone, href: profile.phoneHref, icon: Phone },
  { id: 'linkedin', label: 'LinkedIn', href: profile.linkedin, icon: LinkedinIcon, external: true },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-[var(--line)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-border)] to-transparent"
      />

      <div className="container-x py-12 sm:py-14">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <a
                href="#home"
                aria-label="Khandoker Sakir Hussain — back to top"
                className="inline-flex items-baseline font-display text-[1.75rem] font-extrabold leading-none tracking-[-0.055em] text-[var(--text)]"
              >
                KSH<span className="text-[var(--accent)]">.</span>
              </a>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--muted)]">
                IT Service Management, IT Operations, and Partner &amp; Procurement Operations — built on 12+ years of
                trust and follow-through.
              </p>
              <p className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[var(--text-soft)]">
                <MapPin size={15} strokeWidth={2.1} className="flex-none text-[var(--accent)]" aria-hidden="true" />
                {profile.location}
              </p>
            </div>

            <nav aria-label="Footer — explore" className="lg:col-span-3">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--muted)]">Explore</h2>
              <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 sm:grid-cols-3 lg:grid-cols-1">
                {exploreLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="group inline-flex items-center gap-2.5 text-sm font-medium text-[var(--text-soft)] transition-colors duration-300 hover:text-[var(--text)]"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1 w-1 flex-none rounded-full bg-[var(--line-strong)] transition-colors duration-300 group-hover:bg-[var(--accent)]"
                      />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="lg:col-span-4">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--muted)]">Get in touch</h2>
              <ul className="mt-4 space-y-2.5">
                {contactLinks.map((item) => {
                  const Icon = item.icon;

                  return (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="group inline-flex max-w-full items-center gap-3 text-sm font-medium text-[var(--text-soft)] transition-colors duration-300 hover:text-[var(--text)]"
                      >
                        <span className="grid h-8 w-8 flex-none place-items-center rounded-full border border-[var(--line)] bg-[var(--accent-soft)] text-[var(--accent)] transition-colors duration-300 group-hover:border-[var(--accent-border)]">
                          <Icon size={14} strokeWidth={2.1} aria-hidden="true" />
                        </span>
                        <span className="min-w-0 break-words">{item.label}</span>
                        {item.external ? (
                          <ArrowUpRight
                            size={13}
                            strokeWidth={2.2}
                            className="flex-none text-[var(--muted)] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]"
                            aria-hidden="true"
                          />
                        ) : null}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-5 border-t border-[var(--line)] pt-6 sm:mt-12 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
            <div className="flex flex-col gap-2 text-xs leading-relaxed text-[var(--muted)] lg:flex-row lg:items-center lg:gap-5">
              <p>© 2026 Khandoker Sakir Hussain. All rights reserved.</p>
              <span aria-hidden="true" className="hidden h-3 w-px flex-none bg-[var(--line-strong)] lg:block" />
              <p className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 flex-none rounded-full bg-[var(--accent)]" aria-hidden="true" />
                {profile.availability}
              </p>
            </div>

            <a
              href="#home"
              aria-label="Back to top"
              className="group inline-flex w-fit flex-none items-center gap-2 rounded-full border border-[var(--line-strong)] py-1.5 pl-4 pr-1.5 text-xs font-semibold text-[var(--text-soft)] transition-colors duration-300 hover:border-[var(--accent-border)] hover:text-[var(--text)]"
            >
              Back to top
              <span className="grid h-7 w-7 place-items-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)] transition-transform duration-300 group-hover:-translate-y-0.5">
                <ArrowUp size={14} strokeWidth={2.4} aria-hidden="true" />
              </span>
            </a>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
