import { useState } from 'react';
import {
  Check,
  Plus,
  RefreshCw,
  Search,
  Trash2,
} from 'lucide-react';
import {
  SKILL_CATEGORIES,
  TECH_SKILLS,
  WIDGET_THEMES,
} from '../data/catalog';
import {
  BadgeStyle,
  BuilderSection,
  FeaturedProject,
  HeaderStyle,
  ProfileConfig,
  SkillCategory,
  UiLanguage,
} from '../types/profile';

interface ProfileEditorProps {
  profile: ProfileConfig;
  activeSection: BuilderSection;
  onSelectSection: (section: BuilderSection) => void;
  onUpdateProfile: (patch: Partial<ProfileConfig>) => void;
  onImportGitHub: (username: string) => Promise<void>;
  importStatus: {
    state: 'idle' | 'loading' | 'success' | 'error';
    message: string;
  };
  language: UiLanguage;
  onResetProfile: () => void;
}

const SECTION_TABS: { id: BuilderSection; bn: string; en: string }[] = [
  { id: 'identity', bn: 'পরিচয় ও হেডার', en: 'Identity' },
  { id: 'about', bn: 'আমার সম্পর্কে', en: 'About' },
  { id: 'skills', bn: 'টেক স্ট্যাক', en: 'Tech Stack' },
  { id: 'projects', bn: 'প্রজেক্ট', en: 'Projects' },
  { id: 'widgets', bn: 'স্ট্যাটস কার্ড', en: 'Widgets' },
  { id: 'socials', bn: 'সোশ্যাল লিংক', en: 'Socials' },
];

