import React, { useMemo, useState } from 'react';
import { Users, ArrowRight, ArrowLeft, Clock, Search, X, ChevronRight } from 'lucide-react';
import type { CharacterCard, CharacterRoleBadge } from '../../types/bible';
import { CHARACTER_DIRECTORY_LIST } from '../../data/seedCharacters';
import { CharacterPortrait } from '../illustrations/CharacterPortrait';
import { useT } from '../../i18n/uiStrings';
import { useStudyStore } from '../../store/useStudyStore';

type PeopleCollectionId =
  | 'patriarchs'
  | 'exodus-judges'
  | 'kings-leaders'
  | 'prophets'
  | 'women'
  | 'new-testament';

interface PeopleCollectionDef {
  id: PeopleCollectionId;
  title: string;
  subtitle: string;
  accent: string;
}

const PEOPLE_COLLECTIONS: PeopleCollectionDef[] = [
  {
    id: 'new-testament',
    title: 'Gospels & Early Church',
    subtitle: 'Jesus, the Twelve, Paul, and first-century witnesses',
    accent: 'border-l-[#8B3A2B]',
  },
  {
    id: 'patriarchs',
    title: 'Beginnings & Patriarchs',
    subtitle: 'Creation, Noah, Abraham, Sarah, Jacob, Joseph & Job',
    accent: 'border-l-[#B8863B]',
  },
  {
    id: 'exodus-judges',
    title: 'Exodus, Conquest & Judges',
    subtitle: 'Moses, Miriam, Joshua, Deborah, Gideon, Ruth & Samson',
    accent: 'border-l-[#285842]',
  },
  {
    id: 'kings-leaders',
    title: 'Kings, Priests & Builders',
    subtitle: 'Samuel, David, Solomon, Esther, Ezra, Nehemiah & rulers',
    accent: 'border-l-[#5D7CA8]',
  },
  {
    id: 'prophets',
    title: 'Prophets & Exiles',
    subtitle: 'Elijah, Elisha, Isaiah, Jeremiah, Daniel & the Twelve',
    accent: 'border-l-[#7A9A82]',
  },
  {
    id: 'women',
    title: 'Women of Faith',
    subtitle: 'Mothers, judges, queens, and disciples across Scripture',
    accent: 'border-l-[#C88A6B]',
  },
];

function classifyCharacterCollection(c: CharacterCard): PeopleCollectionId {
  const era = c.era.toLowerCase();
  if (
    c.roleBadge === 'New Testament' ||
    /\bad\b|gospel|early church|apostolic|jesus|ministry of/.test(era)
  ) {
    return 'new-testament';
  }
  if (c.roleBadge === 'Prophets' || /prophet|exile|fall of jerusalem|siege of jerusalem|assyrian/.test(era)) {
    return 'prophets';
  }
  if (/creation|primeval|beginning|patriarch/.test(era)) {
    return 'patriarchs';
  }
  if (/exodus|sinai|wilderness|conquest|moab|judges/.test(era)) {
    return 'exodus-judges';
  }
  if (c.roleBadge === 'Women of Faith') {
    return 'women';
  }
  return 'kings-leaders';
}

const ROLE_FILTERS: ('All' | CharacterRoleBadge)[] = [
  'All',
  'Leaders',
  'Women of Faith',
  'Prophets',
  'New Testament',
];

