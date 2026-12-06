import React, { useState } from 'react';
import {
  X,
  Sparkles,
  Check,
  BookOpen,
  Languages,
  Headphones,
  Layers,
  ShieldCheck,
  RefreshCw,
} from 'lucide-react';
import { useStudyStore } from '../../store/useStudyStore';
import {
  FREE_DAILY_QUOTAS,
  SELAH_PLUS_PLANS,
  getBillingProviderLabel,
  restoreSelahPlusPurchase,
  startSelahPlusCheckout,
} from '../../services/billingAdapter';
import type { SelahBillingCycle, SelahPlusFeature } from '../../types/bible';

const FEATURE_HEADLINES: Record<
  SelahPlusFeature,
  { title: string; subtitle: string }
> = {
  explain: {
    title: "You've used today's 3 free deep explanations",
    subtitle:
      'Your free quota resets every morning, or unlock unlimited Explain This, Historical Context, and Cross-References with Selah+.',
  },
  wordLens: {
    title: "You've explored today's 5 free root word notes",
    subtitle:
      'Your daily Word Lens allowance resets tomorrow, or unlock unlimited Hebrew & Greek word studies anytime with Selah+.',
  },
  audio: {
    title: "You've enjoyed today's free audio listen",
    subtitle:
      'Unlock unlimited chapter narration, Bedtime Audio, dramatized story listening, and offline downloads with Selah+.',
  },
  studyCards: {
    title: 'Your 5 free Study Cards are full',
    subtitle:
      'Keep reviewing your existing cards free forever, or unlock unlimited Study Cards and spaced-repetition decks with Selah+.',
  },
  offlineAudio: {
    title: 'Offline Audio & Bedtime Library',
    subtitle:
      'Download chapters and peaceful bedtime readings for planes, retreats, and quiet evenings without Wi-Fi.',
  },
  general: {
    title: 'Unlock the full Selah+ sanctuary',
    subtitle:
      'Personal AI Verse Q&A & Sermon Prep, Cloud Sync across Web/iOS/Android, Bedtime Audio Playlists + Ambient Calm, and Printable Family PDFs—while core Bible reading stays free.',
  },
};

