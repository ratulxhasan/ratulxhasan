import { useState } from 'react';
import { Check, Code2, Copy, FileText } from 'lucide-react';
import type { GitHubProfile } from '../types/portfolio.ts';
import avatarStudioImg from '../assets/images/avatar_ratul_studio_1796754366000.jpg';

interface StackAndReadmeSectionProps {
  profile: GitHubProfile;
  readmeHtml: string;
  readmeMarkdown: string;
}

const AVATAR_IMAGE = avatarStudioImg;

const STACK_GROUPS = [
  {
    title: 'Core Languages',
    summary: 'Strongly typed application logic, scripting, and server-side web foundations.',
    items: ['TypeScript', 'JavaScript (ES2022+)', 'Python', 'PHP', 'HTML5 & CSS3'],
  },
  {
    title: 'Frontend Architecture',
    summary: 'Accessible component systems, responsive layouts, and low-latency interactions.',
    items: ['React 19', 'Tailwind CSS', 'Vite', 'Responsive UI Design', 'REST Integration'],
  },
  {
    title: 'Backend & Automation',
    summary: 'Express APIs, data validation, GitHub integrations, and CLI task automation.',
    items: ['Node.js', 'Express', 'RESTful API Design', 'CLI Utilities', 'Markdown Pipelines'],
  },
  {
    title: 'Deployment & Workflow',
    summary: 'Edge static hosting, version control, and production-ready build setups.',
    items: ['Cloudflare Pages', 'Git & GitHub', 'npm Workspaces', 'Linux Shell'],
  },
];

export function StackAndReadmeSection({
  profile,
  readmeHtml,
  readmeMarkdown,
}: StackAndReadmeSectionProps) {
  const [activeTab, setActiveTab] = useState<'stack' | 'readme'>('stack');
  const [readmeMode, setReadmeMode] = useState<'rendered' | 'raw'>('rendered');
  const [copied, setCopied] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);

  const handleCopyMarkdown = async () => {
    try {
      await navigator.clipboard.writeText(readmeMarkdown);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="about"
      className="py-14 sm:py-20 border-t border-zinc-200 dark:border-zinc-800/80"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        {/* About / Developer Profile Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 flex items-center gap-5">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-900 shrink-0">
              {!avatarFailed ? (
                <img
                  src={AVATAR_IMAGE}
                  alt="Ratul Hasan studio portrait"
                  referrerPolicy="no-referrer"
                  onError={() => setAvatarFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center font-display text-2xl font-bold text-zinc-100 bg-zinc-900">
                  RH
                </div>
              )}
            </div>
            <div className="space-y-1 min-w-0">
              <h2 className="font-display text-2xl font-bold text-zinc-950 dark:text-zinc-50">
                {profile.name}
              </h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Full Stack Developer · @{profile.username}
              </p>
              <a
                href={profile.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block font-mono text-xs text-blue-600 dark:text-blue-400 hover:underline truncate max-w-full"
              >
                {profile.website.replace(/^https?:\/\//, '')}
              </a>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-3">
            <p className="text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
              I enjoy turning ideas into clean, fast web products. My day-to-day work spans
              modern TypeScript and React interfaces on the frontend alongside pragmatic Node.js,
              Python, and PHP services on the backend.
            </p>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Currently focused on scalable web tools, Cloudflare Pages edge deployments, and
              maintaining an open GitHub profile at{' '}
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 dark:text-blue-400 hover:underline"
              >
                github.com/{profile.username}
              </a>
              .
            </p>
          </div>
        </div>

        {/* Stack & Live README Studio */}
        <div id="stack" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                Engineering Stack & Profile README
              </h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                Switch between categorized technical capabilities and the live upgraded GitHub README.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Stack and README view"
              className="inline-flex items-center gap-1 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 self-start"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'stack'}
                onClick={() => setActiveTab('stack')}
                className={`inline-flex items-center gap-1.5 px-4 py-1.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'stack'
                    ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shadow-sm'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                }`}
              >
                <Code2 className="w-4 h-4" />
                <span>Tech Stack</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'readme'}
                onClick={() => setActiveTab('readme')}
                className={`inline-flex items-center gap-1.5 px-4 py-1.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'readme'
                    ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shadow-sm'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>README.md</span>
              </button>
            </div>
          </div>

          {activeTab === 'stack' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {STACK_GROUPS.map((group) => (
                <div
                  key={group.title}
                  className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111114] p-6 space-y-4"
                >
                  <div className="space-y-1">
                    <h3 className="font-display text-lg font-bold text-zinc-950 dark:text-zinc-50">
                      {group.title}
                    </h3>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">{group.summary}</p>
                  </div>
                  <div className="pt-3 border-t border-zinc-200/80 dark:border-zinc-800/80 flex flex-wrap gap-x-4 gap-y-2 text-sm font-mono text-zinc-800 dark:text-zinc-200">
                    {group.items.map((item, idx) => (
                      <span key={item} className="inline-flex items-center">
                        <span>{item}</span>
                        {idx < group.items.length - 1 && (
                          <span
                            aria-hidden="true"
                            className="ml-4 text-zinc-300 dark:text-zinc-700"
                          >
                            /
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111114] overflow-hidden">
              <div className="px-6 py-3.5 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-zinc-200/70 dark:bg-zinc-800">
                  <button
                    type="button"
                    onClick={() => setReadmeMode('rendered')}
                    className={`px-3 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                      readmeMode === 'rendered'
                        ? 'bg-white dark:bg-zinc-900 text-zinc-950 dark:text-zinc-50 shadow-sm'
                        : 'text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    Preview
                  </button>
                  <button
                    type="button"
                    onClick={() => setReadmeMode('raw')}
                    className={`px-3 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                      readmeMode === 'raw'
                        ? 'bg-white dark:bg-zinc-900 text-zinc-950 dark:text-zinc-50 shadow-sm'
                        : 'text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    Raw Markdown
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleCopyMarkdown}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 hover:border-zinc-300 dark:hover:border-zinc-600 transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Copied Markdown</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Markdown</span>
                    </>
                  )}
                </button>
              </div>

              {readmeMode === 'rendered' ? (
                <div
                  className="p-6 sm:p-8 readme-prose text-zinc-800 dark:text-zinc-200 overflow-x-auto"
                  dangerouslySetInnerHTML={{ __html: readmeHtml }}
                />
              ) : (
                <pre className="p-6 text-xs sm:text-sm font-mono text-zinc-800 dark:text-zinc-200 overflow-x-auto leading-relaxed whitespace-pre-wrap">
                  {readmeMarkdown}
                </pre>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
