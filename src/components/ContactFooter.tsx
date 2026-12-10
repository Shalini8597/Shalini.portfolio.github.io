import {ArrowUpRight, Check, Copy, FileText, Github, Linkedin, Mail, MapPin, Phone} from 'lucide-react';
import {useState} from 'react';
import {PROFILE} from '../data/portfolioData';
import {ThemeToggle} from './ThemeToggle';

interface ContactFooterProps {
  theme: 'light' | 'dark';
  onChangeTheme: (theme: 'light' | 'dark') => void;
  onOpenResume: () => void;
}

export function ContactFooter({theme, onChangeTheme, onOpenResume}: ContactFooterProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const githubProfile = PROFILE.socialProfiles[0];
  const linkedinProfile = PROFILE.socialProfiles[1];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <footer id="contact" className="border-t border-slate-200 bg-slate-100/80 py-16 dark:border-slate-800/80 dark:bg-[#050A14]/90">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#0369A1] dark:text-[#38BDF8]">Connect &amp; Collaborate</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 text-balance dark:text-slate-50">
              Open to Software, AI &amp; Full Stack Engineering Roles.
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Reach out directly for graduate software engineering roles, AI/ML internships, or collaborative engineering projects.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0369A1] px-4 py-2.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#075985] dark:bg-[#38BDF8] dark:text-[#050B16] dark:hover:bg-[#7DD3FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] dark:focus-visible:ring-[#38BDF8]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send Email</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-medium text-slate-800 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#0369A1]/60 hover:text-[#0369A1] dark:border-slate-700/80 dark:bg-[#0D1729] dark:text-slate-200 dark:hover:border-[#38BDF8]/60 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] dark:focus-visible:ring-[#38BDF8]"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#0369A1] dark:text-[#38BDF8]" aria-hidden="true" />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy {PROFILE.email}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-medium text-slate-800 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#0369A1]/60 hover:text-[#0369A1] dark:border-slate-700/80 dark:bg-[#0D1729] dark:text-slate-200 dark:hover:border-[#38BDF8]/60 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] dark:focus-visible:ring-[#38BDF8]"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>View Resume PDF</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
            {/* Prominent GitHub Profile Card */}
            <a
              href={githubProfile.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-colors duration-150 hover:border-[#0369A1]/60 dark:border-slate-800 dark:bg-[#0B1424] dark:shadow-none dark:hover:border-[#38BDF8]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] dark:focus-visible:ring-[#38BDF8]"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Github className="h-5 w-5 text-[#0369A1] dark:text-[#38BDF8]" aria-hidden="true" />
                  <span className="font-display text-base font-bold text-slate-900 dark:text-slate-100">GitHub</span>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-[#0369A1] dark:group-hover:text-[#38BDF8]" aria-hidden="true" />
              </div>
              <div className="mt-4">
                <p className="font-mono text-sm font-semibold text-[#0369A1] dark:text-[#38BDF8]">
                  {githubProfile.handle}
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{githubProfile.displayUrl}</p>
              </div>
            </a>

            {/* Prominent LinkedIn Profile Card */}
            <a
              href={linkedinProfile.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-colors duration-150 hover:border-[#0369A1]/60 dark:border-slate-800 dark:bg-[#0B1424] dark:shadow-none dark:hover:border-[#38BDF8]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] dark:focus-visible:ring-[#38BDF8]"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Linkedin className="h-5 w-5 text-[#0369A1] dark:text-[#38BDF8]" aria-hidden="true" />
                  <span className="font-display text-base font-bold text-slate-900 dark:text-slate-100">LinkedIn</span>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-[#0369A1] dark:group-hover:text-[#38BDF8]" aria-hidden="true" />
              </div>
              <div className="mt-4">
                <p className="font-mono text-sm font-semibold text-[#0369A1] dark:text-[#38BDF8]">
                  {linkedinProfile.handle}
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{linkedinProfile.displayUrl}</p>
              </div>
            </a>

            {/* Direct Contact Details */}
            <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-5 py-4 text-xs text-slate-700 shadow-xs dark:border-slate-800 dark:bg-[#0B1424]/90 dark:text-slate-300 dark:shadow-none">
              <div className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-[#0369A1] dark:text-[#38BDF8]" aria-hidden="true" />
                <span className="font-mono tabular-nums">{PROFILE.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-[#0369A1] dark:text-[#38BDF8]" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-slate-800/80 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <p>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
            <span aria-hidden="true">·</span>
            <p>B.E. Computer Science &amp; Engineering · PSR College of Engineering</p>
          </div>
          <ThemeToggle theme={theme} onChangeTheme={onChangeTheme} />
        </div>
      </div>
    </footer>
  );
}
