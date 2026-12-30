import { Activity, ArrowRight, Database, Landmark, ShieldCheck } from 'lucide-react';

const bars = [38, 52, 46, 64, 58, 76, 92, 100];

export default function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[520px] lg:max-w-none">
      {/* Ambient ornaments */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 -inset-y-8 z-0 sm:-inset-x-10 sm:-inset-y-12"
      >
        <div className="absolute right-[3%] top-[2%] h-52 w-52 rounded-full bg-[#ff8a1f] opacity-[0.17] blur-[78px] sm:h-72 sm:w-72" />
        <div className="absolute bottom-[2%] left-[2%] h-44 w-44 rounded-full bg-[#fbbf24] opacity-[0.1] blur-[68px] sm:h-56 sm:w-56" />
        <svg
          viewBox="0 0 640 640"
          fill="none"
          className="orbit-spin absolute left-1/2 top-1/2 h-[118%] w-[118%] -translate-x-1/2 -translate-y-1/2 opacity-80"
        >
          <circle cx="320" cy="320" r="302" stroke="var(--line-strong)" strokeWidth="1" strokeDasharray="2 10" />
          <circle cx="320" cy="320" r="246" stroke="var(--line)" strokeWidth="1" />
          <circle cx="320" cy="18" r="4" fill="var(--accent)" />
          <circle cx="74" cy="478" r="2.5" fill="var(--accent)" />
        </svg>
        <span className="absolute left-0 top-1 font-mono text-lg leading-none text-[var(--accent)] opacity-70">+</span>
        <span className="absolute bottom-8 right-1 font-mono text-lg leading-none text-[var(--muted)] opacity-60">+</span>
        <span className="absolute -left-1 bottom-[34%] hidden font-mono text-sm leading-none text-[var(--muted)] opacity-50 sm:block">
          +
        </span>
      </div>

      {/* KPI bento */}
      <div className="relative z-10 grid grid-cols-1 gap-3.5 sm:grid-cols-5 sm:gap-4">
        {/* 12+ Years */}
        <article className="glass-card kpi-card flex flex-col justify-between rounded-[1.75rem] p-5 sm:col-span-2 sm:row-span-2 sm:p-6">
          <div>
            <div className="flex items-start justify-between gap-3">
              <span className="icon-tile">
                <Activity size={20} strokeWidth={2.1} />
              </span>
              <span className="rounded-full border border-[var(--line)] bg-[var(--surface-2)] px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                ITSM
              </span>
            </div>

            <p className="mt-6 text-[10.5px] font-semibold uppercase leading-relaxed tracking-[0.18em] text-[var(--muted)]">
              IT Operations &amp; ITSM
            </p>
            <div className="mt-2 flex items-end gap-1">
              <span className="kpi-value text-[4.25rem] text-[var(--text)] sm:text-[4.5rem]">12</span>
              <span className="text-gradient pb-1 font-display text-[2.9rem] font-extrabold leading-none">+</span>
            </div>
            <p className="mt-1 font-display text-lg font-bold tracking-[-0.02em] text-[var(--text-soft)]">Years</p>
          </div>

          <div className="mt-7">
            <div className="flex h-14 items-end gap-1.5" aria-hidden="true">
              {bars.map((height, index) => (
                <span
                  key={height}
                  className={`kpi-bar flex-1 rounded-t-[3px] ${
                    index >= 5
                      ? 'bg-gradient-to-t from-[#ff8a1f] to-[#ffc16b]'
                      : 'bg-[var(--line-strong)]'
                  }`}
                  style={{ height: `${height}%`, '--bar-delay': `${180 + index * 70}ms` }}
                />
              ))}
            </div>
            <p className="mt-3 text-[11.5px] leading-relaxed text-[var(--muted)]">
              Across service desks, operations, and governance
            </p>
          </div>
        </article>

        {/* 9+ Years */}
        <article className="glass-card kpi-card flex flex-col justify-between rounded-[1.75rem] p-5 sm:col-span-3">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
              Fintech tenure
            </p>
            <span className="icon-tile icon-tile-sm">
              <Landmark size={17} strokeWidth={2.1} />
            </span>
          </div>
          <div className="mt-3">
            <div className="flex items-end gap-1">
              <span className="kpi-value text-[2.6rem] text-[var(--text)]">9</span>
              <span className="text-gradient pb-0.5 font-display text-[1.9rem] font-extrabold leading-none">+</span>
              <span className="pb-1 pl-1 font-display text-sm font-bold text-[var(--text-soft)]">Years</span>
            </div>
            <p className="mt-2 font-display text-[0.98rem] font-bold leading-tight tracking-[-0.015em] text-[var(--text)]">
              Fintech at bKash
            </p>
            <p className="mt-1 text-[11.5px] text-[var(--muted)]">Bangladesh&apos;s leading fintech</p>
          </div>
        </article>

        {/* Oracle ERP */}
        <article className="glass-card kpi-card flex flex-col justify-between rounded-[1.75rem] p-5 sm:col-span-3">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
              Enterprise systems
            </p>
            <span className="icon-tile icon-tile-sm">
              <Database size={17} strokeWidth={2.1} />
            </span>
          </div>
          <div className="mt-3">
            <p className="font-display text-[1.6rem] font-extrabold leading-none tracking-[-0.045em] text-[var(--text)]">
              Oracle <span className="text-gradient">ERP</span>
            </p>
            <p className="mt-2.5 font-display text-[0.95rem] font-bold leading-tight tracking-[-0.015em] text-[var(--text-soft)]">
              Migration &amp; Controls
            </p>
            <div className="mt-3 flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
              <span className="rounded-md border border-[var(--line)] bg-[var(--surface-2)] px-2 py-1">Migrate</span>
              <ArrowRight size={11} className="flex-none text-[var(--accent)]" aria-hidden="true" />
              <span className="rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2 py-1 text-[var(--text-soft)]">
                Control
              </span>
              <ArrowRight size={11} className="flex-none text-[var(--accent)]" aria-hidden="true" />
              <span className="rounded-md border border-[var(--line)] bg-[var(--surface-2)] px-2 py-1">Assure</span>
            </div>
          </div>
        </article>
      </div>

      <p className="relative z-10 mt-4 flex items-center justify-center gap-2 text-center text-[11.5px] font-medium tracking-[0.01em] text-[var(--muted)] sm:justify-start">
        <ShieldCheck size={14} strokeWidth={2.2} className="flex-none text-[var(--accent)]" aria-hidden="true" />
        Built on service reliability, control, and accountability.
      </p>
    </div>
  );
}
