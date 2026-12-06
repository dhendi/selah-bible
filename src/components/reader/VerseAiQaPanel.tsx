import React, { useState } from 'react';
import { BookOpen, Check, Copy, PenLine, Send, Sparkles, Users } from 'lucide-react';
import { useStudyStore } from '../../store/useStudyStore';
import { askVerseAi, type VerseQaMode, type VerseQaTurn } from '../../services/aiVerseQaApi';

interface VerseAiQaPanelProps {
  verseRef: string;
  verseText: string;
  surroundingContext: string;
  bookId: string;
  illustrationId: string;
}

const MODE_LABELS: Array<{ id: VerseQaMode; label: string; prompts: string[] }> = [
  {
    id: 'study',
    label: 'Deep Study',
    prompts: [
      'What did this mean to the first listeners?',
      'Key original Hebrew/Greek nuance & cross-references',
    ],
  },
  {
    id: 'sermon',
    label: 'Sermon Prep',
    prompts: [
      'Create a 3-point sermon outline & illustration',
      'What is the main application for today’s church?',
    ],
  },
  {
    id: 'family',
    label: 'Family / Class',
    prompts: [
      'Explain this simply for an 8-year-old',
      'Give 2 table questions & a short family prayer',
    ],
  },
];

export const VerseAiQaPanel: React.FC<VerseAiQaPanelProps> = ({
  verseRef,
  verseText,
  surroundingContext,
  bookId,
  illustrationId,
}) => {
  const { isSelahPlus, openSelahPlusModal, openJournalSheet } = useStudyStore();
  const [mode, setMode] = useState<VerseQaMode>('study');
  const [question, setQuestion] = useState('');
  const [turns, setTurns] = useState<VerseQaTurn[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const activeConfig = MODE_LABELS.find((m) => m.id === mode) || MODE_LABELS[0];

  const submitQuestion = async (rawQ: string) => {
    const cleanQ = rawQ.trim();
    if (!cleanQ || loading) return;

    // Free users get 1 trial AI question per open verse; unlimited follow-ups with Selah+
    const assistantCount = turns.filter((t) => t.role === 'assistant').length;
    if (!isSelahPlus && assistantCount >= 1) {
      openSelahPlusModal('explain');
      return;
    }

    const nextHistory = [...turns, { role: 'user' as const, content: cleanQ }];
    setTurns(nextHistory);
    setQuestion('');
    setError(null);
    setLoading(true);

    try {
      const answer = await askVerseAi({
        verseRef,
        verseText,
        surroundingContext,
        question: cleanQ,
        mode,
        history: turns,
      });
      setTurns([...nextHistory, { role: 'assistant', content: answer }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to get an answer right now.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async (text: string, idx: number) => {
    if (typeof navigator === 'undefined' || !navigator.clipboard) return;
    await navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1600);
  };

  return (
    <section className="mb-4 rounded-2xl border border-[#D8CCB6] bg-[#F5EFE4]/85 p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[0.6875rem] font-bold uppercase tracking-wider text-[#8B3A2B]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Personal AI Verse Q&amp;A &amp; Sermon Prep</span>
          </div>
          <p className="text-[0.6875rem] text-[#5B564D] mt-0.5">
            Ask follow-up questions or generate a structured teaching outline on {verseRef}.
          </p>
        </div>
        {!isSelahPlus && (
          <button
            type="button"
            onClick={() => openSelahPlusModal('explain')}
            className="px-2 py-0.5 rounded-full bg-[#F3E9D2] border border-[#D6CCBA] text-[0.625rem] font-bold text-[#8B3A2B] cursor-pointer"
          >
            1 free trial · Unlimited Selah+
          </button>
        )}
      </div>

      {/* Mode Switcher */}
      <div className="flex flex-wrap gap-1.5">
        {MODE_LABELS.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id)}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-[0.6875rem] font-semibold cursor-pointer transition-colors ${
              mode === m.id
                ? 'bg-[#24221E] border-[#24221E] text-[#FAF7F2]'
                : 'bg-white border-[#DED7CB] text-[#484642] hover:border-[#8B3A2B]'
            }`}
          >
            {m.id === 'study' && <BookOpen className="w-3 h-3" />}
            {m.id === 'sermon' && <Sparkles className="w-3 h-3" />}
            {m.id === 'family' && <Users className="w-3 h-3" />}
            <span>{m.label}</span>
          </button>
        ))}
      </div>

      {/* Quick Starter Chips */}
      <div className="flex flex-wrap gap-1.5">
        {activeConfig.prompts.map((promptText) => (
          <button
            key={promptText}
            type="button"
            disabled={loading}
            onClick={() => void submitQuestion(promptText)}
            className="text-left px-2.5 py-1 rounded-xl bg-white hover:bg-[#F3E9D2]/60 border border-[#DED7CB] text-[0.6875rem] text-[#2C2C2A] font-medium transition-colors cursor-pointer disabled:opacity-50"
          >
            {promptText}
          </button>
        ))}
      </div>

      {/* Conversation Thread */}
      {turns.length > 0 && (
        <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
          {turns.map((turn, idx) =>
            turn.role === 'user' ? (
              <div key={idx} className="flex justify-end">
                <div className="max-w-[88%] rounded-2xl rounded-br-sm bg-[#24221E] text-[#FAF7F2] px-3 py-2 text-xs leading-relaxed">
                  {turn.content}
                </div>
              </div>
            ) : (
              <div
                key={idx}
                className="rounded-2xl rounded-bl-sm bg-white border border-[#DED7CB] p-3 text-xs text-[#24221E] leading-relaxed space-y-2"
              >
                <div className="whitespace-pre-wrap">{turn.content}</div>
                <div className="pt-1.5 border-t border-[#EFE9DC] flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void handleCopy(turn.content, idx)}
                    className="inline-flex items-center gap-1 text-[0.65rem] font-semibold text-[#5B564D] hover:text-[#24221E] cursor-pointer"
                  >
                    {copiedIdx === idx ? (
                      <Check className="w-3 h-3 text-[#285842]" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                    <span>{copiedIdx === idx ? 'Copied' : 'Copy'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      openJournalSheet({
                        verseRef,
                        bookId,
                        snapshotText: turn.content,
                        illustrationId,
                      })
                    }
                    className="inline-flex items-center gap-1 text-[0.65rem] font-semibold text-[#285842] hover:underline cursor-pointer"
                  >
                    <PenLine className="w-3 h-3" />
                    <span>Save to Journal</span>
                  </button>
                </div>
              </div>
            )
          )}
          {loading && (
            <div className="rounded-2xl bg-white border border-[#DED7CB] px-3 py-2 text-xs italic text-[#6F6B64]">
              Studying Scripture &amp; preparing response…
            </div>
          )}
        </div>
      )}

      {error && (
        <div className="text-xs px-3 py-2 rounded-xl bg-[#FAECE5] border border-[#ECCDC0] text-[#8B3A2B]">
          {error}
        </div>
      )}

      {/* Ask Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void submitQuestion(question);
        }}
        className="flex items-center gap-2"
      >
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder={`Ask a question or prep a sermon on ${verseRef}…`}
          className="flex-1 px-3 py-2 rounded-xl bg-white border border-[#DED7CB] text-xs text-[#24221E] focus:outline-none focus:border-[#8B3A2B]"
        />
        <button
          type="submit"
          disabled={loading || !question.trim()}
          aria-label="Ask AI Verse Assistant"
          className="inline-flex items-center justify-center p-2 rounded-xl bg-[#8B3A2B] hover:bg-[#722E21] disabled:opacity-50 text-white cursor-pointer shrink-0"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </section>
  );
};
