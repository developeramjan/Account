import { TECH_SKILLS } from '../data/catalog';
import {
  BadgeStyle,
  FeaturedProject,
  ProfileConfig,
  TechSkill,
  WidgetTheme,
} from '../types/profile';

export function sanitizeUsername(raw: string): string {
  const trimmed = raw.trim().replace(/^@+/, '');
  const cleaned = trimmed.replace(/[^a-zA-Z0-9-]/g, '');
  return cleaned || 'your-username';
}

export function escapeMarkdownPipe(text: string): string {
  return text.replace(/\|/g, '\\|').replace(/\r?\n/g, ' ').trim();
}

export function buildShieldBadgeUrl(skill: TechSkill, style: Exclude<BadgeStyle, 'markdown-list'>): string {
  const label = encodeURIComponent(skill.name.replace(/-/g, '--'));
  const logoColor = skill.logoColor ?? 'FFFFFF';
  return `https://img.shields.io/badge/${label}-${skill.color}?style=${style}&logo=${encodeURIComponent(skill.logo)}&logoColor=${logoColor}`;
}

export function buildTypingSvgUrl(lines: string[], theme: WidgetTheme): string {
  const cleanLines = lines
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => encodeURIComponent(line).replace(/%20/g, '+'));
  const colorMap: Record<WidgetTheme, string> = {
    github_dark: '2DD4BF',
    tokyonight: '70A5FD',
    default: '0F766E',
    radical: 'FE428E',
    slateorange: 'F97316',
  };
  const color = colorMap[theme] ?? '0F766E';
  const joined = cleanLines.length > 0 ? cleanLines.join(';') : 'Hello+World';
  return `https://readme-typing-svg.demolab.com?font=Plus+Jakarta+Sans&weight=600&size=24&pause=1200&color=${color}&center=true&vCenter=true&width=680&lines=${joined}`;
}

export function buildCapsuleBannerUrl(
  name: string,
  subtitle: string,
  theme: WidgetTheme,
): string {
  const colorMap: Record<WidgetTheme, string> = {
    github_dark: '0F172A',
    tokyonight: '1A1B27',
    default: '0F766E',
    radical: '141321',
    slateorange: '1E293B',
  };
  const bg = colorMap[theme] ?? '0F766E';
  const safeName = encodeURIComponent(name.trim() || 'Developer');
  const safeSub = encodeURIComponent(subtitle.trim() || 'Software Developer');
  return `https://capsule-render.vercel.app/api?type=waving&color=${bg}&height=200&section=header&text=${safeName}&fontSize=42&fontColor=FFFFFF&desc=${safeSub}&descSize=16&descAlignY=70`;
}

export function buildSocialBadgeMarkdown(profile: ProfileConfig): string[] {
  const { socials } = profile;
  const style = profile.badgeStyle === 'markdown-list' ? 'flat-square' : profile.badgeStyle;
  const items: string[] = [];

  if (socials.portfolio.trim()) {
    const url = ensureUrl(socials.portfolio);
    items.push(
      profile.badgeStyle === 'markdown-list'
        ? `[Portfolio](${url})`
        : `[![Portfolio](https://img.shields.io/badge/Portfolio-0F766E?style=${style}&logo=googlechrome&logoColor=white)](${url})`,
    );
  }
  if (socials.linkedin.trim()) {
    const handle = extractHandle(socials.linkedin, 'linkedin.com/in/');
    const url = `https://www.linkedin.com/in/${handle}`;
    items.push(
      profile.badgeStyle === 'markdown-list'
        ? `[LinkedIn](${url})`
        : `[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=${style}&logo=linkedin&logoColor=white)](${url})`,
    );
  }
  if (socials.twitter.trim()) {
    const handle = extractHandle(socials.twitter, 'x.com/').replace(/^@/, '');
    const url = `https://x.com/${handle}`;
    items.push(
      profile.badgeStyle === 'markdown-list'
        ? `[X / Twitter](${url})`
        : `[![X](https://img.shields.io/badge/X-0F172A?style=${style}&logo=x&logoColor=white)](${url})`,
    );
  }
  if (socials.facebook.trim()) {
    const handle = extractHandle(socials.facebook, 'facebook.com/');
    const url = `https://facebook.com/${handle}`;
    items.push(
      profile.badgeStyle === 'markdown-list'
        ? `[Facebook](${url})`
        : `[![Facebook](https://img.shields.io/badge/Facebook-1877F2?style=${style}&logo=facebook&logoColor=white)](${url})`,
    );
  }
  if (socials.youtube.trim()) {
    const handle = extractHandle(socials.youtube, 'youtube.com/');
    const url = handle.startsWith('@')
      ? `https://youtube.com/${handle}`
      : `https://youtube.com/@${handle}`;
    items.push(
      profile.badgeStyle === 'markdown-list'
        ? `[YouTube](${url})`
        : `[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=${style}&logo=youtube&logoColor=white)](${url})`,
    );
  }
  if (socials.devto.trim()) {
    const handle = extractHandle(socials.devto, 'dev.to/');
    const url = `https://dev.to/${handle}`;
    items.push(
      profile.badgeStyle === 'markdown-list'
        ? `[Dev.to](${url})`
        : `[![Dev.to](https://img.shields.io/badge/Dev.to-0A0A0A?style=${style}&logo=devdotto&logoColor=white)](${url})`,
    );
  }
  if (socials.email.trim()) {
    const email = socials.email.trim();
    items.push(
      profile.badgeStyle === 'markdown-list'
        ? `[Email](mailto:${email})`
        : `[![Email](https://img.shields.io/badge/Email-EA4335?style=${style}&logo=gmail&logoColor=white)](mailto:${email})`,
    );
  }

  return items;
}

