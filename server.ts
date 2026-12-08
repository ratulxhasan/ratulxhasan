import express from 'express';
import type { Request, Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { marked } from 'marked';
import type { GitHubProfile, PortfolioData, ProjectItem } from './src/types/portfolio.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const HOST = '0.0.0.0';
const GITHUB_USERNAME = 'ratulxhasan';
const CACHE_TTL_MS = 15 * 60 * 1000;

marked.setOptions({
  gfm: true,
  breaks: false,
});

interface GitHubUserResponse {
  login: string;
  name: string | null;
  bio: string | null;
  location: string | null;
  blog: string | null;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
  avatar_url: string;
}

interface GitHubRepoResponse {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  html_url: string;
  homepage: string | null;
  fork: boolean;
  topics?: string[];
}

interface InquiryRecord {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  receivedAt: string;
}

let cachedData: { expiresAt: number; payload: PortfolioData } | null = null;
const inquiries: InquiryRecord[] = [];

const CURATED_PROJECTS: ProjectItem[] = [
  {
    id: 'featured-rebornlive',
    name: 'rebornlive',
    title: 'RebornLive',
    description:
      'Live web platform and digital showcase deployed on Cloudflare Pages for rapid edge delivery.',
    details:
      'Built as a responsive web hub focused on fast global loading, clean visual hierarchy, and reliable static edge hosting via Cloudflare Pages.',
    language: 'JavaScript',
    stack: ['JavaScript', 'HTML5', 'CSS3', 'Cloudflare Pages'],
    stars: 0,
    forks: 0,
    updatedAt: '2026-12-01T00:00:00Z',
    repoUrl: 'https://github.com/ratulxhasan',
    liveUrl: 'https://rebornlive.pages.dev',
    featured: true,
    imageUrl: '/src/assets/images/project_rebornlive_showcase_1796754364672.jpg',
    highlights: [
      'Deployed on Cloudflare Pages edge network',
      'Responsive desktop and mobile layout',
      'Streamlined media and project presentation',
    ],
  },
  {
    id: 'featured-ratulxhasan',
    name: 'ratulxhasan',
    title: 'GitHub Profile & Portfolio Hub',
    description:
      'Full-stack developer portfolio and interactive GitHub README studio powered by React, TypeScript, and Express.',
    details:
      'Transforms the ratulxhasan GitHub profile repository into an interactive web portfolio with live repository sync, language filtering, and rendered Markdown previews.',
    language: 'TypeScript',
    stack: ['TypeScript', 'React', 'Express', 'Tailwind CSS'],
    stars: 1,
    forks: 0,
    updatedAt: new Date().toISOString(),
    repoUrl: 'https://github.com/ratulxhasan/ratulxhasan',
    featured: true,
    imageUrl: '/src/assets/images/hero_developer_workspace_1796754363911.jpg',
    highlights: [
      'Live GitHub API proxy with 15-minute server caching',
      'Rendered README.md viewer with raw Markdown copy',
      'Dual-theme dark and light portfolio architecture',
    ],
  },
  {
    id: 'curated-python-automation',
    name: 'dev-automation-kit',
    title: 'Python Workflow Scripts',
    description:
      'Lightweight command-line utilities for file organization, batch processing, and developer productivity.',
    details:
      'A collection of focused Python scripts automating repetitive local tasks, metadata inspection, and structured JSON output generation.',
    language: 'Python',
    stack: ['Python', 'CLI', 'Automation'],
    stars: 0,
    forks: 0,
    updatedAt: '2026-10-14T00:00:00Z',
    repoUrl: 'https://github.com/ratulxhasan',
    featured: false,
    highlights: [
      'Zero external runtime dependencies for core scripts',
      'Clean CLI flags and structured logging',
      'Cross-platform path handling',
    ],
  },
  {
    id: 'curated-php-web-starter',
    name: 'php-api-starter',
    title: 'PHP REST Backend Kit',
    description:
      'Structured server-side PHP routing and form validation starter for lightweight web applications.',
    details:
      'Clean PHP MVC-inspired endpoint architecture supporting JSON responses, input sanitization, and shared hosting compatibility.',
    language: 'PHP',
    stack: ['PHP', 'HTML5', 'REST API'],
    stars: 0,
    forks: 0,
    updatedAt: '2026-09-20T00:00:00Z',
    repoUrl: 'https://github.com/ratulxhasan',
    featured: false,
    highlights: [
      'Lightweight routing without heavy framework overhead',
      'Server-side request validation and sanitization',
      'Ready for Apache and Nginx deployments',
    ],
  },
];

function readReadmeContent(): { markdown: string; html: string } {
  const readmePath = path.join(__dirname, 'README.md');
  const markdown = fs.readFileSync(readmePath, 'utf-8');
  const parsed = marked.parse(markdown);
  const html = typeof parsed === 'string' ? parsed : '';
  return { markdown, html };
}

function buildHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    'User-Agent': 'ratulxhasan-portfolio-app',
    Accept: 'application/vnd.github+json',
  };
  if (process.env.GITHUB_TOKEN && process.env.GITHUB_TOKEN.trim() !== '') {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN.trim()}`;
  }
  return headers;
}

function mapRepoToProject(repo: GitHubRepoResponse): ProjectItem {
  const lang = repo.language || 'Markdown';
  const topics = Array.isArray(repo.topics) && repo.topics.length > 0 ? repo.topics : [lang];
  return {
    id: `gh-${repo.id}`,
    name: repo.name,
    title: repo.name,
    description: repo.description || `Open-source ${lang} repository on GitHub.`,
    details:
      repo.description ||
      `Public repository maintained by ${GITHUB_USERNAME} using ${lang}.`,
    language: lang,
    stack: topics.slice(0, 4),
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    updatedAt: repo.updated_at,
    repoUrl: repo.html_url,
    liveUrl: repo.homepage && repo.homepage.trim() !== '' ? repo.homepage : undefined,
    featured: repo.name.toLowerCase() === GITHUB_USERNAME,
    highlights: [
      `Primary language: ${lang}`,
      `${repo.stargazers_count} stars and ${repo.forks_count} forks on GitHub`,
    ],
  };
}

async function fetchPortfolioData(forceRefresh = false): Promise<PortfolioData> {
  const now = Date.now();
  if (!forceRefresh && cachedData && cachedData.expiresAt > now) {
    const readme = readReadmeContent();
    return {
      ...cachedData.payload,
      readmeMarkdown: readme.markdown,
      readmeHtml: readme.html,
    };
  }

  const readme = readReadmeContent();
  const headers = buildHeaders();

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, { headers }),
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=12`, {
        headers,
      }),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      const rateLimited = userRes.status === 403 || userRes.status === 429 || reposRes.status === 403;
      const fallback = buildFallbackPortfolio(readme.markdown, readme.html, rateLimited);
      cachedData = { expiresAt: now + 5 * 60 * 1000, payload: fallback };
      return fallback;
    }

    const userJson = (await userRes.json()) as GitHubUserResponse;
    const reposJson = (await reposRes.json()) as GitHubRepoResponse[];

    const liveRepos = reposJson
      .filter((repo) => !repo.fork)
      .map(mapRepoToProject);

    const curatedByName = new Map(CURATED_PROJECTS.map((p) => [p.name.toLowerCase(), p]));
    const mergedProjects: ProjectItem[] = [];
    const seen = new Set<string>();

    const reborn = curatedByName.get('rebornlive');
    if (reborn) {
      mergedProjects.push(reborn);
      seen.add('rebornlive');
    }

    for (const repo of liveRepos) {
      const key = repo.name.toLowerCase();
      if (seen.has(key)) continue;
      const curated = curatedByName.get(key);
      if (curated) {
        mergedProjects.push({
          ...curated,
          stars: repo.stars,
          forks: repo.forks,
          updatedAt: repo.updatedAt,
          repoUrl: repo.repoUrl,
        });
      } else {
        mergedProjects.push(repo);
      }
      seen.add(key);
    }

    const profile: GitHubProfile = {
      username: userJson.login,
      name: userJson.name || 'Ratul Hasan',
      bio:
        userJson.bio ||
        'Full Stack Developer building responsive web applications, developer tools, and digital experiences.',
      location: userJson.location || 'Bangladesh',
      website: userJson.blog || 'https://rebornlive.pages.dev',
      email: 'ratulhasan2a@gmail.com',
      githubUrl: userJson.html_url || `https://github.com/${GITHUB_USERNAME}`,
      telegramUrl: 'https://t.me/itsmeratul',
      telegramChannelUrl: 'https://t.me/allonebd',
      publicRepos: userJson.public_repos,
      followers: userJson.followers,
      following: userJson.following,
      avatarUrl: userJson.avatar_url,
    };

    const languages = Array.from(
      new Set(mergedProjects.map((p) => p.language).filter(Boolean))
    );

    const payload: PortfolioData = {
      profile,
      projects: mergedProjects,
      languages,
      readmeMarkdown: readme.markdown,
      readmeHtml: readme.html,
      source: 'github-api',
      syncedAt: new Date().toISOString(),
      rateLimited: false,
    };

    cachedData = { expiresAt: now + CACHE_TTL_MS, payload };
    return payload;
  } catch {
    const fallback = buildFallbackPortfolio(readme.markdown, readme.html, false);
    cachedData = { expiresAt: now + 5 * 60 * 1000, payload: fallback };
    return fallback;
  }
}

