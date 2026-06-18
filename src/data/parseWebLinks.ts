import type { Project } from './portfolio';
import { defaultProjects, DEFAULT_PROJECT_IMAGE } from './portfolio';

interface ParsedLink {
  label: string;
  url: string;
}

function parseWebLinks(text: string): ParsedLink[] {
  const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const links: ParsedLink[] = [];
  let currentLabel = '';

  for (const line of lines) {
    const urlMatch = line.match(/https?:\/\/[^\s]+/i);
    if (urlMatch) {
      const url = urlMatch[0].replace(/\/$/, '');
      const label = currentLabel || inferLabelFromUrl(url);
      links.push({ label: label.trim(), url });
      currentLabel = '';
    } else {
      currentLabel = line.replace(/:$/, '').trim();
    }
  }

  return links;
}

function inferLabelFromUrl(url: string): string {
  try {
    const host = new URL(url).hostname.replace('www.', '');
    return host.split('.')[0] ?? host;
  } catch {
    return 'Project';
  }
}

function normalizeHost(url?: string): string | undefined {
  if (!url) return undefined;
  try {
    return new URL(url.startsWith('http') ? url : `https://${url}`).hostname.replace('www.', '');
  } catch {
    return url.replace(/\/$/, '');
  }
}

function findMatchingProject(merged: Project[], link: ParsedLink, url: string): Project | undefined {
  const host = normalizeHost(url);
  const byHost = merged.find((p) => normalizeHost(p.liveUrl) === host);
  if (byHost) return byHost;

  const lower = `${link.label} ${url}`.toLowerCase();
  if (lower.includes('admin') && lower.includes('khabeer')) {
    return merged.find((p) => p.id === 'khabeer-admin');
  }
  if (lower.includes('khabeer')) {
    return merged.find((p) => p.id === 'khabeer');
  }
  if (lower.includes('sutoor')) {
    return merged.find((p) => p.id === 'sutoor');
  }
  if (lower.includes('agile')) {
    return merged.find((p) => p.id === 'agile');
  }

  return undefined;
}

function mergeProjectsFromLinks(links: ParsedLink[]): Project[] {
  const merged = defaultProjects.map((p) => ({ ...p }));

  for (const link of links) {
    const url = link.url.replace(/\/$/, '');
    const existing = findMatchingProject(merged, link, url);

    if (existing) {
      existing.liveUrl = url;
      continue;
    }

    const name = formatProjectName(link.label, url);
    const id = name.toLowerCase().replace(/\s+/g, '-');
    const template = guessProjectTemplate(name, url);

    merged.push({
      id,
      name,
      description: template.description,
      techStack: template.techStack,
      githubUrl: template.githubUrl,
      liveUrl: url,
      previewImage: template.previewImage,
      featured: template.featured,
    });
  }

  return merged;
}

function formatProjectName(label: string, url: string): string {
  const clean = label
    .replace(/website|admin dashboard|dashboard/gi, '')
    .trim()
    .replace(/\s+/g, ' ');

  if (clean.length > 2) {
    if (/admin/i.test(label)) return `${capitalize(clean)} Admin Dashboard`;
    if (/website/i.test(label)) return `${capitalize(clean)} Website`;
    return capitalize(clean);
  }
  return capitalize(inferLabelFromUrl(url));
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function guessProjectTemplate(
  name: string,
  url: string,
): Pick<Project, 'description' | 'techStack' | 'previewImage' | 'featured' | 'githubUrl'> {
  const lower = `${name} ${url}`.toLowerCase();

  if (lower.includes('admin')) {
    return {
      description: 'Admin dashboard for managing users, bookings, and platform operations.',
      techStack: ['React', 'Node.js', 'MySQL', 'Firebase'],
      previewImage: '/assets/projects/khabeer-admin-mockup.png',
      featured: true,
      githubUrl: 'https://github.com/Hala-Farhat/AdminDashboard',
    };
  }

  if (lower.includes('sutoor')) {
    return {
      description: 'Bilingual community initiative website with impact gallery and donation integration.',
      techStack: ['React', 'TypeScript', 'Firebase'],
      previewImage: '/assets/projects/sutoor-mockup.png',
      featured: true,
      githubUrl: 'https://github.com/Hala-Farhat/Sutoor-Website',
    };
  }

  if (lower.includes('agile')) {
    return {
      description: 'Corporate website for Agile consulting, training, and transformation services.',
      techStack: ['React', 'Vite'],
      previewImage: '/assets/projects/agile-mockup.png',
      featured: true,
      githubUrl: 'https://github.com/Hala-Farhat/agile-solution-website',
    };
  }

  if (lower.includes('khabeer')) {
    return {
      description: 'Home services platform connecting customers with skilled professionals.',
      techStack: ['React', 'TypeScript', 'Firebase'],
      previewImage: '/assets/projects/khabeer-mockup.png',
      featured: true,
      githubUrl: 'https://github.com/Hala-Farhat/Khabeer-website',
    };
  }

  return {
    description: `A web project built with modern technologies — ${name}.`,
    techStack: ['React', 'JavaScript', 'Node.js'],
    previewImage: DEFAULT_PROJECT_IMAGE,
    featured: false,
    githubUrl: 'https://github.com/Hala-Farhat',
  };
}

export async function loadProjects(): Promise<Project[]> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);

    const res = await fetch('/webLinks.txt', { signal: controller.signal });
    clearTimeout(timeout);

    if (!res.ok) return defaultProjects;
    const text = await res.text();
    const links = parseWebLinks(text);
    return mergeProjectsFromLinks(links);
  } catch {
    return defaultProjects;
  }
}
