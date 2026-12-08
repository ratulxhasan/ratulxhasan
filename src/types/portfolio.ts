export interface GitHubProfile {
  username: string;
  name: string;
  bio: string;
  location: string;
  website: string;
  email: string;
  githubUrl: string;
  telegramUrl: string;
  telegramChannelUrl: string;
  publicRepos: number | null;
  followers: number | null;
  following: number | null;
  avatarUrl: string | null;
}

export interface ProjectItem {
  id: string;
  name: string;
  title: string;
  description: string;
  details: string;
  language: string;
  stack: string[];
  stars: number;
  forks: number;
  updatedAt: string;
  repoUrl: string;
  liveUrl?: string;
  featured?: boolean;
  imageUrl?: string;
  highlights: string[];
}

export interface PortfolioData {
  profile: GitHubProfile;
  projects: ProjectItem[];
  languages: string[];
  readmeMarkdown: string;
  readmeHtml: string;
  source: 'github-api' | 'readme-fallback';
  syncedAt: string;
  rateLimited: boolean;
}

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ThemeMode = 'light' | 'dark';
