import {Award, Briefcase, FileText, GraduationCap} from 'lucide-react';
import {CERTIFICATIONS, EDUCATION, EXPERIENCE} from '../data/portfolioData';

interface ExperienceEducationSectionProps {
  onOpenResume: () => void;
}

export function ExperienceEducationSection({onOpenResume}: ExperienceEducationSectionProps) {
  return (
    <section id="experience" className="border-t border-slate-200 py-16 dark:border-slate-800/70 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Internship & Education Column */}
          <div className="space-y-8 lg:col-span-7">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-[#0369A1] dark:text-[#38BDF8]">Background &amp; Training</p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 text-balance dark:text-slate-50 sm:text-4xl">
                  Experience &amp; Education
                </h2>
              </div>
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#0369A1]/60 hover:text-[#0369A1] dark:border-slate-700/80 dark:bg-[#0B1424]/90 dark:text-slate-100 dark:hover:border-[#38BDF8]/60 dark:hover:text-[#38BDF8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] dark:focus-visible:ring-[#38BDF8]"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>View Resume PDF</span>
              </button>
            </div>

            {/* Internship Block */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0B1424]/90 dark:shadow-none sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4 dark:border-slate-800">
                <div className="flex items-center gap-2.5">
                  <Briefcase className="h-4 w-4 text-[#0369A1] dark:text-[#38BDF8]" aria-hidden="true" />
                  <span className="text-xs font-medium text-[#0369A1] dark:text-[#38BDF8]">Internship Experience</span>
                </div>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">{EXPERIENCE.period}</span>
              </div>

              <h3 className="mt-4 font-display text-xl font-bold text-slate-900 dark:text-slate-50">
                {EXPERIENCE.role}
              </h3>
              <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                {EXPERIENCE.company} · {EXPERIENCE.location}
              </p>

              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {EXPERIENCE.responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#0369A1] dark:bg-[#38BDF8]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Education Block */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0B1424]/90 dark:shadow-none sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4 dark:border-slate-800">
                <div className="flex items-center gap-2.5">
                  <GraduationCap className="h-4 w-4 text-[#0369A1] dark:text-[#38BDF8]" aria-hidden="true" />
                  <span className="text-xs font-medium text-[#0369A1] dark:text-[#38BDF8]">Academic Degree</span>
                </div>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {EDUCATION.period}
                </span>
              </div>

              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-slate-50">
                    {EDUCATION.degree}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{EDUCATION.institution}</p>
                </div>
                <div className="sm:text-right">
                  <p className="text-xs text-slate-500 dark:text-slate-400">Cumulative GPA</p>
                  <p className="font-display text-lg font-bold text-[#0369A1] dark:text-[#38BDF8] tabular-nums">
                    {EDUCATION.cgpa}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Certifications Column */}
          <div id="credentials" className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0B1424]/90 dark:shadow-none sm:p-7">
              <div>
                <div className="flex items-center gap-2.5 border-b border-slate-200 pb-4 dark:border-slate-800">
                  <Award className="h-4 w-4 text-[#0369A1] dark:text-[#38BDF8]" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
                    Certifications &amp; Workshops
                  </h3>
                </div>

                <ul className="mt-4 divide-y divide-slate-200 dark:divide-slate-800/80">
                  {CERTIFICATIONS.map((cert) => (
                    <li key={`${cert.title}-${cert.date}`} className="py-4 first:pt-2 last:pb-2">
                      <div className="flex items-baseline justify-between gap-4">
                        <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {cert.title}
                        </h4>
                        <span className="font-mono text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0 tabular-nums">
                          {cert.date}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{cert.issuer}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-slate-200 pt-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                Continuous learning across Generative AI, Core Java, C, and Industry Computing Standards.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
