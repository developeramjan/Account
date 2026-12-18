import { useEffect, useMemo, useState } from 'react';
import { BookOpen } from 'lucide-react';
import {
  DEFAULT_PROFILE,
  PROFILE_CHECKLIST,
  TEMPLATE_PRESETS,
} from './data/catalog';
import {
  BuilderSection,
  ProfileConfig,
  TemplateId,
  UiLanguage,
  WorkspaceTab,
} from './types/profile';
import {
  generateProfileReadme,
  GitHubRepoApiPayload,
  GitHubUserApiPayload,
  mapGitHubApiToProfile,
  sanitizeUsername,
} from './utils/readmeGenerator';
import { TopNav } from './components/TopNav';
import { ProfileEditor } from './components/ProfileEditor';
import { GitHubPreview } from './components/GitHubPreview';
import { TemplatesView } from './components/TemplatesView';
import { SetupGuideView } from './components/SetupGuideView';
import { ChecklistView } from './components/ChecklistView';

const STORAGE_KEYS = {
  profile: 'gitcraft_profile_v1',
  checklist: 'gitcraft_checklist_v1',
  language: 'gitcraft_lang_v1',
};

function loadInitialProfile(): ProfileConfig {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.profile);
    if (!saved) return DEFAULT_PROFILE;
    const parsed = JSON.parse(saved) as Partial<ProfileConfig>;
    if (!parsed.username || parsed.username === 'your-username') {
      return DEFAULT_PROFILE;
    }
    return {
      ...DEFAULT_PROFILE,
      ...parsed,
      widgets: { ...DEFAULT_PROFILE.widgets, ...(parsed.widgets ?? {}) },
      socials: { ...DEFAULT_PROFILE.socials, ...(parsed.socials ?? {}) },
    };
  } catch {
    return DEFAULT_PROFILE;
  }
}

function loadInitialChecklist(): string[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.checklist);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadInitialLanguage(): UiLanguage {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.language);
    if (saved === 'en' || saved === 'bn') return saved;
  } catch {
    // Ignore storage errors
  }
  return 'bn';
}

