/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect, useState} from 'react';
import {AmbientBackground} from './components/AmbientBackground';
import {ContactFooter} from './components/ContactFooter';
import {ExperienceEducationSection} from './components/ExperienceEducationSection';
import {HeroSection} from './components/HeroSection';
import {LiveDemoModal} from './components/LiveDemoModal';
import {Navbar} from './components/Navbar';
import {ProjectsSection} from './components/ProjectsSection';
import {ResumeModal} from './components/ResumeModal';
import {SkillsSection} from './components/SkillsSection';
import {PROJECTS, type DemoType} from './data/portfolioData';

type ThemeMode = 'light' | 'dark';

function parseDemoHash(hash: string): DemoType | null {
  const normalized = hash.replace(/^#/, '');
  const match = PROJECTS.find((p) => p.demoSlug === normalized);
  return match ? match.id : null;
}

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  try {
    return localStorage.getItem('portfolio-theme') === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [activeDemo, setActiveDemo] = useState<DemoType | null>(() =>
    typeof window !== 'undefined' ? parseDemoHash(window.location.hash) : null
  );
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme]);

  useEffect(() => {
    const handleHashChange = () => {
      setActiveDemo(parseDemoHash(window.location.hash));
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleLaunchDemo = (demoId: DemoType) => {
    const project = PROJECTS.find((p) => p.id === demoId);
    if (project) {
      window.history.replaceState(null, '', `#${project.demoSlug}`);
    }
    setActiveDemo(demoId);
  };

  const handleCloseDemo = () => {
    setActiveDemo(null);
    if (window.location.hash.startsWith('#demo/')) {
      window.history.replaceState(null, '', '#projects');
    }
  };

  return (
    <div className="relative min-h-screen text-slate-900 dark:text-slate-100">
      <AmbientBackground theme={theme} />

      <div className="relative z-10">
        <Navbar onOpenResume={() => setResumeOpen(true)} />

        <main>
          <HeroSection
            theme={theme}
            onChangeTheme={setTheme}
            onLaunchDemo={handleLaunchDemo}
            onOpenResume={() => setResumeOpen(true)}
          />
          <ProjectsSection onLaunchDemo={handleLaunchDemo} />
          <SkillsSection />
          <ExperienceEducationSection onOpenResume={() => setResumeOpen(true)} />
        </main>

        <ContactFooter
          theme={theme}
          onChangeTheme={setTheme}
          onOpenResume={() => setResumeOpen(true)}
        />
      </div>

      <LiveDemoModal
        activeDemo={activeDemo}
        onSelectDemo={handleLaunchDemo}
        onClose={handleCloseDemo}
      />
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