function ensureUrl(raw: string): string {
  const trimmed = raw.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function extractHandle(raw: string, domainHint: string): string {
  const trimmed = raw.trim().replace(/\/+$/, '');
  const lower = trimmed.toLowerCase();
  const idx = lower.indexOf(domainHint.toLowerCase());
  if (idx !== -1) {
    return trimmed.slice(idx + domainHint.length).replace(/^\/+/, '');
  }
  if (trimmed.includes('://')) {
    const parts = trimmed.split('/').filter(Boolean);
    return parts[parts.length - 1] ?? trimmed;
  }
  return trimmed;
}

export function getSelectedSkillObjects(skillIds: string[]): TechSkill[] {
  const byId = new Map(TECH_SKILLS.map((s) => [s.id, s]));
  return skillIds.map((id) => byId.get(id)).filter((s): s is TechSkill => Boolean(s));
}

export function generateProfileReadme(profile: ProfileConfig): string {
  const username = sanitizeUsername(profile.username);
  const name = profile.displayName.trim() || username;
  const headline = profile.headline.trim();
  const lines: string[] = [];

  // 1. Header section
  if (profile.headerStyle === 'banner') {
    const bannerUrl = buildCapsuleBannerUrl(name, headline || 'Software Developer', profile.widgets.theme);
    lines.push(`<p align="center">`);
    lines.push(`  <img src="${bannerUrl}" alt="${name} GitHub Header" />`);
    lines.push(`</p>`);
    lines.push('');
    if (profile.includeBanglaGreeting) {
      lines.push(`<p align="center"><strong>আসসালামু আলাইকুম / Hello! I'm ${name}</strong>${profile.location.trim() ? ` from ${profile.location.trim()}` : ''}</p>`);
      lines.push('');
    }
  } else if (profile.headerStyle === 'typing') {
    const greetingLine = profile.includeBanglaGreeting
      ? `Assalamu Alaikum! I'm ${name}`
      : `Hi there, I'm ${name}`;
    const typingLines = [
      greetingLine,
      headline || 'Building thoughtful software on GitHub',
      profile.openToWork ? 'Open to collaborations & new opportunities' : profile.location.trim(),
    ].filter(Boolean);
    const typingUrl = buildTypingSvgUrl(typingLines, profile.widgets.theme);
    lines.push(`<p align="center">`);
    lines.push(`  <a href="https://github.com/${username}">`);
    lines.push(`    <img src="${typingUrl}" alt="${name} typing headline" />`);
    lines.push(`  </a>`);
    lines.push(`</p>`);
    lines.push('');
  } else {
    const greetingPrefix = profile.includeBanglaGreeting ? `Assalamu Alaikum! I'm ` : `Hi, I'm `;
    lines.push(`# ${greetingPrefix}${name}`);
    if (headline) {
      lines.push('');
      lines.push(`**${headline}**${profile.location.trim() ? ` — ${profile.location.trim()}` : ''}`);
    }
    lines.push('');
  }

  // Optional profile views counter
  if (profile.widgets.showProfileViews) {
    lines.push(
      `<p align="center"><img src="https://komarev.com/ghpvc/?username=${username}&label=Profile+Views&color=0f766e&style=flat-square" alt="Profile views" /></p>`,
    );
    lines.push('');
  }

  // 2. About Me
  const aboutBullets: string[] = [];
  if (profile.workingOn.trim()) {
    aboutBullets.push(`- Currently building **${profile.workingOn.trim()}**`);
  }
  if (profile.learning.trim()) {
    aboutBullets.push(`- Currently learning **${profile.learning.trim()}**`);
  }
  if (profile.askMeAbout.trim()) {
    aboutBullets.push(`- Ask me about **${profile.askMeAbout.trim()}**`);
  }
  if (profile.openToWork) {
    aboutBullets.push(`- Open to **collaborations, freelance work, and full-time roles**`);
  }
  if (profile.funFact.trim()) {
    aboutBullets.push(`- Note: ${profile.funFact.trim()}`);
  }

  if (profile.bio.trim() || aboutBullets.length > 0) {
    lines.push(profile.templateId === 'student' ? '## About Me & Learning Journey' : '## About Me');
    lines.push('');
    if (profile.bio.trim()) {
      lines.push(profile.bio.trim());
      lines.push('');
    }
    if (aboutBullets.length > 0) {
      lines.push(...aboutBullets);
      lines.push('');
    }
  }

  // 3. Tech Stack
  const skills = getSelectedSkillObjects(profile.selectedSkills);
  if (skills.length > 0) {
    lines.push('## Tech Stack & Tools');
    lines.push('');
    if (profile.badgeStyle === 'markdown-list') {
      const grouped = new Map<string, string[]>();
      for (const skill of skills) {
        const list = grouped.get(skill.category) ?? [];
        list.push(skill.name);
        grouped.set(skill.category, list);
      }
      for (const [category, names] of grouped.entries()) {
        lines.push(`- **${category}:** ${names.join(' · ')}`);
      }
      lines.push('');
    } else {
      const badges = skills.map(
        (skill) => `![${skill.name}](${buildShieldBadgeUrl(skill, profile.badgeStyle as Exclude<BadgeStyle, 'markdown-list'>)})`,
      );
      lines.push(badges.join(' '));
      lines.push('');
    }
  }

  // 4. Featured Projects
  const validProjects = profile.projects.filter((p) => p.name.trim().length > 0);
  if (validProjects.length > 0) {
    lines.push(
      profile.templateId === 'opensource' ? '## Highlighted Repositories' : '## Featured Projects',
    );
    lines.push('');
    lines.push('| Project | Description | Tech Stack | Links |');
    lines.push('| :--- | :--- | :--- | :--- |');
    for (const proj of validProjects) {
      const linkParts: string[] = [];
      if (proj.repoUrl.trim()) {
        linkParts.push(`[Code](${ensureUrl(proj.repoUrl)})`);
      }
      if (proj.demoUrl.trim()) {
        linkParts.push(`[Live](${ensureUrl(proj.demoUrl)})`);
      }
      const linksCell = linkParts.length > 0 ? linkParts.join(' · ') : '—';
      lines.push(
        `| **${escapeMarkdownPipe(proj.name)}** | ${escapeMarkdownPipe(proj.description || 'Project repository')} | ${escapeMarkdownPipe(proj.stack || '—')} | ${linksCell} |`,
      );
    }
    lines.push('');
  }

  // 5. GitHub Stats Widgets
  const { showStats, showTopLangs, showStreak, theme } = profile.widgets;
  if (showStats || showTopLangs || showStreak) {
    lines.push('## GitHub Activity & Stats');
    lines.push('');
    lines.push('<p align="center">');
    if (showStats) {
      lines.push(
        `  <img height="170" src="https://github-readme-stats.vercel.app/api?username=${username}&show_icons=true&theme=${theme}&hide_border=true" alt="${username} GitHub stats" />`,
      );
    }
    if (showTopLangs) {
      lines.push(
        `  <img height="170" src="https://github-readme-stats.vercel.app/api/top-langs/?username=${username}&layout=compact&theme=${theme}&hide_border=true" alt="${username} top languages" />`,
      );
    }
    lines.push('</p>');
    if (showStreak) {
      lines.push('');
      lines.push('<p align="center">');
      lines.push(
        `  <img src="https://streak-stats.demolab.com?user=${username}&theme=${theme}&hide_border=true" alt="${username} GitHub streak" />`,
      );
      lines.push('</p>');
    }
    lines.push('');
  }

  // 6. Connect / Socials
  const socialItems = buildSocialBadgeMarkdown(profile);
  if (socialItems.length > 0) {
    lines.push('## Connect With Me');
    lines.push('');
    if (profile.badgeStyle === 'markdown-list') {
      lines.push(socialItems.join(' · '));
    } else {
      lines.push(`<p align="left">`);
      lines.push(`  ${socialItems.join(' ')}`);
      lines.push(`</p>`);
    }
    lines.push('');
  }

  return lines.join('\n').trim() + '\n';
}

export function generateGitCommands(rawUsername: string): string {
  const username = sanitizeUsername(rawUsername);
  return [
    `# 1. Clone your special profile repository`,
    `git clone https://github.com/${username}/${username}.git`,
    `cd ${username}`,
    ``,
    `# 2. Replace README.md with the file downloaded from GitCraft`,
    `# (Copy your downloaded README.md into this folder)`,
    ``,
    `# 3. Commit and push to update your GitHub profile`,
    `git add README.md`,
    `git commit -m "docs: design GitHub profile README"`,
    `git push origin main`,
  ].join('\n');
}

export interface GitHubUserApiPayload {
  login?: string;
  name?: string | null;
  bio?: string | null;
  location?: string | null;
  avatar_url?: string | null;
  blog?: string | null;
  twitter_username?: string | null;
  company?: string | null;
  email?: string | null;
  public_repos?: number;
  followers?: number;
  following?: number;
}

export interface GitHubRepoApiPayload {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  fork?: boolean;
  stargazers_count?: number;
}

export function mapGitHubApiToProfile(
  user: GitHubUserApiPayload,
  repos: GitHubRepoApiPayload[],
  current: ProfileConfig,
): ProfileConfig {
  const username = sanitizeUsername(user.login ?? current.username);
  const nonForkRepos = repos
    .filter((r) => !r.fork && r.name.toLowerCase() !== username.toLowerCase())
    .slice(0, 4);

  const mappedProjects: FeaturedProject[] =
    nonForkRepos.length > 0
      ? nonForkRepos.map((repo) => ({
          id: `gh-${repo.id}`,
          name: repo.name,
          description: repo.description?.trim() || 'Open-source project on GitHub.',
          repoUrl: repo.html_url,
          demoUrl: repo.homepage?.trim() || '',
          stack: repo.language || 'GitHub',
        }))
      : current.projects;

  const detectedLanguages = new Set<string>(current.selectedSkills);
  const langToSkillId: Record<string, string> = {
    javascript: 'javascript',
    typescript: 'typescript',
    python: 'python',
    'c++': 'cpp',
    java: 'java',
    go: 'go',
    php: 'php',
    dart: 'dart',
    html: 'html5',
    css: 'css3',
    vue: 'vue',
  };
  for (const repo of repos) {
    if (repo.language) {
      const mapped = langToSkillId[repo.language.toLowerCase()];
      if (mapped) detectedLanguages.add(mapped);
    }
  }

  return {
    ...current,
    username,
    displayName: user.name?.trim() || username,
    bio: user.bio?.trim() || current.bio,
    location: user.location?.trim() || current.location,
    avatarUrl: user.avatar_url || current.avatarUrl,
    company: user.company?.trim() || current.company,
    publicReposCount: user.public_repos ?? current.publicReposCount,
    followersCount: user.followers ?? current.followersCount,
    followingCount: user.following ?? current.followingCount,
    selectedSkills: Array.from(detectedLanguages),
    projects: mappedProjects,
    socials: {
      ...current.socials,
      portfolio: user.blog?.trim() || current.socials.portfolio,
      twitter: user.twitter_username?.trim() || current.socials.twitter,
      email: user.email?.trim() || current.socials.email,
    },
  };
}