export const PeopleDirectoryView: React.FC = () => {
  const { t } = useT();
  const { openCharacterCard, preferences } = useStudyStore();
  const [selectedCollection, setSelectedCollection] = useState<PeopleCollectionId | 'all' | null>(null);
  const [selectedRole, setSelectedRole] = useState<'All' | CharacterRoleBadge>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const fontClass = preferences.isDyslexicFont ? 'font-dyslexic' : 'font-sans';

  const collectionGroups = useMemo(() => {
    const map: Record<PeopleCollectionId, CharacterCard[]> = {
      'new-testament': [],
      patriarchs: [],
      'exodus-judges': [],
      'kings-leaders': [],
      prophets: [],
      women: [],
    };
    for (const c of CHARACTER_DIRECTORY_LIST) {
      const primary = classifyCharacterCollection(c);
      map[primary].push(c);
      if (c.roleBadge === 'Women of Faith' && primary !== 'women') {
        map.women.push(c);
      }
    }
    return map;
  }, []);

  const isSearching = searchQuery.trim().length > 0;
  const showCharacterList = isSearching || selectedCollection !== null;

  const filteredCharacters = useMemo(() => {
    const baseList =
      isSearching || selectedCollection === 'all' || !selectedCollection
        ? CHARACTER_DIRECTORY_LIST
        : collectionGroups[selectedCollection] || [];

    const q = searchQuery.trim().toLowerCase();
    return baseList.filter((c) => {
      if (selectedRole !== 'All' && c.roleBadge !== selectedRole) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.nameMeaning.toLowerCase().includes(q) ||
        c.era.toLowerCase().includes(q) ||
        c.quickBio.toLowerCase().includes(q)
      );
    });
  }, [selectedCollection, selectedRole, searchQuery, isSearching, collectionGroups]);

  const activeCollectionMeta =
    selectedCollection && selectedCollection !== 'all'
      ? PEOPLE_COLLECTIONS.find((p) => p.id === selectedCollection)
      : null;

  return (
    <div className={`space-y-4 ${fontClass}`}>
      {/* Intro Banner */}
      <div className="bg-[#F3EFE6] rounded-3xl p-4 border border-[#E5DFD5]">
        <div className="text-[0.6875rem] font-bold uppercase tracking-wider text-[#285842] flex items-center gap-1.5 mb-1">
          <Users className="w-3.5 h-3.5" />
          <span>{t('explore.people')} ({CHARACTER_DIRECTORY_LIST.length})</span>
        </div>
        <p className="text-xs text-[#52504A] leading-relaxed">
          Browse by biblical era or search across all {CHARACTER_DIRECTORY_LIST.length} figures to trace their family trees and footsteps.
        </p>
      </div>

      {/* Name & Era Quick Search (searches across all 180 immediately) */}
      <div className="relative">
        <Search className="w-4 h-4 text-[#76746E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={t('explore.searchPlaceholder')}
          aria-label="Search biblical people"
          className="w-full pl-10 pr-9 py-2.5 rounded-2xl bg-[#FAF7F2] border border-[#E2DACB] text-xs text-[#2C2C2A] placeholder:text-[#8C867B] focus:outline-none focus:border-[#285842]"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            aria-label="Clear people search"
            className="p-1 rounded-full hover:bg-[#F3EFE6] text-[#76746E] absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Collection Cards Grid (Default clean view before drilling down) */}
      {!showCharacterList ? (
        <div className="space-y-2.5">
          {PEOPLE_COLLECTIONS.map((col) => {
            const count = collectionGroups[col.id].length;
            return (
              <button
                key={col.id}
                type="button"
                onClick={() => {
                  setSelectedCollection(col.id);
                  setSelectedRole('All');
                }}
                className={`w-full text-left bg-[#FAF7F2] hover:bg-[#F3EFE6] rounded-2xl p-4 border border-[#E5DFD5] border-l-4 ${col.accent} transition-colors flex items-center justify-between gap-3 cursor-pointer shadow-xs`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-serif font-bold text-base text-[#2C2C2A] truncate">
                      {col.title}
                    </h3>
                    <span className="px-2 py-0.5 rounded-full bg-[#F3EFE6] border border-[#DED7CB] text-[0.625rem] font-semibold text-[#5B564D] shrink-0">
                      {count}
                    </span>
                  </div>
                  <p className="text-xs text-[#6B6862] mt-0.5 line-clamp-1">
                    {col.subtitle}
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 text-[#8C867B] shrink-0" />
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => {
              setSelectedCollection('all');
              setSelectedRole('All');
            }}
            className="w-full py-2.5 rounded-2xl bg-[#F3EFE6] hover:bg-[#EAE3D5] border border-[#DDD3C1] text-xs font-semibold text-[#5B564D] transition-colors cursor-pointer"
          >
            Browse All {CHARACTER_DIRECTORY_LIST.length} People A–Z →
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {/* Sub-section Header & Back to Collections */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            {!isSearching && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCollection(null);
                  setSelectedRole('All');
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#285842] hover:text-[#1F4534] cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>All Collections</span>
              </button>
            )}
            <span className="text-xs font-serif font-bold text-[#2C2C2A]">
              {isSearching
                ? `Search results (${filteredCharacters.length})`
                : activeCollectionMeta
                  ? `${activeCollectionMeta.title} (${filteredCharacters.length})`
                  : `All People (${filteredCharacters.length})`}
            </span>
          </div>

          {/* Role Filter Chips */}
          <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {ROLE_FILTERS.map((role) => (
              <button
                key={role}
                onClick={() => setSelectedRole(role)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                  selectedRole === role
                    ? 'bg-[#285842] text-white shadow-xs'
                    : 'bg-[#F3EFE6] text-[#76746E] hover:bg-[#EBE5DA]'
                }`}
              >
                {role}
              </button>
            ))}
          </div>

          {/* Character Cards List */}
          <div className="space-y-3">
            {filteredCharacters.length === 0 ? (
              <div className="bg-[#F3EFE6] rounded-3xl p-6 text-center border border-[#E5DFD5]">
                <p className="text-sm font-semibold text-[#2C2C2A]">
                  No people matching {searchQuery ? `“${searchQuery}”` : 'this filter'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedRole('All');
                  }}
                  className="mt-2 text-xs font-semibold text-[#285842] hover:underline cursor-pointer"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              filteredCharacters.map((character) => (
                <div
                  key={character.id}
                  className="bg-[#FAF7F2] rounded-3xl p-4 border border-[#E5DFD5] shadow-xs hover:border-[#285842]/50 transition-all flex items-start gap-3.5"
                >
                  <CharacterPortrait
                    portraitId={character.portraitIllustrationId}
                    className="w-16 h-16"
                  />

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <h3 className="text-base font-serif font-bold text-[#2C2C2A]">
                        {character.name}
                      </h3>
                      <span className="px-2 py-0.5 rounded-full bg-[#F3EFE6] text-[0.625rem] font-semibold text-[#C88A6B]">
                        {character.roleBadge}
                      </span>
                    </div>

                    <p className="text-xs text-[#285842] font-medium mb-1">
                      {character.nameMeaning}
                    </p>

                    <div className="flex items-center gap-1 text-[0.6875rem] text-[#76746E] mb-2">
                      <Clock className="w-3 h-3 text-[#C88A6B]" />
                      <span>{character.era}</span>
                    </div>

                    <p className="text-xs text-[#484642] leading-relaxed line-clamp-2 mb-3">
                      {character.quickBio}
                    </p>

                    <button
                      onClick={() => openCharacterCard(character.id)}
                      className="text-xs font-semibold text-[#285842] hover:text-[#1F4534] flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <span>View Biography &amp; Family Tree</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};
