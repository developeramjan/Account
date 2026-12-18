export type UiLanguage = 'bn' | 'en';

export type WorkspaceTab = 'builder' | 'guide' | 'templates' | 'checklist';

export type BuilderSection =
  | 'identity'
  | 'about'
  | 'skills'
  | 'projects'
  | 'widgets'
  | 'socials';

export type TemplateId = 'fullstack' | 'minimal' | 'opensource' | 'student';

export type HeaderStyle = 'typing' | 'banner' | 'clean';

export type BadgeStyle = 'for-the-badge' | 'flat-square' | 'markdown-list';

export type WidgetTheme =
  | 'github_dark'
  | 'tokyonight'
  | 'default'
  | 'radical'
  | 'slateorange';

export type SkillCategory =
  | 'Languages'
  | 'Frontend'
  | 'Backend'
  | 'Database'
  | 'DevOps & Tools';

export interface TechSkill {
  id: string;
  name: string;
  category: SkillCategory;
  logo: string;
  color: string;
  logoColor?: string;
}

export interface FeaturedProject {
  id: string;
  name: string;
  description: string;
  repoUrl: string;
  demoUrl: string;
  stack: string;
}

export interface SocialLinks {
  portfolio: string;
  linkedin: string;
  twitter: string;
  facebook: string;
  youtube: string;
  devto: string;
  email: string;
}

export interface WidgetOptions {
  showStats: boolean;
  showTopLangs: boolean;
  showStreak: boolean;
  showProfileViews: boolean;
  theme: WidgetTheme;
}

export interface ProfileConfig {
  username: string;
  displayName: string;
  headline: string;
  location: string;
  bio: string;
  avatarUrl: string;
  company: string;
  templateId: TemplateId;
  headerStyle: HeaderStyle;
  badgeStyle: BadgeStyle;
  includeBanglaGreeting: boolean;
  openToWork: boolean;
  workingOn: string;
  learning: string;
  askMeAbout: string;
  funFact: string;
  selectedSkills: string[];
  projects: FeaturedProject[];
  widgets: WidgetOptions;
  socials: SocialLinks;
  publicReposCount: number;
  followersCount: number;
  followingCount: number;
}

export interface GuideStep {
  id: string;
  number: string;
  titleBn: string;
  titleEn: string;
  summaryBn: string;
  summaryEn: string;
  actionsBn: string[];
  actionsEn: string[];
  tipBn: string;
  tipEn: string;
  includeGitCommands?: boolean;
  externalUrlTemplate?: string;
  externalLabelBn?: string;
  externalLabelEn?: string;
}

export interface ChecklistItem {
  id: string;
  stepNumber: string;
  titleBn: string;
  titleEn: string;
  detailBn: string;
  detailEn: string;
}

export interface AuditCheck {
  id: string;
  passed: boolean;
  labelBn: string;
  labelEn: string;
  actionSection?: BuilderSection;
}
