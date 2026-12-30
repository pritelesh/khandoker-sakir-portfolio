import { Activity, ArrowRight, Database, Landmark, ShieldCheck } from 'lucide-react';

const bars = [38, 52, 46, 64, 58, 76, 92, 100];

export default function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[540px] lg:max-w-none">
      {/* KPI bento */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-5 sm:gap-6">
        {/* 12+ Years */}
        <article className="kpi-card neu-raised flex flex-col justify-between rounded-[24px] p-6 sm:col-span-2 sm:row-span-2 lg:p-5 xl:p-6">
          <div>
            <div className="flex items-start justify-between gap-3">
              <span className="icon-tile">
                <Activity size={20} strokeWidth={2.1} aria-hidden="true" />
              </span>
              <span className="neu-pressed-sm rounded-full px-3 py-1.5 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                ITSM
              </span>
            </div>

            <p className="mt-7 text-[10.5px] font-semibold uppercase leading-relaxed tracking-[0.18em] text-[var(--muted)]">
              IT Operations &amp; ITSM
            </p>
            <div className="mt-2 flex items-end gap-1">
              <span className="kpi-value text-[4rem] text-[var(--text)] xl:text-[4.25rem]">12</span>
              <span className="text-gradient pb-1 font-display text-[2.6rem] font-extrabold leading-none xl:text-[2.9rem]">
                +
              </span>
            </div>
            <p className="mt-1.5 font-display text-lg font-bold tracking-[-0.02em] text-[var(--text-soft)]">Years</p>
          </div>

          <div className="neu-pressed mt-7 rounded-2xl p-3.5">
            <div className="flex h-14 items-end gap-1" aria-hidden="true">
              {bars.map((height, index) => (
                <span
                  key={height}
                  className={`kpi-bar flex-1 rounded-t-[3px] ${index >= 5 ? 'kpi-bar-on' : 'kpi-bar-off'}`}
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
        <article className="kpi-card neu-raised flex flex-col justify-between rounded-[24px] p-6 sm:col-span-3">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
              Fintech tenure
            </p>
            <span className="icon-tile icon-tile-sm">
              <Landmark size={17} strokeWidth={2.1} aria-hidden="true" />
            </span>
          </div>
          <div className="mt-4">
            <div className="flex items-end gap-1">
              <span className="kpi-value text-[2.6rem] text-[var(--text)]">9</span>
              <span className="text-gradient pb-0.5 font-display text-[1.9rem] font-extrabold leading-none">+</span>
              <span className="pb-1 pl-1 font-display text-sm font-bold text-[var(--text-soft)]">Years</span>
            </div>
            <p className="mt-2.5 font-display text-[0.98rem] font-bold leading-tight tracking-[-0.015em] text-[var(--text)]">
              Fintech at bKash
            </p>
            <p className="mt-1 text-[11.5px] text-[var(--muted)]">Bangladesh&apos;s leading fintech</p>
          </div>
        </article>

        {/* Oracle ERP */}
        <article className="kpi-card neu-raised flex flex-col justify-between rounded-[24px] p-6 sm:col-span-3">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
              Enterprise systems
            </p>
            <span className="icon-tile icon-tile-sm">
              <Database size={17} strokeWidth={2.1} aria-hidden="true" />
            </span>
          </div>
          <div className="mt-4">
            <p className="font-display text-[1.6rem] font-extrabold leading-none tracking-[-0.045em] text-[var(--text)]">
              Oracle <span className="text-gradient">ERP</span>
            </p>
            <p className="mt-2.5 font-display text-[0.95rem] font-bold leading-tight tracking-[-0.015em] text-[var(--text-soft)]">
              Migration &amp; Controls
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
              <span className="neu-raised-sm rounded-[10px] px-2.5 py-1.5">Migrate</span>
              <ArrowRight size={11} className="flex-none text-[var(--accent)]" aria-hidden="true" />
              <span className="neu-raised-sm rounded-[10px] px-2.5 py-1.5 text-[var(--accent-ink)]">Control</span>
              <ArrowRight size={11} className="flex-none text-[var(--accent)]" aria-hidden="true" />
              <span className="neu-raised-sm rounded-[10px] px-2.5 py-1.5">Assure</span>
            </div>
          </div>
        </article>
      </div>

      <p className="relative z-10 mt-5 flex items-center justify-center gap-2 text-center text-[11.5px] font-medium tracking-[0.01em] text-[var(--muted)] sm:justify-start">
        <ShieldCheck
          size={14}
          strokeWidth={2.2}
          className="flex-none text-[var(--accent-ink)]"
          aria-hidden="true"
        />
        Built on service reliability, control, and accountability.
      </p>
    </div>
  );
}