function buildFallbackPortfolio(
  readmeMarkdown: string,
  readmeHtml: string,
  rateLimited: boolean
): PortfolioData {
  const profile: GitHubProfile = {
    username: GITHUB_USERNAME,
    name: 'Ratul Hasan',
    bio: 'Full Stack Developer & Tech Enthusiast building responsive web projects and practical digital tools.',
    location: 'Bangladesh',
    website: 'https://rebornlive.pages.dev',
    email: 'ratulhasan2a@gmail.com',
    githubUrl: `https://github.com/${GITHUB_USERNAME}`,
    telegramUrl: 'https://t.me/itsmeratul',
    telegramChannelUrl: 'https://t.me/allonebd',
    publicRepos: null,
    followers: null,
    following: null,
    avatarUrl: null,
  };

  const languages = Array.from(
    new Set(CURATED_PROJECTS.map((p) => p.language).filter(Boolean))
  );

  return {
    profile,
    projects: CURATED_PROJECTS,
    languages,
    readmeMarkdown,
    readmeHtml,
    source: 'readme-fallback',
    syncedAt: new Date().toISOString(),
    rateLimited,
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok' });
  });

  app.get('/api/portfolio', async (req: Request, res: Response) => {
    try {
      const forceRefresh = req.query.refresh === '1';
      const data = await fetchPortfolioData(forceRefresh);
      res.json(data);
    } catch {
      res.status(500).json({ error: 'Failed to load portfolio data' });
    }
  });

  app.post('/api/contact', (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown>;
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const subject = typeof body.subject === 'string' ? body.subject.trim() : 'Portfolio Inquiry';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (name.length < 2) {
      res.status(400).json({ error: 'Please enter your name (at least 2 characters).' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }

    if (message.length < 10) {
      res.status(400).json({ error: 'Please enter a message of at least 10 characters.' });
      return;
    }

    const record: InquiryRecord = {
      id: `msg_${Date.now()}`,
      name: name.slice(0, 120),
      email: email.slice(0, 160),
      subject: subject.slice(0, 160) || 'Portfolio Inquiry',
      message: message.slice(0, 2000),
      receivedAt: new Date().toISOString(),
    };

    inquiries.unshift(record);
    if (inquiries.length > 50) {
      inquiries.pop();
    }

    res.status(201).json({
      ok: true,
      id: record.id,
      receivedAt: record.receivedAt,
      message: 'Thanks for reaching out. Your inquiry has been recorded.',
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(__dirname, 'dist');
    app.use(express.static(distDir));
    app.use((_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, HOST, () => {
    console.log(`Server listening on http://${HOST}:${PORT}`);
  });
}

startServer();
