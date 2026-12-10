import {ArrowUpRight, FileText, Github, Linkedin, Play, Terminal} from 'lucide-react';
import {PROFILE, PROJECTS, type DemoType} from '../data/portfolioData';
import {CosmicGalaxyBackground} from './CosmicGalaxyBackground';
import {ThemeToggle} from './ThemeToggle';

interface HeroSectionProps {
  theme: 'light' | 'dark';
  onChangeTheme: (theme: 'light' | 'dark') => void;
  onLaunchDemo: (demoId: DemoType) => void;
  onOpenResume: () => void;
}

export function HeroSection({theme, onChangeTheme, onLaunchDemo, onOpenResume}: HeroSectionProps) {
  const githubProfile = PROFILE.socialProfiles[0];
  const linkedinProfile = PROFILE.socialProfiles[1];

  return (
    <section id="top" className="relative overflow-hidden pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24">
      {theme === 'dark' && <CosmicGalaxyBackground />}
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Hero Utility Row: Role Kicker + One-Click Light/Dark Theme Switch */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/80 pb-5 dark:border-slate-800/70">
          <p className="text-sm font-medium tracking-wide text-[#0369A1] dark:text-[#38BDF8]">
            {PROFILE.role} · {PROFILE.location}
          </p>
          <ThemeToggle theme={theme} onChangeTheme={onChangeTheme} />
        </div>

        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Typographic Hierarchy & Prominent GitHub/LinkedIn */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <h1 className="font-display text-4xl font-bold tracking-tight text-slate-900 text-balance dark:text-slate-50 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
                Building Intelligent Vision, RAG &amp; Full Stack Systems.
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
                {PROFILE.objective}
              </p>

              {/* Primary CTA + Secondary Actions */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0369A1] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#075985] dark:bg-[#38BDF8] dark:text-[#050B16] dark:hover:bg-[#7DD3FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] dark:focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8FAFC] dark:focus-visible:ring-offset-[#070D19]"
                >
                  <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                  <span>Explore Live Project Demos</span>
                </a>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#0369A1]/60 hover:text-[#0369A1] dark:border-slate-700/80 dark:bg-[#0D1729] dark:text-slate-100 dark:hover:border-[#38BDF8]/60 dark:hover:text-[#38BDF8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] dark:focus-visible:ring-[#38BDF8]"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>View Resume PDF</span>
                </button>
                <a
                  href="#skills"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-700 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700/80 dark:bg-[#0D1729] dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-[#132038] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] dark:focus-visible:ring-[#38BDF8]"
                >
                  <span>Technical Capabilities</span>
                </a>
              </div>
            </div>

            {/* Prominent GitHub & LinkedIn Profile Showcase */}
            <div className="mt-10 border-t border-slate-200 pt-7 dark:border-slate-800/80">
              <p className="text-xs font-medium tracking-wide text-slate-500 dark:text-slate-400">
                Developer Profiles
              </p>
              <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <a
                  href={githubProfile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition-colors duration-150 hover:border-[#0369A1]/60 hover:bg-slate-50 dark:border-slate-800 dark:bg-[#0C1526]/90 dark:shadow-none dark:hover:border-[#38BDF8]/60 dark:hover:bg-[#101D34] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] dark:focus-visible:ring-[#38BDF8]"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-[#0369A1] dark:bg-[#13223B] dark:text-[#38BDF8]">
                      <Github className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                          GitHub
                        </span>
                        <span className="text-slate-400 dark:text-slate-600" aria-hidden="true">
                          ·
                        </span>
                        <span className="font-mono text-xs font-medium text-[#0369A1] dark:text-[#38BDF8] truncate">
                          {githubProfile.handle}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 truncate">
                        {githubProfile.displayUrl}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0369A1] dark:group-hover:text-[#38BDF8]"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={linkedinProfile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition-colors duration-150 hover:border-[#0369A1]/60 hover:bg-slate-50 dark:border-slate-800 dark:bg-[#0C1526]/90 dark:shadow-none dark:hover:border-[#38BDF8]/60 dark:hover:bg-[#101D34] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] dark:focus-visible:ring-[#38BDF8]"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-[#0369A1] dark:bg-[#13223B] dark:text-[#38BDF8]">
                      <Linkedin className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                          LinkedIn
                        </span>
                        <span className="text-slate-400 dark:text-slate-600" aria-hidden="true">
                          ·
                        </span>
                        <span className="font-mono text-xs font-medium text-[#0369A1] dark:text-[#38BDF8] truncate">
                          {linkedinProfile.handle}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 truncate">
                        {linkedinProfile.displayUrl}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0369A1] dark:group-hover:text-[#38BDF8]"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Live Demo Quick-Launcher Panel matching height */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0B1424]/95 dark:shadow-none sm:p-7">
              <div>
                <div className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-800/80">
                  <div className="flex items-center gap-2.5">
                    <Terminal className="h-4 w-4 text-[#0369A1] dark:text-[#38BDF8]" aria-hidden="true" />
                    <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                      Interactive Project Demos
                    </h2>
                  </div>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    5 Live Modules
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  Launch any project directly in an interactive browser sandbox to test inference pipelines, detection alerts, and classification outputs.
                </p>

                <ul className="mt-5 divide-y divide-slate-200 dark:divide-slate-800/80">
                  {PROJECTS.map((project) => (
                    <li key={project.id} className="py-3 first:pt-0 last:pb-0">
                      <div className="flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs text-[#0369A1] dark:text-[#38BDF8] tabular-nums">
                              {project.number}
                            </span>
                            <span className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                              {project.shortTitle}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 truncate">
                            {project.techStack.slice(0, 3).join(' · ')}
                          </p>
                        </div>
                        <a
                          href={`#${project.demoSlug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onLaunchDemo(project.id);
                          }}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-800 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#0369A1]/60 hover:text-[#0369A1] dark:border-slate-700/80 dark:bg-[#101D34] dark:text-slate-100 dark:hover:border-[#38BDF8]/70 dark:hover:text-[#38BDF8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] dark:focus-visible:ring-[#38BDF8]"
                        >
                          <Play className="h-3 w-3" aria-hidden="true" />
                          <span>Live Demo</span>
                        </a>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-slate-200 pt-4 text-xs text-slate-500 dark:border-slate-800/80 dark:text-slate-400 flex flex-wrap items-center justify-between gap-2">
                <span>Contact: {PROFILE.email}</span>
                <span className="font-mono text-slate-700 dark:text-slate-300 tabular-nums">{PROFILE.phone}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Highlights Strip Below Hero Split */}
        <div className="mt-12 grid grid-cols-1 gap-4 border-t border-slate-200 pt-8 dark:border-slate-800/80 sm:grid-cols-2 lg:grid-cols-4">
          {PROFILE.highlights.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800/80 dark:bg-[#0B1424]/70 dark:shadow-none"
            >
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{item.label}</p>
              <p className="mt-1.5 font-display text-lg font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                {item.value}
              </p>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
