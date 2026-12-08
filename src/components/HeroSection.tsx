import { useState } from 'react';
import { ArrowUpRight, Moon, Sun } from 'lucide-react';
import type { GitHubProfile, ThemeMode } from '../types/portfolio.ts';
import heroWorkspaceImg from '../assets/images/hero_developer_workspace_1796754363911.jpg';

interface HeroSectionProps {
  profile: GitHubProfile;
  theme: ThemeMode;
  onThemeChange: (theme: ThemeMode) => void;
}

const HERO_IMAGE = heroWorkspaceImg;

export function HeroSection({ profile, theme, onThemeChange }: HeroSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const metrics = [
    {
      label: 'Public Repositories',
      value: profile.publicRepos !== null ? String(profile.publicRepos) : '4+',
    },
    {
      label: 'Core Languages',
      value: '4',
    },
    {
      label: 'Primary Focus',
      value: 'Full-Stack Web',
    },
    {
      label: 'Live Showcase',
      value: 'rebornlive.pages.dev',
      href: profile.website,
    },
  ];

  return (
    <section id="top" className="pt-10 pb-14 sm:pt-14 sm:pb-18">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Hero Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                  <span>Full Stack Developer</span>
                  <span aria-hidden="true" className="mx-2 text-zinc-400 dark:text-zinc-600">
                    ·
                  </span>
                  <span>@{profile.username}</span>
                  <span aria-hidden="true" className="mx-2 text-zinc-400 dark:text-zinc-600">
                    ·
                  </span>
                  <span>{profile.location}</span>
                </p>

                {/* Theme Switcher placed in Hero toolbar, not Header */}
                <div
                  role="group"
                  aria-label="Color theme"
                  className="inline-flex items-center gap-1 p-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900"
                >
                  <button
                    type="button"
                    onClick={() => onThemeChange('light')}
                    aria-pressed={theme === 'light'}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      theme === 'light'
                        ? 'bg-zinc-900 text-white'
                        : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                    }`}
                  >
                    <Sun className="w-3.5 h-3.5" />
                    <span>Light</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onThemeChange('dark')}
                    aria-pressed={theme === 'dark'}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      theme === 'dark'
                        ? 'bg-blue-600 text-white'
                        : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                    }`}
                  >
                    <Moon className="w-3.5 h-3.5" />
                    <span>Dark</span>
                  </button>
                </div>
              </div>

              <h1
                className="font-display font-bold tracking-tight text-zinc-950 dark:text-zinc-50 leading-[1.06]"
                style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.6rem)', textWrap: 'balance' }}
              >
                Building resilient web applications and thoughtful developer tools.
              </h1>

              <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-2xl">
                {profile.bio} Focused on clean TypeScript interfaces, fast server APIs, and
                dependable production workflows across JavaScript, Python, and PHP.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                Explore Projects
              </a>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-5 py-3 text-sm font-medium text-zinc-800 dark:text-zinc-200 border border-zinc-300 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-500 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <span>GitHub Profile</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Matching-height Hero Visual */}
          <div className="lg:col-span-5 flex">
            <div className="w-full rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 flex flex-col">
              <div className="relative flex-1 min-h-[260px] lg:min-h-[340px]">
                {!imgFailed ? (
                  <img
                    src={HERO_IMAGE}
                    alt="Ratul Hasan minimalist developer workspace setup"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full lg:h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full min-h-[260px] bg-gradient-to-br from-zinc-900 via-zinc-950 to-blue-950 flex flex-col items-center justify-center p-8 text-center">
                    <span className="font-mono text-sm text-blue-400">ratulxhasan</span>
                    <span className="mt-2 font-display text-xl font-semibold text-zinc-100">
                      Full Stack Engineering
                    </span>
                  </div>
                )}
              </div>
              <div className="px-5 py-3.5 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111114] flex items-center justify-between text-xs text-zinc-600 dark:text-zinc-400">
                <span className="font-medium text-zinc-900 dark:text-zinc-100">
                  Studio Workspace
                </span>
                <span className="font-mono">JS · TS · Python · PHP</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Metric Strip below Hero Split */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-[#111114] divide-y lg:divide-y-0 lg:divide-x divide-zinc-200 dark:divide-zinc-800">
          {metrics.map((metric) => (
            <div key={metric.label} className="px-5 py-4 flex flex-col gap-1">
              <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                {metric.label}
              </span>
              {metric.href ? (
                <a
                  href={metric.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-base sm:text-lg font-semibold text-blue-600 dark:text-blue-400 hover:underline truncate"
                >
                  {metric.value}
                </a>
              ) : (
                <span className="font-mono tabular-nums text-base sm:text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                  {metric.value}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
