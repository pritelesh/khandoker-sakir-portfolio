import { ArrowDown, Mail, ShieldCheck, Sparkles } from 'lucide-react';
import HeroVisual from './HeroVisual';
import { profile } from '../data/content';

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-36"
    >
      {/* Section atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute -right-24 top-[6%] h-[420px] w-[420px] rounded-full bg-[#ff8a1f] opacity-[0.08] blur-[120px] sm:h-[560px] sm:w-[560px]" />
        <div className="absolute -left-24 bottom-[-8%] h-[380px] w-[380px] rounded-full bg-[#38bdf8] opacity-[0.05] blur-[110px]" />
        <div className="absolute left-[5%] top-0 hidden h-full w-px bg-gradient-to-b from-transparent via-[var(--line)] to-transparent xl:block" />
        <div className="absolute right-[5%] top-0 hidden h-full w-px bg-gradient-to-b from-transparent via-[var(--line)] to-transparent xl:block" />
      </div>

      <div className="container-x relative z-10">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-8 xl:gap-10">
          {/* Copy */}
          <div className="min-w-0 lg:col-span-6 xl:col-span-7">
            <div
              className="hero-rise inline-flex max-w-full flex-wrap items-center gap-x-2.5 gap-y-1 rounded-full px-3.5 py-2 text-[11px] font-medium leading-none tracking-[0.01em] text-[var(--text-soft)] glass-pill sm:text-xs"
              style={{ '--reveal-delay': '60ms' }}
            >
              <span className="relative flex h-2 w-2 flex-none" aria-hidden="true">
                <span className="status-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.85)]" />
              </span>
              <span className="whitespace-nowrap">Open to Opportunities</span>
              <span className="flex items-center gap-2.5 whitespace-nowrap">
                <span className="text-[var(--accent)]" aria-hidden="true">
                  •
                </span>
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
              <a href="#experience" className="btn btn-primary group">
                View Experience
                <ArrowDown size={17} strokeWidth={2.4} className="btn-icon" aria-hidden="true" />
              </a>
              <a href="#contact" className="btn btn-secondary group">
                Contact Me
                <Mail size={16} strokeWidth={2.2} className="btn-icon" aria-hidden="true" />
              </a>
            </div>

            <div
              className="hero-rise mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[11.5px] font-medium text-[var(--muted)]"
              style={{ '--reveal-delay': '480ms' }}
            >
              <span className="inline-flex items-center gap-2">
                <ShieldCheck size={15} strokeWidth={2.1} className="text-[var(--accent)]" aria-hidden="true" />
                Fintech-grade governance
              </span>
              <span className="inline-flex items-center gap-2">
                <Sparkles size={15} strokeWidth={2.1} className="text-[var(--accent)]" aria-hidden="true" />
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
