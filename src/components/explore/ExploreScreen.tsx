import React from 'react';
import { LayoutGrid, Clock, Columns2, Map, Search, Users, HeartHandshake, ChevronRight, Church } from 'lucide-react';
import { useStudyStore } from '../../store/useStudyStore';
import { HandUnderline, HarpEmblem } from '../ui/HandcraftedOrnaments';
import { AssistedSearchView } from './AssistedSearchView';
import { PeopleDirectoryView } from './PeopleDirectoryView';
import { BookGridView } from './BookGridView';
import { GospelHarmonyView } from './GospelHarmonyView';
import { TimelineView } from './TimelineView';
import { MapView } from './MapView';
import { ChurchFinderView } from './ChurchFinderView';
import { PartnersHubView } from '../partners/PartnersHubView';

export const ExploreScreen: React.FC = () => {
  const {
    exploreView,
    setExploreView,
    partnersSubTab,
    selectedExploreItem,
    navigateToPartners,
    setActiveTab,
  } = useStudyStore();

  return (
    <div className="min-h-full pb-36 px-4 pt-6 max-w-xl mx-auto bg-[#FAF7F2] text-[#2C2C2A]">
      {/* Header */}
      <header className="mb-5">
        <div className="text-[0.625rem] uppercase tracking-[0.22em] text-[#8B3A2B] font-semibold">
          Atlas, People &amp; Concordance
        </div>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#2C2C2A] mt-0.5">
          Explore &amp; Search
        </h1>
        <HandUnderline className="mt-1 mb-1.5" />
        <p className="text-xs text-[#76746E]">
          Search scripture, meet biblical people, or explore 66 books, timelines, maps &amp; hymnals.
        </p>
      </header>

      {/* Segmented Control (5 Clean Destinations) */}
      <div className="bg-[#F3EFE6] p-1 rounded-[4px] border border-[#DDD3C1] grid grid-cols-5 gap-1 mb-5">

        <button
          onClick={() => setExploreView('search')}
          className={`min-w-0 py-2 px-1 rounded-xl text-[0.625rem] sm:text-[0.6875rem] font-semibold flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1 transition-all cursor-pointer ${
            exploreView === 'search'
              ? 'bg-[#FAF7F2] text-[#2C2C2A] shadow-xs'
              : 'text-[#76746E] hover:text-[#2C2C2A]'
          }`}
        >
          <Search className="w-3.5 h-3.5 text-[#7A9A82] shrink-0" />
          <span className="truncate max-w-full">Search</span>
        </button>

        <button
          onClick={() => setExploreView('people')}
          className={`min-w-0 py-2 px-1 rounded-xl text-[0.625rem] sm:text-[0.6875rem] font-semibold flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1 transition-all cursor-pointer ${
            exploreView === 'people'
              ? 'bg-[#FAF7F2] text-[#2C2C2A] shadow-xs'
              : 'text-[#76746E] hover:text-[#2C2C2A]'
          }`}
        >
          <Users className="w-3.5 h-3.5 text-[#C88A6B] shrink-0" />
          <span className="truncate max-w-full">People</span>
        </button>

        <button
          onClick={() => setExploreView('grid')}
          className={`min-w-0 py-2 px-1 rounded-xl text-[0.625rem] sm:text-[0.6875rem] font-semibold flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1 transition-all cursor-pointer ${
            exploreView === 'grid'
              ? 'bg-[#FAF7F2] text-[#2C2C2A] shadow-xs'
              : 'text-[#76746E] hover:text-[#2C2C2A]'
          }`}
        >
          <LayoutGrid className="w-3.5 h-3.5 text-[#7A9A82] shrink-0" />
          <span className="truncate max-w-full">Books</span>
        </button>

        <button
          onClick={() => setExploreView('timeline')}
          className={`min-w-0 py-2 px-1 rounded-xl text-[0.625rem] sm:text-[0.6875rem] font-semibold flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1 transition-all cursor-pointer ${
            exploreView === 'timeline'
              ? 'bg-[#FAF7F2] text-[#2C2C2A] shadow-xs'
              : 'text-[#76746E] hover:text-[#2C2C2A]'
          }`}
        >
          <Clock className="w-3.5 h-3.5 text-[#C88A6B] shrink-0" />
          <span className="truncate max-w-full">Timeline</span>
        </button>

        <button
          onClick={() => setExploreView('map')}
          className={`min-w-0 py-2 px-1 rounded-xl text-[0.625rem] sm:text-[0.6875rem] font-semibold flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1 transition-all cursor-pointer ${
            exploreView === 'map'
              ? 'bg-[#FAF7F2] text-[#2C2C2A] shadow-xs'
              : 'text-[#76746E] hover:text-[#2C2C2A]'
          }`}
        >
          <Map className="w-3.5 h-3.5 text-[#5D7CA8] shrink-0" />
          <span className="truncate max-w-full">Map</span>
        </button>
      </div>

      {/* Hymnals, Gospel Harmony, Church Finder, Partners & Community Entry Strip */}
      {exploreView !== 'partners' && exploreView !== 'harmony' && exploreView !== 'churches' && (
        <div className="mb-5 grid grid-cols-1 sm:grid-cols-2 gap-2">
          <button
            onClick={() => setExploreView('churches')}
            className="sm:col-span-2 flex items-center justify-between gap-2 px-3.5 py-2.5 artisan-card hover:bg-[#F2EAD9] border-l-4 border-l-[#285842] text-left transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <Church className="w-4 h-4 text-[#285842] shrink-0" />
              <div className="min-w-0">
                <div className="text-xs font-semibold text-[#24221E] truncate">
                  Find Church Nearby
                </div>
                <div className="text-[0.65rem] text-[#76746E] truncate">
                  Turn on location &amp; filter by distance or denomination
                </div>
              </div>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-[#8C867B] shrink-0" />
          </button>
          <button
            onClick={() => setExploreView('harmony')}
            className="flex items-center justify-between gap-2 px-3 py-2.5 artisan-card hover:bg-[#F2EAD9] text-left transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2 min-w-0">
              <Columns2 className="w-4 h-4 text-[#285842] shrink-0" />
              <div className="min-w-0">
                <div className="text-xs font-semibold text-[#24221E] truncate">
                  4-Gospel Harmony
                </div>
                <div className="text-[0.65rem] text-[#76746E] truncate">
                  Compare Matthew, Mark, Luke &amp; John
                </div>
              </div>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-[#8C867B] shrink-0" />
          </button>

          <button
            onClick={() => setActiveTab('hymnals')}
            className="flex items-center justify-between gap-2 px-3 py-2.5 artisan-card hover:bg-[#F2EAD9] text-left transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2 min-w-0">
              <HarpEmblem className="w-4 h-4 text-[#8B3A2B] shrink-0" />
              <div className="min-w-0">
                <div className="text-xs font-semibold text-[#24221E] truncate">
                  Classic Hymnals
                </div>
                <div className="text-[0.65rem] text-[#76746E] truncate">
                  Sheet music &amp; lyrics
                </div>
              </div>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-[#8C867B] shrink-0" />
          </button>

          <button
            onClick={() => navigateToPartners('partners')}
            className="flex items-center justify-between gap-2 px-3 py-2.5 artisan-card hover:bg-[#F2EAD9] text-left transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <HeartHandshake className="w-4 h-4 text-[#8B3A2B] shrink-0" />
              <div className="min-w-0">
                <div className="text-xs font-semibold text-[#24221E] truncate">
                  Partners & Supporters
                </div>
                <div className="text-[0.65rem] text-[#76746E] truncate">
                  Churches, ministries & schools
                </div>
              </div>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-[#8C867B] shrink-0" />
          </button>

          <button
            onClick={() => navigateToPartners('events')}
            className="flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#DDD3C1] hover:border-[#7A9A82]/60 text-left transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <Clock className="w-4 h-4 text-[#7A9A82] shrink-0" />
              <div className="min-w-0">
                <div className="text-xs font-semibold text-[#24221E] truncate">
                  Community Events
                </div>
                <div className="text-[0.65rem] text-[#76746E] truncate">
                  Services, studies & outreach
                </div>
              </div>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-[#8C867B] shrink-0" />
          </button>
        </div>
      )}

      {/* Dynamic Content */}
      <main className="animate-fade-in">
        {(exploreView === 'search' || exploreView === 'stories') && <AssistedSearchView />}
        {exploreView === 'people' && <PeopleDirectoryView />}
        {exploreView === 'grid' && <BookGridView />}
        {exploreView === 'timeline' && <TimelineView />}
        {exploreView === 'map' && <MapView />}
        {exploreView === 'churches' && (
          <ChurchFinderView onBack={() => setExploreView('search')} />
        )}
        {exploreView === 'harmony' && (
          <GospelHarmonyView onBack={() => setExploreView('search')} />
        )}
        {exploreView === 'partners' && (
          <PartnersHubView
            onBack={() => setExploreView('search')}
            initialSubTab={partnersSubTab}
            initialPartnerSlug={selectedExploreItem}
          />
        )}
      </main>
    </div>
  );
};
