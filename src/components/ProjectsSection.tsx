import { useMemo, useState } from 'react';
import { ArrowUpRight, RefreshCw, Search, Star, X } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio.ts';
import rebornliveImg from '../assets/images/project_rebornlive_showcase_1796754364672.jpg';
import workspaceImg from '../assets/images/hero_developer_workspace_1796754363911.jpg';

const PROJECT_IMAGES: Record<string, string> = {
  'featured-rebornlive': rebornliveImg,
  'featured-ratulxhasan': workspaceImg,
};

interface ProjectsSectionProps {
  projects: ProjectItem[];
  languages: string[];
  source: 'github-api' | 'readme-fallback';
  rateLimited: boolean;
  isRefreshing: boolean;
  onRefresh: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({
  projects,
  languages,
  source,
  rateLimited,
  isRefreshing,
  onRefresh,
  onSelectProject,
}: ProjectsSectionProps) {
  const [selectedLang, setSelectedLang] = useState<string>('All');
  const [query, setQuery] = useState<string>('');
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const filterOptions = useMemo(() => {
    const unique = Array.from(new Set(languages)).slice(0, 6);
    return ['All', ...unique];
  }, [languages]);

  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesLang =
        selectedLang === 'All' || project.language.toLowerCase() === selectedLang.toLowerCase();
      if (!matchesLang) return false;
      if (!normalizedQuery) return true;
      return (
        project.title.toLowerCase().includes(normalizedQuery) ||
        project.description.toLowerCase().includes(normalizedQuery) ||
        project.stack.some((item) => item.toLowerCase().includes(normalizedQuery))
      );
    });
  }, [projects, selectedLang, query]);

  const handleImageError = (id: string) => {
    setBrokenImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="projects" className="py-14 sm:py-20 border-t border-zinc-200 dark:border-zinc-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Subtle Editorial Divider */}
        <p className="font-mono text-xs text-zinc-500 dark:text-zinc-500 tracking-wide">
          selected works · full-stack engineering · open source · live builds
        </p>

        {/* Section Header & Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
              Selected Projects & Repositories
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
              {source === 'github-api'
                ? 'Synced with live GitHub repository metadata and featured web builds.'
                : rateLimited
                  ? 'Showing curated portfolio builds (public GitHub API quota is temporarily busy).'
                  : 'Curated web applications, automation tools, and GitHub profile engineering.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:flex-initial sm:w-64">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects or stack..."
                aria-label="Search projects"
                className="w-full pl-9 pr-9 py-2 text-sm rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111114] text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={onRefresh}
              disabled={isRefreshing}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111114] text-zinc-800 dark:text-zinc-200 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              <span>{isRefreshing ? 'Syncing' : 'Sync GitHub'}</span>
            </button>
          </div>
        </div>

        {/* Language Filter Segmented Bar */}
        <div
          role="tablist"
          aria-label="Filter projects by language"
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800"
        >
          {filterOptions.map((lang) => {
            const active = selectedLang === lang;
            return (
              <button
                key={lang}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedLang(lang)}
                className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shadow-sm'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                }`}
              >
                {lang}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111114] p-10 text-center space-y-4">
            <p className="text-base font-medium text-zinc-900 dark:text-zinc-100">
              No projects match "{query || selectedLang}".
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedLang('All');
                setQuery('');
              }}
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, index) => {
              const showWide = index === 0 && filteredProjects.length >= 3;
              const formattedDate = new Date(project.updatedAt).toLocaleDateString('en-US', {
                month: 'short',
                year: 'numeric',
              });
              const resolvedImage = PROJECT_IMAGES[project.id] || project.imageUrl;
              const hasImage = Boolean(resolvedImage) && !brokenImages[project.id];

              return (
                <article
                  key={project.id}
                  className={`group rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111114] overflow-hidden flex flex-col justify-between transition-transform duration-150 hover:-translate-y-0.5 ${
                    showWide ? 'lg:col-span-2' : ''
                  }`}
                >
                  <div>
                    {hasImage ? (
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="block w-full aspect-[16/9] overflow-hidden bg-zinc-100 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 cursor-pointer text-left"
                      >
                        <img
                          src={resolvedImage}
                          alt={`${project.title} preview`}
                          referrerPolicy="no-referrer"
                          onError={() => handleImageError(project.id)}
                          className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                        />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="w-full px-6 pt-6 pb-2 flex items-center justify-between text-left cursor-pointer"
                      >
                        <span className="font-mono text-xs text-blue-600 dark:text-blue-400">
                          {project.language}
                        </span>
                        <span className="font-mono tabular-nums text-xs text-zinc-500 dark:text-zinc-400 inline-flex items-center gap-1">
                          <Star className="w-3.5 h-3.5" />
                          {project.stars}
                        </span>
                      </button>
                    )}

                    <div className="p-6 space-y-3">
                      <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                        <span>{project.language}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{formattedDate}</span>
                        {project.stars > 0 && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">{project.stars} stars</span>
                          </>
                        )}
                      </div>

                      <h3 className="font-display text-xl font-bold text-zinc-950 dark:text-zinc-50">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="text-left hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
                        >
                          {project.title}
                        </button>
                      </h3>

                      <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                        {project.description}
                      </p>

                      <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400 pt-1">
                        {project.stack.join(' · ')}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 py-4 border-t border-zinc-200/80 dark:border-zinc-800/80 flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
                    >
                      Inspect Details
                    </button>

                    <div className="flex items-center gap-4 text-xs font-medium text-zinc-600 dark:text-zinc-400">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 hover:text-zinc-950 dark:hover:text-zinc-100 whitespace-nowrap"
                        >
                          <span>Live</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-zinc-950 dark:hover:text-zinc-100 whitespace-nowrap"
                      >
                        <span>Source</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
