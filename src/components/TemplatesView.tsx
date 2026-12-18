import { Check } from 'lucide-react';
import { TEMPLATE_PRESETS } from '../data/catalog';
import { TemplateId, UiLanguage } from '../types/profile';

interface TemplatesViewProps {
  activeTemplateId: TemplateId;
  onApplyTemplate: (templateId: TemplateId) => void;
  language: UiLanguage;
}

export function TemplatesView({
  activeTemplateId,
  onApplyTemplate,
  language,
}: TemplatesViewProps) {
  const isBn = language === 'bn';

  return (
    <section className="space-y-6">
      <div className="max-w-2xl">
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
          {isBn ? 'আপনার স্টাইল অনুযায়ী টেমপ্লেট বেছে নিন' : 'Choose a GitHub Profile Template'}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
          {isBn
            ? 'এক ক্লিকেই হেডার, ব্যাজ ফরম্যাট এবং স্ট্যাটস লেআউট পরিবর্তন করুন। আপনার লেখা তথ্য ও প্রজেক্ট ঠিক থাকবে।'
            : 'Switch header style, badge layout, and GitHub stats configuration in one click without losing your profile details.'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {TEMPLATE_PRESETS.map((preset, idx) => {
          const isSelected = activeTemplateId === preset.id;
          const headerLabel =
            preset.patch.headerStyle === 'typing'
              ? 'Typing SVG'
              : preset.patch.headerStyle === 'banner'
                ? 'Wave Banner'
                : 'Clean Typography';
          const badgeLabel =
            preset.patch.badgeStyle === 'for-the-badge'
              ? 'For The Badge'
              : preset.patch.badgeStyle === 'flat-square'
                ? 'Flat Square'
                : 'Markdown List';

          return (
            <article
              key={preset.id}
              className={`bg-white border rounded-xl p-6 flex flex-col justify-between gap-5 transition-colors ${
                isSelected ? 'border-teal-700' : 'border-slate-200'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-mono text-slate-500 tabular-nums">
                    0{idx + 1} · {isBn ? preset.bestForBn : preset.bestForEn}
                  </span>
                  {isSelected && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700">
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{isBn ? 'চালু আছে' : 'Active'}</span>
                    </span>
                  )}
                </div>

                <h2 className="font-display text-lg font-bold text-slate-900">
                  {isBn ? preset.nameBn : preset.nameEn}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {isBn ? preset.taglineBn : preset.taglineEn}
                </p>

                <dl className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <dt className="text-slate-500">{isBn ? 'হেডার' : 'Header'}</dt>
                    <dd className="font-semibold text-slate-900 mt-0.5">{headerLabel}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">{isBn ? 'ব্যাজ স্টাইল' : 'Badges'}</dt>
                    <dd className="font-semibold text-slate-900 mt-0.5">{badgeLabel}</dd>
                  </div>
                </dl>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => onApplyTemplate(preset.id)}
                  className={`w-full py-2.5 px-4 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-teal-50 text-teal-800 border border-teal-200 hover:bg-teal-100'
                      : 'bg-slate-900 text-white hover:bg-slate-800'
                  }`}
                >
                  {isSelected
                    ? isBn
                      ? 'বিল্ডারে প্রিভিউ দেখুন'
                      : 'Open in Builder'
                    : isBn
                      ? 'এই টেমপ্লেট ব্যবহার করুন'
                      : 'Apply Template'}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
