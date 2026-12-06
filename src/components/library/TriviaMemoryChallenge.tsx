import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Flame,
  HelpCircle,
  Puzzle,
  RefreshCw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import {
  BIBLE_TRIVIA_BANK,
  CORE_MEMORY_VERSES,
  getTriviaRound,
  type MemoryChallengeVerse,
} from '../../data/bibleTrivia';
import { resolvePassageFromReference } from '../../data/bookGroups';
import { useStudyStore } from '../../store/useStudyStore';

interface TriviaStats {
  roundsCompleted: number;
  bestScore: number;
  lastDate: string;
  streak: number;
}

const STATS_KEY = 'selah_trivia_stats_v1';

function readTriviaStats(): TriviaStats {
  if (typeof window === 'undefined') {
    return { roundsCompleted: 0, bestScore: 0, lastDate: '', streak: 0 };
  }
  try {
    const raw = window.localStorage.getItem(STATS_KEY);
    if (!raw) return { roundsCompleted: 0, bestScore: 0, lastDate: '', streak: 0 };
    return JSON.parse(raw) as TriviaStats;
  } catch {
    return { roundsCompleted: 0, bestScore: 0, lastDate: '', streak: 0 };
  }
}

function getLocalDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function saveTriviaRoundScore(score: number): TriviaStats {
  const now = new Date();
  const today = getLocalDateKey(now);
  const yest = new Date(now);
  yest.setDate(now.getDate() - 1);
  const yesterday = getLocalDateKey(yest);
  const current = readTriviaStats();
  const nextStreak =
    current.lastDate === today
      ? current.streak || 1
      : current.lastDate === yesterday
        ? current.streak + 1
        : 1;
  const next: TriviaStats = {
    roundsCompleted: current.roundsCompleted + 1,
    bestScore: Math.max(current.bestScore, score),
    lastDate: today,
    streak: nextStreak,
  };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STATS_KEY, JSON.stringify(next));
    } catch {}
  }
  return next;
}

