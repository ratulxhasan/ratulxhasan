import type { GitHubProfile } from '../types/portfolio.ts';

interface FooterProps {
  profile: GitHubProfile;
}

export function Footer({ profile }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800/80 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 dark:text-zinc-400">
        <p>
          © <span className="font-mono tabular-nums">{year}</span> {profile.name} · @{profile.username}
        </p>
        <div className="flex flex-wrap items-center gap-5">
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            GitHub
          </a>
          <a
            href={profile.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            Telegram
          </a>
          <a
            href={profile.telegramChannelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            All in One
          </a>
          <a
            href={profile.website}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            rebornlive.pages.dev
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            Email
          </a>
          <a href="#top" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">
            Top
          </a>
        </div>
      </div>
    </footer>
  );
}
