import React, { useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Heart,
  Lightbulb,
  Puzzle,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import type { BibleStory } from '../../types/bible';
import { assetUrl } from '../../utils/assetUrl';

const FAMILY_BADGES_STORAGE_KEY = 'selah_family_badges_v1';

interface BadgeTier {
  min: number;
  label: string;
}

const FAMILY_BADGE_TIERS: BadgeTier[] = [
  { min: 10, label: 'Story Champion' },
  { min: 5, label: 'Family Storyteller' },
  { min: 3, label: 'Bedtime Explorer' },
  { min: 1, label: 'Family Listener' },
];

function loadDiscussedStoryIds(): string[] {
  try {
    const raw = localStorage.getItem(FAMILY_BADGES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function saveDiscussedStoryIds(ids: string[]): void {
  try {
    localStorage.setItem(FAMILY_BADGES_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage quota / private mode failures
  }
}

function getBadgeTierLabel(count: number): string {
  const match = FAMILY_BADGE_TIERS.find((tier) => count >= tier.min);
  return match ? match.label : 'Start First Story Talk';
}

function extractPuzzleWords(sentence: string): string[] {
  const cleaned = sentence
    .replace(/[“”"()]/g, '')
    .replace(/\.$/, '')
    .trim();
  const tokens = cleaned.split(/\s+/).filter(Boolean);
  const sliced = tokens.slice(0, 8);
  if (sliced.length > 0) {
    sliced[sliced.length - 1] = sliced[sliced.length - 1].replace(/[,;:]+$/, '');
  }
  return sliced;
}

function deterministicScramble(words: string[], salt: number): string[] {
  if (words.length < 2) return [...words];
  const indexed = words.map((word, idx) => ({ word, idx }));
  let seed = words.join(' ').split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 17 + salt * 31);
  for (let i = indexed.length - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i + 1);
    const temp = indexed[i];
    indexed[i] = indexed[j];
    indexed[j] = temp;
  }
  const result = indexed.map((item) => item.word);
  if (result.every((w, i) => w === words[i])) {
    const first = result[0];
    result[0] = result[result.length - 1];
    result[result.length - 1] = first;
  }
  return result;
}

interface VerseScramblePuzzleProps {
  label?: string;
  sentence: string;
  reference?: string;
}

export const VerseScramblePuzzle: React.FC<VerseScramblePuzzleProps> = ({
  label = 'Verse Word Scramble',
  sentence,
  reference,
}) => {
  const targetWords = useMemo(() => extractPuzzleWords(sentence), [sentence]);
  const [shuffleSalt, setShuffleSalt] = useState(0);
  const scrambledTiles = useMemo(
    () => deterministicScramble(targetWords, shuffleSalt),
    [targetWords, shuffleSalt],
  );
  const [pickedIndices, setPickedIndices] = useState<number[]>([]);
  const [hintText, setHintText] = useState<string | null>(null);

  if (targetWords.length < 3) {
    return null;
  }

  const placedWords = pickedIndices.map((idx) => scrambledTiles[idx]);
  const isComplete = placedWords.length === targetWords.length;
  const isSolved =
    isComplete && placedWords.every((word, idx) => word.toLowerCase() === targetWords[idx].toLowerCase());

  const handlePickTile = (tileIndex: number) => {
    if (pickedIndices.includes(tileIndex) || isSolved) return;
    const next = [...pickedIndices, tileIndex];
    setPickedIndices(next);
    setHintText(null);

    if (next.length === targetWords.length) {
      const nextWords = next.map((idx) => scrambledTiles[idx]);
      const matched = nextWords.every(
        (word, idx) => word.toLowerCase() === targetWords[idx].toLowerCase(),
      );
      if (matched) {
        try {
          confetti({ particleCount: 45, spread: 58, origin: { y: 0.72 } });
        } catch {
          // Ignore confetti canvas errors
        }
      }
    }
  };

  const handleRemoveSlot = (slotIndex: number) => {
    if (isSolved) return;
    setPickedIndices((prev) => prev.filter((_, idx) => idx !== slotIndex));
    setHintText(null);
  };

  const handleReset = () => {
    setPickedIndices([]);
    setHintText(null);
    setShuffleSalt((prev) => prev + 1);
  };

  const handleHint = () => {
    if (isSolved) return;
    const nextPos = pickedIndices.length;
    if (nextPos < targetWords.length) {
      setHintText(`Next word starts with "${targetWords[nextPos]}"`);
    }
  };

  return (
    <div className="rounded-3xl border border-[#ECCDC0] bg-[#FAF4F0] p-4 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#B07456]">
          <Puzzle className="w-4 h-4" />
          <span>{label}</span>
        </div>
        {reference && (
          <span className="text-[11px] font-semibold text-[#8A6D5C]">{reference}</span>
        )}
      </div>

      <p className="text-xs text-[#6B5A50]">
        Tap the scrambled word tiles in order to build the phrase:
      </p>

      {/* Answer tray */}
      <div
        className={`min-h-[54px] rounded-2xl border p-2.5 flex flex-wrap gap-1.5 items-center transition-colors ${
          isSolved
            ? 'border-[#73B08D] bg-[#EBF2ED]'
            : isComplete
              ? 'border-[#D99B78] bg-[#FFF5EF]'
              : 'border-dashed border-[#D8C6B8] bg-white/80'
        }`}
      >
        {placedWords.length === 0 ? (
          <span className="text-xs text-[#9C9A93] px-1">Tap word tiles below...</span>
        ) : (
          placedWords.map((word, slotIdx) => (
            <button
              key={`slot-${slotIdx}-${pickedIndices[slotIdx]}`}
              type="button"
              onClick={() => handleRemoveSlot(slotIdx)}
              className={`px-2.5 py-1 rounded-xl text-xs font-semibold transition-all ${
                isSolved
                  ? 'bg-[#285842] text-white'
                  : 'bg-[#FAECE5] text-[#8F4E32] border border-[#E6C5B5] hover:bg-[#F3DDD1]'
              }`}
            >
              {word}
            </button>
          ))
        )}
      </div>

      {/* Word bank */}
      <div className="flex flex-wrap gap-1.5">
        {scrambledTiles.map((word, tileIdx) => {
          const isUsed = pickedIndices.includes(tileIdx);
          return (
            <button
              key={`bank-${tileIdx}-${word}`}
              type="button"
              disabled={isUsed || isSolved}
              onClick={() => handlePickTile(tileIdx)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                isUsed
                  ? 'opacity-30 bg-[#EFECE5] text-[#8B8982] border-transparent cursor-default'
                  : 'bg-white text-[#2C2C2A] border-[#E0DDD5] hover:border-[#B07456] hover:bg-[#FFF9F6] active:scale-95'
              }`}
            >
              {word}
            </button>
          );
        })}
      </div>

      {/* Status + Controls */}
      {hintText && !isSolved && (
        <p className="text-xs font-medium text-[#9A5D41] flex items-center gap-1.5">
          <Lightbulb className="w-3.5 h-3.5 shrink-0" />
          <span>{hintText}</span>
        </p>
      )}

      {isSolved ? (
        <div className="flex items-center justify-between gap-2 pt-1">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#285842]">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Awesome job! You built it in order!</span>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-semibold text-[#6F6E68] hover:text-[#2C2C2A] inline-flex items-center gap-1"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Play Again
          </button>
        </div>
      ) : isComplete ? (
        <div className="flex items-center justify-between gap-2 pt-1">
          <span className="text-xs font-medium text-[#B05C3B]">
            Almost! Tap placed words to swap or retry.
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleHint}
              className="text-xs font-semibold text-[#9A5D41] hover:underline"
            >
              Hint
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="text-xs font-semibold text-[#6F6E68] hover:text-[#2C2C2A] inline-flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-between gap-2 pt-1">
          <button
            type="button"
            onClick={handleHint}
            className="text-xs font-semibold text-[#9A5D41] hover:underline inline-flex items-center gap-1"
          >
            <Lightbulb className="w-3.5 h-3.5" />
            Hint
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-semibold text-[#6F6E68] hover:text-[#2C2C2A] inline-flex items-center gap-1"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reshuffle
          </button>
        </div>
      )}
    </div>
  );
};

interface KidFamilyActivityCardProps {
  story: BibleStory;
}

export const KidFamilyActivityCard: React.FC<KidFamilyActivityCardProps> = ({ story }) => {
  const [discussedIds, setDiscussedIds] = useState<string[]>(() => loadDiscussedStoryIds());

  const isDiscussed = discussedIds.includes(story.id);
  const badgeCount = discussedIds.length;
  const badgeTier = getBadgeTierLabel(badgeCount);

  const recapScenes = useMemo(() => {
    const beats = story.beats;
    if (beats.length === 0) return [];
    if (beats.length <= 3) {
      const labels = ['First', 'Next', 'Finally'];
      return beats.map((beat, idx) => ({
        stepLabel: labels[idx] ?? `Part ${idx + 1}`,
        beat,
      }));
    }
    const midIdx = Math.floor((beats.length - 1) / 2);
    return [
      { stepLabel: 'First', beat: beats[0] },
      { stepLabel: 'Next', beat: beats[midIdx] },
      { stepLabel: 'Finally', beat: beats[beats.length - 1] },
    ];
  }, [story.beats]);

  const scrambleSentence =
    story.lessonsLearned[0]?.title || story.subtitle || story.summary.split('.')[0];

  const handleToggleDiscussed = () => {
    const exists = discussedIds.includes(story.id);
    const next = exists
      ? discussedIds.filter((id) => id !== story.id)
      : [...discussedIds, story.id];
    setDiscussedIds(next);
    saveDiscussedStoryIds(next);

    if (!exists) {
      try {
        confetti({ particleCount: 55, spread: 64, origin: { y: 0.72 } });
      } catch {
        // Ignore confetti errors
      }
    }
  };

  return (
    <section
      aria-label="Kid Mode and Family Activity"
      className="rounded-3xl border border-[#EAD5C8] bg-[#FCF7F3] p-5 sm:p-6 space-y-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-2xl bg-[#FAECE5] text-[#B07456] flex items-center justify-center">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#B07456]">
              Kid Mode &amp; Family Time
            </p>
            <h3 className="text-base font-bold text-[#2C2C2A]">
              Retell, Scramble &amp; Earn Family Badges
            </h3>
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#EBF2ED] border border-[#C3D6C8] text-[#285842] text-xs font-bold">
          <Award className="w-3.5 h-3.5" />
          <span>{badgeTier}</span>
          <span className="text-[#4F7D65]">({badgeCount})</span>
        </div>
      </div>

      {/* 3-Scene Picture Recap */}
      {recapScenes.length > 0 && (
        <div className="space-y-2.5">
          <p className="text-xs font-semibold text-[#6F6E68]">
            Point to each picture and retell the story together:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {recapScenes.map(({ stepLabel, beat }) => (
              <div
                key={`${story.id}-${stepLabel}-${beat.beatNumber}`}
                className="rounded-2xl border border-[#EAE4DC] bg-white overflow-hidden flex sm:flex-col"
              >
                {beat.imageUrl && (
                  <img
                    src={assetUrl(beat.imageUrl)}
                    alt={`${stepLabel}: ${beat.title}`}
                    loading="lazy"
                    className="w-24 h-24 sm:w-full sm:h-28 object-cover shrink-0 bg-[#EFECE5]"
                  />
                )}
                <div className="p-3 min-w-0 flex-1">
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#FAECE5] text-[#9A5D41] mb-1">
                    {stepLabel}
                  </span>
                  <p className="text-xs font-bold text-[#2C2C2A] line-clamp-2">{beat.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Story Takeaway Word Scramble */}
      <VerseScramblePuzzle
        key={`scramble-${story.id}`}
        label="Story Takeaway Scramble"
        sentence={scrambleSentence}
        reference={story.scriptureRange}
      />

      {/* Family Discussion Badge */}
      <div className="rounded-2xl border border-[#C3D6C8] bg-[#EBF2ED]/75 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#285842]">
            <Heart className="w-3.5 h-3.5 fill-[#285842]" />
            <span>Family Discussion Badge</span>
          </div>
          <p className="text-xs text-[#335F49] leading-relaxed">
            <strong>Talk Together:</strong> {story.reflectionPrompt}
          </p>
        </div>

        <button
          type="button"
          onClick={handleToggleDiscussed}
          className={`shrink-0 px-4 py-2.5 rounded-2xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all ${
            isDiscussed
              ? 'bg-[#285842] text-white shadow-sm'
              : 'bg-white text-[#285842] border border-[#9EC2AB] hover:bg-[#F5FAF7]'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>{isDiscussed ? 'Badge Earned!' : 'We Talked About This!'}</span>
        </button>
      </div>
    </section>
  );
};
