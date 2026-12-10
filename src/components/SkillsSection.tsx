import {useState} from 'react';
import {SKILLS} from '../data/portfolioData';

export function SkillsSection() {
  const [selectedSkillId, setSelectedSkillId] = useState<string>(SKILLS[0].id);

  const selectedSkill = SKILLS.find((s) => s.id === selectedSkillId) ?? SKILLS[0];

  return (
    <section id="skills" className="border-t border-slate-200 py-16 dark:border-slate-800/70 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#0369A1] dark:text-[#38BDF8]">Core Competencies</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 text-balance dark:text-slate-50 sm:text-4xl">
            Technical Skills &amp; Engineering Stack
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
            Applied expertise across Python AI pipelines, Retrieval-Augmented Generation, deep neural networks, computer vision, and cross-platform full-stack interfaces.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Interactive Skill Matrix */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {SKILLS.map((skill) => {
              const isSelected = skill.id === selectedSkillId;
              return (
                <button
                  key={skill.id}
                  type="button"
                  onClick={() => setSelectedSkillId(skill.id)}
                  className={`flex flex-col justify-between rounded-xl border p-5 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] dark:focus-visible:ring-[#38BDF8] ${
                    isSelected
                      ? 'border-[#0369A1] bg-sky-50/70 shadow-xs dark:border-[#38BDF8] dark:bg-[#0F1C33] dark:shadow-none'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-[#0B1424]/85 dark:hover:border-slate-700 dark:hover:bg-[#0D182C]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                        {skill.name}
                      </h3>
                      <span className="font-mono text-xs font-semibold text-[#0369A1] dark:text-[#38BDF8] tabular-nums">
                        {skill.proficiency}%
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {skill.focus}
                    </p>
                  </div>

                  <div className="mt-4">
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                      <div
                        className="h-full rounded-full bg-[#0369A1] dark:bg-[#38BDF8]"
                        style={{width: `${skill.proficiency}%`}}
                      />
                    </div>
                    <p className="mt-2.5 font-mono text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {skill.tools.slice(0, 3).join(' · ')}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Focused Skill Breakdown Panel */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0B1424]/95 dark:shadow-none sm:p-7">
              <div>
                <p className="text-xs font-medium text-[#0369A1] dark:text-[#38BDF8]">
                  {selectedSkill.levelLabel} · <span className="font-mono tabular-nums">{selectedSkill.proficiency}%</span>
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-slate-50">
                  {selectedSkill.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {selectedSkill.focus}
                </p>

                <div className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-800/80">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Frameworks &amp; Tooling
                  </h4>
                  <ul className="mt-3 divide-y divide-slate-200 dark:divide-slate-800/70">
                    {selectedSkill.tools.map((tool, index) => (
                      <li
                        key={tool}
                        className="flex items-center justify-between py-2.5 text-sm text-slate-800 dark:text-slate-200"
                      >
                        <span>{tool}</span>
                        <span className="font-mono text-xs text-slate-400 dark:text-slate-500 tabular-nums">
                          0{index + 1}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-800/80">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Applied In</p>
                <p className="mt-1 text-sm font-medium text-slate-900 dark:text-slate-200">
                  {selectedSkill.appliedIn}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