export const DailyBibleTriviaView: React.FC = () => {
  const { navigateToPassage, recordQuizCompletion } = useStudyStore();
  const [difficulty, setDifficulty] = useState<'all' | 'Explorer' | 'Scholar'>('all');
  const [roundOffset, setRoundOffset] = useState(0);
  const [qIdx, setQIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [stats, setStats] = useState<TriviaStats>(() => readTriviaStats());

  const roundQuestions = useMemo(
    () => getTriviaRound(difficulty, roundOffset),
    [difficulty, roundOffset]
  );

  const currentQ = roundQuestions[qIdx];

  const handleSelectOption = (idx: number) => {
    if (selectedOpt !== null) return;
    setSelectedOpt(idx);
    if (idx === currentQ.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (qIdx + 1 < roundQuestions.length) {
      setQIdx((i) => i + 1);
      setSelectedOpt(null);
      return;
    }
    const finalScore = score;
    setFinished(true);
    const updated = saveTriviaRoundScore(finalScore);
    setStats(updated);
    recordQuizCompletion(
      `daily-trivia-${updated.lastDate}-${roundOffset}`,
      roundQuestions.map((q) => q.id),
      finalScore,
      roundQuestions.length
    );
    if (finalScore >= 4) {
      try {
        confetti({
          particleCount: 45,
          spread: 60,
          origin: { y: 0.7 },
          colors: ['#8B3A2B', '#285842', '#E4C28D'],
        });
      } catch {}
    }
  };

  const handleNewRound = (nextDiff = difficulty) => {
    setDifficulty(nextDiff);
    setRoundOffset((r) => r + 1);
    setQIdx(0);
    setSelectedOpt(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <div className="space-y-4">
      {/* Header & Streak Strip */}
      <div className="rounded-2xl border border-[#E2DACB] bg-[#FAF7F2] p-4 flex flex-wrap items-center justify-between gap-2.5">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[0.625rem] font-bold uppercase tracking-[0.16em] text-[#8B3A2B]">
            <Award className="w-3.5 h-3.5" />
            <span>Daily 5-Question Trivia · {BIBLE_TRIVIA_BANK.length} Questions</span>
          </div>
          <div className="text-xs text-[#6F6B64] mt-0.5">
            Rounds played: {stats.roundsCompleted} · Best: {stats.bestScore}/5
          </div>
        </div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3E9D2] border border-[#D6CCBA] text-xs font-bold text-[#8B3A2B]">
          <Flame className="w-3.5 h-3.5" />
          <span>{stats.streak} streak</span>
        </div>
      </div>

      {/* Difficulty Switcher */}
      <div className="flex items-center gap-1.5">
        {(['all', 'Explorer', 'Scholar'] as const).map((tier) => (
          <button
            key={tier}
            type="button"
            onClick={() => handleNewRound(tier)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
              difficulty === tier
                ? 'bg-[#24221E] text-[#FBF8F1]'
                : 'bg-[#F3EFE6] text-[#5C5852] hover:bg-[#EAE2D0]'
            }`}
          >
            {tier === 'all' ? 'All Questions' : tier}
          </button>
        ))}
      </div>

      {finished ? (
        <div className="rounded-3xl border border-[#E2DACB] bg-[#FAF7F2] p-6 text-center space-y-3">
          <Sparkles className="w-8 h-8 text-[#8B3A2B] mx-auto" />
          <h4 className="text-xl font-serif font-bold text-[#24221E]">
            Round Complete: {score} / {roundQuestions.length}
          </h4>
          <p className="text-xs sm:text-sm text-[#5C5852] max-w-sm mx-auto leading-relaxed">
            {score === roundQuestions.length
              ? 'Perfect score! Your Scripture knowledge is sharp.'
              : score >= 3
                ? 'Well played! Try another shuffled 5-question round or switch to Scholar difficulty.'
                : 'Every round teaches something new—explore the passage notes and try another round!'}
          </p>
          <button
            type="button"
            onClick={() => handleNewRound(difficulty)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#8B3A2B] hover:bg-[#722E21] text-white text-xs font-semibold cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Play New 5-Question Round</span>
          </button>
        </div>
      ) : currentQ ? (
        <div className="rounded-3xl border border-[#E2DACB] bg-[#FAF7F2] p-4 sm:p-5 space-y-3.5">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="px-2.5 py-0.5 rounded-full bg-[#EBF2ED] text-[#285842] font-semibold text-[0.6875rem]">
              {currentQ.category} · {currentQ.difficulty}
            </span>
            <span className="font-mono text-[#6F6B64]">
              Question {qIdx + 1} / {roundQuestions.length}
            </span>
          </div>

          <h4 className="text-base sm:text-lg font-serif font-bold text-[#24221E] leading-snug">
            {currentQ.question}
          </h4>

          <div className="space-y-2">
            {currentQ.options.map((opt, idx) => {
              const answered = selectedOpt !== null;
              const isCorrect = idx === currentQ.correctIndex;
              const isPicked = idx === selectedOpt;

              let btnStyle =
                'bg-white border-[#E2DACB] text-[#24221E] hover:border-[#8B3A2B]';
              if (answered) {
                if (isCorrect) {
                  btnStyle = 'bg-[#EBF2ED] border-[#285842] text-[#1F4533] font-semibold';
                } else if (isPicked) {
                  btnStyle = 'bg-[#F9ECE5] border-[#B54A4A] text-[#8B3A2B]';
                } else {
                  btnStyle = 'bg-[#F7F3EA] border-[#E5DFD5] text-[#8C867B] opacity-75';
                }
              }

              return (
                <button
                  key={opt}
                  type="button"
                  disabled={answered}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer disabled:cursor-default ${btnStyle}`}
                >
                  <span>{opt}</span>
                  {answered && isCorrect && (
                    <CheckCircle2 className="w-4 h-4 text-[#285842] shrink-0" />
                  )}
                  {answered && isPicked && !isCorrect && (
                    <XCircle className="w-4 h-4 text-[#B54A4A] shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {selectedOpt !== null && (
            <div className="pt-2 border-t border-dashed border-[#D8CCB6] space-y-2.5">
              <p className="text-xs text-[#3B3935] leading-relaxed">
                <strong>{currentQ.reference}:</strong> {currentQ.explanation}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const resolved = resolvePassageFromReference(currentQ.reference);
                    if (resolved) navigateToPassage(resolved.chapterId, resolved.verseNumber);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#285842] hover:underline cursor-pointer"
                >
                  <span>Read {currentQ.reference}</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-4 py-1.5 rounded-full bg-[#24221E] text-[#FBF8F1] text-xs font-semibold cursor-pointer"
                >
                  {qIdx + 1 < roundQuestions.length ? 'Next Question →' : 'See Score'}
                </button>
              </div>
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
};

interface BlankPuzzle {
  tokens: Array<{ text: string; blankIdx: number | null }>;
  answers: string[];
  choices: string[];
}

const DECOY_WORDS = ['kingdom', 'mercy', 'shepherd', 'grace', 'forever', 'light', 'peace', 'courage'];

function buildBlankPuzzle(text: string): BlankPuzzle {
  const rawTokens = text.split(/\s+/).filter(Boolean);
  const candidates: Array<{ idx: number; clean: string }> = [];

  rawTokens.forEach((raw, idx) => {
    const clean = raw.replace(/^[^a-zA-Z0-9]+|[^a-zA-Z0-9]+$/g, '');
    if (clean.length >= 4 && !candidates.some((c) => c.clean.toLowerCase() === clean.toLowerCase())) {
      candidates.push({ idx, clean });
    }
  });

  const targetCount = Math.min(4, Math.max(2, Math.floor(candidates.length / 4)));
  const step = Math.max(1, Math.floor(candidates.length / targetCount));
  const picked: Array<{ idx: number; clean: string }> = [];
  for (let i = 0; i < candidates.length && picked.length < targetCount; i += step) {
    picked.push(candidates[i]);
  }

  const pickedMap = new Map<number, number>();
  const answers: string[] = [];
  picked.forEach((p, bIdx) => {
    pickedMap.set(p.idx, bIdx);
    answers.push(p.clean);
  });

  const tokens = rawTokens.map((t, idx) => ({
    text: t,
    blankIdx: pickedMap.has(idx) ? pickedMap.get(idx)! : null,
  }));

  const decoys = DECOY_WORDS.filter(
    (w) => !answers.some((a) => a.toLowerCase() === w.toLowerCase())
  ).slice(0, 2);

  const combined = [...answers, ...decoys];
  combined.sort((a, b) => a.localeCompare(b));

  return { tokens, answers, choices: combined };
}

export const VerseMemoryPuzzleView: React.FC = () => {
  const { flashcards } = useStudyStore();
  const versesPool: MemoryChallengeVerse[] = useMemo(() => {
    const saved = flashcards.map((f) => ({
      id: f.id,
      verseRef: f.verseReference,
      text: f.verseText,
      hint: f.hint || f.keyConcept,
    }));
    const seen = new Set(saved.map((v) => v.verseRef.toLowerCase()));
    const merged = [
      ...saved,
      ...CORE_MEMORY_VERSES.filter((c) => !seen.has(c.verseRef.toLowerCase())),
    ];
    return merged;
  }, [flashcards]);

  const [verseIdx, setVerseIdx] = useState(0);
  const currentVerse = versesPool[verseIdx % versesPool.length];
  const puzzle = useMemo(() => buildBlankPuzzle(currentVerse.text), [currentVerse]);
  const [filled, setFilled] = useState<Array<string | null>>([]);
  const [checked, setChecked] = useState(false);

  const normalizedFilled = puzzle.answers.map((_, i) => filled[i] ?? null);
  const nextBlankIdx = normalizedFilled.findIndex((v) => v === null);
  const isAllCorrect =
    checked &&
    puzzle.answers.every(
      (ans, i) => (normalizedFilled[i] || '').toLowerCase() === ans.toLowerCase()
    );

  const handlePickWord = (word: string) => {
    if (checked || nextBlankIdx < 0) return;
    const next = [...normalizedFilled];
    next[nextBlankIdx] = word;
    setFilled(next);
  };

  const handleClearBlank = (bIdx: number) => {
    if (checked) return;
    const next = [...normalizedFilled];
    next[bIdx] = null;
    setFilled(next);
  };

  const handleCheck = () => {
    setChecked(true);
    const perfect = puzzle.answers.every(
      (ans, i) => (normalizedFilled[i] || '').toLowerCase() === ans.toLowerCase()
    );
    if (perfect) {
      try {
        confetti({
          particleCount: 40,
          spread: 55,
          origin: { y: 0.7 },
          colors: ['#285842', '#E4C28D', '#8B3A2B'],
        });
      } catch {}
    }
  };

  const handleAdvance = (delta: number) => {
    setVerseIdx((i) => (i + delta + versesPool.length) % versesPool.length);
    setFilled([]);
    setChecked(false);
  };

  return (
    <div className="rounded-3xl border border-[#E2DACB] bg-[#FAF7F2] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5 text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-[#285842]">
          <Puzzle className="w-3.5 h-3.5" />
          <span>{currentVerse.verseRef}</span>
        </div>
        <span className="text-xs font-mono text-[#6F6B64]">
          Verse {(verseIdx % versesPool.length) + 1} / {versesPool.length}
        </span>
      </div>

      <p className="text-base sm:text-lg font-serif text-[#24221E] leading-[1.9] flex flex-wrap items-baseline gap-x-1.5 gap-y-1">
        {puzzle.tokens.map((tok, i) => {
          if (tok.blankIdx === null) {
            return <span key={i}>{tok.text}</span>;
          }
          const bIdx = tok.blankIdx;
          const val = normalizedFilled[bIdx];
          const punctuation = tok.text.match(/[^a-zA-Z0-9]+$/)?.[0] || '';
          const correct =
            checked && val?.toLowerCase() === puzzle.answers[bIdx].toLowerCase();

          return (
            <span key={i} className="inline-flex items-baseline">
              <button
                type="button"
                onClick={() => handleClearBlank(bIdx)}
                className={`px-2.5 py-0.5 rounded-lg border text-sm font-semibold min-w-[4.5rem] text-center cursor-pointer transition-colors ${
                  checked
                    ? correct
                      ? 'bg-[#EBF2ED] border-[#285842] text-[#285842]'
                      : 'bg-[#F9ECE5] border-[#B54A4A] text-[#8B3A2B]'
                    : val
                      ? 'bg-[#F3E9D2] border-[#8B3A2B] text-[#24221E]'
                      : bIdx === nextBlankIdx
                        ? 'bg-white border-[#8B3A2B] border-dashed text-[#8B3A2B]'
                        : 'bg-[#F3EFE6] border-[#D8CCB6] text-[#8C867B]'
                }`}
              >
                {val || '______'}
              </button>
              {punctuation}
            </span>
          );
        })}
      </p>

      <div className="text-[11px] text-[#6F6B64] flex items-center gap-1.5">
        <HelpCircle className="w-3.5 h-3.5 shrink-0 text-[#8B3A2B]" />
        <span>Hint: {currentVerse.hint}</span>
      </div>

      {/* Word Bank */}
      <div className="flex flex-wrap gap-2 pt-1">
        {puzzle.choices.map((word) => {
          const usedCount = normalizedFilled.filter(
            (v) => v?.toLowerCase() === word.toLowerCase()
          ).length;
          const totalInChoices = puzzle.choices.filter(
            (w) => w.toLowerCase() === word.toLowerCase()
          ).length;
          const exhausted = usedCount >= totalInChoices;
          return (
            <button
              key={word}
              type="button"
              disabled={exhausted || checked}
              onClick={() => handlePickWord(word)}
              className="px-3 py-1.5 rounded-full border border-[#D8CCB6] bg-white hover:border-[#8B3A2B] disabled:opacity-40 text-xs font-semibold text-[#24221E] cursor-pointer disabled:cursor-default"
            >
              {word}
            </button>
          );
        })}
      </div>

      {checked && (
        <div
          className={`p-3 rounded-xl text-xs leading-relaxed ${
            isAllCorrect
              ? 'bg-[#EBF2ED] border border-[#C3D6C8] text-[#285842]'
              : 'bg-[#F9ECE5] border border-[#E3B8AD] text-[#8B3A2B]'
          }`}
        >
          {isAllCorrect
            ? `Spot on! You recalled ${currentVerse.verseRef} cleanly.`
            : `Expected words in order: ${puzzle.answers.join(' · ')}`}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleAdvance(-1)}
            className="px-3 py-1.5 rounded-lg border border-[#D8CCB6] bg-white text-xs font-semibold text-[#484642] cursor-pointer"
          >
            ← Prev Verse
          </button>
          <button
            type="button"
            onClick={() => handleAdvance(1)}
            className="px-3 py-1.5 rounded-lg border border-[#D8CCB6] bg-white text-xs font-semibold text-[#484642] cursor-pointer"
          >
            Next Verse →
          </button>
        </div>

        <div className="flex items-center gap-2">
          {checked ? (
            <button
              type="button"
              onClick={() => {
                setFilled([]);
                setChecked(false);
              }}
              className="px-3.5 py-1.5 rounded-full bg-[#24221E] text-[#FBF8F1] text-xs font-semibold cursor-pointer"
            >
              Try Again
            </button>
          ) : (
            <button
              type="button"
              disabled={nextBlankIdx !== -1}
              onClick={handleCheck}
              className="px-4 py-1.5 rounded-full bg-[#285842] hover:bg-[#1F4533] disabled:opacity-45 text-white text-xs font-semibold cursor-pointer"
            >
              Check Verse
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