export function ProfileEditor({
  profile,
  activeSection,
  onSelectSection,
  onUpdateProfile,
  onImportGitHub,
  importStatus,
  language,
  onResetProfile,
}: ProfileEditorProps) {
  const [importInput, setImportInput] = useState(
    profile.username === 'your-username' ? '' : profile.username,
  );
  const [skillQuery, setSkillQuery] = useState('');
  const [skillCategory, setSkillCategory] = useState<SkillCategory | 'All'>('All');

  const isBn = language === 'bn';

  const handleImportSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onImportGitHub(importInput);
  };

  const toggleSkill = (skillId: string) => {
    const exists = profile.selectedSkills.includes(skillId);
    const next = exists
      ? profile.selectedSkills.filter((id) => id !== skillId)
      : [...profile.selectedSkills, skillId];
    onUpdateProfile({ selectedSkills: next });
  };

  const addProject = () => {
    const newProject: FeaturedProject = {
      id: `proj-${Date.now()}`,
      name: '',
      description: '',
      repoUrl: `https://github.com/${profile.username || 'your-username'}/`,
      demoUrl: '',
      stack: '',
    };
    onUpdateProfile({ projects: [...profile.projects, newProject] });
  };

  const updateProject = (id: string, patch: Partial<FeaturedProject>) => {
    onUpdateProfile({
      projects: profile.projects.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    });
  };

  const removeProject = (id: string) => {
    onUpdateProfile({
      projects: profile.projects.filter((p) => p.id !== id),
    });
  };

  const filteredSkills = TECH_SKILLS.filter((skill) => {
    const matchesCategory =
      skillCategory === 'All' || skill.category === skillCategory;
    const matchesQuery =
      !skillQuery.trim() ||
      skill.name.toLowerCase().includes(skillQuery.trim().toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      {/* Quick GitHub Import Strip */}
      <div className="p-4 sm:p-5 border-b border-slate-200 bg-slate-50/70">
        <div className="flex items-center justify-between gap-2 mb-2">
          <h2 className="text-sm font-semibold text-slate-900">
            {isBn
              ? 'GitHub ইউজারনেম থেকে অটো-ফিল করুন'
              : 'Auto-fill from your GitHub profile'}
          </h2>
          <button
            type="button"
            onClick={onResetProfile}
            className="text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isBn ? 'রিসেট করুন' : 'Reset'}
          </button>
        </div>
        <form onSubmit={handleImportSubmit} className="flex gap-2">
          <label htmlFor="github-import-username" className="sr-only">
            {isBn ? 'গিটহাব ইউজারনেম লিখুন' : 'Enter GitHub username to import'}
          </label>
          <input
            id="github-import-username"
            type="text"
            value={importInput}
            onChange={(e) => setImportInput(e.target.value)}
            placeholder={isBn ? 'আপনার GitHub username (যেমন: torvalds)' : 'GitHub username (e.g. torvalds)'}
            className="flex-1 min-w-0 px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
          />
          <button
            type="submit"
            disabled={importStatus.state === 'loading'}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${importStatus.state === 'loading' ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            <span>{isBn ? 'ইমপোর্ট' : 'Import'}</span>
          </button>
        </form>
        {importStatus.state !== 'idle' && (
          <p
            role={importStatus.state === 'error' ? 'alert' : 'status'}
            className={`mt-2 text-xs font-medium ${
              importStatus.state === 'error'
                ? 'text-red-700'
                : importStatus.state === 'success'
                  ? 'text-teal-700'
                  : 'text-slate-600'
            }`}
          >
            {importStatus.message}
          </p>
        )}
      </div>

      {/* Section Navigation Tabs — clean 3x2 grid, zero horizontal clipping */}
      <div
        role="tablist"
        aria-label={isBn ? 'প্রোফাইল সেকশন' : 'Profile sections'}
        className="grid grid-cols-3 gap-1.5 p-2.5 border-b border-slate-200 bg-white"
      >
        {SECTION_TABS.map((sec) => {
          const isActive = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectSection(sec.id)}
              className={`px-2.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap truncate text-center cursor-pointer ${
                isActive
                  ? 'bg-teal-700 text-white'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {isBn ? sec.bn : sec.en}
            </button>
          );
        })}
      </div>

      {/* Active Section Form Body */}
      <div className="p-5 space-y-5">
        {activeSection === 'identity' && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="field-username"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  {isBn ? 'GitHub ইউজারনেম *' : 'GitHub Username *'}
                </label>
                <input
                  id="field-username"
                  type="text"
                  value={profile.username}
                  onChange={(e) => onUpdateProfile({ username: e.target.value })}
                  placeholder="your-username"
                  className="w-full px-3 py-2 text-sm font-mono bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
                />
              </div>
              <div>
                <label
                  htmlFor="field-display-name"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  {isBn ? 'আপনার নাম' : 'Display Name'}
                </label>
                <input
                  id="field-display-name"
                  type="text"
                  value={profile.displayName}
                  onChange={(e) => onUpdateProfile({ displayName: e.target.value })}
                  placeholder="Nadia Rahman"
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="field-headline"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                {isBn ? 'হেডলাইন / রোল' : 'Headline / Role'}
              </label>
              <input
                id="field-headline"
                type="text"
                value={profile.headline}
                onChange={(e) => onUpdateProfile({ headline: e.target.value })}
                placeholder="Full-Stack Developer building modern web apps"
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="field-location"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  {isBn ? 'লোকেশন' : 'Location'}
                </label>
                <input
                  id="field-location"
                  type="text"
                  value={profile.location}
                  onChange={(e) => onUpdateProfile({ location: e.target.value })}
                  placeholder="Dhaka, Bangladesh"
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
                />
              </div>
              <div>
                <label
                  htmlFor="field-company"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  {isBn ? 'প্রতিষ্ঠান / বিশ্ববিদ্যালয়' : 'Company / University'}
                </label>
                <input
                  id="field-company"
                  type="text"
                  value={profile.company}
                  onChange={(e) => onUpdateProfile({ company: e.target.value })}
                  placeholder="Independent Builder"
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
                />
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold text-slate-700 mb-2">
                {isBn ? 'হেডার স্টাইল' : 'Header Style'}
              </span>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'typing', bn: 'টাইপিং SVG', en: 'Typing SVG' },
                    { id: 'banner', bn: 'ব্যানার হেডার', en: 'Wave Banner' },
                    { id: 'clean', bn: 'ক্লিন টেক্সট', en: 'Clean Text' },
                  ] as { id: HeaderStyle; bn: string; en: string }[]
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onUpdateProfile({ headerStyle: opt.id })}
                    className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                      profile.headerStyle === opt.id
                        ? 'border-teal-700 bg-teal-50 text-teal-800'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {isBn ? opt.bn : opt.en}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2 border-t border-slate-200 space-y-3">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={profile.includeBanglaGreeting}
                  onChange={(e) =>
                    onUpdateProfile({ includeBanglaGreeting: e.target.checked })
                  }
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-teal-700 focus:ring-teal-600"
                />
                <span className="text-sm text-slate-700">
                  {isBn
                    ? 'শুরুতে "Assalamu Alaikum" গ্রিটিং যোগ করুন'
                    : 'Include "Assalamu Alaikum" greeting in header'}
                </span>
              </label>

              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={profile.openToWork}
                  onChange={(e) =>
                    onUpdateProfile({ openToWork: e.target.checked })
                  }
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-teal-700 focus:ring-teal-600"
                />
                <span className="text-sm text-slate-700">
                  {isBn
                    ? 'Open to work / collaboration লাইন দেখান'
                    : 'Show "Open to collaborations & roles" highlight'}
                </span>
              </label>
            </div>
          </>
        )}

        {activeSection === 'about' && (
          <>
            <div>
              <label
                htmlFor="field-bio"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                {isBn ? 'সংক্ষিপ্ত পরিচয় (Bio)' : 'Short Bio'}
              </label>
              <textarea
                id="field-bio"
                rows={3}
                value={profile.bio}
                onChange={(e) => onUpdateProfile({ bio: e.target.value })}
                placeholder="Write 1–2 concise sentences about what you build..."
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
              />
            </div>

            <div>
              <label
                htmlFor="field-working-on"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                {isBn ? 'বর্তমানে যে প্রজেক্টে কাজ করছেন' : 'Currently working on'}
              </label>
              <input
                id="field-working-on"
                type="text"
                value={profile.workingOn}
                onChange={(e) => onUpdateProfile({ workingOn: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
              />
            </div>

            <div>
              <label
                htmlFor="field-learning"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                {isBn ? 'বর্তমানে যা শিখছেন' : 'Currently learning'}
              </label>
              <input
                id="field-learning"
                type="text"
                value={profile.learning}
                onChange={(e) => onUpdateProfile({ learning: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
              />
            </div>

            <div>
              <label
                htmlFor="field-ask-me"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                {isBn ? 'যেসব বিষয়ে প্রশ্ন করতে পারেন (Ask me about)' : 'Ask me about'}
              </label>
              <input
                id="field-ask-me"
                type="text"
                value={profile.askMeAbout}
                onChange={(e) => onUpdateProfile({ askMeAbout: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
              />
            </div>

            <div>
              <label
                htmlFor="field-fun-fact"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                {isBn ? 'অতিরিক্ত নোট / মজার তথ্য (ঐচ্ছিক)' : 'Short personal note (optional)'}
              </label>
              <input
                id="field-fun-fact"
                type="text"
                value={profile.funFact}
                onChange={(e) => onUpdateProfile({ funFact: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
              />
            </div>
          </>
        )}

        {activeSection === 'skills' && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-700">
                {isBn ? 'ব্যাজ স্টাইল' : 'Badge Format'}
              </span>
              <span className="text-xs text-slate-500 font-mono tabular-nums">
                {profile.selectedSkills.length} {isBn ? 'টি সিলেক্টেড' : 'selected'}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'for-the-badge', label: 'For The Badge' },
                  { id: 'flat-square', label: 'Flat Square' },
                  { id: 'markdown-list', label: 'Clean List' },
                ] as { id: BadgeStyle; label: string }[]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onUpdateProfile({ badgeStyle: opt.id })}
                  className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                    profile.badgeStyle === opt.id
                      ? 'border-teal-700 bg-teal-50 text-teal-800'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Search & Category Filter */}
            <div className="space-y-2.5 pt-2 border-t border-slate-200">
              <div className="relative">
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <label htmlFor="skill-search" className="sr-only">
                  {isBn ? 'টেকনোলজি খুঁজুন' : 'Search technologies'}
                </label>
                <input
                  id="skill-search"
                  type="search"
                  value={skillQuery}
                  onChange={(e) => setSkillQuery(e.target.value)}
                  placeholder={isBn ? 'টেকনোলজি খুঁজুন (যেমন: React, Docker)...' : 'Filter skills (e.g. React, Docker)...'}
                  className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
                />
              </div>

              <div className="flex items-center gap-1 overflow-x-auto pb-1">
                {(['All', ...SKILL_CATEGORIES] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSkillCategory(cat)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      skillCategory === cat
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Skill Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-[340px] overflow-y-auto pr-1">
              {filteredSkills.map((skill) => {
                const selected = profile.selectedSkills.includes(skill.id);
                return (
                  <button
                    key={skill.id}
                    type="button"
                    onClick={() => toggleSkill(skill.id)}
                    aria-pressed={selected}
                    className={`flex items-center justify-between gap-2 px-3 py-2 text-xs font-medium rounded-lg border text-left transition-colors cursor-pointer ${
                      selected
                        ? 'border-teal-700 bg-teal-50 text-teal-900'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <span className="truncate">{skill.name}</span>
                    {selected && (
                      <Check
                        className="w-3.5 h-3.5 text-teal-700 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </>
        )}

        {activeSection === 'projects' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs text-slate-600">
                {isBn
                  ? 'আপনার সেরা ২-৪টি প্রজেক্ট যোগ করুন — README টেবিলে দেখাবে।'
                  : 'Showcase 2–4 standout projects in your README table.'}
              </p>
              <button
                type="button"
                onClick={addProject}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-teal-800 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isBn ? 'প্রজেক্ট যোগ করুন' : 'Add Project'}</span>
              </button>
            </div>

            {profile.projects.length === 0 ? (
              <div className="py-8 text-center border border-dashed border-slate-300 rounded-lg">
                <p className="text-sm text-slate-600 mb-3">
                  {isBn ? 'এখনো কোনো প্রজেক্ট যোগ করা হয়নি।' : 'No featured projects yet.'}
                </p>
                <button
                  type="button"
                  onClick={addProject}
                  className="px-4 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg cursor-pointer"
                >
                  {isBn ? 'প্রথম প্রজেক্ট যোগ করুন' : 'Add First Project'}
                </button>
              </div>
            ) : (
              <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg">
                {profile.projects.map((proj, index) => (
                  <div key={proj.id} className="p-4 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-slate-500 font-mono tabular-nums">
                        {isBn ? `প্রজেক্ট ০${index + 1}` : `Project 0${index + 1}`}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeProject(proj.id)}
                        aria-label={`Remove ${proj.name || `Project ${index + 1}`}`}
                        className="p-1 text-slate-400 hover:text-red-600 transition-colors rounded cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label
                          htmlFor={`proj-name-${proj.id}`}
                          className="block text-xs font-medium text-slate-700 mb-1"
                        >
                          {isBn ? 'প্রজেক্টের নাম' : 'Project Name'}
                        </label>
                        <input
                          id={`proj-name-${proj.id}`}
                          type="text"
                          value={proj.name}
                          onChange={(e) =>
                            updateProject(proj.id, { name: e.target.value })
                          }
                          placeholder="TaskFlow Workspace"
                          className="w-full px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor={`proj-stack-${proj.id}`}
                          className="block text-xs font-medium text-slate-700 mb-1"
                        >
                          {isBn ? 'ব্যবহৃত টেকনোলজি' : 'Tech Stack'}
                        </label>
                        <input
                          id={`proj-stack-${proj.id}`}
                          type="text"
                          value={proj.stack}
                          onChange={(e) =>
                            updateProject(proj.id, { stack: e.target.value })
                          }
                          placeholder="React, Node.js, PostgreSQL"
                          className="w-full px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor={`proj-desc-${proj.id}`}
                        className="block text-xs font-medium text-slate-700 mb-1"
                      >
                        {isBn ? '১ লাইনের বিবরণ' : 'One-line Description'}
                      </label>
                      <input
                        id={`proj-desc-${proj.id}`}
                        type="text"
                        value={proj.description}
                        onChange={(e) =>
                          updateProject(proj.id, { description: e.target.value })
                        }
                        placeholder="Short summary of what the project solves"
                        className="w-full px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label
                          htmlFor={`proj-repo-${proj.id}`}
                          className="block text-xs font-medium text-slate-700 mb-1"
                        >
                          {isBn ? 'GitHub রিপো লিংক' : 'Repository URL'}
                        </label>
                        <input
                          id={`proj-repo-${proj.id}`}
                          type="url"
                          value={proj.repoUrl}
                          onChange={(e) =>
                            updateProject(proj.id, { repoUrl: e.target.value })
                          }
                          placeholder="https://github.com/..."
                          className="w-full px-3 py-1.5 text-xs font-mono bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor={`proj-demo-${proj.id}`}
                          className="block text-xs font-medium text-slate-700 mb-1"
                        >
                          {isBn ? 'লাইভ ডেমো লিংক (ঐচ্ছিক)' : 'Live Demo URL (optional)'}
                        </label>
                        <input
                          id={`proj-demo-${proj.id}`}
                          type="url"
                          value={proj.demoUrl}
                          onChange={(e) =>
                            updateProject(proj.id, { demoUrl: e.target.value })
                          }
                          placeholder="https://..."
                          className="w-full px-3 py-1.5 text-xs font-mono bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeSection === 'widgets' && (
          <div className="space-y-5">
            <div className="space-y-3">
              <span className="block text-xs font-semibold text-slate-700">
                {isBn ? 'কোন কোন GitHub স্ট্যাটস কার্ড দেখাবেন' : 'Enabled GitHub Widgets'}
              </span>

              {(
                [
                  {
                    key: 'showStats',
                    bn: 'GitHub Stats Card (Stars, Commits, PRs)',
                    en: 'GitHub Stats Card (Stars, Commits, PRs)',
                  },
                  {
                    key: 'showTopLangs',
                    bn: 'Top Languages Card (সবচেয়ে বেশি ব্যবহৃত ভাষা)',
                    en: 'Top Languages Breakdown Card',
                  },
                  {
                    key: 'showStreak',
                    bn: 'Contribution Streak Card (টানা কোডিং স্ট্রিক)',
                    en: 'GitHub Streak Stats Card',
                  },
                  {
                    key: 'showProfileViews',
                    bn: 'Profile Views Counter (কতজন প্রোফাইল দেখেছে)',
                    en: 'Profile Views Counter Badge',
                  },
                ] as const
              ).map((item) => (
                <label
                  key={item.key}
                  className="flex items-center justify-between gap-3 p-3 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50 transition-colors"
                >
                  <span className="text-sm text-slate-800">
                    {isBn ? item.bn : item.en}
                  </span>
                  <input
                    type="checkbox"
                    checked={profile.widgets[item.key]}
                    onChange={(e) =>
                      onUpdateProfile({
                        widgets: {
                          ...profile.widgets,
                          [item.key]: e.target.checked,
                        },
                      })
                    }
                    className="h-4 w-4 rounded border-slate-300 text-teal-700 focus:ring-teal-600"
                  />
                </label>
              ))}
            </div>

            <div className="pt-2 border-t border-slate-200">
              <span className="block text-xs font-semibold text-slate-700 mb-2">
                {isBn ? 'কার্ড ও ব্যানার থিম' : 'Widget & Banner Theme'}
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {WIDGET_THEMES.map((theme) => {
                  const active = profile.widgets.theme === theme.id;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() =>
                        onUpdateProfile({
                          widgets: { ...profile.widgets, theme: theme.id },
                        })
                      }
                      className={`flex items-center gap-2 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                        active
                          ? 'border-teal-700 bg-teal-50 text-teal-900'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="w-3.5 h-3.5 rounded-sm border border-slate-300 shrink-0"
                        style={{ backgroundColor: theme.bgHex }}
                      />
                      <span className="truncate">{theme.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {activeSection === 'socials' && (
          <div className="space-y-4">
            <p className="text-xs text-slate-600">
              {isBn
                ? 'শুধু যেগুলো দেখাতে চান সেগুলো পূরণ করুন। খালি ঘরগুলো README-তে বাদ পড়বে।'
                : 'Fill only the links you want displayed. Blank fields are omitted automatically.'}
            </p>
            {(
              [
                { key: 'portfolio', labelBn: 'পোর্টফোলিও ওয়েবসাইট URL', labelEn: 'Portfolio Website URL', placeholder: 'https://your-site.dev' },
                { key: 'linkedin', labelBn: 'LinkedIn ইউজারনেম বা লিংক', labelEn: 'LinkedIn Username or URL', placeholder: 'your-linkedin' },
                { key: 'email', labelBn: 'ইমেইল অ্যাড্রেস', labelEn: 'Email Address', placeholder: 'you@example.com' },
                { key: 'twitter', labelBn: 'X (Twitter) ইউজারনেম', labelEn: 'X (Twitter) Handle', placeholder: 'yourhandle' },
                { key: 'facebook', labelBn: 'Facebook ইউজারনেম', labelEn: 'Facebook Username', placeholder: 'your.profile' },
                { key: 'youtube', labelBn: 'YouTube চ্যানেল হ্যান্ডেল', labelEn: 'YouTube Handle', placeholder: '@yourchannel' },
                { key: 'devto', labelBn: 'Dev.to ইউজারনেম', labelEn: 'Dev.to Username', placeholder: 'yourdevhandle' },
              ] as const
            ).map((field) => (
              <div key={field.key}>
                <label
                  htmlFor={`social-${field.key}`}
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  {isBn ? field.labelBn : field.labelEn}
                </label>
                <input
                  id={`social-${field.key}`}
                  type="text"
                  value={profile.socials[field.key]}
                  onChange={(e) =>
                    onUpdateProfile({
                      socials: {
                        ...profile.socials,
                        [field.key]: e.target.value,
                      },
                    })
                  }
                  placeholder={field.placeholder}
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
