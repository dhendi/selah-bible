import React, { useRef, useState } from 'react';
import {
  Layers,
  Bookmark,
  Award,
  BookOpen,
  CheckCircle,
  HeartHandshake,
  PenLine,
  Download,
  Upload,
  FileText,
  Sparkles,
  Trash2,
  Music,
  SlidersHorizontal,
} from 'lucide-react';
import type { HighlightColor } from '../../types/bible';
import { useStudyStore } from '../../store/useStudyStore';
import { useT } from '../../i18n/uiStrings';
import { FREE_DAILY_QUOTAS } from '../../services/billingAdapter';
import { HandUnderline } from '../ui/HandcraftedOrnaments';
import { PICKER_BOOK_MAP, type BibleBookId } from '../../data/bookGroups';
import { FlashcardDeck } from './FlashcardDeck';
import { NotesManager } from './NotesManager';
import { JournalTimeline } from './JournalTimeline';
import { PrayerRoomView } from './PrayerRoomView';
import { OfflinePackManager } from './OfflinePackManager';
import { CloudSyncCard } from './CloudSyncCard';
import { HymnalsScreen } from '../hymnals/HymnalsScreen';

function triggerDownload(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

interface LibraryScreenProps {
  initialSubTab?: 'journal' | 'prayers' | 'flashcards' | 'notes' | 'bookmarks' | 'worship';
}

export const LibraryScreen: React.FC<LibraryScreenProps> = ({ initialSubTab = 'journal' }) => {
  const { t } = useT();
  const {
    progress,
    notes,
    highlights,
    flashcards,
    journalEntries,
    favoriteHymns,
    preferences,
    updatePreferences,
    setShowTypographyDrawer,
    clearAllStudyData,
    navigateToPassage,
    removeVerseHighlight,
    exportStudyBackup,
    importStudyBackup,
    exportStudyMarkdown,
    isSelahPlus,
    openSelahPlusModal,
  } = useStudyStore();

  const [activeSubTab, setActiveSubTab] = useState<
    'journal' | 'prayers' | 'flashcards' | 'notes' | 'bookmarks' | 'worship'
  >(initialSubTab);
  const prayerCount = journalEntries.filter((e) => e.linkedToPrayerList).length;
  const [confirmClear, setConfirmClear] = useState(false);
  const [restoreMode, setRestoreMode] = useState<'merge' | 'replace'>('merge');
  const [backupStatus, setBackupStatus] = useState<{ ok: boolean; message: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleDownloadBackup = () => {
    const backup = exportStudyBackup();
    const stamp = new Date().toISOString().split('T')[0];
    triggerDownload(
      `selah-study-backup-${stamp}.json`,
      JSON.stringify(backup, null, 2),
      'application/json'
    );
    setBackupStatus({
      ok: true,
      message: `Saved backup (${notes.length} notes, ${journalEntries.length} journal, ${flashcards.length} cards, ${favoriteHymns.length} hymns).`,
    });
  };

  const handleDownloadMarkdown = async () => {
    const md = await exportStudyMarkdown();
    const stamp = new Date().toISOString().split('T')[0];
    triggerDownload(`selah-study-archive-${stamp}.md`, md, 'text/markdown;charset=utf-8');
    setBackupStatus({ ok: true, message: 'Saved your readable study notes.' });
  };

  const handleFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const res = importStudyBackup(parsed, restoreMode);
      setBackupStatus({ ok: res.ok, message: res.summary });
    } catch {
      setBackupStatus({
        ok: false,
        message: 'Could not read that file. Please choose a valid Bituin backup file.',
      });
    }
  };

  // Calculate quiz accuracy
  const totalQuestions = progress.quizScores.reduce((acc, q) => acc + q.total, 0);
  const totalCorrect = progress.quizScores.reduce((acc, q) => acc + q.score, 0);
  const accuracyDisplay =
    progress.quizScores.length === 0 || totalQuestions === 0
      ? '—'
      : `${Math.round((totalCorrect / totalQuestions) * 100)}%`;

  const formatBookmarkTitle = (ref: string) => {
    const [chapPart, versePart] = ref.split(':');
    const [bookId, chapNum] = chapPart.split('-');
    const meta = PICKER_BOOK_MAP[bookId as BibleBookId];
    if (meta && chapNum) {
      return `${meta.title} ${chapNum}${versePart ? `:${versePart}` : ''}`;
    }
    return ref;
  };

  const handleJumpToBookmark = (ref: string) => {
    const [chapPart, versePart] = ref.split(':');
    if (chapPart.includes('-')) {
      navigateToPassage(chapPart, versePart ? parseInt(versePart, 10) : undefined);
      return;
    }
    navigateToPassage('GEN-1');
  };

  return (
    <div className="min-h-full pb-36 px-4 pt-6 max-w-xl mx-auto text-[#2C2C2A]">
      {/* Header */}
      <header className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="text-[0.625rem] uppercase tracking-[0.22em] text-[#8B3A2B] font-semibold">
            {t('you.kicker')}
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#2C2C2A] mt-0.5">
            {t('you.title')}
          </h1>
          <HandUnderline className="mt-1 mb-1.5" />
          <p className="text-xs text-[#76746E]">
            {t('you.subtitle')}
          </p>
        </div>
        <button
          onClick={() => openSelahPlusModal('studyCards')}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[0.6875rem] font-semibold transition-colors cursor-pointer ${
            isSelahPlus
              ? 'bg-[#EBF2ED] border-[#7A9A82]/50 text-[#285842]'
              : 'bg-[#F3E9D2] border-[#D6CCBA] text-[#8B3A2B] hover:bg-[#EDE3CE]'
          }`}
        >
          <Sparkles className="w-3 h-3" />
          <span>
            {isSelahPlus
              ? 'Bituin+ Unlimited Cards'
              : `Cards: ${flashcards.length}/${FREE_DAILY_QUOTAS.studyCardsTotal} free · Bituin+`}
          </span>
        </button>
      </header>

      {/* Study Notebook Overview */}
      <section className="mb-6">
        <div className="artisan-card p-4 sm:p-5">
          <div className="grid grid-cols-3 gap-2.5">
            <div className="bg-[#FAF7F2] p-3 rounded-[4px] border border-[#E2DACB] text-center">
              <Bookmark className="w-4 h-4 text-[#8B3A2B] mx-auto mb-1" />
              <div className="text-base font-serif font-bold text-[#2C2C2A]">
                {progress.savedPassageBookmarks.length + highlights.length}
              </div>
              <div className="text-[0.625rem] text-[#76746E]">Saved &amp; Highlighted</div>
            </div>

            <div className="bg-[#FAF7F2] p-3 rounded-[4px] border border-[#E2DACB] text-center">
              <Award className="w-4 h-4 text-[#5A7D63] mx-auto mb-1" />
              <div className="text-base font-serif font-bold text-[#2C2C2A]">
                {accuracyDisplay}
              </div>
              <div className="text-[0.625rem] text-[#76746E]">Quiz Accuracy</div>
            </div>

            <div className="bg-[#FAF7F2] p-3 rounded-[4px] border border-[#E2DACB] text-center">
              <BookOpen className="w-4 h-4 text-[#666158] mx-auto mb-1" />
              <div className="text-base font-serif font-bold text-[#2C2C2A]">
                {progress.readVersesCount}
              </div>
              <div className="text-[0.625rem] text-[#76746E]">Verses Studied</div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Reading, Audio & Accessibility Preferences */}
      <section className="mb-5">
        <div className="artisan-card p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2 min-w-0">
            <SlidersHorizontal className="w-4 h-4 text-[#285842] shrink-0" />
            <div className="min-w-0">
              <div className="text-xs font-semibold text-[#24221E]">
                Reader, Audio &amp; Accessibility
              </div>
              <div className="text-[0.65rem] text-[#76746E]">
                Typography, voice pace, dyslexia font &amp; Sanctuary glare mode
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() =>
                updatePreferences({
                  sanctuaryMode: !preferences.sanctuaryMode,
                  highContrast: !preferences.sanctuaryMode ? false : preferences.highContrast,
                })
              }
              className={`px-2.5 py-1.5 rounded-lg border text-[0.6875rem] font-semibold cursor-pointer transition-colors ${
                preferences.sanctuaryMode
                  ? 'bg-[#24221E] text-[#FBF8F1] border-[#24221E]'
                  : 'bg-[#FAF7F2] text-[#5B564D] border-[#DDD3C1]'
              }`}
            >
              {preferences.sanctuaryMode ? 'Sanctuary On' : 'Sanctuary Off'}
            </button>
            <button
              type="button"
              onClick={() => setShowTypographyDrawer(true)}
              className="px-2.5 py-1.5 rounded-lg bg-[#285842] hover:bg-[#1F4534] text-white text-[0.6875rem] font-semibold cursor-pointer"
            >
              Display &amp; Audio
            </button>
          </div>
        </div>
      </section>

      {/* Segmented Sub-Tab Switcher (6 personal destinations including Worship) */}
      <div className="bg-[#F3EFE6] p-1 rounded-2xl border border-[#E5DFD5] grid grid-cols-3 sm:grid-cols-6 gap-0.5 mb-5">
        <button
          onClick={() => setActiveSubTab('journal')}
          className={`min-w-0 py-2 px-1 rounded-xl text-[0.625rem] sm:text-[0.6875rem] font-semibold flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1 transition-all cursor-pointer ${
            activeSubTab === 'journal'
              ? 'bg-[#FAF7F2] text-[#2C2C2A] shadow-xs'
              : 'text-[#76746E] hover:text-[#2C2C2A]'
          }`}
        >
          <PenLine className="w-3.5 h-3.5 text-[#7A9A82] flex-shrink-0" />
          <span className="truncate max-w-full">{t('you.journal')} ({journalEntries.length})</span>
        </button>

        <button
          onClick={() => setActiveSubTab('prayers')}
          className={`min-w-0 py-2 px-1 rounded-xl text-[0.625rem] sm:text-[0.6875rem] font-semibold flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1 transition-all cursor-pointer ${
            activeSubTab === 'prayers'
              ? 'bg-[#FAF7F2] text-[#2C2C2A] shadow-xs'
              : 'text-[#76746E] hover:text-[#2C2C2A]'
          }`}
        >
          <HeartHandshake className="w-3.5 h-3.5 text-[#8B3A2B] flex-shrink-0" />
          <span className="truncate max-w-full">{t('you.prayers')} ({prayerCount})</span>
        </button>

        <button
          onClick={() => setActiveSubTab('flashcards')}
          className={`min-w-0 py-2 px-1 rounded-xl text-[0.625rem] sm:text-[0.6875rem] font-semibold flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1 transition-all cursor-pointer ${
            activeSubTab === 'flashcards'
              ? 'bg-[#FAF7F2] text-[#2C2C2A] shadow-xs'
              : 'text-[#76746E] hover:text-[#2C2C2A]'
          }`}
        >
          <Layers className="w-3.5 h-3.5 text-[#7A9A82] flex-shrink-0" />
          <span className="truncate max-w-full">{t('you.cards')} ({flashcards.length})</span>
        </button>

        <button
          onClick={() => setActiveSubTab('notes')}
          className={`min-w-0 py-2 px-1 rounded-xl text-[0.625rem] sm:text-[0.6875rem] font-semibold flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1 transition-all cursor-pointer ${
            activeSubTab === 'notes'
              ? 'bg-[#FAF7F2] text-[#2C2C2A] shadow-xs'
              : 'text-[#76746E] hover:text-[#2C2C2A]'
          }`}
        >
          <Bookmark className="w-3.5 h-3.5 text-[#C88A6B] flex-shrink-0" />
          <span className="truncate max-w-full">{t('you.notes')} ({notes.length})</span>
        </button>

        <button
          onClick={() => setActiveSubTab('bookmarks')}
          className={`min-w-0 py-2 px-1 rounded-xl text-[0.625rem] sm:text-[0.6875rem] font-semibold flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1 transition-all cursor-pointer ${
            activeSubTab === 'bookmarks'
              ? 'bg-[#FAF7F2] text-[#2C2C2A] shadow-xs'
              : 'text-[#76746E] hover:text-[#2C2C2A]'
          }`}
        >
          <CheckCircle className="w-3.5 h-3.5 text-[#5D7CA8] flex-shrink-0" />
          <span className="truncate max-w-full">
            {t('you.saved')} ({progress.savedPassageBookmarks.length + highlights.length})
          </span>
        </button>

        <button
          onClick={() => setActiveSubTab('worship')}
          className={`min-w-0 py-2 px-1 rounded-xl text-[0.625rem] sm:text-[0.6875rem] font-semibold flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1 transition-all cursor-pointer ${
            activeSubTab === 'worship'
              ? 'bg-[#FAF7F2] text-[#2C2C2A] shadow-xs'
              : 'text-[#76746E] hover:text-[#2C2C2A]'
          }`}
        >
          <Music className="w-3.5 h-3.5 text-[#8B3A2B] flex-shrink-0" />
          <span className="truncate max-w-full">{t('you.worship')}</span>
        </button>
      </div>

      {/* Main SubTab Content */}
      <main className="animate-fade-in mb-8">
        {activeSubTab === 'journal' && <JournalTimeline />}
        {activeSubTab === 'prayers' && <PrayerRoomView />}
        {activeSubTab === 'flashcards' && <FlashcardDeck />}
        {activeSubTab === 'notes' && <NotesManager />}
        {activeSubTab === 'worship' && <HymnalsScreen />}
        {activeSubTab === 'bookmarks' && (
          <div className="space-y-6">
            {/* Highlighted Verses */}
            <div className="space-y-3">
              <div className="text-xs font-semibold text-[#76746E] px-1">
                Highlighted Verses ({highlights.length})
              </div>
              {highlights.length === 0 ? (
                <div className="bg-[#F3EFE6] rounded-3xl p-6 text-center border border-[#E5DFD5] text-xs text-[#76746E]">
                  No highlighted verses yet. Tap any verse while reading and pick a highlight color.
                </div>
              ) : (
                <div className="space-y-2.5">
                  {highlights.map((hl) => {
                    const swatchMap: Record<HighlightColor, string> = {
                      gold: 'bg-[#E6B84C]',
                      sage: 'bg-[#6F9B7B]',
                      rose: 'bg-[#C97162]',
                      sky: 'bg-[#6A9AC4]',
                    };
                    return (
                      <div
                        key={hl.verseRef}
                        className="bg-[#FAF7F2] p-3.5 rounded-2xl border border-[#E5DFD5] flex items-start justify-between gap-3"
                      >
                        <button
                          onClick={() => handleJumpToBookmark(hl.verseRef)}
                          className="text-left flex-1 min-w-0 group cursor-pointer"
                        >
                          <div className="flex items-center gap-2">
                            <span
                              className={`w-2.5 h-2.5 rounded-full shrink-0 ${swatchMap[hl.color]}`}
                              aria-hidden="true"
                            />
                            <span className="text-sm font-serif font-bold text-[#2C2C2A] group-hover:text-[#8B3A2B]">
                              {formatBookmarkTitle(hl.verseRef)}
                            </span>
                            <span className="text-[0.6875rem] text-[#7A9A82] font-medium">
                              Read →
                            </span>
                          </div>
                          <p className="text-xs font-serif text-[#484642] mt-1.5 leading-relaxed line-clamp-3">
                            “{hl.verseText}”
                          </p>
                        </button>
                        <button
                          onClick={() => removeVerseHighlight(hl.verseRef)}
                          className="p-1.5 rounded-lg text-[#8C867B] hover:text-[#8B3A2B] hover:bg-[#F3EFE6] transition-colors cursor-pointer shrink-0"
                          title="Remove highlight"
                          aria-label={`Remove highlight for ${hl.verseRef}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Bookmarked Verses */}
            <div className="space-y-3">
              <div className="text-xs font-semibold text-[#76746E] px-1">
                Bookmarked Verses ({progress.savedPassageBookmarks.length})
              </div>
              {progress.savedPassageBookmarks.length === 0 ? (
                <div className="bg-[#F3EFE6] rounded-3xl p-6 text-center border border-[#E5DFD5] text-xs text-[#76746E]">
                  No verses bookmarked yet. Tap the bookmark icon while reading.
                </div>
              ) : (
                <div className="space-y-2">
                  {progress.savedPassageBookmarks.map((ref) => (
                    <button
                      key={ref}
                      onClick={() => handleJumpToBookmark(ref)}
                      className="w-full text-left bg-[#FAF7F2] hover:bg-[#F3EFE6] p-3.5 rounded-2xl border border-[#E5DFD5] flex items-center justify-between transition-colors group cursor-pointer"
                    >
                      <div>
                        <div className="text-sm font-serif font-bold text-[#2C2C2A] group-hover:text-[#7A9A82]">
                          {formatBookmarkTitle(ref)}
                        </div>
                        <div className="text-xs text-[#76746E] mt-0.5">
                          Saved reading bookmark
                        </div>
                      </div>
                      <span className="text-xs text-[#7A9A82] font-medium ml-2">Read →</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Offline Pack Manager (Translations & Story Audio) */}
      <OfflinePackManager />

      {/* Cloud Sync & Cross-Device Restore */}
      <CloudSyncCard restoreMode={restoreMode} />

      {/* Backup & Export Archive Card */}
      <section className="mb-6 bg-[#F3EFE6] rounded-3xl p-4 sm:p-5 border border-[#E5DFD5] space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="text-[0.6875rem] font-bold uppercase tracking-wider text-[#7A9A82]">
              Backup &amp; Export
            </div>
            <p className="text-xs text-[#666158] mt-0.5">
              Save your notes, journal, flashcards, reading plans, and {favoriteHymns.length} saved{' '}
              {favoriteHymns.length === 1 ? 'hymn' : 'hymns'} to keep across devices.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-2">
          <button
            onClick={handleDownloadBackup}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#24221E] hover:bg-[#3A3731] text-[#FAF7F2] text-xs font-semibold transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Save Backup File</span>
          </button>

          <button
            onClick={handleDownloadMarkdown}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#FAF7F2] hover:bg-[#EFE9DC] border border-[#DED7CB] text-[#24221E] text-xs font-semibold transition-colors cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-[#8B3A2B]" />
            <span>Export Readable Notes</span>
          </button>
        </div>

        <div className="pt-2 border-t border-[#E5DFD5] flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1 text-[0.6875rem] bg-[#FAF7F2] p-0.5 rounded-lg border border-[#E5DFD5]">
            <button
              onClick={() => setRestoreMode('merge')}
              className={`px-2 py-1 rounded-md font-semibold cursor-pointer ${
                restoreMode === 'merge' ? 'bg-[#7A9A82] text-white' : 'text-[#666158]'
              }`}
            >
              Merge
            </button>
            <button
              onClick={() => setRestoreMode('replace')}
              className={`px-2 py-1 rounded-md font-semibold cursor-pointer ${
                restoreMode === 'replace' ? 'bg-[#8B3A2B] text-white' : 'text-[#666158]'
              }`}
            >
              Replace
            </button>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleFileSelected}
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FAF7F2] hover:bg-[#EFE9DC] border border-[#DED7CB] text-xs font-semibold text-[#24221E] transition-colors cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5 text-[#7A9A82]" />
            <span>Restore Backup ({restoreMode === 'merge' ? 'Merge' : 'Replace'})</span>
          </button>
        </div>

        {backupStatus && (
          <div
            className={`text-xs px-3 py-2 rounded-xl border ${
              backupStatus.ok
                ? 'bg-[#EBF2ED] border-[#C6DBC9] text-[#285842]'
                : 'bg-[#FAECE5] border-[#ECCDC0] text-[#8B3A2B]'
            }`}
          >
            {backupStatus.message}
          </div>
        )}
      </section>

      {/* Clean Slate Reset Section */}
      <footer className="pt-4 border-t border-[#E8E2D7] text-center space-y-3">
        {confirmClear ? (
          <div className="inline-flex items-center gap-2 bg-[#FAECE5] border border-[#ECCDC0] px-3 py-1.5 rounded-xl text-xs">
            <span className="text-[#8B3A2B] font-medium">Clear all notes, cards & journal?</span>
            <button
              onClick={() => {
                clearAllStudyData();
                setConfirmClear(false);
              }}
              className="px-2 py-0.5 rounded-lg bg-[#8B3A2B] text-white font-semibold cursor-pointer"
            >
              Yes, Clear
            </button>
            <button
              onClick={() => setConfirmClear(false)}
              className="px-2 py-0.5 rounded-lg bg-[#FAF7F2] text-[#2C2C2A] font-medium cursor-pointer"
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            onClick={() => setConfirmClear(true)}
            className="text-xs text-[#96938B] hover:text-[#8B3A2B] block mx-auto transition-colors cursor-pointer"
          >
            Reset Study Data (Clean Slate)
          </button>
        )}
      </footer>
    </div>
  );
};
