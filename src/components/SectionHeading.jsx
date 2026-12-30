export default function SectionHeading({ id, index, kicker, title, description, className = '' }) {
  return (
    <div className={className}>
      <div className="flex items-center gap-3">
        <span className="font-display text-xs font-bold tracking-[0.18em] text-[var(--accent)]">{index}</span>
        <span aria-hidden="true" className="h-px w-7 bg-[var(--line-strong)]" />
        <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">{kicker}</span>
      </div>
      <h2
        id={id}
        className="mt-5 font-display text-[clamp(2.05rem,4.4vw,3.65rem)] font-bold leading-[1.04] tracking-[-0.042em] text-[var(--text)]"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-5 max-w-2xl text-[0.98rem] leading-[1.75] text-[var(--muted)] sm:text-[1.05rem]">
          {description}
        </p>
      ) : null}
    </div>
  );
}