export default function App() {
  const [profile, setProfile] = useState<ProfileConfig>(loadInitialProfile);
  const [completedChecklistIds, setCompletedChecklistIds] = useState<string[]>(
    loadInitialChecklist,
  );
  const [language, setLanguage] = useState<UiLanguage>(loadInitialLanguage);
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('builder');
  const [activeSection, setActiveSection] = useState<BuilderSection>('identity');
  const [copied, setCopied] = useState(false);
  const [importStatus, setImportStatus] = useState<{
    state: 'idle' | 'loading' | 'success' | 'error';
    message: string;
  }>({ state: 'idle', message: '' });

  const isBn = language === 'bn';

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
    } catch {
      // Ignore quota errors
    }
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.checklist,
        JSON.stringify(completedChecklistIds),
      );
    } catch {
      // Ignore quota errors
    }
  }, [completedChecklistIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.language, language);
    } catch {
      // Ignore quota errors
    }
  }, [language]);

  const markdown = useMemo(() => generateProfileReadme(profile), [profile]);

  const handleUpdateProfile = (patch: Partial<ProfileConfig>) => {
    setProfile((prev) => ({ ...prev, ...patch }));
  };

  const handleResetProfile = () => {
    setProfile(DEFAULT_PROFILE);
    setImportStatus({ state: 'idle', message: '' });
  };

  const handleImportGitHub = async (rawInput: string) => {
    const cleaned = rawInput.trim().replace(/^@+/, '');
    if (!cleaned) {
      setImportStatus({
        state: 'error',
        message: isBn
          ? 'আগে আপনার GitHub username লিখুন।'
          : 'Please enter a GitHub username first.',
      });
      return;
    }

    const username = sanitizeUsername(cleaned);
    setImportStatus({
      state: 'loading',
      message: isBn
        ? `@${username} প্রোফাইল খোঁজা হচ্ছে...`
        : `Fetching @${username} from GitHub...`,
    });

    try {
      const userRes = await fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}`,
      );
      if (userRes.status === 404) {
        setImportStatus({
          state: 'error',
          message: isBn
            ? `"${username}" নামে কোনো GitHub অ্যাকাউন্ট পাওয়া যায়নি।`
            : `No GitHub user found for "${username}".`,
        });
        return;
      }
      if (!userRes.ok) {
        setImportStatus({
          state: 'error',
          message: isBn
            ? 'GitHub API সাময়িকভাবে সাড়া দিচ্ছে না। নিচে নিজেই তথ্য লিখে দিন।'
            : 'GitHub API is temporarily rate-limited. You can edit all fields manually below.',
        });
        return;
      }

      const userJson = (await userRes.json()) as GitHubUserApiPayload;
      let reposJson: GitHubRepoApiPayload[] = [];
      try {
        const reposRes = await fetch(
          `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=stars&per_page=8`,
        );
        if (reposRes.ok) {
          reposJson = (await reposRes.json()) as GitHubRepoApiPayload[];
        }
      } catch {
        // Proceed with user profile even if repos request fails
      }

      setProfile((prev) => mapGitHubApiToProfile(userJson, reposJson, prev));
      setImportStatus({
        state: 'success',
        message: isBn
          ? `@${userJson.login || username}-এর তথ্য ও টপ রিপোজিটরি ইমপোর্ট হয়েছে!`
          : `Imported profile and top repositories for @${userJson.login || username}.`,
      });
    } catch {
      setImportStatus({
        state: 'error',
        message: isBn
          ? 'নেটওয়ার্ক সমস্যা হয়েছে। আপনি নিচে হাতে সব তথ্য এডিট করতে পারবেন।'
          : 'Network unavailable. You can fill in your details manually below.',
      });
    }
  };

  const handleCopyMarkdown = async () => {
    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = markdown;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownloadReadme = () => {
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'README.md';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleApplyTemplate = (templateId: TemplateId) => {
    const preset = TEMPLATE_PRESETS.find((t) => t.id === templateId);
    if (!preset) return;
    setProfile((prev) => ({
      ...prev,
      ...preset.patch,
      widgets: {
        ...prev.widgets,
        ...(preset.patch.widgets ?? {}),
      },
    }));
    setActiveTab('builder');
  };

  const handleToggleChecklistItem = (id: string) => {
    setCompletedChecklistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleJumpToBuilderSection = (section: BuilderSection) => {
    setActiveSection(section);
    setActiveTab('builder');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopNav
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        language={language}
        onDownloadReadme={handleDownloadReadme}
      />

      {/* Workspace Context Bar (Language Switcher & Quick Step Guide Shortcut) */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-600 min-w-0">
            <span className="font-mono text-slate-900 font-medium whitespace-nowrap truncate">
              {sanitizeUsername(profile.username)}/{sanitizeUsername(profile.username)}
            </span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span className="hidden sm:inline truncate">
              {isBn
                ? 'কাস্টম GitHub Profile README ও সেটআপ গাইড'
                : 'Custom GitHub Profile README & Step-by-Step Setup'}
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {activeTab !== 'guide' && (
              <button
                type="button"
                onClick={() => setActiveTab('guide')}
                className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:text-teal-800 whitespace-nowrap cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {isBn ? 'কী কী করতে হবে দেখুন' : 'View Setup Steps'}
                </span>
              </button>
            )}

            <div
              role="group"
              aria-label="Interface language"
              className="inline-flex items-center p-0.5 bg-slate-100 rounded-md"
            >
              <button
                type="button"
                onClick={() => setLanguage('bn')}
                aria-pressed={language === 'bn'}
                className={`px-2.5 py-1 text-xs font-semibold rounded transition-colors cursor-pointer ${
                  language === 'bn'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                বাংলা
              </button>
              <button
                type="button"
                onClick={() => setLanguage('en')}
                aria-pressed={language === 'en'}
                className={`px-2.5 py-1 text-xs font-semibold rounded transition-colors cursor-pointer ${
                  language === 'en'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                English
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {activeTab === 'builder' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
                  {isBn
                    ? 'আপনার GitHub প্রোফাইল সুন্দরভাবে সাজান'
                    : 'Design Your GitHub Profile README'}
                </h1>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  {isBn
                    ? 'বাম পাশে আপনার তথ্য, স্কিল ও প্রজেক্ট বসান — ডান পাশে সাথে সাথেই GitHub প্রিভিউ ও README.md কোড তৈরি হবে।'
                    : 'Customize your details, tech stack, projects, and stats on the left—get a live GitHub preview and copy-ready README.md on the right.'}
                </p>
              </div>
              <div className="text-xs text-slate-500 font-mono tabular-nums">
                {isBn
                  ? `চেকলিস্ট: ${completedChecklistIds.length}/${PROFILE_CHECKLIST.length} সম্পন্ন`
                  : `Checklist: ${completedChecklistIds.length}/${PROFILE_CHECKLIST.length} done`}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[440px_1fr] xl:grid-cols-[460px_1fr] gap-6 items-start">
              <ProfileEditor
                profile={profile}
                activeSection={activeSection}
                onSelectSection={setActiveSection}
                onUpdateProfile={handleUpdateProfile}
                onImportGitHub={handleImportGitHub}
                importStatus={importStatus}
                language={language}
                onResetProfile={handleResetProfile}
              />

              <div className="lg:sticky lg:top-20">
                <GitHubPreview
                  profile={profile}
                  markdown={markdown}
                  language={language}
                  onCopyMarkdown={handleCopyMarkdown}
                  copied={copied}
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'guide' && (
          <SetupGuideView
            profile={profile}
            language={language}
            onJumpToBuilderSection={handleJumpToBuilderSection}
            onOpenChecklist={() => setActiveTab('checklist')}
            completedChecklistCount={completedChecklistIds.length}
            totalChecklistCount={PROFILE_CHECKLIST.length}
          />
        )}

        {activeTab === 'templates' && (
          <TemplatesView
            activeTemplateId={profile.templateId}
            onApplyTemplate={handleApplyTemplate}
            language={language}
          />
        )}

        {activeTab === 'checklist' && (
          <ChecklistView
            completedIds={completedChecklistIds}
            onToggleItem={handleToggleChecklistItem}
            onResetChecklist={() => setCompletedChecklistIds([])}
            language={language}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white mt-auto">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>
              {isBn ? 'তৈরি করেছেন' : 'Created by'}{' '}
              <a
                href="https://github.com/developeramjan"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono font-semibold text-slate-900 hover:text-teal-700 underline underline-offset-4 transition-colors"
              >
                developeramjan
              </a>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {isBn
                ? 'সব তথ্য আপনার ব্রাউজারেই লোকালি সেভ থাকে'
                : 'All edits are stored locally in your browser'}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setActiveTab('guide')}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              {isBn ? 'সেটআপ গাইড' : 'Setup Guide'}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('checklist')}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              {isBn ? 'চেকলিস্ট' : 'Checklist'}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
