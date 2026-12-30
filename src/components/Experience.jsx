import { useState } from 'react';
import { Briefcase, CalendarDays, ChevronDown, Download, MapPin } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { careerSnapshot, experience, profile } from '../data/content';

function ExperienceCard({ job, index }) {
  const [open, setOpen] = useState(Boolean(job.defaultOpen));
  const panelId = `experience-panel-${job.id}`;

  return (
    <Reveal delay={index * 110} className="relative pl-9 sm:pl-14">
      {/* Timeline node */}
      <span
        aria-hidden="true"
        className={`timeline-node absolute left-0 top-[26px] h-[15px] w-[15px] sm:top-[32px] sm:h-[19px] sm:w-[19px] ${
          job.featured ? 'is-featured' : ''
        }`}
      />

      <article className="timeline-card neu-raised rounded-[26px] p-6 sm:p-8">
        {/* Period, location & tenure */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--muted)]">
            <CalendarDays
              size={14}
              strokeWidth={2.1}
              className="flex-none text-[var(--accent-ink)]"
              aria-hidden="true"
            />
            {job.period}
          </span>
          <span aria-hidden="true" className="hidden h-1 w-1 flex-none rounded-full bg-[var(--shadow-dark)] sm:block" />
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--muted)]">
            <MapPin size={14} strokeWidth={2.1} className="flex-none text-[var(--accent-ink)]" aria-hidden="true" />
            {job.location}
          </span>
          <span className="neu-pressed-sm ml-auto inline-flex items-center rounded-full px-3 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[var(--accent-ink)]">
            {job.tenure}
          </span>
        </div>

        {/* Role */}
        <h3 className="mt-5 font-display text-[1.4rem] font-bold leading-[1.2] tracking-[-0.032em] text-[var(--text)] sm:text-[1.7rem]">
          {job.role}
        </h3>
        <p className="mt-2 text-[0.95rem] leading-relaxed">
          <span className="font-display font-bold tracking-[-0.01em] text-[var(--text)]">{job.company}</span>
          {job.meta ? (
            <>
              <span aria-hidden="true" className="mx-2 text-[var(--shadow-dark)]">
                /
              </span>
              <span className="text-[var(--muted)]">{job.meta}</span>
            </>
          ) : null}
        </p>
        <p className="mt-3 max-w-2xl text-[0.94rem] leading-[1.75] text-[var(--muted)]">{job.summary}</p>

        {/* Expandable key highlights */}
        <div className="mt-6">
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls={panelId}
            className={`highlight-toggle ${open ? 'is-open' : ''}`}
          >
            <span className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1">
              <span className="font-display text-[10.5px] font-bold uppercase tracking-[0.16em] text-[var(--accent-ink)] sm:text-[11px] sm:tracking-[0.18em]">
                Key highlights
              </span>
              <span className="neu-pressed-sm inline-flex h-5 min-w-5 flex-none items-center justify-center rounded-full px-1.5 text-[11px] font-semibold text-[var(--muted)]">
                {job.highlights.length}
              </span>
            </span>

            <span className="flex flex-none items-center gap-2.5">
              <span className="hidden text-xs font-semibold text-[var(--muted)] sm:inline">
                {open ? 'Hide details' : 'View details'}
              </span>
              <span className={`chevron-knob ${open ? 'is-open' : ''}`}>
                <ChevronDown size={16} strokeWidth={2.3} aria-hidden="true" />
              </span>
            </span>
          </button>

          <div id={panelId} className={`exp-panel ${open ? 'is-open' : ''}`} aria-hidden={!open} inert={!open}>
            <div>
              <ol className="groove-list mt-3">
                {job.highlights.map((highlight) => {
                  const HighlightIcon = highlight.icon;

                  return (
                    <li key={highlight.text} className="flex gap-3.5 py-4 sm:gap-4">
                      <span className="icon-tile icon-tile-sm mt-0.5">
                        <HighlightIcon size={15} strokeWidth={2.1} aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        {highlight.title ? (
                          <h4 className="font-display text-[0.96rem] font-bold leading-snug tracking-[-0.015em] text-[var(--text)]">
                            {highlight.title}
                          </h4>
                        ) : null}
                        <p
                          className={`text-[0.9rem] leading-[1.68] text-[var(--muted)] ${
                            highlight.title ? 'mt-1' : ''
                          }`}
                        >
                          {highlight.text}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="section-pad">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            id="experience-title"
            index="02"
            kicker="Professional Experience"
            title={
              <>
                Built in high-trust
                <br />
                <span className="text-gradient">fintech environments.</span>
              </>
            }
            description="From frontline technical support to senior operations—more than a decade of turning service, systems, and supplier relationships into operations people can rely on."
          />
        </Reveal>

        <div className="mt-12 grid gap-12 sm:mt-14 lg:grid-cols-12 lg:gap-10 xl:gap-12">
          {/* Timeline */}
          <div className="min-w-0 lg:col-span-8">
            <div className="relative">
              <div
                aria-hidden="true"
                className="timeline-track neu-pressed absolute bottom-3 left-0 top-3 w-[15px] rounded-full sm:w-[19px]"
              />

              <div className="space-y-6 sm:space-y-8">
                {experience.map((job, index) => (
                  <ExperienceCard key={job.id} job={job} index={index} />
                ))}
              </div>
            </div>

            <Reveal delay={120}>
              <p className="mt-7 flex items-start gap-2.5 pl-9 text-xs leading-relaxed text-[var(--muted)] sm:pl-14">
                <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-[var(--accent)]" aria-hidden="true" />
                <span>Career timeline: October 2013 – October 2025 · Fintech, ISP, and IT services.</span>
              </p>
            </Reveal>
          </div>

          {/* Snapshot */}
          <aside className="min-w-0 lg:col-span-4">
            <Reveal delay={160}>
              <div className="lg:sticky lg:top-28">
                <div className="neu-raised overflow-hidden rounded-[26px] p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="flex items-center gap-2.5 text-[10.5px] font-bold uppercase tracking-[0.2em] text-[var(--accent-ink)]">
                        <span aria-hidden="true" className="h-1.5 w-1.5 flex-none rounded-full bg-[var(--accent)]" />
                        Career snapshot
                      </p>
                      <h3 className="mt-2.5 font-display text-xl font-bold tracking-[-0.03em] text-[var(--text)]">
                        Experience that compounds
                      </h3>
                    </div>
                    <span className="icon-tile icon-tile-sm">
                      <Briefcase size={16} strokeWidth={2.1} aria-hidden="true" />
                    </span>
                  </div>

                  <dl className="groove-list mt-6">
                    {careerSnapshot.map((item) => (
                      <div key={item.label} className="pb-5 pt-5 first:pt-0 last:pb-0">
                        <dt className="font-display text-[1.55rem] font-extrabold leading-none tracking-[-0.045em] text-[var(--text)]">
                          {item.value}
                        </dt>
                        <dd className="mt-2 text-[0.84rem] leading-relaxed text-[var(--muted)]">{item.label}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="neu-pressed mt-6 rounded-2xl p-4">
                    <div className="flex items-start gap-3">
                      <MapPin
                        size={16}
                        strokeWidth={2.1}
                        className="mt-0.5 flex-none text-[var(--accent-ink)]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[var(--muted)]">
                          Open to opportunities
                        </p>
                        <p className="mt-1 font-display text-sm font-bold tracking-[-0.01em] text-[var(--text)]">
                          Malaysia &amp; International
                        </p>
                      </div>
                    </div>
                  </div>

                  <a
                    href={profile.cvUrl}
                    download={profile.cvFileName}
                    className="btn btn-primary btn-sm mt-5 w-full"
                    aria-label="Download Khandoker Sakir Hussain's CV as a PDF"
                  >
                    <Download size={15} strokeWidth={2.4} className="btn-icon" aria-hidden="true" />
                    Download CV
                  </a>
                </div>
              </div>
            </Reveal>
          </aside>
        </div>
      </div>
    </section>
  );
}
