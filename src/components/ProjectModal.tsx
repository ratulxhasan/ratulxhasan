import { useEffect, useState } from 'react';
import { ArrowUpRight, GitFork, Star, X } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio.ts';
import rebornliveImg from '../assets/images/project_rebornlive_showcase_1796754364672.jpg';
import workspaceImg from '../assets/images/hero_developer_workspace_1796754363911.jpg';

const PROJECT_IMAGES: Record<string, string> = {
  'featured-rebornlive': rebornliveImg,
  'featured-ratulxhasan': workspaceImg,
};

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const formattedDate = new Date(project.updatedAt).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  });

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111114] text-zinc-900 dark:text-zinc-100 overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-zinc-200 dark:border-zinc-800">
          <div className="min-w-0">
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              <span>{project.language}</span>
              <span aria-hidden="true" className="mx-1.5">
                ·
              </span>
              <span className="font-mono tabular-nums">Updated {formattedDate}</span>
            </p>
            <h3
              id="project-modal-title"
              className="font-display text-xl font-bold text-zinc-950 dark:text-zinc-50 truncate"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-50 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {(PROJECT_IMAGES[project.id] || project.imageUrl) && !imgFailed && (
            <div className="rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 aspect-[16/9] bg-zinc-100 dark:bg-zinc-900">
              <img
                src={PROJECT_IMAGES[project.id] || project.imageUrl}
                alt={`${project.title} showcase preview`}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Overview</h4>
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
              {project.details}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-zinc-200 dark:border-zinc-800">
            <div>
              <h4 className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-2">
                Technology Stack
              </h4>
              <p className="text-sm text-zinc-800 dark:text-zinc-200 font-mono">
                {project.stack.join(' · ')}
              </p>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-2">
                Repository Stats
              </h4>
              <div className="flex items-center gap-4 text-sm font-mono tabular-nums text-zinc-800 dark:text-zinc-200">
                <span className="inline-flex items-center gap-1.5">
                  <Star className="w-4 h-4 text-zinc-500" />
                  {project.stars} stars
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <GitFork className="w-4 h-4 text-zinc-500" />
                  {project.forks} forks
                </span>
              </div>
            </div>
          </div>

          {project.highlights.length > 0 && (
            <div className="pt-2 border-t border-zinc-200 dark:border-zinc-800">
              <h4 className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-2.5">
                Key Highlights
              </h4>
              <ul className="space-y-1.5 text-sm text-zinc-700 dark:text-zinc-300 list-disc pl-5">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="px-6 py-4 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 flex flex-wrap items-center justify-end gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap"
            >
              <span>Visit Live Site</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          )}
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-zinc-800 dark:text-zinc-200 border border-zinc-300 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-500 rounded-lg transition-colors whitespace-nowrap"
          >
            <span>Open on GitHub</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
