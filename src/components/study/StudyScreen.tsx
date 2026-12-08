import React from 'react';
import {
  BookOpenText,
  Clock,
  Columns2,
  LayoutGrid,
  Map,
  Search,
  Sparkles,
  Users,
} from 'lucide-react';
import { useStudyStore } from '../../store/useStudyStore';
import { useT } from '../../i18n/uiStrings';
import { HandUnderline } from '../ui/HandcraftedOrnaments';
import { StoriesView } from '../explore/StoriesView';
import { LessonsView } from '../lessons/LessonsView';
import { AssistedSearchView } from '../explore/AssistedSearchView';
import { PeopleDirectoryView } from '../explore/PeopleDirectoryView';
import { BookGridView } from '../explore/BookGridView';
import { GospelHarmonyView } from '../explore/GospelHarmonyView';
import { TimelineView } from '../explore/TimelineView';
import { MapView } from '../explore/MapView';

export const StudyScreen: React.FC = () => {
  const {
    exploreView,
    setExploreView,
    storiesSubTab,
    setStoriesSubTab,
  } = useStudyStore();
  const { t } = useT();

  const activeStudyTab: 'stories' | 'people' | 'grid' | 'search' | 'map' | 'timeline' | 'harmony' =
    exploreView === 'people' ||
    exploreView === 'grid' ||
    exploreView === 'search' ||
    exploreView === 'map' ||
    exploreView === 'timeline' ||
    exploreView === 'harmony'
      ? exploreView
      : 'stories';

  return (
    <div className="min-h-full pb-36 px-4 pt-6 max-w-xl mx-auto bg-[#FAF7F2] text-[#2C2C2A]">
      {/* Header */}
      <header className="mb-5">
        <div className="text-[0.625rem] uppercase tracking-[0.22em] text-[#8B3A2B] font-semibold">
          {t('study.kicker')}
        </div>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#2C2C2A] mt-0.5">
          {t('study.title')}
        </h1>
        <HandUnderline className="mt-1 mb-1.5" />
        <p className="text-xs text-[#76746E]">
          {t('study.subtitle')}
        </p>
      </header>

      {/* Primary 5 Study Categories */}
      <div className="bg-[#F3EFE6] p-1 rounded-2xl border border-[#DDD3C1] grid grid-cols-5 gap-1 mb-4">
        <button
          type="button"
          onClick={() => setExploreView('stories')}
          className={`min-w-0 py-2 px-1 rounded-xl text-[0.625rem] sm:text-[0.6875rem] font-semibold flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1 transition-all cursor-pointer ${
            activeStudyTab === 'stories'
              ? 'bg-[#FAF7F2] text-[#2C2C2A] shadow-xs'
              : 'text-[#76746E] hover:text-[#2C2C2A]'
          }`}
        >
          <BookOpenText className="w-3.5 h-3.5 text-[#8B3A2B] shrink-0" />
          <span className="truncate max-w-full">{t('study.stories')}</span>
        </button>

        <button
          type="button"
          onClick={() => setExploreView('people')}
          className={`min-w-0 py-2 px-1 rounded-xl text-[0.625rem] sm:text-[0.6875rem] font-semibold flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1 transition-all cursor-pointer ${
            activeStudyTab === 'people'
              ? 'bg-[#FAF7F2] text-[#2C2C2A] shadow-xs'
              : 'text-[#76746E] hover:text-[#2C2C2A]'
          }`}
        >
          <Users className="w-3.5 h-3.5 text-[#285842] shrink-0" />
          <span className="truncate max-w-full">{t('study.people')}</span>
        </button>

        <button
          type="button"
          onClick={() => setExploreView('grid')}
          className={`min-w-0 py-2 px-1 rounded-xl text-[0.625rem] sm:text-[0.6875rem] font-semibold flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1 transition-all cursor-pointer ${
            activeStudyTab === 'grid'
              ? 'bg-[#FAF7F2] text-[#2C2C2A] shadow-xs'
              : 'text-[#76746E] hover:text-[#2C2C2A]'
          }`}
        >
          <LayoutGrid className="w-3.5 h-3.5 text-[#7A9A82] shrink-0" />
          <span className="truncate max-w-full">{t('study.books')}</span>
        </button>

        <button
          type="button"
          onClick={() => setExploreView('search')}
          className={`min-w-0 py-2 px-1 rounded-xl text-[0.625rem] sm:text-[0.6875rem] font-semibold flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1 transition-all cursor-pointer ${
            activeStudyTab === 'search'
              ? 'bg-[#FAF7F2] text-[#2C2C2A] shadow-xs'
              : 'text-[#76746E] hover:text-[#2C2C2A]'
          }`}
        >
          <Search className="w-3.5 h-3.5 text-[#C88A6B] shrink-0" />
          <span className="truncate max-w-full">{t('study.search')}</span>
        </button>

        <button
          type="button"
          onClick={() => setExploreView('map')}
          className={`min-w-0 py-2 px-1 rounded-xl text-[0.625rem] sm:text-[0.6875rem] font-semibold flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1 transition-all cursor-pointer ${
            activeStudyTab === 'map' || activeStudyTab === 'timeline' || activeStudyTab === 'harmony'
              ? 'bg-[#FAF7F2] text-[#2C2C2A] shadow-xs'
              : 'text-[#76746E] hover:text-[#2C2C2A]'
          }`}
        >
          <Map className="w-3.5 h-3.5 text-[#5D7CA8] shrink-0" />
          <span className="truncate max-w-full">{t('study.atlas')}</span>
        </button>
      </div>

      {/* Atlas Sub-Switcher (Map · Timeline · 4-Gospel Harmony) */}
      {(activeStudyTab === 'map' || activeStudyTab === 'timeline' || activeStudyTab === 'harmony') && (
        <div className="mb-4 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setExploreView('map')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer transition-colors ${
              activeStudyTab === 'map'
                ? 'bg-[#24221E] text-[#FBF8F1] border-[#24221E]'
                : 'bg-[#FAF7F2] text-[#5B564D] border-[#DDD3C1] hover:bg-[#F2EAD9]'
            }`}
          >
            <Map className="w-3.5 h-3.5" />
            <span>{t('study.map')}</span>
          </button>
          <button
            type="button"
            onClick={() => setExploreView('timeline')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer transition-colors ${
              activeStudyTab === 'timeline'
                ? 'bg-[#24221E] text-[#FBF8F1] border-[#24221E]'
                : 'bg-[#FAF7F2] text-[#5B564D] border-[#DDD3C1] hover:bg-[#F2EAD9]'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>{t('study.timeline')}</span>
          </button>
          <button
            type="button"
            onClick={() => setExploreView('harmony')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer transition-colors ${
              activeStudyTab === 'harmony'
                ? 'bg-[#24221E] text-[#FBF8F1] border-[#24221E]'
                : 'bg-[#FAF7F2] text-[#5B564D] border-[#DDD3C1] hover:bg-[#F2EAD9]'
            }`}
          >
            <Columns2 className="w-3.5 h-3.5" />
            <span>{t('study.harmony')}</span>
          </button>
        </div>
      )}

      {/* Stories / Life Lessons Sub-Switcher */}
      {activeStudyTab === 'stories' && (
        <div className="space-y-4">
          <div className="bg-[#F3EFE6] p-1 rounded-[4px] border border-[#DDD3C1] grid grid-cols-2 gap-1">
            <button
              type="button"
              onClick={() => setStoriesSubTab('stories')}
              className={`py-2 px-3 rounded-[3px] text-xs font-semibold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                storiesSubTab === 'stories'
                  ? 'bg-[#FAF7F2] text-[#8B3A2B] shadow-xs'
                  : 'text-[#666158] hover:text-[#24221E]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t('study.illustratedStories')}</span>
            </button>
            <button
              type="button"
              onClick={() => setStoriesSubTab('lessons')}
              className={`py-2 px-3 rounded-[3px] text-xs font-semibold transition-all cursor-pointer ${
                storiesSubTab === 'lessons'
                  ? 'bg-[#FAF7F2] text-[#285842] shadow-xs'
                  : 'text-[#666158] hover:text-[#24221E]'
              }`}
            >
              {t('study.lifeLessons')}
            </button>
          </div>
          {storiesSubTab === 'lessons' ? <LessonsView embedded /> : <StoriesView />}
        </div>
      )}

      {activeStudyTab === 'people' && <PeopleDirectoryView />}
      {activeStudyTab === 'grid' && <BookGridView />}
      {activeStudyTab === 'search' && <AssistedSearchView />}
      {activeStudyTab === 'map' && <MapView />}
      {activeStudyTab === 'timeline' && <TimelineView />}
      {activeStudyTab === 'harmony' && (
        <GospelHarmonyView onBack={() => setExploreView('map')} />
      )}
    </div>
  );
};