export const SelahPlusModal: React.FC = () => {
  const {
    selahPlusPromptFeature,
    closeSelahPlusModal,
    isSelahPlus,
    subscription,
    usageMeter,
    flashcards,
    activateSelahPlus,
    deactivateSelahPlusPreview,
  } = useStudyStore();

  const [selectedCycle, setSelectedCycle] = useState<SelahBillingCycle>('annual');
  const [statusNote, setStatusNote] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  if (!selahPlusPromptFeature) return null;

  const copy = FEATURE_HEADLINES[selahPlusPromptFeature];
  const provider = getBillingProviderLabel();

  const handleSubscribe = async () => {
    setIsProcessing(true);
    setStatusNote(null);
    try {
      const result = await startSelahPlusCheckout(selectedCycle);
      if (result.status === 'activated_preview' && result.subscription) {
        activateSelahPlus(result.subscription);
      } else {
        setStatusNote(result.message);
      }
    } finally {
      setIsProcessing(false);
    }
  };

  const handleRestore = async () => {
    const res = await restoreSelahPlusPurchase(subscription);
    setStatusNote(res.message);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#24221E]/50 backdrop-blur-xs animate-fade-in">
      <div
        className="fixed inset-0"
        onClick={closeSelahPlusModal}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-lg max-h-[92vh] overflow-y-auto bg-[#FBF8F1] text-[#24221E] border border-[#D6CCBA] rounded-t-2xl sm:rounded-xl shadow-2xl p-5 sm:p-6 space-y-5 artisan-card">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F3E9D2] border border-[#D6CCBA] text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-[#8B3A2B]">
              <Sparkles className="w-3 h-3" />
              <span>Selah+</span>
            </span>
            <h2 className="text-xl sm:text-2xl font-serif font-semibold leading-snug text-[#24221E] pt-1">
              {isSelahPlus ? 'Your Selah+ Membership is Active' : copy.title}
            </h2>
            <p className="text-xs sm:text-sm text-[#5B564D] leading-relaxed">
              {isSelahPlus
                ? 'Thank you for supporting Selah. Unlimited explanations, root word studies, audio, and study decks are unlocked.'
                : copy.subtitle}
            </p>
          </div>
          <button
            onClick={closeSelahPlusModal}
            className="p-2 rounded-full border border-[#D6CCBA] bg-[#F4EFE4] hover:bg-[#ECE4D4] text-[#5B564D] transition-colors cursor-pointer shrink-0"
            aria-label="Close Selah+ modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Today's Free Usage Meter (shown when on Free tier) */}
        {!isSelahPlus && (
          <div className="rounded-lg border border-[#E2DACB] bg-[#F4EFE4] p-3.5 space-y-2.5">
            <div className="flex items-center justify-between text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-[#7A746A]">
              <span>Today&apos;s Free Allowance</span>
              <span>Resets Daily</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="flex items-center justify-between px-2.5 py-1.5 rounded bg-[#FBF8F1] border border-[#E2DACB]">
                <span className="flex items-center gap-1.5 text-[#5B564D]">
                  <BookOpen className="w-3.5 h-3.5 text-[#8B3A2B]" />
                  Explain This
                </span>
                <span className="font-semibold text-[#24221E]">
                  {usageMeter.explainIds.length}/{FREE_DAILY_QUOTAS.explain}
                </span>
              </div>
              <div className="flex items-center justify-between px-2.5 py-1.5 rounded bg-[#FBF8F1] border border-[#E2DACB]">
                <span className="flex items-center gap-1.5 text-[#5B564D]">
                  <Languages className="w-3.5 h-3.5 text-[#8B3A2B]" />
                  Word Lens
                </span>
                <span className="font-semibold text-[#24221E]">
                  {usageMeter.wordLensIds.length}/{FREE_DAILY_QUOTAS.wordLens}
                </span>
              </div>
              <div className="flex items-center justify-between px-2.5 py-1.5 rounded bg-[#FBF8F1] border border-[#E2DACB]">
                <span className="flex items-center gap-1.5 text-[#5B564D]">
                  <Headphones className="w-3.5 h-3.5 text-[#8B3A2B]" />
                  Audio Listen
                </span>
                <span className="font-semibold text-[#24221E]">
                  {usageMeter.audioSessions}/{FREE_DAILY_QUOTAS.audio}
                </span>
              </div>
              <div className="flex items-center justify-between px-2.5 py-1.5 rounded bg-[#FBF8F1] border border-[#E2DACB]">
                <span className="flex items-center gap-1.5 text-[#5B564D]">
                  <Layers className="w-3.5 h-3.5 text-[#8B3A2B]" />
                  Study Cards
                </span>
                <span className="font-semibold text-[#24221E]">
                  {flashcards.length}/{FREE_DAILY_QUOTAS.studyCardsTotal}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Free Forever Promise */}
        <div className="rounded-lg border border-[#7A9A82]/45 bg-[#EBF2ED] px-3.5 py-3 flex items-start gap-2.5">
          <ShieldCheck className="w-4 h-4 text-[#285842] shrink-0 mt-0.5" />
          <div className="text-xs text-[#285842] leading-relaxed">
            <span className="font-semibold">Free Forever in Selah:</span> All Bible
            translations, Clean &amp; Study Mode, Sanctuary Mode, Sunday &amp; Mass
            Readings, and Group Follow-Along links stay 100% free.
          </div>
        </div>

        {/* Selah+ Benefits */}
        <div className="space-y-2">
          <div className="text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-[#7A746A]">
            What Selah+ Unlocks
          </div>
          <ul className="space-y-1.5 text-xs sm:text-sm text-[#3F3B34]">
            {[
              'Personal AI Verse Q&A & Sermon Prep (unlimited follow-up questions)',
              'Cloud Sync across Web, iOS & Android (highlights, notes, journals & quizzes)',
              'Bedtime Story Playlists, Sleep Timer (15–45m) & Ambient Soundscapes',
              'Printable Family & Sunday School Story PDFs with quizzes & answer keys',
              'Unlimited Explain This, Word Lens Hebrew/Greek roots, Study Cards & Offline Audio',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#285842] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {!isSelahPlus ? (
          <>
            {/* Plan Selector */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {(['annual', 'monthly'] as SelahBillingCycle[]).map((cycle) => {
                const plan = SELAH_PLUS_PLANS[cycle];
                const active = selectedCycle === cycle;
                return (
                  <button
                    key={cycle}
                    onClick={() => setSelectedCycle(cycle)}
                    className={`text-left p-3.5 rounded-lg border transition-all cursor-pointer ${
                      active
                        ? 'border-[#8B3A2B] bg-[#F3E9D2]/70 ring-1 ring-[#8B3A2B]'
                        : 'border-[#D6CCBA] bg-[#F4EFE4] hover:bg-[#ECE4D4]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#5B564D]">
                        {plan.label}
                      </span>
                      {plan.badge && (
                        <span className="px-2 py-0.5 rounded-full bg-[#285842] text-white text-[0.625rem] font-semibold">
                          {plan.badge}
                        </span>
                      )}
                    </div>
                    <div className="text-base font-serif font-semibold text-[#24221E] mt-1">
                      {plan.price}
                    </div>
                    <div className="text-[0.6875rem] text-[#5B564D] mt-0.5">
                      {plan.sublabel}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* CTA */}
            <div className="space-y-2.5">
              <button
                onClick={handleSubscribe}
                disabled={isProcessing}
                className="w-full py-3 px-4 rounded-lg bg-[#8B3A2B] hover:bg-[#742E21] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
              >
                <Sparkles className="w-4 h-4" />
                <span>
                  {isProcessing
                    ? 'Connecting…'
                    : provider === 'preview'
                      ? `Start 7-Day Free Trial (Preview ${SELAH_PLUS_PLANS[selectedCycle].label})`
                      : `Start 7-Day Free Trial · ${SELAH_PLUS_PLANS[selectedCycle].price}`}
                </span>
              </button>

              <div className="flex items-center justify-between text-[0.6875rem] text-[#7A746A]">
                <button
                  onClick={handleRestore}
                  className="inline-flex items-center gap-1 hover:text-[#24221E] underline underline-offset-2 cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Restore Purchase</span>
                </button>
                <span>
                  {provider === 'stripe'
                    ? 'Secured by Stripe'
                    : provider === 'revenuecat'
                      ? 'App Store / Google Play'
                      : 'Stripe & RevenueCat ready'}
                </span>
              </div>
            </div>
          </>
        ) : (
          <div className="rounded-lg border border-[#D6CCBA] bg-[#F4EFE4] p-4 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#5B564D]">Plan</span>
              <span className="font-semibold text-[#24221E] capitalize">
                Selah+ ({subscription.billingCycle || 'annual'}) · {subscription.provider}
              </span>
            </div>
            <button
              onClick={deactivateSelahPlusPreview}
              className="w-full py-2 px-3 rounded-lg border border-[#D6CCBA] bg-[#FBF8F1] hover:bg-[#EDE3CE] text-xs font-medium text-[#5B564D] transition-colors cursor-pointer"
            >
              Switch Back to Free Tier (Test Quota Mode)
            </button>
          </div>
        )}

        {statusNote && (
          <p className="text-xs text-[#285842] bg-[#EBF2ED] border border-[#7A9A82]/40 rounded-md px-3 py-2">
            {statusNote}
          </p>
        )}
      </div>
    </div>
  );
};
