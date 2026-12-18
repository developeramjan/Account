import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { PROFILE_CHECKLIST } from '../data/catalog';
import { UiLanguage } from '../types/profile';

interface ChecklistViewProps {
  completedIds: string[];
  onToggleItem: (id: string) => void;
  onResetChecklist: () => void;
  language: UiLanguage;
}

export function ChecklistView({
  completedIds,
  onToggleItem,
  onResetChecklist,
  language,
}: ChecklistViewProps) {
  const [filter, setFilter] = useState<'all' | 'remaining' | 'done'>('all');
  const isBn = language === 'bn';

  const completedSet = new Set(completedIds);
  const doneCount = completedIds.length;
  const totalCount = PROFILE_CHECKLIST.length;
  const percent = Math.round((doneCount / totalCount) * 100);

  const visibleItems = PROFILE_CHECKLIST.filter((item) => {
    const isDone = completedSet.has(item.id);
    if (filter === 'remaining') return !isDone;
    if (filter === 'done') return isDone;
    return true;
  });

  return (
    <section className="max-w-4xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
            {isBn
              ? 'GitHub প্রোফাইল সম্পূর্ণ করার চেকলিস্ট'
              : 'GitHub Profile Launch Checklist'}
          </h1>
          <p className="text-sm text-slate-600">
            {isBn
              ? 'কাজ শেষ করে প্রতিটি ঘরে টিক দিন — আপনার অগ্রগতি ব্রাউজারে স্বয়ংক্রিয়ভাবে সেভ থাকবে।'
              : 'Check off each task as you finish it. Your progress is saved locally in your browser.'}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <p
              data-testid="checklist-progress-count"
              className="font-mono text-lg font-bold text-slate-900 tabular-nums"
            >
              {doneCount} / {totalCount}
            </p>
            <p className="text-xs text-slate-500 tabular-nums">
              {percent}% {isBn ? 'সম্পন্ন' : 'completed'}
            </p>
          </div>

          {doneCount > 0 && (
            <button
              type="button"
              onClick={onResetChecklist}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isBn ? 'রিসেট' : 'Reset'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-teal-700 transition-transform duration-300 origin-left"
          style={{ width: `${percent}%` }}
        />
      </div>

      {/* Filter Bar */}
      <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg w-fit">
        {(
          [
            { id: 'all', bn: `সব (${totalCount})`, en: `All (${totalCount})` },
            {
              id: 'remaining',
              bn: `বাকি (${totalCount - doneCount})`,
              en: `Remaining (${totalCount - doneCount})`,
            },
            { id: 'done', bn: `সম্পন্ন (${doneCount})`, en: `Done (${doneCount})` },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap tabular-nums cursor-pointer ${
              filter === tab.id
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {isBn ? tab.bn : tab.en}
          </button>
        ))}
      </div>

      {/* Checklist Table / List */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        {visibleItems.length === 0 ? (
          <div className="p-10 text-center space-y-2">
            <p className="text-sm font-semibold text-slate-900">
              {filter === 'remaining'
                ? isBn
                  ? 'অভিনন্দন! সব ধাপ সম্পন্ন হয়েছে।'
                  : 'All checklist items are complete!'
                : isBn
                  ? 'এখনো কোনো আইটেম সম্পন্ন হয়নি।'
                  : 'No completed items yet.'}
            </p>
            <p className="text-xs text-slate-500">
              {isBn
                ? 'অন্য ফিল্টার সিলেক্ট করে সব আইটেম দেখুন।'
                : 'Switch filter tabs above to view all items.'}
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-slate-200">
            {visibleItems.map((item) => {
              const checked = completedSet.has(item.id);
              return (
                <li key={item.id}>
                  <label className="flex items-start gap-3.5 p-4 sm:px-5 hover:bg-slate-50/80 transition-colors cursor-pointer">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggleItem(item.id)}
                      className="mt-1 h-4 w-4 rounded border-slate-300 text-teal-700 focus:ring-teal-600 shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                        <span className="text-xs font-mono text-slate-400 tabular-nums">
                          {isBn ? `ধাপ ${item.stepNumber}` : `Step ${item.stepNumber}`}
                        </span>
                        <span aria-hidden="true" className="text-slate-300">
                          ·
                        </span>
                        <span
                          className={`text-sm font-semibold ${
                            checked
                              ? 'line-through text-slate-400'
                              : 'text-slate-900'
                          }`}
                        >
                          {isBn ? item.titleBn : item.titleEn}
                        </span>
                      </div>
                      <p
                        className={`mt-1 text-xs leading-relaxed ${
                          checked ? 'text-slate-400' : 'text-slate-600'
                        }`}
                      >
                        {isBn ? item.detailBn : item.detailEn}
                      </p>
                    </div>
                  </label>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
