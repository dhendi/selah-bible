import React, { useState } from 'react';
import { Check, Globe, X } from 'lucide-react';
import { APP_LANGUAGES, type AppLanguageId } from '../../i18n/languages';
import { useT } from '../../i18n/uiStrings';
import { useStudyStore } from '../../store/useStudyStore';
import { preloadLanguageContent } from '../../services/localeContentApi';

interface LanguagePickerModalProps {
  open: boolean;
  onClose: () => void;
}

export const LanguagePickerModal: React.FC<LanguagePickerModalProps> = ({ open, onClose }) => {
  const { updatePreferences } = useStudyStore();
  const { lang, t } = useT();
  const [syncBible, setSyncBible] = useState(true);

  if (!open) return null;

  const handleSelect = (nextLangId: AppLanguageId) => {
    const meta = APP_LANGUAGES.find((l) => l.id === nextLangId);
    if (!meta) return;

    updatePreferences({
      appLanguage: nextLangId,
      ...(syncBible ? { translationMode: meta.bibleTranslationId } : {}),
    });

    void preloadLanguageContent(nextLangId);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[80] bg-[#1C1A17]/55 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={t('lang.title')}
    >
      <div className="w-full sm:max-w-lg bg-[#FBF8F1] text-[#24221E] rounded-t-3xl sm:rounded-3xl border border-[#D6CCBA] shadow-2xl max-h-[88dvh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-5 pt-5 pb-3.5 border-b border-[#E2DACB] flex items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[0.625rem] font-bold uppercase tracking-[0.18em] text-[#8B3A2B]">
              <Globe className="w-3.5 h-3.5" />
              <span>16 Languages</span>
            </div>
            <h2 className="text-xl font-serif font-bold text-[#24221E] mt-0.5">
              {t('lang.title')}
            </h2>
            <p className="text-xs text-[#6B6862] mt-0.5">
              {t('lang.subtitle')}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('lang.close')}
            className="p-1.5 rounded-full hover:bg-[#EFE9DC] text-[#6B6862] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Toggle: Also switch Bible translation */}
        <div className="px-5 py-2.5 bg-[#F3EFE6] border-b border-[#E2DACB] flex items-center justify-between gap-3">
          <label
            htmlFor="sync-bible-lang-toggle"
            className="text-xs font-medium text-[#3B3935] cursor-pointer select-none"
          >
            {t('lang.alsoSwitchBible')}
          </label>
          <input
            id="sync-bible-lang-toggle"
            type="checkbox"
            checked={syncBible}
            onChange={(e) => setSyncBible(e.target.checked)}
            className="w-4 h-4 accent-[#285842] cursor-pointer"
          />
        </div>

        {/* Languages Grid */}
        <div className="p-4 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-2">
          {APP_LANGUAGES.map((item) => {
            const active = lang === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`text-left px-3.5 py-2.5 rounded-2xl border transition-all flex items-center justify-between gap-2 cursor-pointer ${
                  active
                    ? 'bg-[#EBF2ED] border-[#285842] shadow-xs'
                    : 'bg-[#FAF7F2] border-[#E2DACB] hover:border-[#C8B99F]'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-[#24221E] truncate">
                    {item.nativeName}
                  </div>
                  <div className="text-[0.6875rem] text-[#6B6862] truncate">
                    {item.englishName} · {item.bibleTranslationId}
                  </div>
                </div>
                {active ? (
                  <Check className="w-4 h-4 text-[#285842] shrink-0" />
                ) : (
                  <span className="text-[0.625rem] font-mono font-bold text-[#8C867B] shrink-0">
                    {item.shortCode}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
