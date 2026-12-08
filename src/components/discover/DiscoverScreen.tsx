import React from 'react';
import { Church, HeartHandshake, Calendar, ShieldCheck } from 'lucide-react';
import { useStudyStore } from '../../store/useStudyStore';
import { HandUnderline } from '../ui/HandcraftedOrnaments';
import { ChurchFinderView } from '../explore/ChurchFinderView';
import { PartnersHubView } from '../partners/PartnersHubView';

export const DiscoverScreen: React.FC = () => {
  const {
    exploreView,
    setExploreView,
    partnersSubTab,
    selectedExploreItem,
    navigateToPartners,
  } = useStudyStore();

  const isChurches = exploreView === 'churches';

  return (
    <div className="min-h-full pb-36 px-4 pt-6 max-w-xl mx-auto bg-[#FAF7F2] text-[#2C2C2A]">
      {/* Header */}
      <header className="mb-4">
        <div className="text-[0.625rem] uppercase tracking-[0.22em] text-[#8B3A2B] font-semibold">
          Churches &amp; Community Resources
        </div>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#2C2C2A] mt-0.5">
          Discover
        </h1>
        <HandUnderline className="mt-1 mb-1.5" />
        <p className="text-xs text-[#76746E]">
          Find local churches nearby or browse approved ministry partners, events, and sponsored studies.
        </p>
      </header>

      {/* Disclosure Strip */}
      <div className="mb-4 px-3 py-2 rounded-xl bg-[#F3EFE6] border border-[#E2DACB] flex items-center gap-2 text-[0.6875rem] text-[#5B564D]">
        <ShieldCheck className="w-3.5 h-3.5 text-[#285842] shrink-0" />
        <span>
          Partner &amp; sponsored resources are clearly labeled and kept separate from Scripture reading.
        </span>
      </div>

      {/* Primary 3 Destinations inside Discover */}
      <div className="bg-[#F3EFE6] p-1 rounded-2xl border border-[#DDD3C1] grid grid-cols-3 gap-1 mb-5">
        <button
          type="button"
          onClick={() => setExploreView('churches')}
          className={`py-2 px-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
            isChurches
              ? 'bg-[#FAF7F2] text-[#285842] shadow-xs'
              : 'text-[#76746E] hover:text-[#2C2C2A]'
          }`}
        >
          <Church className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">Churches</span>
        </button>

        <button
          type="button"
          onClick={() => navigateToPartners('partners')}
          className={`py-2 px-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
            !isChurches && partnersSubTab !== 'events'
              ? 'bg-[#FAF7F2] text-[#8B3A2B] shadow-xs'
              : 'text-[#76746E] hover:text-[#2C2C2A]'
          }`}
        >
          <HeartHandshake className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">Partners &amp; Studies</span>
        </button>

        <button
          type="button"
          onClick={() => navigateToPartners('events')}
          className={`py-2 px-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
            !isChurches && partnersSubTab === 'events'
              ? 'bg-[#FAF7F2] text-[#24221E] shadow-xs'
              : 'text-[#76746E] hover:text-[#2C2C2A]'
          }`}
        >
          <Calendar className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">Events</span>
        </button>
      </div>

      {isChurches ? (
        <ChurchFinderView onBack={() => navigateToPartners('partners')} />
      ) : (
        <PartnersHubView
          onBack={() => setExploreView('churches')}
          initialSubTab={partnersSubTab}
          initialPartnerSlug={selectedExploreItem}
        />
      )}
    </div>
  );
};
