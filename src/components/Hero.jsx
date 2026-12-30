import { ArrowDown, Mail, ShieldCheck, Sparkles } from 'lucide-react';
import HeroVisual from './HeroVisual';
import { profile } from '../data/content';

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-32"
    >
      <div className="container-x relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8 xl:gap-10">
          {/* Copy */}
          <div className="min-w-0 lg:col-span-6 xl:col-span-7">
            <div
              className="hero-rise neu-raised-sm inline-flex max-w-full flex-wrap items-center gap-x-2.5 gap-y-1 rounded-full px-4 py-2.5 text-[11px] font-medium leading-none tracking-[0.01em] text-[var(--text-soft)] sm:text-xs"
              style={{ '--reveal-delay': '60ms' }}
            >
              <span className="relative flex h-2 w-2 flex-none" aria-hidden="true">
                <span className="status-ping status-dot absolute inline-flex h-full w-full rounded-full" />
                <span className="status-dot relative inline-flex h-2 w-2 rounded-full" />
              </span>
              <span className="whitespace-nowrap font-semibold text-[var(--text)]">Open to Opportunities</span>
              <span className="flex items-center gap-2.5 whitespace-nowrap">
                <span aria-hidden="true" className="h-1 w-1 flex-none rounded-full bg-[var(--accent)]" />
                <span>Malaysia &amp; International</span>
              </span>
            </div>

            <h1
              id="hero-title"
              aria-label={profile.name}
              className="hero-rise mt-6 font-display text-[clamp(2.45rem,11.4vw,3.4rem)] font-extrabold leading-[0.95] tracking-[-0.052em] text-[var(--text)] sm:text-[clamp(3.9rem,8vw,4.9rem)] lg:text-[clamp(3.45rem,5.25vw,4.75rem)] xl:text-[5rem]"
              style={{ '--reveal-delay': '130ms' }}
            >
              <span className="block">Khandoker</span>
              <span className="text-gradient block pb-1.5 pr-2">Sakir Hussain</span>
            </h1>

            <p
              className="hero-rise mt-6 flex flex-wrap items-center gap-x-2 gap-y-1.5 font-display text-[0.9rem] font-semibold leading-snug tracking-[-0.01em] text-[var(--text-soft)] sm:text-[1.05rem] lg:text-[0.98rem] xl:text-[1.1rem]"
              style={{ '--reveal-delay': '220ms' }}
            >
              {profile.roles.map((role, index) => (
                <span key={role} className="inline-flex items-center gap-2 whitespace-nowrap">
                  <span>{role}</span>
                  {index < profile.roles.length - 1 ? (
                    <span className="font-normal text-[var(--accent)]" aria-hidden="true">
                      |
                    </span>
                  ) : null}
                </span>
              ))}
            </p>

            <p
              className="hero-rise mt-5 max-w-[37rem] text-[0.98rem] leading-[1.78] text-[var(--muted)] sm:text-[1.06rem]"
              style={{ '--reveal-delay': '310ms' }}
            >
              <span className="font-semibold text-[var(--text-soft)]">12+ years</span> driving operational
              excellence across IT service desks, Oracle ERP controls, and partner governance—including{' '}
              <span className="font-semibold text-[var(--text-soft)]">9+ years at bKash</span>, Bangladesh&apos;s
              leading fintech.
            </p>

            <div
              className="hero-rise mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
              style={{ '--reveal-delay': '400ms' }}
            >
              <a href="#experience" className="btn btn-primary">
                View Experience
                <ArrowDown size={17} strokeWidth={2.4} className="btn-icon btn-icon-down" aria-hidden="true" />
              </a>
              <a href="#contact" className="btn btn-secondary">
                Contact Me
                <Mail size={16} strokeWidth={2.2} className="btn-icon" aria-hidden="true" />
              </a>
            </div>

            <div
              className="hero-rise mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[11.5px] font-medium text-[var(--muted)]"
              style={{ '--reveal-delay': '480ms' }}
            >
              <span className="inline-flex items-center gap-2">
                <ShieldCheck size={15} strokeWidth={2.1} className="text-[var(--accent-ink)]" aria-hidden="true" />
                Fintech-grade governance
              </span>
              <span className="inline-flex items-center gap-2">
                <Sparkles size={15} strokeWidth={2.1} className="text-[var(--accent-ink)]" aria-hidden="true" />
                Calm, structured delivery
              </span>
            </div>
          </div>

          {/* KPI cards */}
          <div className="hero-rise min-w-0 lg:col-span-6 xl:col-span-5" style={{ '--reveal-delay': '260ms' }}>
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
