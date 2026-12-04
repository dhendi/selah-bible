import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Church,
  Heart,
  Moon,
  Sparkles,
  Sun,
  Users,
} from 'lucide-react';
import { useStudyStore } from '../../store/useStudyStore';

type WelcomePathId = 'beginner' | 'peace' | 'mass' | 'study';

interface WelcomePathOption {
  id: WelcomePathId;
  title: string;
  subtitle: string;
  chapterId: string;
  icon: React.ReactNode;
}

const WELCOME_PATHS: WelcomePathOption[] = [
  {
    id: 'beginner',
    title: 'New to the Bible',
    subtitle: 'Start in John 1 with plain-English notes and zero jargon.',
    chapterId: 'JHN-1',
    icon: <BookOpen className="w-4 h-4 text-[#8B3A2B]" />,
  },
  {
    id: 'peace',
    title: 'Looking for peace',
    subtitle: 'Begin with Psalm 23 ("The Lord is my shepherd") for quiet rest.',
    chapterId: 'PSA-23',
    icon: <Heart className="w-4 h-4 text-[#285842]" />,
  },
  {
    id: 'mass',
    title: 'Preparing for church or Sabbath',
    subtitle: 'Open weekly worship readings for Saturday or Sunday services.',
    chapterId: 'PSA-23',
    icon: <Church className="w-4 h-4 text-[#8B3A2B]" />,
  },
  {
    id: 'study',
    title: 'Joining a Bible study',
    subtitle: 'Jump into Romans 8 with Study Mode and Group Follow-Along links.',
    chapterId: 'ROM-8',
    icon: <Users className="w-4 h-4 text-[#285842]" />,
  },
];

