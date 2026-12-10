import {Download, ExternalLink, FileText, Printer, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILLS,
} from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({isOpen, onClose}: ResumeModalProps) {
  const [viewMode, setViewMode] = useState<'pdf' | 'formatted'>('pdf');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Resume PDF Preview"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 sm:p-4 backdrop-blur-sm dark:bg-[#03060E]/88 dark:backdrop-blur-none"
      onClick={onClose}
    >
      <div
        className="flex h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-[#081020]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-3.5 dark:border-slate-800 dark:bg-[#0A1324]">
          <div className="min-w-0">
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100 truncate">
              {PROFILE.name} — Resume PDF
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {PROFILE.role} · {PROFILE.location}
            </p>
          </div>

          {/* Mode Toggle + Download / Open Actions */}
          <div className="flex flex-wrap items-center gap-2">
            <div
              role="tablist"
              aria-label="Resume view format"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 p-1 dark:border-slate-700 dark:bg-[#070D19]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'pdf'}
                onClick={() => setViewMode('pdf')}
                className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                  viewMode === 'pdf'
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-[#13223B] dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                Original PDF
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'formatted'}
                onClick={() => setViewMode('formatted')}
                className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                  viewMode === 'formatted'
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-[#13223B] dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                Formatted View
              </button>
            </div>

            {viewMode === 'formatted' && (
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 whitespace-nowrap shrink-0 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#0D182C] dark:text-slate-200 dark:hover:bg-[#13223B]"
              >
                <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Print</span>
              </button>
            )}

            <a
              href={PROFILE.resumePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 whitespace-nowrap shrink-0 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#0D182C] dark:text-slate-200 dark:hover:bg-[#13223B]"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Open Tab</span>
            </a>

            <a
              href={PROFILE.resumePdfUrl}
              download="Shri_Muthu_Shalini_S_Resume.pdf"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0369A1] px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#075985] dark:bg-[#38BDF8] dark:text-[#050B16] dark:hover:bg-[#7DD3FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] dark:focus-visible:ring-[#38BDF8]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] dark:focus-visible:ring-[#38BDF8]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        {viewMode === 'pdf' ? (
          <div className="relative flex-1 bg-slate-100 dark:bg-[#060B15]">
            <object
              data={`${PROFILE.resumePdfUrl}#view=FitH`}
              type="application/pdf"
              className="h-full w-full"
              aria-label="Shri Muthu Shalini S Resume PDF"
            >
              <iframe
                src={PROFILE.resumePdfUrl}
                title="Shri Muthu Shalini S Resume PDF"
                className="h-full w-full border-0"
              />
            </object>
            <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center">
              <div className="pointer-events-auto flex items-center gap-3 rounded-lg border border-slate-200 bg-white/95 px-4 py-2 text-xs text-slate-600 shadow-sm dark:border-slate-700 dark:bg-[#0B1424]/95 dark:text-slate-300">
                <FileText className="h-3.5 w-3.5 text-[#0369A1] dark:text-[#38BDF8]" aria-hidden="true" />
                <span>PDF preview not visible on your device?</span>
                <button
                  type="button"
                  onClick={() => setViewMode('formatted')}
                  className="font-semibold text-[#0369A1] underline underline-offset-2 dark:text-[#38BDF8]"
                >
                  Switch to Formatted View
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto bg-slate-100 p-4 sm:p-8 dark:bg-[#060B15]">
            <div className="mx-auto max-w-3xl rounded-xl border border-slate-200 bg-white p-6 text-slate-900 shadow-sm sm:p-10">
              <div className="border-b border-slate-200 pb-5">
                <h3 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                  {PROFILE.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#0369A1]">{PROFILE.role}</p>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
                  <span>{PROFILE.phone}</span>
                  <span>·</span>
                  <span>{PROFILE.email}</span>
                  <span>·</span>
                  <span>{PROFILE.location}</span>
                </div>
                <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-slate-700">
                  <a href={PROFILE.socialProfiles[0].url} target="_blank" rel="noopener noreferrer" className="underline">
                    {PROFILE.socialProfiles[0].displayUrl}
                  </a>
                  <span>·</span>
                  <a href={PROFILE.socialProfiles[1].url} target="_blank" rel="noopener noreferrer" className="underline">
                    {PROFILE.socialProfiles[1].displayUrl}
                  </a>
                </div>
              </div>

              <div className="mt-5 space-y-5 text-sm">
                <section>
                  <h4 className="font-display text-xs font-bold uppercase tracking-wider text-slate-500">
                    Objective
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700">{PROFILE.objective}</p>
                </section>

                <section>
                  <h4 className="font-display text-xs font-bold uppercase tracking-wider text-slate-500">
                    Education
                  </h4>
                  <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-semibold text-slate-900">{EDUCATION.degree}</p>
                    <span className="font-mono text-xs text-slate-600">{EDUCATION.period} · CGPA: {EDUCATION.cgpa}</span>
                  </div>
                  <p className="text-xs text-slate-600">{EDUCATION.institution}</p>
                </section>

                <section>
                  <h4 className="font-display text-xs font-bold uppercase tracking-wider text-slate-500">
                    Internship Experience
                  </h4>
                  <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-semibold text-slate-900">{EXPERIENCE.role} — {EXPERIENCE.company}, {EXPERIENCE.location}</p>
                    <span className="font-mono text-xs text-slate-600">{EXPERIENCE.period}</span>
                  </div>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs leading-relaxed text-slate-700">
                    {EXPERIENCE.responsibilities.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                </section>

                <section>
                  <h4 className="font-display text-xs font-bold uppercase tracking-wider text-slate-500">
                    Projects
                  </h4>
                  <div className="mt-2 space-y-3">
                    {PROJECTS.map((proj) => (
                      <div key={proj.id}>
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p className="font-semibold text-slate-900">{proj.number}. {proj.title}</p>
                          <a
                            href={proj.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono text-[11px] text-[#0369A1] underline"
                          >
                            {proj.githubLabel}
                          </a>
                        </div>
                        <p className="font-mono text-[11px] text-slate-500">{proj.techStack.join(' · ')}</p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-700">{proj.summary}</p>
                      </div>
                    ))}
                  </div>
                </section>

                <section>
                  <h4 className="font-display text-xs font-bold uppercase tracking-wider text-slate-500">
                    Technical Skills
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                    {SKILLS.map((s) => `${s.name} (${s.tools.join(', ')})`).join(' · ')}
                  </p>
                </section>

                <section>
                  <h4 className="font-display text-xs font-bold uppercase tracking-wider text-slate-500">
                    Certifications
                  </h4>
                  <ul className="mt-1.5 space-y-1 text-xs text-slate-700">
                    {CERTIFICATIONS.map((c) => (
                      <li key={`${c.title}-${c.date}`}>
                        <span className="font-medium text-slate-900">{c.title}</span> — {c.issuer} ({c.date})
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
