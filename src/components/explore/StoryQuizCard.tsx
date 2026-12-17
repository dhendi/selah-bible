import React, { useMemo, useState } from 'react';
import { CheckCircle2, HelpCircle, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import type { BibleStory } from '../../types/bible';
import { getStoryQuiz } from '../../data/storyQuizzes';
import { useT } from '../../i18n/uiStrings';
import { useStudyStore } from '../../store/useStudyStore';

interface StoryQuizCardProps {
  story: BibleStory;
}

export const StoryQuizCard: React.FC<StoryQuizCardProps> = ({ story }) => {
  const { t } = useT();
  const { recordQuizCompletion } = useStudyStore();
  const questions = useMemo(() => getStoryQuiz(story), [story]);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.reduce(
    (sum, q) => (answers[q.id] === q.correctIndex ? sum + 1 : sum),
    0,
  );
  const allDone = answeredCount === questions.length;

  const handleSelect = (questionId: string, optionIdx: number) => {
    if (answers[questionId] !== undefined) return;
    const nextAnswers = { ...answers, [questionId]: optionIdx };
    setAnswers(nextAnswers);
    if (Object.keys(nextAnswers).length === questions.length) {
      const finalScore = questions.reduce(
        (sum, q) => (nextAnswers[q.id] === q.correctIndex ? sum + 1 : sum),
        0,
      );
      recordQuizCompletion(
        story.id,
        questions.map((q) => q.id),
        finalScore,
        questions.length,
      );
    }
  };

  return (
    <section
      aria-label="Family Trivia & Quick Check"
      className="bg-[#FAF7F2] rounded-2xl border border-[#DED7CB] p-5 space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[#F5ECE8] text-[#8B3A2B] flex items-center justify-center">
            <HelpCircle className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[0.6875rem] font-bold uppercase tracking-wider text-[#8B3A2B]">
              {t('stories.quiz')}
            </div>
            <h3 className="text-lg font-serif font-bold text-[#2C2C2A]">
              Test Your Memory ({questions.length} Questions)
            </h3>
          </div>
        </div>

        {answeredCount > 0 && (
          <button
            onClick={() => setAnswers({})}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F3EFE6] hover:bg-[#EAE3D5] text-xs font-semibold text-[#5C5852] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        )}
      </div>

      <div className="space-y-4">
        {questions.map((q, qIdx) => {
          const picked = answers[q.id];
          const hasPicked = picked !== undefined;
          const isCorrect = picked === q.correctIndex;

          return (
            <div
              key={q.id}
              className="bg-white rounded-xl border border-[#E5DFD5] p-4 space-y-2.5"
            >
              <p className="font-serif font-bold text-sm sm:text-base text-[#2C2C2A]">
                {qIdx + 1}. {q.question}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {q.options.map((opt, oIdx) => {
                  const isThisPicked = picked === oIdx;
                  const isThisCorrect = oIdx === q.correctIndex;

                  let btnClass =
                    'bg-[#FAF7F2] border-[#E5DFD5] text-[#2C2C2A] hover:border-[#8B3A2B]';
                  if (hasPicked) {
                    if (isThisCorrect) {
                      btnClass = 'bg-[#EBF2ED] border-[#7A9A82] text-[#1F4A34] font-semibold';
                    } else if (isThisPicked) {
                      btnClass = 'bg-[#FBEAE8] border-[#C97B70] text-[#7D2920]';
                    } else {
                      btnClass = 'bg-[#FAF7F2] border-[#E5DFD5] text-[#8C867B] opacity-75';
                    }
                  }

                  return (
                    <button
                      key={opt}
                      onClick={() => handleSelect(q.id, oIdx)}
                      disabled={hasPicked}
                      className={`text-left px-3 py-2 rounded-lg border text-xs sm:text-sm transition-colors flex items-center justify-between gap-2 ${btnClass} ${
                        hasPicked ? 'cursor-default' : 'cursor-pointer'
                      }`}
                    >
                      <span>{opt}</span>
                      {hasPicked && isThisCorrect && (
                        <CheckCircle2 className="w-4 h-4 text-[#285842] flex-shrink-0" />
                      )}
                      {hasPicked && isThisPicked && !isThisCorrect && (
                        <XCircle className="w-4 h-4 text-[#A93D30] flex-shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {hasPicked && (
                <p
                  className={`text-xs leading-relaxed pt-1 ${
                    isCorrect ? 'text-[#285842]' : 'text-[#76746E]'
                  }`}
                >
                  {q.explanation}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {allDone && (
        <div className="rounded-xl bg-[#EBF2ED] border border-[#C3D6C8] px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#1F4A34]">
            <Sparkles className="w-4 h-4 text-[#285842]" />
            <span>
              You scored {correctCount} out of {questions.length}!
            </span>
          </div>
          <span className="text-xs text-[#285842] font-medium">
            {correctCount === questions.length ? 'Story Mastered' : 'Great Effort'}
          </span>
        </div>
      )}
    </section>
  );
};