export const OnboardingFlow: React.FC = () => {
  const {
    progress,
    preferences,
    updatePreferences,
    setExperienceLevel,
    completeOnboarding,
    navigateToPassage,
    setActiveTab,
  } = useStudyStore();

  const [slide, setSlide] = useState<1 | 2>(1);
  const [selectedPath, setSelectedPath] = useState<WelcomePathId>('beginner');

  if (progress.hasCompletedOnboarding) return null;

  const chosenOption =
    WELCOME_PATHS.find((p) => p.id === selectedPath) ?? WELCOME_PATHS[0];

  const handleSelectPath = (id: WelcomePathId) => {
    setSelectedPath(id);
    if (id === 'mass') {
      updatePreferences({ sanctuaryMode: true, highContrast: false });
    }
    setSlide(2);
  };

  const handleFinish = () => {
    setExperienceLevel(selectedPath === 'study' ? 'moderate' : 'beginner');
    completeOnboarding();
    if (selectedPath === 'mass') {
      setActiveTab('today');
    } else {
      navigateToPassage(chosenOption.chapterId, 1);
    }
  };

  const handleSkip = () => {
    completeOnboarding();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#FBF8F1] text-[#24221E] overflow-y-auto flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md bg-[#FAF7F2] border border-[#D6CCBA] rounded-2xl shadow-xl p-5 sm:p-7 space-y-5 artisan-card">
        {/* Top bar */}
        <div className="flex items-center justify-between text-xs text-[#7A746A]">
          <span className="font-serif font-bold text-sm text-[#24221E] flex items-center gap-2">
            <span className="w-1.5 h-3.5 bg-[#8B3A2B] inline-block rounded-[1px]" />
            <span>Selah</span>
          </span>
          <span className="font-mono text-[0.6875rem] uppercase tracking-wider">
            {slide} of 2
          </span>
        </div>

        {/* 2-step thin bar */}
        <div className="w-full h-1 bg-[#E5DFD5] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#8B3A2B] transition-all duration-300"
            style={{ width: slide === 1 ? '50%' : '100%' }}
          />
        </div>

        {slide === 1 ? (
          <div className="space-y-4 animate-fade-in">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-[#8B3A2B]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Welcome</span>
              </div>
              <h1 className="text-2xl font-serif font-semibold text-[#24221E] leading-snug">
                What brings you here today?
              </h1>
              <p className="text-xs sm:text-sm text-[#5B564D] leading-relaxed">
                No pressure and no seminary jargon. Pick a starting point and we’ll open the right page.
              </p>
            </div>

            <div className="space-y-2.5">
              {WELCOME_PATHS.map((opt) => {
                const active = selectedPath === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => handleSelectPath(opt.id)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-start gap-3 cursor-pointer ${
                      active
                        ? 'bg-[#F3E9D2]/80 border-[#8B3A2B]'
                        : 'bg-[#F4EFE4] border-[#DDD3C1] hover:bg-[#EDE3CE]'
                    }`}
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#FBF8F1] border border-[#E2DACB] flex items-center justify-center shrink-0 mt-0.5">
                      {opt.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-serif font-semibold text-[#24221E]">
                        {opt.title}
                      </div>
                      <div className="text-xs text-[#5B564D] mt-0.5 leading-snug">
                        {opt.subtitle}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#8C867B] shrink-0 mt-1" />
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="space-y-5 animate-fade-in">
            <div className="space-y-1.5">
              <div className="text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-[#285842]">
                Almost Ready
              </div>
              <h1 className="text-2xl font-serif font-semibold text-[#24221E] leading-snug">
                Make it comfortable for your eyes
              </h1>
              <p className="text-xs sm:text-sm text-[#5B564D] leading-relaxed">
                You can change these anytime from the top bar.
              </p>
            </div>

            {/* Light vs Sanctuary */}
            <div className="space-y-2">
              <div className="text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-[#7A746A]">
                Page Brightness
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  onClick={() => updatePreferences({ sanctuaryMode: false })}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    !preferences.sanctuaryMode
                      ? 'bg-[#F3E9D2]/80 border-[#8B3A2B]'
                      : 'bg-[#F4EFE4] border-[#DDD3C1] hover:bg-[#EDE3CE]'
                  }`}
                >
                  <Sun className="w-4 h-4 text-[#8B3A2B] mb-1.5" />
                  <div className="text-xs font-semibold text-[#24221E]">Daylight Paper</div>
                  <div className="text-[0.6875rem] text-[#5B564D]">Warm cream page</div>
                </button>

                <button
                  onClick={() => updatePreferences({ sanctuaryMode: true, highContrast: false })}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    preferences.sanctuaryMode
                      ? 'bg-[#211D18] border-[#8B3A2B] text-[#EAE0CE]'
                      : 'bg-[#F4EFE4] border-[#DDD3C1] hover:bg-[#EDE3CE]'
                  }`}
                >
                  <Moon
                    className={`w-4 h-4 mb-1.5 ${
                      preferences.sanctuaryMode ? 'text-[#E0A86E]' : 'text-[#5B564D]'
                    }`}
                  />
                  <div
                    className={`text-xs font-semibold ${
                      preferences.sanctuaryMode ? 'text-[#EAE0CE]' : 'text-[#24221E]'
                    }`}
                  >
                    Sanctuary Dark
                  </div>
                  <div
                    className={`text-[0.6875rem] ${
                      preferences.sanctuaryMode ? 'text-[#C5B9A5]' : 'text-[#5B564D]'
                    }`}
                  >
                    Low-glare for church
                  </div>
                </button>
              </div>
            </div>

            {/* Study vs Clean */}
            <div className="space-y-2">
              <div className="text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-[#7A746A]">
                Reading Style
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  onClick={() => updatePreferences({ highlightConnections: true })}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    preferences.highlightConnections
                      ? 'bg-[#EBF2ED] border-[#285842]'
                      : 'bg-[#F4EFE4] border-[#DDD3C1] hover:bg-[#EDE3CE]'
                  }`}
                >
                  <div className="text-xs font-semibold text-[#24221E]">Guided Study</div>
                  <div className="text-[0.6875rem] text-[#5B564D] mt-0.5">
                    Includes chapter intros &amp; tap-to-explain words
                  </div>
                </button>

                <button
                  onClick={() => updatePreferences({ highlightConnections: false })}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    !preferences.highlightConnections
                      ? 'bg-[#EBF2ED] border-[#285842]'
                      : 'bg-[#F4EFE4] border-[#DDD3C1] hover:bg-[#EDE3CE]'
                  }`}
                >
                  <div className="text-xs font-semibold text-[#24221E]">Clean Text</div>
                  <div className="text-[0.6875rem] text-[#5B564D] mt-0.5">
                    Just Scripture, calm and distraction-free
                  </div>
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2.5 pt-1">
              <button
                onClick={() => setSlide(1)}
                className="px-3.5 py-2.5 rounded-lg border border-[#D6CCBA] bg-[#F4EFE4] hover:bg-[#EDE3CE] text-xs font-medium text-[#5B564D] cursor-pointer"
              >
                Back
              </button>
              <button
                onClick={handleFinish}
                className="flex-1 py-2.5 px-4 rounded-lg bg-[#8B3A2B] hover:bg-[#742E21] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>
                  {selectedPath === 'mass'
                    ? 'Open Weekly Worship Readings'
                    : `Open ${chosenOption.title}`}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        <div className="pt-1 text-center">
          <button
            onClick={handleSkip}
            className="text-xs text-[#7A746A] hover:text-[#24221E] underline underline-offset-2 cursor-pointer"
          >
            Skip to Home
          </button>
        </div>
      </div>
    </div>
  );
};
