import { Award, Sparkles } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { projectsAndRecognition, recognitionNote } from '../data/content';

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="section-pad">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            id="projects-title"
            index="03"
            kicker="Key Projects & Recognition"
            title={
              <>
                Milestones that
                <br />
                <span className="text-gradient">earned recognition.</span>
              </>
            }
            description="From enterprise migrations to partner events—projects where coordination, follow-through, and cross-functional teamwork made the difference."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:mt-14 sm:grid-cols-2 lg:grid-cols-6">
          {projectsAndRecognition.map((project, index) => {
            const Icon = project.icon;
            const placement =
              index < 2 ? 'lg:col-span-2' : index === 2 ? 'sm:col-span-2 lg:col-span-2' : 'lg:col-span-3';

            return (
              <Reveal key={project.id} delay={index * 80} className={`h-full ${placement}`}>
                <article className="award-card glass-card flex h-full flex-col rounded-[1.75rem] p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <span className="award-badge">
                      <Icon size={21} strokeWidth={2} aria-hidden="true" />
                    </span>
                    {project.year ? <span className="award-year">{project.year}</span> : null}
                  </div>

                  <h3 className="mt-6 font-display text-[1.28rem] font-bold leading-[1.22] tracking-[-0.03em] text-[var(--text)]">
                    {project.title}
                  </h3>

                  {project.text && !project.featured ? (
                    <p className="mt-3 text-[0.93rem] leading-[1.75] text-[var(--muted)]">{project.text}</p>
                  ) : null}

                  {project.items ? (
                    <ul className="mt-6 space-y-2.5 border-t border-[var(--line)] pt-5">
                      {project.items.map((item) => {
                        const ItemIcon = item.icon;

                        return (
                          <li key={item.title} className="flex items-center justify-between gap-3">
                            <span className="flex min-w-0 items-center gap-3">
                              <span className="icon-tile icon-tile-sm">
                                <ItemIcon size={15} strokeWidth={2.1} aria-hidden="true" />
                              </span>
                              <span className="font-display text-[0.95rem] font-bold leading-snug tracking-[-0.015em] text-[var(--text)]">
                                {item.title}
                              </span>
                            </span>
                            <span className="flex-none rounded-full border border-[var(--line)] bg-[var(--surface-2)] px-2.5 py-1 text-[11px] font-semibold tabular-nums text-[var(--muted)]">
                              {item.year}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  ) : null}

                  {project.featured ? (
                    <div className="mt-auto pt-6">
                      <p className="flex items-start gap-3 rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-3.5 font-display text-[0.98rem] font-bold leading-snug tracking-[-0.015em] text-[var(--text)]">
                        <Award
                          size={18}
                          strokeWidth={2.1}
                          className="mt-0.5 flex-none text-[var(--accent)]"
                          aria-hidden="true"
                        />
                        <span>{project.text}</span>
                      </p>
                    </div>
                  ) : null}
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={120}>
          <p className="mt-7 flex items-start gap-2.5 text-xs leading-relaxed text-[var(--muted)]">
            <Sparkles
              size={15}
              strokeWidth={2.1}
              className="mt-0.5 flex-none text-[var(--accent)]"
              aria-hidden="true"
            />
            {recognitionNote}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
