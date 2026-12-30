import { Check } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { about, coreCompetencies } from '../data/content';

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-pad">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            id="about-title"
            index="01"
            kicker="About & Core Competencies"
            title={
              <>
                Operational rigour.
                <br />
                <span className="text-gradient">Fintech-grade trust.</span>
              </>
            }
          />
        </Reveal>

        {/* About summary */}
        <Reveal className="mt-12 sm:mt-14">
          <article className="lift-card neu-raised relative overflow-hidden rounded-[28px] p-6 sm:p-8 lg:p-10">
            <div className="grid gap-7 lg:grid-cols-12 lg:gap-10">
              <div className="min-w-0 lg:col-span-5">
                <p className="flex items-center gap-2.5 text-[10.5px] font-bold uppercase tracking-[0.2em] text-[var(--accent-ink)]">
                  <span aria-hidden="true" className="h-1.5 w-1.5 flex-none rounded-full bg-[var(--accent)]" />
                  Profile
                </p>
                <h3 className="mt-4 font-display text-[1.4rem] font-semibold leading-[1.34] tracking-[-0.03em] text-[var(--text)] sm:text-[1.62rem]">
                  {about.lead}
                </h3>
              </div>

              <div className="neu-seam-l min-w-0 lg:col-span-7 lg:pl-10">
                <div className="space-y-4 text-[0.95rem] leading-[1.8] text-[var(--muted)]">
                  {about.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <div className="neu-groove mt-7" aria-hidden="true" />

                <ul className="mt-6 flex flex-wrap gap-2.5">
                  {about.focus.map((item) => (
                    <li key={item} className="tag-chip">
                      <Check
                        size={12}
                        strokeWidth={2.8}
                        className="flex-none text-[var(--accent-ink)]"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        </Reveal>

        {/* Core competencies */}
        <section id="skills" aria-labelledby="skills-title" className="mt-16 sm:mt-20">
          <Reveal>
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
              <div className="min-w-0">
                <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--accent-ink)]">
                  <span aria-hidden="true" className="h-1.5 w-1.5 flex-none rounded-full bg-[var(--accent)]" />
                  Core Competencies
                </p>
                <h3
                  id="skills-title"
                  className="mt-4 font-display text-[clamp(1.75rem,3.2vw,2.6rem)] font-bold leading-[1.08] tracking-[-0.038em] text-[var(--text)]"
                >
                  Five disciplines. <span className="text-gradient">One operating standard.</span>
                </h3>
              </div>
              <p className="max-w-md text-[0.94rem] leading-[1.75] text-[var(--muted)] lg:text-right">
                From the service desk to the ERP control room—the capabilities I bring to every role, project, and
                partnership.
              </p>
            </div>
          </Reveal>

          <div className="mt-9 grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-6">
            {coreCompetencies.map((area, index) => {
              const Icon = area.icon;
              const placement =
                index < 3 ? 'lg:col-span-2' : index === 3 ? 'lg:col-span-3' : 'sm:col-span-2 lg:col-span-3';

              return (
                <Reveal key={area.title} delay={index * 80} className={`h-full ${placement}`}>
                  <article className="competency-card neu-raised flex h-full flex-col rounded-[24px] p-6 sm:p-7">
                    <div className="flex items-start justify-between gap-4">
                      <span className="icon-tile">
                        <Icon size={20} strokeWidth={2} aria-hidden="true" />
                      </span>
                      <span className="font-display text-xs font-bold tracking-[0.18em] text-[var(--muted)]">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <h4 className="mt-6 font-display text-[1.28rem] font-bold leading-[1.22] tracking-[-0.03em] text-[var(--text)]">
                      {area.title}
                    </h4>

                    <div className="neu-groove mt-5" aria-hidden="true" />

                    <ul className="mt-5 space-y-2.5">
                      {area.skills.map((skill) => (
                        <li
                          key={skill}
                          className="flex items-start gap-2.5 text-[0.9rem] leading-[1.55] text-[var(--text-soft)]"
                        >
                          <Check
                            size={14}
                            strokeWidth={2.8}
                            className="mt-[0.28rem] flex-none text-[var(--accent-ink)]"
                            aria-hidden="true"
                          />
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>
      </div>
    </section>
  );
}
