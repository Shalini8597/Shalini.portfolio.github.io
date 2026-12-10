import {ArrowUpRight, ExternalLink, Github, Play} from 'lucide-react';
import {useState} from 'react';
import {PROJECTS, type DemoType, type ProjectCategory} from '../data/portfolioData';
import {ProjectCardVisual} from './ProjectCardVisual';

interface ProjectsSectionProps {
  onLaunchDemo: (demoId: DemoType) => void;
}

const FILTER_TABS: {id: ProjectCategory; label: string}[] = [
  {id: 'all', label: 'All Projects'},
  {id: 'flagship', label: 'Flagship Systems'},
  {id: 'vision', label: 'Computer Vision'},
  {id: 'rag', label: 'RAG & NLP'},
  {id: 'ml', label: 'Predictive ML'},
];

export function ProjectsSection({onLaunchDemo}: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(activeFilter));

  const flagshipProjects = filteredProjects.filter((p) => p.featured);
  const secondaryProjects = filteredProjects.filter((p) => !p.featured);

  return (
    <section id="projects" className="border-t border-slate-200 py-16 dark:border-slate-800/70 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium text-[#0369A1] dark:text-[#38BDF8]">Selected Engineering Work</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 text-balance dark:text-slate-50 sm:text-4xl">
              Key Projects &amp; Live Demos
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              Production-oriented AI systems spanning edge computer vision, retrieval-augmented coding assistants, medical imaging CNNs, and imbalanced fraud classification.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 shadow-xs self-start md:self-auto dark:border-slate-800 dark:bg-[#0B1424] dark:shadow-none"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] dark:focus-visible:ring-[#38BDF8] ${
                    isActive
                      ? 'bg-[#0369A1] text-white font-semibold dark:bg-[#38BDF8] dark:text-[#050B16]'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800/60'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Flagship Projects (2-Column Asymmetric Showcase Grid) */}
        {flagshipProjects.length > 0 && (
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {flagshipProjects.map((project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-colors duration-150 hover:border-slate-300 dark:border-slate-800 dark:bg-[#0B1424]/90 dark:shadow-none dark:hover:border-slate-700"
              >
                <div>
                  <div className="aspect-[16/8] w-full overflow-hidden border-b border-slate-200 bg-[#F1F5F9] dark:border-slate-800/90 dark:bg-[#091324]">
                    <ProjectCardVisual projectId={project.id} />
                  </div>

                  <div className="p-6 sm:p-7">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-mono font-semibold text-[#0369A1] dark:text-[#38BDF8] tabular-nums">
                        {project.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.categoryLabel}</span>
                      {project.metricLabel && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-slate-800 dark:text-slate-200 font-medium">{project.metricLabel}</span>
                        </>
                      )}
                    </div>

                    <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-slate-900 text-balance dark:text-slate-50">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {project.summary}
                    </p>

                    <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                      {project.highlights.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#0369A1] dark:bg-[#38BDF8]" aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="border-t border-slate-200 px-6 py-5 dark:border-slate-800/80 sm:px-7">
                  <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {project.techStack.join(' · ')}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <a
                      href={`#${project.demoSlug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onLaunchDemo(project.id);
                      }}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#0369A1] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#075985] dark:bg-[#38BDF8] dark:text-[#050B16] dark:hover:bg-[#7DD3FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] dark:focus-visible:ring-[#38BDF8]"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      <span>Live Demo</span>
                    </a>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-medium text-slate-800 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#0369A1]/60 hover:text-[#0369A1] dark:border-slate-700/80 dark:bg-[#101D34] dark:text-slate-200 dark:hover:border-[#38BDF8]/60 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] dark:focus-visible:ring-[#38BDF8]"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>GitHub Repository</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Other ML & DL Projects (3-Column Grid) */}
        {secondaryProjects.length > 0 && (
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {secondaryProjects.map((project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-colors duration-150 hover:border-slate-300 dark:border-slate-800 dark:bg-[#0B1424]/85 dark:shadow-none dark:hover:border-slate-700"
              >
                <div>
                  <div className="aspect-[16/9] w-full overflow-hidden border-b border-slate-200 bg-[#F1F5F9] dark:border-slate-800/90 dark:bg-[#091324]">
                    <ProjectCardVisual projectId={project.id} />
                  </div>

                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-mono font-semibold text-[#0369A1] dark:text-[#38BDF8] tabular-nums">
                        {project.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.categoryLabel}</span>
                    </div>

                    <h3 className="mt-2.5 font-display text-lg font-bold tracking-tight text-slate-900 dark:text-slate-50">
                      {project.title}
                    </h3>

                    {project.metricLabel && (
                      <p className="mt-1.5 font-mono text-xs font-medium text-[#0369A1] dark:text-[#38BDF8]">
                        {project.metricLabel}
                      </p>
                    )}

                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {project.summary}
                    </p>
                  </div>
                </div>

                <div className="border-t border-slate-200 px-6 py-4 dark:border-slate-800/80">
                  <p className="font-mono text-xs text-slate-500 dark:text-slate-400 truncate" title={project.techStack.join(' · ')}>
                    {project.techStack.join(' · ')}
                  </p>

                  <div className="mt-3.5 flex items-center justify-between gap-2">
                    <a
                      href={`#${project.demoSlug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onLaunchDemo(project.id);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#0369A1] px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#075985] dark:bg-[#38BDF8] dark:text-[#050B16] dark:hover:bg-[#7DD3FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] dark:focus-visible:ring-[#38BDF8]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Live Demo</span>
                    </a>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-800 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#0369A1]/60 hover:text-[#0369A1] dark:border-slate-700/80 dark:bg-[#101D34] dark:text-slate-200 dark:hover:border-[#38BDF8]/60 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] dark:focus-visible:ring-[#38BDF8]"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
