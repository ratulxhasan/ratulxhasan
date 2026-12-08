import { useCallback, useEffect, useRef, useState } from 'react';
import { Header } from './components/Header.tsx';
import { HeroSection } from './components/HeroSection.tsx';
import { ProjectsSection } from './components/ProjectsSection.tsx';
import { StackAndReadmeSection } from './components/StackAndReadmeSection.tsx';
import { ContactSection } from './components/ContactSection.tsx';
import { Footer } from './components/Footer.tsx';
import { ProjectModal } from './components/ProjectModal.tsx';
import type { PortfolioData, ProjectItem, ThemeMode } from './types/portfolio.ts';

function getInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem('ratul-theme');
    return saved === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [portfolio, setPortfolio] = useState<PortfolioData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('ratul-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const loadPortfolio = useCallback(async (forceRefresh = false) => {
    if (forceRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setError(null);

    try {
      const url = forceRefresh ? '/api/portfolio?refresh=1' : '/api/portfolio';
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error('Unable to load portfolio data');
      }
      const data = (await response.json()) as PortfolioData;
      setPortfolio(data);
    } catch {
      setError('Could not load portfolio data from server. Please retry.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadPortfolio(false);
  }, [loadPortfolio]);

  const handleContactClick = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
    window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 250);
  };

  if (loading && !portfolio) {
    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-[#09090B] flex items-center justify-center px-4">
        <div className="space-y-3 text-center">
          <div className="w-8 h-8 mx-auto rounded-full border-2 border-zinc-300 dark:border-zinc-700 border-t-blue-600 animate-spin" />
          <p className="text-sm text-zinc-600 dark:text-zinc-400">Loading portfolio...</p>
        </div>
      </div>
    );
  }

  if (error && !portfolio) {
    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-[#09090B] flex items-center justify-center px-4">
        <div className="max-w-md w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111114] p-6 text-center space-y-4">
          <p className="text-sm text-zinc-700 dark:text-zinc-300">{error}</p>
          <button
            type="button"
            onClick={() => loadPortfolio(false)}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors cursor-pointer"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!portfolio) return null;

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 text-zinc-900 dark:bg-[#09090B] dark:text-zinc-100 font-sans">
      <Header onContactClick={handleContactClick} />

      <main className="flex-1">
        <HeroSection
          profile={portfolio.profile}
          theme={theme}
          onThemeChange={setTheme}
        />

        <ProjectsSection
          projects={portfolio.projects}
          languages={portfolio.languages}
          source={portfolio.source}
          rateLimited={portfolio.rateLimited}
          isRefreshing={refreshing}
          onRefresh={() => loadPortfolio(true)}
          onSelectProject={setSelectedProject}
        />

        <StackAndReadmeSection
          profile={portfolio.profile}
          readmeHtml={portfolio.readmeHtml}
          readmeMarkdown={portfolio.readmeMarkdown}
        />

        <ContactSection
          profile={portfolio.profile}
          nameInputRef={nameInputRef}
        />
      </main>

      <Footer profile={portfolio.profile} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
