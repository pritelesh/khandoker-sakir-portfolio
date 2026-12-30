import { CalendarDays, GraduationCap, Languages, MapPin, Wrench } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { education, languages, tools } from '../data/content';

function SubHeading({ icon: Icon, children }) {
  return (
    <h3 className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--accent)]">
      <Icon size={16} strokeWidth={2.2} aria-hidden="true" />
      {children}
    </h3>
  );
}

export default function EducationTools() {
  return (
    <section id="education" aria-labelledby="education-title" className="section-pad section-band">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            id="education-title"
            index="04"
            kicker="Education, Tools & Languages"
            title={
              <>
                Credentials.
                <br />
                <span className="text-gradient">Toolkit &amp; languages.</span>
              </>
            }
            description="A management master's in progress in Malaysia, a B.Sc. foundation from Dhaka, and the platforms and languages I rely on to keep operations moving."
          />
        </Reveal>

        <div className="mt-12 grid gap-10 sm:mt-14 lg:grid-cols-2 lg:gap-12">
          {/* Education */}
          <div className="min-w-0">
            <Reveal>
              <SubHeading icon={GraduationCap}>Education</SubHeading>
            </Reveal>

            <div className="mt-5 space-y-5">
              {education.map((item, index) => {
                const Icon = item.icon;

                return (
                  <Reveal key={item.degree} delay={80 + index * 90} className="h-full">
                    <article className="lift-card glass-card flex h-full flex-col rounded-[1.75rem] p-6 sm:p-7">
                      <div className="flex items-start justify-between gap-4">
                        <span className="icon-tile">
                          <Icon size={20} strokeWidth={2} aria-hidden="true" />
                        </span>
                        <span
                          className={`inline-flex items-center rounded-full border px-3 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.14em] ${
                            item.current
                              ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]'
                              : 'border-[var(--line)] bg-[var(--surface-2)] text-[var(--muted)]'
                          }`}
                        >
                          {item.status}
                        </span>
                      </div>

                      <h4 className="mt-5 font-display text-[1.28rem] font-bold leading-[1.22] tracking-[-0.03em] text-[var(--text)]">
                        {item.degree}
                      </h4>
                      <p className="mt-2 flex items-center gap-1.5 text-[0.86rem] font-medium text-[var(--text-soft)]">
                        <CalendarDays
                          size={14}
                          strokeWidth={2.1}
                          className="flex-none text-[var(--accent)]"
                          aria-hidden="true"
                        />
                        {item.period}
                      </p>

                      <div className="mt-5 space-y-2 border-t border-[var(--line)] pt-5">
                        <p className="text-[0.95rem] font-semibold leading-[1.55] text-[var(--text)]">
                          {item.institution}
                        </p>
                        <p className="flex items-start gap-2 text-[0.86rem] leading-relaxed text-[var(--muted)]">
                          <MapPin
                            size={14}
                            strokeWidth={2.1}
                            className="mt-[0.2rem] flex-none text-[var(--accent)]"
                            aria-hidden="true"
                          />
                          <span>{item.location}</span>
                        </p>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Tools & Languages */}
          <div className="min-w-0 space-y-9">
            <div>
              <Reveal>
                <SubHeading icon={Wrench}>Tools</SubHeading>
              </Reveal>

              <Reveal delay={80} className="mt-5">
                <article className="lift-card glass-card rounded-[1.75rem] p-6 sm:p-7">
                  <ul className="flex flex-wrap gap-2.5">
                    {tools.map((tool) => {
                      const Icon = tool.icon;

                      return (
                        <li key={tool.name} className="tool-badge">
                          <span className="tool-badge-icon">
                            <Icon size={15} strokeWidth={2.1} aria-hidden="true" />
                          </span>
                          <span>{tool.name}</span>
                        </li>
                      );
                    })}
                  </ul>
                </article>
              </Reveal>
            </div>

            <div>
              <Reveal>
                <SubHeading icon={Languages}>Languages</SubHeading>
              </Reveal>

              <Reveal delay={120} className="mt-5">
                <article className="lift-card glass-card rounded-[1.75rem] p-6 sm:p-7">
                  <ul className="divide-y divide-[var(--line)]">
                    {languages.map((language) => (
                      <li
                        key={language.name}
                        className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5 py-4 first:pt-0 last:pb-0"
                      >
                        <span className="font-display text-[1.02rem] font-bold tracking-[-0.02em] text-[var(--text)]">
                          {language.name}
                        </span>
                        <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                          <span className="text-[0.86rem] font-medium text-[var(--muted)]">{language.level}</span>
                          {language.credential ? (
                            <span className="inline-flex items-center rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-1 text-[10.5px] font-bold tracking-[0.06em] text-[var(--accent)]">
                              {language.credential}
                            </span>
                          ) : null}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
