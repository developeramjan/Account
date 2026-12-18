import { useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Circle,
  Copy,
  ExternalLink,
} from 'lucide-react';
import { SETUP_GUIDE_STEPS } from '../data/catalog';
import {
  BuilderSection,
  ProfileConfig,
  UiLanguage,
} from '../types/profile';
import { evaluateProfileReadiness } from '../utils/profileAudit';
import {
  generateGitCommands,
  sanitizeUsername,
} from '../utils/readmeGenerator';

interface SetupGuideViewProps {
  profile: ProfileConfig;
  language: UiLanguage;
  onJumpToBuilderSection: (section: BuilderSection) => void;
  onOpenChecklist: () => void;
  completedChecklistCount: number;
  totalChecklistCount: number;
}

export function SetupGuideView({
  profile,
  language,
  onJumpToBuilderSection,
  onOpenChecklist,
  completedChecklistCount,
  totalChecklistCount,
}: SetupGuideViewProps) {
  const [copiedGit, setCopiedGit] = useState(false);
  const isBn = language === 'bn';
  const username = sanitizeUsername(profile.username);
  const gitCommands = generateGitCommands(username);
  const auditChecks = evaluateProfileReadiness(profile);
  const passedCount = auditChecks.filter((c) => c.passed).length;

  const handleCopyGit = async () => {
    try {
      await navigator.clipboard.writeText(gitCommands);
      setCopiedGit(true);
      setTimeout(() => setCopiedGit(false), 2000);
    } catch {
      setCopiedGit(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="max-w-3xl">
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
          {isBn
            ? 'GitHub প্রোফাইল সাজাতে যা যা করতে হবে — ধাপে ধাপে গাইড'
            : 'Everything Needed to Set Up Your GitHub Profile'}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
          {isBn
            ? `আপনার ইউজারনেম (${username}) অনুযায়ী নিচের ৬টি ধাপ অনুসরণ করলে একটি প্রফেশনাল GitHub প্রোফাইল ও লাইভ GitHub Pages সাইট তৈরি হয়ে যাবে।`
            : `Follow these 6 practical steps tailored for @${username} to publish your custom profile README, curate pinned projects, and host live on GitHub Pages.`}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 items-start">
        {/* Left: 5-Step Actionable Guide */}
        <div className="space-y-5">
          {SETUP_GUIDE_STEPS.map((step) => (
            <article
              key={step.id}
              className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-display text-lg font-bold text-slate-900">
                  <span className="font-mono text-teal-700 mr-2 tabular-nums">
                    {step.number}.
                  </span>
                  {isBn ? step.titleBn : step.titleEn}
                </h2>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                {isBn ? step.summaryBn : step.summaryEn}
              </p>

              {step.id === 'step-1' && (
                <div className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-xs sm:text-sm text-slate-700 flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span>
                    {isBn ? 'আপনার স্পেশাল রিপো নাম:' : 'Your special repository:'}
                  </span>
                  <code className="font-mono font-semibold text-teal-800">
                    {username}/{username}
                  </code>
                </div>
              )}

              <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-700 leading-relaxed">
                {(isBn ? step.actionsBn : step.actionsEn).map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ol>

              {step.includeGitCommands && (
                <div className="rounded-lg border border-slate-200 overflow-hidden">
                  <div className="px-4 py-2 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-2">
                    <span className="text-xs font-mono text-slate-300">
                      Terminal — {username}/{username}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyGit}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-white bg-slate-800 hover:bg-slate-700 rounded transition-colors whitespace-nowrap cursor-pointer"
                    >
                      {copiedGit ? (
                        <Check className="w-3.5 h-3.5 text-teal-400" aria-hidden="true" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>
                        {copiedGit
                          ? isBn
                            ? 'কপি হয়েছে'
                            : 'Copied'
                          : isBn
                            ? 'কমান্ড কপি'
                            : 'Copy Commands'}
                      </span>
                    </button>
                  </div>
                  <pre className="p-4 bg-slate-950 text-slate-100 text-xs font-mono overflow-x-auto leading-relaxed">
                    <code>{gitCommands}</code>
                  </pre>
                </div>
              )}

              <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-slate-600 leading-relaxed">
                  <strong className="text-slate-900">
                    {isBn ? 'গুরুত্বপূর্ণ টিপস: ' : 'Pro tip: '}
                  </strong>
                  {isBn ? step.tipBn : step.tipEn}
                </p>

                {step.externalUrlTemplate && (
                  <a
                    href={step.externalUrlTemplate}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:text-teal-800 underline underline-offset-4 whitespace-nowrap shrink-0"
                  >
                    <span>
                      {isBn ? step.externalLabelBn : step.externalLabelEn}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Right Sticky Sidebar: Live Profile Readiness Audit & Checklist Link */}
        <aside className="lg:sticky lg:top-20 space-y-5">
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="font-display text-base font-bold text-slate-900">
                {isBn ? 'আপনার README প্রস্তুতি' : 'Builder Readiness Check'}
              </h2>
              <span className="text-xs font-mono font-semibold text-teal-700 tabular-nums">
                {passedCount} / {auditChecks.length}
              </span>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              {isBn
                ? 'কপি করার আগে নিচের বিষয়গুলো পূরণ হয়েছে কি না দেখে নিন। যেকোনো আইটেমে ক্লিক করলে সরাসরি এডিটরে নিয়ে যাবে।'
                : 'Verify these essentials before committing your README. Click any item to jump straight to that builder section.'}
            </p>

            <ul className="divide-y divide-slate-100">
              {auditChecks.map((check) => (
                <li key={check.id} className="py-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      check.actionSection &&
                      onJumpToBuilderSection(check.actionSection)
                    }
                    className="w-full flex items-start gap-2.5 text-left group cursor-pointer"
                  >
                    {check.passed ? (
                      <CheckCircle2
                        className="w-4 h-4 text-teal-700 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    ) : (
                      <Circle
                        className="w-4 h-4 text-amber-600 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className={`text-xs leading-relaxed group-hover:text-teal-800 transition-colors ${
                        check.passed
                          ? 'text-slate-600'
                          : 'text-slate-900 font-medium'
                      }`}
                    >
                      {isBn ? check.labelBn : check.labelEn}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="font-display text-base font-bold text-slate-900">
                {isBn ? 'লঞ্চ চেকলিস্ট অগ্রগতি' : 'Launch Checklist'}
              </h2>
              <span className="text-xs font-mono font-semibold text-slate-700 tabular-nums">
                {completedChecklistCount} / {totalChecklistCount}
              </span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              {isBn
                ? 'প্রতিটি ধাপ শেষ করে টিক দিয়ে রাখুন যেন কোনো জরুরি সেটিং বাদ না পড়ে।'
                : 'Track every GitHub setting, pin, and repository polish step as you complete it.'}
            </p>
            <button
              type="button"
              onClick={onOpenChecklist}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
            >
              <span>{isBn ? 'সম্পূর্ণ চেকলিস্ট খুলুন' : 'Open Full Checklist'}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
