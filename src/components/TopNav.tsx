import { Download } from 'lucide-react';
import { UiLanguage, WorkspaceTab } from '../types/profile';

interface TopNavProps {
  activeTab: WorkspaceTab;
  onSelectTab: (tab: WorkspaceTab) => void;
  language: UiLanguage;
  onDownloadReadme: () => void;
}

const NAV_ITEMS: { id: WorkspaceTab; labelBn: string; labelEn: string }[] = [
  { id: 'builder', labelBn: 'প্রোফাইল বিল্ডার', labelEn: 'Profile Builder' },
  { id: 'guide', labelBn: 'সেটআপ গাইড', labelEn: 'Setup Guide' },
  { id: 'templates', labelBn: 'টেমপ্লেট', labelEn: 'Templates' },
  { id: 'checklist', labelBn: 'চেকলিস্ট', labelEn: 'Checklist' },
];

export function TopNav({
  activeTab,
  onSelectTab,
  language,
  onDownloadReadme,
}: TopNavProps) {
  return (
    <>
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Single-element Brand Wordmark */}
          <a
            href="#builder"
            onClick={(e) => {
              e.preventDefault();
              onSelectTab('builder');
            }}
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded"
          >
            GitCraft
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label={language === 'bn' ? 'প্রধান মেনু' : 'Primary navigation'}
            className="hidden md:flex items-center gap-6"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-4 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded-sm cursor-pointer ${
                    isActive
                      ? 'text-teal-700'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {language === 'bn' ? item.labelBn : item.labelEn}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-0.5 bg-teal-700"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onDownloadReadme}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-teal-700 cursor-pointer"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{language === 'bn' ? 'README ডাউনলোড' : 'Download README'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile horizontal tab strip (non-sticky so sticky chrome stays 56px / 6.6%) */}
      <nav
        aria-label={language === 'bn' ? 'মোবাইল মেনু' : 'Mobile navigation'}
        className="md:hidden border-b border-slate-200 bg-white overflow-x-auto"
      >
        <div className="flex items-center justify-between px-3 gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative px-2.5 py-2.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive ? 'text-teal-700' : 'text-slate-600'
                }`}
              >
                {language === 'bn' ? item.labelBn : item.labelEn}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-2 bottom-0 h-0.5 bg-teal-700"
                  />
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
