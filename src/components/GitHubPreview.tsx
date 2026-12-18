import { useState } from 'react';
import {
  Building2,
  Check,
  Code2,
  Copy,
  Eye,
  Link2,
  MapPin,
  Moon,
  Sun,
  Users,
} from 'lucide-react';
import { WIDGET_THEMES } from '../data/catalog';
import defaultAvatarImg from '../assets/images/avatar_developer_sample_1797623970549.jpg';
import { ProfileConfig, UiLanguage } from '../types/profile';
import {
  getSelectedSkillObjects,
  sanitizeUsername,
} from '../utils/readmeGenerator';

interface GitHubPreviewProps {
  profile: ProfileConfig;
  markdown: string;
  language: UiLanguage;
  onCopyMarkdown: () => void;
  copied: boolean;
}

export function GitHubPreview({
  profile,
  markdown,
  language,
  onCopyMarkdown,
  copied,
}: GitHubPreviewProps) {
  const [viewMode, setViewMode] = useState<'preview' | 'markdown'>('preview');
  const [ghDark, setGhDark] = useState(true);
  const [avatarFailed, setAvatarFailed] = useState(false);

  const isBn = language === 'bn';
  const username = sanitizeUsername(profile.username);
  const selectedSkills = getSelectedSkillObjects(profile.selectedSkills);
  const validProjects = profile.projects.filter((p) => p.name.trim().length > 0);
  const widgetThemeObj =
    WIDGET_THEMES.find((t) => t.id === profile.widgets.theme) ?? WIDGET_THEMES[0];

  const groupedSkills = selectedSkills.reduce<Record<string, string[]>>(
    (acc, skill) => {
      if (!acc[skill.category]) acc[skill.category] = [];
      acc[skill.category].push(skill.name);
      return acc;
    },
    {},
  );

  const socialItems = [
    profile.socials.portfolio.trim() && { label: 'Portfolio', color: '#0F766E' },
    profile.socials.linkedin.trim() && { label: 'LinkedIn', color: '#0A66C2' },
    profile.socials.twitter.trim() && { label: 'X', color: '#0F172A' },
    profile.socials.facebook.trim() && { label: 'Facebook', color: '#1877F2' },
    profile.socials.youtube.trim() && { label: 'YouTube', color: '#DC2626' },
    profile.socials.devto.trim() && { label: 'Dev.to', color: '#1E293B' },
    profile.socials.email.trim() && { label: 'Email', color: '#EA4335' },
  ].filter(Boolean) as { label: string; color: string }[];

  const lineCount = markdown.split('\n').length;

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
      {/* Preview Toolbar */}
      <div className="px-4 py-3 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-white">
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
          <button
            type="button"
            onClick={() => setViewMode('preview')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              viewMode === 'preview'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{isBn ? 'লাইভ প্রিভিউ' : 'GitHub Preview'}</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('markdown')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              viewMode === 'markdown'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{isBn ? 'README.md কোড' : 'Raw Markdown'}</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          {viewMode === 'preview' && (
            <button
              type="button"
              onClick={() => setGhDark((prev) => !prev)}
              aria-label={
                ghDark
                  ? 'Switch GitHub preview to light mode'
                  : 'Switch GitHub preview to dark mode'
              }
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              {ghDark ? (
                <Sun className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Moon className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{ghDark ? 'Light' : 'Dark'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onCopyMarkdown}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              copied
                ? 'bg-teal-700 text-white'
                : 'bg-slate-900 text-white hover:bg-slate-800'
            }`}
          >
            {copied ? (
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>
              {copied
                ? isBn
                  ? 'কপি হয়েছে'
                  : 'Copied'
                : isBn
                  ? 'কোড কপি করুন'
                  : 'Copy Markdown'}
            </span>
          </button>
        </div>
      </div>

      {/* Main Preview Body */}
      {viewMode === 'preview' ? (
        <div
          data-testid="github-live-preview"
          className={`p-5 sm:p-6 transition-colors ${
            ghDark ? 'bg-[#0d1117] text-[#e6edf3]' : 'bg-white text-[#1f2328]'
          }`}
        >
          {/* Authentic GitHub Overview Split: Left Sidebar + Right README */}
          <div className="grid grid-cols-1 xl:grid-cols-[200px_1fr] gap-6 items-start">
            {/* GitHub Profile Sidebar Simulation */}
            <aside className="space-y-3">
              <div className="flex xl:flex-col items-center xl:items-start gap-4 xl:gap-3">
                <div
                  className={`w-16 h-16 xl:w-44 xl:h-44 rounded-full overflow-hidden border shrink-0 flex items-center justify-center ${
                    ghDark
                      ? 'border-[#30363d] bg-[#161b22]'
                      : 'border-[#d0d7de] bg-slate-100'
                  }`}
                >
                  {!avatarFailed ? (
                    <img
                      src={profile.avatarUrl || defaultAvatarImg}
                      alt={`${profile.displayName || username} profile avatar`}
                      referrerPolicy="no-referrer"
                      onError={() => setAvatarFailed(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="font-display text-2xl font-bold text-teal-600">
                      {(profile.displayName || username).slice(0, 2).toUpperCase()}
                    </span>
                  )}
                </div>

                <div className="min-w-0">
                  <p className="font-display text-lg font-bold leading-tight truncate">
                    {profile.displayName.trim() || username}
                  </p>
                  <p
                    className={`text-sm font-mono truncate ${
                      ghDark ? 'text-[#8b949e]' : 'text-[#656d76]'
                    }`}
                  >
                    {username}
                  </p>
                </div>
              </div>

              {profile.bio.trim() && (
                <p
                  className={`text-xs leading-relaxed ${
                    ghDark ? 'text-[#c9d1d9]' : 'text-[#1f2328]'
                  }`}
                >
                  {profile.bio.trim()}
                </p>
              )}

              <div
                className={`flex items-center gap-1.5 text-xs font-mono tabular-nums ${
                  ghDark ? 'text-[#8b949e]' : 'text-[#656d76]'
                }`}
              >
                <Users className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>
                  <strong className={ghDark ? 'text-[#e6edf3]' : 'text-[#1f2328]'}>
                    {profile.followersCount}
                  </strong>{' '}
                  followers ·{' '}
                  <strong className={ghDark ? 'text-[#e6edf3]' : 'text-[#1f2328]'}>
                    {profile.followingCount}
                  </strong>{' '}
                  following
                </span>
              </div>

              <div
                className={`space-y-1.5 text-xs ${
                  ghDark ? 'text-[#8b949e]' : 'text-[#656d76]'
                }`}
              >
                {profile.company.trim() && (
                  <div className="flex items-center gap-1.5 truncate">
                    <Building2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span className="truncate">{profile.company.trim()}</span>
                  </div>
                )}
                {profile.location.trim() && (
                  <div className="flex items-center gap-1.5 truncate">
                    <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span className="truncate">{profile.location.trim()}</span>
                  </div>
                )}
                {profile.socials.portfolio.trim() && (
                  <div className="flex items-center gap-1.5 truncate">
                    <Link2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span className="truncate">
                      {profile.socials.portfolio.replace(/^https?:\/\//, '')}
                    </span>
                  </div>
                )}
              </div>
            </aside>

            {/* GitHub Profile README Box */}
            <div
              className={`border rounded-lg overflow-hidden ${
                ghDark ? 'border-[#30363d] bg-[#0d1117]' : 'border-[#d0d7de] bg-white'
              }`}
            >
              {/* Repo path bar */}
              <div
                className={`px-4 py-2.5 text-xs font-mono border-b flex items-center justify-between gap-2 ${
                  ghDark
                    ? 'border-[#30363d] text-[#8b949e]'
                    : 'border-[#d0d7de] text-[#656d76]'
                }`}
              >
                <span className="truncate">
                  {username} / <strong className={ghDark ? 'text-[#e6edf3]' : 'text-[#1f2328]'}>README.md</strong>
                </span>
                <span className="shrink-0 tabular-nums">{lineCount} lines</span>
              </div>

              {/* Rendered Markdown Simulation */}
              <div className="p-5 sm:p-6 space-y-6">
                {/* Header Style Preview */}
                {profile.headerStyle === 'banner' && (
                  <div
                    className="rounded-lg px-6 py-8 text-center text-white"
                    style={{ backgroundColor: widgetThemeObj.bgHex }}
                  >
                    <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                      {profile.displayName.trim() || username}
                    </h3>
                    <p className="mt-1.5 text-sm text-white/85">
                      {profile.headline.trim() || 'Software Developer'}
                    </p>
                    {profile.includeBanglaGreeting && (
                      <p className="mt-3 text-xs font-medium text-white/75">
                        আসসালামু আলাইকুম / Hello! {profile.location.trim() ? `· ${profile.location.trim()}` : ''}
                      </p>
                    )}
                  </div>
                )}

                {profile.headerStyle === 'typing' && (
                  <div className="text-center py-3 space-y-1.5">
                    <p
                      className="font-display text-xl sm:text-2xl font-bold tracking-tight"
                      style={{ color: widgetThemeObj.accentHex }}
                    >
                      {profile.includeBanglaGreeting
                        ? `Assalamu Alaikum! I'm ${profile.displayName.trim() || username}`
                        : `Hi there, I'm ${profile.displayName.trim() || username}`}
                      <span
                        aria-hidden="true"
                        className="inline-block w-0.5 h-5 ml-1 align-middle bg-current opacity-80"
                      />
                    </p>
                    {profile.headline.trim() && (
                      <p
                        className={`text-xs ${
                          ghDark ? 'text-[#8b949e]' : 'text-[#656d76]'
                        }`}
                      >
                        {profile.headline.trim()}
                      </p>
                    )}
                  </div>
                )}

                {profile.headerStyle === 'clean' && (
                  <div
                    className={`pb-3 border-b ${
                      ghDark ? 'border-[#21262d]' : 'border-[#d8dee4]'
                    }`}
                  >
                    <h3 className="font-display text-2xl font-bold tracking-tight">
                      {profile.includeBanglaGreeting ? 'Assalamu Alaikum! ' : 'Hi, '}
                      I'm {profile.displayName.trim() || username}
                    </h3>
                    {profile.headline.trim() && (
                      <p
                        className={`mt-1.5 text-sm font-medium ${
                          ghDark ? 'text-[#c9d1d9]' : 'text-[#1f2328]'
                        }`}
                      >
                        {profile.headline.trim()}
                        {profile.location.trim() ? ` — ${profile.location.trim()}` : ''}
                      </p>
                    )}
                  </div>
                )}

                {profile.widgets.showProfileViews && (
                  <div className="flex justify-center">
                    <div className="inline-flex text-[11px] font-mono overflow-hidden rounded-sm">
                      <span className="px-2 py-0.5 bg-[#555555] text-white">
                        Profile Views
                      </span>
                      <span className="px-2 py-0.5 bg-[#0F766E] text-white font-semibold tabular-nums">
                        1,248
                      </span>
                    </div>
                  </div>
                )}

                {/* About Me Section */}
                {(profile.bio.trim() ||
                  profile.workingOn.trim() ||
                  profile.learning.trim() ||
                  profile.askMeAbout.trim() ||
                  profile.openToWork) && (
                  <section className="space-y-2.5">
                    <h4
                      className={`text-base font-semibold pb-1.5 border-b ${
                        ghDark ? 'border-[#21262d]' : 'border-[#d8dee4]'
                      }`}
                    >
                      {profile.templateId === 'student'
                        ? 'About Me & Learning Journey'
                        : 'About Me'}
                    </h4>
                    {profile.bio.trim() && (
                      <p
                        className={`text-sm leading-relaxed ${
                          ghDark ? 'text-[#c9d1d9]' : 'text-[#1f2328]'
                        }`}
                      >
                        {profile.bio.trim()}
                      </p>
                    )}
                    <ul
                      className={`list-disc pl-5 space-y-1 text-sm ${
                        ghDark ? 'text-[#c9d1d9]' : 'text-[#1f2328]'
                      }`}
                    >
                      {profile.workingOn.trim() && (
                        <li>
                          Currently building{' '}
                          <strong className={ghDark ? 'text-white' : 'text-slate-900'}>
                            {profile.workingOn.trim()}
                          </strong>
                        </li>
                      )}
                      {profile.learning.trim() && (
                        <li>
                          Currently learning{' '}
                          <strong className={ghDark ? 'text-white' : 'text-slate-900'}>
                            {profile.learning.trim()}
                          </strong>
                        </li>
                      )}
                      {profile.askMeAbout.trim() && (
                        <li>
                          Ask me about{' '}
                          <strong className={ghDark ? 'text-white' : 'text-slate-900'}>
                            {profile.askMeAbout.trim()}
                          </strong>
                        </li>
                      )}
                      {profile.openToWork && (
                        <li>
                          Open to{' '}
                          <strong className={ghDark ? 'text-white' : 'text-slate-900'}>
                            collaborations, freelance work, and full-time roles
                          </strong>
                        </li>
                      )}
                      {profile.funFact.trim() && (
                        <li>Note: {profile.funFact.trim()}</li>
                      )}
                    </ul>
                  </section>
                )}

                {/* Tech Stack Preview */}
                {selectedSkills.length > 0 && (
                  <section className="space-y-3">
                    <h4
                      className={`text-base font-semibold pb-1.5 border-b ${
                        ghDark ? 'border-[#21262d]' : 'border-[#d8dee4]'
                      }`}
                    >
                      Tech Stack & Tools
                    </h4>
                    {profile.badgeStyle === 'markdown-list' ? (
                      <ul
                        className={`list-disc pl-5 space-y-1 text-sm ${
                          ghDark ? 'text-[#c9d1d9]' : 'text-[#1f2328]'
                        }`}
                      >
                        {Object.entries(groupedSkills).map(([cat, names]) => (
                          <li key={cat}>
                            <strong className={ghDark ? 'text-white' : 'text-slate-900'}>
                              {cat}:
                            </strong>{' '}
                            {names.join(' · ')}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <div className="flex flex-wrap gap-1.5">
                        {selectedSkills.map((skill) => {
                          const darkText = skill.logoColor === '111827';
                          return (
                            <span
                              key={skill.id}
                              style={{
                                backgroundColor: `#${skill.color}`,
                                color: darkText ? '#111827' : '#FFFFFF',
                              }}
                              className={`inline-flex items-center font-mono font-semibold tracking-wide ${
                                profile.badgeStyle === 'for-the-badge'
                                  ? 'px-2.5 py-1 text-[11px] uppercase'
                                  : 'px-2 py-0.5 text-[11px]'
                              }`}
                            >
                              {skill.name}
                            </span>
                          );
                        })}
                      </div>
                    )}
                  </section>
                )}

                {/* Featured Projects Table */}
                {validProjects.length > 0 && (
                  <section className="space-y-3">
                    <h4
                      className={`text-base font-semibold pb-1.5 border-b ${
                        ghDark ? 'border-[#21262d]' : 'border-[#d8dee4]'
                      }`}
                    >
                      {profile.templateId === 'opensource'
                        ? 'Highlighted Repositories'
                        : 'Featured Projects'}
                    </h4>
                    <div className="overflow-x-auto">
                      <table
                        className={`w-full text-xs border-collapse border ${
                          ghDark ? 'border-[#30363d]' : 'border-[#d0d7de]'
                        }`}
                      >
                        <thead>
                          <tr
                            className={
                              ghDark ? 'bg-[#161b22]' : 'bg-[#f6f8fa]'
                            }
                          >
                            <th
                              className={`text-left px-3 py-2 font-semibold border ${
                                ghDark ? 'border-[#30363d]' : 'border-[#d0d7de]'
                              }`}
                            >
                              Project
                            </th>
                            <th
                              className={`text-left px-3 py-2 font-semibold border ${
                                ghDark ? 'border-[#30363d]' : 'border-[#d0d7de]'
                              }`}
                            >
                              Description
                            </th>
                            <th
                              className={`text-left px-3 py-2 font-semibold border ${
                                ghDark ? 'border-[#30363d]' : 'border-[#d0d7de]'
                              }`}
                            >
                              Stack
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {validProjects.map((proj) => (
                            <tr key={proj.id}>
                              <td
                                className={`px-3 py-2 font-semibold border whitespace-nowrap ${
                                  ghDark
                                    ? 'border-[#30363d] text-[#58a6ff]'
                                    : 'border-[#d0d7de] text-[#0969da]'
                                }`}
                              >
                                {proj.name}
                              </td>
                              <td
                                className={`px-3 py-2 border ${
                                  ghDark
                                    ? 'border-[#30363d] text-[#c9d1d9]'
                                    : 'border-[#d0d7de] text-[#1f2328]'
                                }`}
                              >
                                {proj.description || 'Project repository'}
                              </td>
                              <td
                                className={`px-3 py-2 border font-mono text-[11px] ${
                                  ghDark
                                    ? 'border-[#30363d] text-[#8b949e]'
                                    : 'border-[#d0d7de] text-[#656d76]'
                                }`}
                              >
                                {proj.stack || '—'}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </section>
                )}

                {/* GitHub Stats Cards Preview */}
                {(profile.widgets.showStats ||
                  profile.widgets.showTopLangs ||
                  profile.widgets.showStreak) && (
                  <section className="space-y-3">
                    <h4
                      className={`text-base font-semibold pb-1.5 border-b ${
                        ghDark ? 'border-[#21262d]' : 'border-[#d8dee4]'
                      }`}
                    >
                      GitHub Activity & Stats
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {profile.widgets.showStats && (
                        <div
                          className="rounded-lg p-4 border border-white/10"
                          style={{
                            backgroundColor: widgetThemeObj.bgHex,
                            color:
                              widgetThemeObj.id === 'default' ? '#1f2328' : '#e6edf3',
                          }}
                        >
                          <p
                            className="text-xs font-bold mb-2.5 truncate"
                            style={{ color: widgetThemeObj.accentHex }}
                          >
                            {profile.displayName.trim() || username}'s GitHub Stats
                          </p>
                          <dl className="space-y-1.5 text-xs font-mono tabular-nums">
                            <div className="flex justify-between">
                              <dt className="opacity-80">Public Repos</dt>
                              <dd className="font-semibold">{profile.publicReposCount}</dd>
                            </div>
                            <div className="flex justify-between">
                              <dt className="opacity-80">Total Commits</dt>
                              <dd className="font-semibold">412</dd>
                            </div>
                            <div className="flex justify-between">
                              <dt className="opacity-80">Total PRs</dt>
                              <dd className="font-semibold">38</dd>
                            </div>
                          </dl>
                        </div>
                      )}

                      {profile.widgets.showTopLangs && (
                        <div
                          className="rounded-lg p-4 border border-white/10"
                          style={{
                            backgroundColor: widgetThemeObj.bgHex,
                            color:
                              widgetThemeObj.id === 'default' ? '#1f2328' : '#e6edf3',
                          }}
                        >
                          <p
                            className="text-xs font-bold mb-2.5"
                            style={{ color: widgetThemeObj.accentHex }}
                          >
                            Most Used Languages
                          </p>
                          <div className="h-2 rounded-full overflow-hidden flex mb-3 bg-slate-700/40">
                            <div className="w-[46%] bg-[#3178C6]" />
                            <div className="w-[29%] bg-[#F7DF1E]" />
                            <div className="w-[15%] bg-[#38BDF8]" />
                            <div className="w-[10%] bg-[#339933]" />
                          </div>
                          <div className="grid grid-cols-2 gap-1.5 text-[11px] font-mono tabular-nums opacity-90">
                            <span>TypeScript 46%</span>
                            <span>JavaScript 29%</span>
                            <span>CSS 15%</span>
                            <span>Node 10%</span>
                          </div>
                        </div>
                      )}
                    </div>

                    {profile.widgets.showStreak && (
                      <div
                        className="rounded-lg p-4 border border-white/10 grid grid-cols-3 divide-x divide-white/10 text-center"
                        style={{
                          backgroundColor: widgetThemeObj.bgHex,
                          color:
                            widgetThemeObj.id === 'default' ? '#1f2328' : '#e6edf3',
                        }}
                      >
                        <div className="px-2">
                          <p className="text-base font-bold font-mono tabular-nums">
                            412
                          </p>
                          <p className="text-[11px] opacity-75">Total</p>
                        </div>
                        <div className="px-2">
                          <p
                            className="text-base font-bold font-mono tabular-nums"
                            style={{ color: widgetThemeObj.accentHex }}
                          >
                            14 days
                          </p>
                          <p className="text-[11px] opacity-75">Current Streak</p>
                        </div>
                        <div className="px-2">
                          <p className="text-base font-bold font-mono tabular-nums">
                            29 days
                          </p>
                          <p className="text-[11px] opacity-75">Longest</p>
                        </div>
                      </div>
                    )}
                  </section>
                )}

                {/* Social Links Preview */}
                {socialItems.length > 0 && (
                  <section className="space-y-3">
                    <h4
                      className={`text-base font-semibold pb-1.5 border-b ${
                        ghDark ? 'border-[#21262d]' : 'border-[#d8dee4]'
                      }`}
                    >
                      Connect With Me
                    </h4>
                    {profile.badgeStyle === 'markdown-list' ? (
                      <p
                        className={`text-sm font-medium ${
                          ghDark ? 'text-[#58a6ff]' : 'text-[#0969da]'
                        }`}
                      >
                        {socialItems.map((s) => s.label).join(' · ')}
                      </p>
                    ) : (
                      <div className="flex flex-wrap gap-2">
                        {socialItems.map((s) => (
                          <span
                            key={s.label}
                            style={{ backgroundColor: s.color }}
                            className="px-2.5 py-1 text-[11px] font-mono font-semibold text-white uppercase tracking-wide"
                          >
                            {s.label}
                          </span>
                        ))}
                      </div>
                    )}
                  </section>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div
          data-testid="raw-markdown-view"
          className="bg-slate-950 text-slate-100 p-4 sm:p-5 overflow-x-auto max-h-[680px] overflow-y-auto"
        >
          <pre className="text-xs leading-relaxed font-mono whitespace-pre">
            <code>{markdown}</code>
          </pre>
        </div>
      )}
    </div>
  );
}
