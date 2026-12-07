import React, { useEffect, useState } from 'react';
import { BookplateCorners, OliveSprigDivider } from '../ui/HandcraftedOrnaments';

export const BibleCoverLaunch: React.FC = () => {
  const [phase, setPhase] = useState<'closed' | 'opening' | 'fading' | 'done'>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'fading';
    }
    return 'closed';
  });

  useEffect(() => {
    if (phase === 'done') return;

    if (phase === 'closed') {
      const t = window.setTimeout(() => setPhase('opening'), 750);
      return () => window.clearTimeout(t);
    }
    if (phase === 'opening') {
      const t = window.setTimeout(() => setPhase('fading'), 900);
      return () => window.clearTimeout(t);
    }
    if (phase === 'fading') {
      const t = window.setTimeout(() => setPhase('done'), 340);
      return () => window.clearTimeout(t);
    }
  }, [phase]);

  const handleTriggerOpen = () => {
    if (phase === 'closed') {
      setPhase('opening');
    } else if (phase === 'opening') {
      setPhase('fading');
    }
  };

  if (phase === 'done') return null;

  const isOpeningOrFading = phase === 'opening' || phase === 'fading';
  const isFading = phase === 'fading';

  return (
    <div
      onClick={handleTriggerOpen}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') {
          handleTriggerOpen();
        }
      }}
      aria-label="Opening Selah Bible"
      className={`fixed inset-0 z-[100] overflow-hidden flex items-center justify-center p-0 sm:py-6 sm:px-4 select-none cursor-pointer transition-opacity duration-300 ease-out ${
        isFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{
        background: 'radial-gradient(circle at 50% 42%, #F1EBDD 0%, #DCD0BA 100%)',
      }}
    >
      {/* Full App-Sized 3D Book Stage */}
      <div
        className={`relative w-full h-[100dvh] sm:max-w-3xl sm:h-[88dvh] transition-transform duration-700 ease-out ${
          isFading ? 'scale-[1.02]' : 'scale-100'
        }`}
        style={{ perspective: '2400px' }}
      >
        {/* Ambient Ground Shadow Under Book (Desktop Sheet Frame) */}
        <div
          className={`hidden sm:block absolute -inset-x-4 -bottom-5 top-4 rounded-2xl transition-opacity duration-700 pointer-events-none ${
            isFading ? 'opacity-0' : 'opacity-100'
          }`}
          style={{
            background:
              'radial-gradient(ellipse at 50% 60%, rgba(28,36,30,0.38) 0%, rgba(28,36,30,0) 74%)',
            filter: 'blur(16px)',
          }}
        />

        {/* Silk Crimson Bookmark Ribbon Peeking Bottom */}
        <div
          className="hidden sm:block absolute left-[48%] -bottom-6 w-4 h-12 bg-[#8B3A2B] shadow-md transition-transform duration-700"
          style={{
            clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 78%, 0 100%)',
            transform: isOpeningOrFading ? 'translateY(4px)' : 'translateY(0)',
          }}
        />

        {/* Back Board + Illuminated Cream Flyleaf Bookplate */}
        <div
          className="absolute inset-0 sm:rounded-r-xl sm:rounded-l-[6px] bg-[#14231B] shadow-2xl overflow-hidden"
          style={{ transform: 'translateZ(0)' }}
        >
          {/* Inner Cream Parchment Sheet */}
          <div className="absolute inset-y-0 sm:inset-y-[6px] left-0 sm:left-[12px] right-[6px] sm:right-[8px] sm:rounded-r-lg bg-[#FBF8F1] border border-[#DDD3C1] flex flex-col items-center justify-center px-6 sm:px-10 text-center shadow-inner">
            {/* Subtle Inner Gutter Shadow */}
            <div
              className="absolute inset-y-0 left-0 w-10 pointer-events-none"
              style={{
                background:
                  'linear-gradient(90deg, rgba(40,44,36,0.16) 0%, rgba(40,44,36,0) 100%)',
              }}
            />
            {/* Inner Crimson Bookmark Ribbon Line */}
            <div className="absolute top-0 bottom-0 left-6 sm:left-9 w-[3px] bg-[#8B3A2B]/85 shadow-xs" />

            {/* Ex Libris Sanctuary Bookplate */}
            <div className="relative max-w-sm w-full px-6 py-8 sm:px-8 sm:py-10 border border-[#D8CCB6] rounded-md bg-[#FAF5EA]/75 shadow-xs">
              <BookplateCorners />
              <div className="text-[0.625rem] font-bold uppercase tracking-[0.26em] text-[#8B3A2B]">
                Sanctuary Edition
              </div>
              <div className="mt-2 font-serif text-4xl sm:text-5xl font-semibold text-[#24221E] tracking-[0.06em]">
                Selah
              </div>
              <OliveSprigDivider className="my-3.5" />
              <p className="font-serif italic text-sm sm:text-base text-[#4A463F] leading-relaxed">
                &ldquo;Be still, and know that I am God.&rdquo;
              </p>
              <div className="mt-1.5 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-[#7A746A]">
                Psalm 46:10
              </div>
            </div>
          </div>

          {/* Gilded Gold Page-Block Fore-Edge */}
          <div
            className="absolute top-0 bottom-0 sm:top-[6px] sm:bottom-[6px] right-0 w-[6px] sm:w-[8px] pointer-events-none"
            style={{
              background:
                'repeating-linear-gradient(90deg, #E8CE8E 0px, #E8CE8E 1px, #C7A459 1px, #C7A459 2px)',
            }}
          />
        </div>

        {/* Hinged Front Sanctuary Olive Cover */}
        <div
          className="absolute inset-0 sm:rounded-r-xl sm:rounded-l-[6px] shadow-[8px_14px_36px_rgba(18,28,22,0.45)]"
          style={{
            transformOrigin: 'left center',
            transformStyle: 'preserve-3d',
            transition: 'transform 900ms cubic-bezier(0.22, 1, 0.36, 1)',
            transform: isOpeningOrFading ? 'rotateY(-126deg)' : 'rotateY(0deg)',
          }}
        >
          {/* Front Face of Sanctuary Olive Cloth/Leather Binding */}
          <div
            className="absolute inset-0 sm:rounded-r-xl sm:rounded-l-[6px] overflow-hidden flex flex-col justify-between p-4 sm:p-8"
            style={{
              backfaceVisibility: 'hidden',
              background:
                'linear-gradient(142deg, #274436 0%, #1C3327 52%, #13231B 100%)',
              boxShadow:
                'inset 0 1px 1px rgba(235,214,162,0.22), inset 0 -3px 10px rgba(0,0,0,0.5)',
            }}
          >
            {/* Subtle Tactile Pebbled Linen/Leather Grain */}
            <svg
              className="absolute inset-0 w-full h-full opacity-[0.07] pointer-events-none mix-blend-overlay"
              aria-hidden="true"
            >
              <filter id="selah-binding-grain">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.85"
                  numOctaves="3"
                  stitchTiles="stitch"
                />
                <feColorMatrix type="saturate" values="0" />
              </filter>
              <rect width="100%" height="100%" filter="url(#selah-binding-grain)" />
            </svg>

            {/* Subtle Metallic Gold Foil Light Sweep */}
            <div
              className="pointer-events-none absolute inset-y-0 left-0 w-1/2 animate-foil-sweep"
              style={{
                background:
                  'linear-gradient(105deg, transparent 20%, rgba(246,225,168,0.16) 50%, transparent 80%)',
              }}
              aria-hidden="true"
            />

            {/* Tactile Spine Ridges on Left Edge */}
            <div
              className="absolute inset-y-0 left-0 w-6 sm:w-8 pointer-events-none border-r border-black/35"
              style={{
                background:
                  'linear-gradient(90deg, #0E1B14 0%, #2A493A 46%, #14261D 100%)',
              }}
            >
              {[12, 29, 71, 88].map((pct) => (
                <div
                  key={pct}
                  className="absolute inset-x-0 h-[3px]"
                  style={{
                    top: `${pct}%`,
                    background:
                      'linear-gradient(180deg, rgba(226,192,118,0.34) 0%, rgba(0,0,0,0.55) 100%)',
                  }}
                />
              ))}
            </div>

            {/* Double Gold-Foil Debossed Cover Frame with Filigree Corners */}
            <div className="relative z-10 ml-5 sm:ml-7 h-full rounded-r-lg border border-[#D8B66E]/55 p-2 sm:p-2.5 flex flex-col">
              {/* Ornate Brass Corner Filigree Brackets */}
              <svg
                width="28"
                height="28"
                viewBox="0 0 28 28"
                fill="none"
                className="pointer-events-none absolute top-1 right-1 text-[#DFC17E]/80"
                aria-hidden="true"
              >
                <path
                  d="M4 2H24C25.1 2 26 2.9 26 4V24"
                  stroke="currentColor"
                  strokeWidth="1.3"
                />
                <path d="M12 6H22V16" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.6" />
                <circle cx="22" cy="6" r="1.5" fill="currentColor" />
              </svg>
              <svg
                width="28"
                height="28"
                viewBox="0 0 28 28"
                fill="none"
                className="pointer-events-none absolute bottom-1 right-1 text-[#DFC17E]/80"
                aria-hidden="true"
              >
                <path
                  d="M26 4V24C26 25.1 25.1 26 24 26H4"
                  stroke="currentColor"
                  strokeWidth="1.3"
                />
                <path d="M22 12V22H12" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.6" />
                <circle cx="22" cy="22" r="1.5" fill="currentColor" />
              </svg>

              <div className="flex-1 border border-[#D8B66E]/30 rounded-r-md px-5 py-8 sm:py-12 flex flex-col items-center justify-between text-center">
                {/* Top Engraved Header */}
                <div className="text-[0.625rem] sm:text-[0.6875rem] font-semibold uppercase tracking-[0.32em] text-[#DFC17E]/75">
                  Holy Bible
                </div>

                {/* Centered Custom Selah Olive-Wreath & Harp-Ray Seal + Wordmark */}
                <div className="flex flex-col items-center gap-4 my-auto">
                  <svg
                    width="96"
                    height="96"
                    viewBox="0 0 96 96"
                    fill="none"
                    aria-hidden="true"
                    className="drop-shadow-[0_2px_4px_rgba(0,0,0,0.45)]"
                  >
                    {/* Outer Medallion Rings */}
                    <circle
                      cx="48"
                      cy="48"
                      r="42"
                      stroke="#DFC17E"
                      strokeWidth="1.1"
                      strokeOpacity="0.65"
                    />
                    <circle
                      cx="48"
                      cy="48"
                      r="37"
                      stroke="#DFC17E"
                      strokeWidth="0.7"
                      strokeDasharray="2 2.5"
                      strokeOpacity="0.5"
                    />

                    {/* Subtle Dawn & Lyre Strings Above */}
                    <path
                      d="M48 16V23M36 20L39.5 25.5M60 20L56.5 25.5"
                      stroke="#EAD092"
                      strokeWidth="1"
                      strokeLinecap="round"
                      strokeOpacity="0.55"
                    />

                    {/* Graceful Center Cross */}
                    <path
                      d="M48 26V65M37 39H59"
                      stroke="#F1DA9B"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                    <circle cx="48" cy="39" r="2.2" fill="#274436" stroke="#F1DA9B" strokeWidth="1.1" />

                    {/* Symmetrical Olive Wreath Framing the Crest */}
                    <path
                      d="M48 73C35 71 25 60 25 46C25 40 27 34 31 29"
                      stroke="#DFC17E"
                      strokeWidth="1.15"
                      strokeLinecap="round"
                    />
                    <path
                      d="M48 73C61 71 71 60 71 46C71 40 69 34 65 29"
                      stroke="#DFC17E"
                      strokeWidth="1.15"
                      strokeLinecap="round"
                    />

                    {/* Left Olive Leaves */}
                    <path
                      d="M27 56C22 54 20 49 24 47C26 50 27 53 27 56Z"
                      fill="#DFC17E"
                      fillOpacity="0.28"
                      stroke="#DFC17E"
                      strokeWidth="0.95"
                    />
                    <path
                      d="M25 46C20 43 20 38 24 37C26 40 26 43 25 46Z"
                      fill="#DFC17E"
                      fillOpacity="0.28"
                      stroke="#DFC17E"
                      strokeWidth="0.95"
                    />
                    <path
                      d="M34 66C30 67 27 64 29 61C31 62 33 64 34 66Z"
                      fill="#DFC17E"
                      fillOpacity="0.28"
                      stroke="#DFC17E"
                      strokeWidth="0.95"
                    />

                    {/* Right Olive Leaves */}
                    <path
                      d="M69 56C74 54 76 49 72 47C70 50 69 53 69 56Z"
                      fill="#DFC17E"
                      fillOpacity="0.28"
                      stroke="#DFC17E"
                      strokeWidth="0.95"
                    />
                    <path
                      d="M71 46C76 43 76 38 72 37C70 40 70 43 71 46Z"
                      fill="#DFC17E"
                      fillOpacity="0.28"
                      stroke="#DFC17E"
                      strokeWidth="0.95"
                    />
                    <path
                      d="M62 66C66 67 69 64 67 61C65 62 63 64 62 66Z"
                      fill="#DFC17E"
                      fillOpacity="0.28"
                      stroke="#DFC17E"
                      strokeWidth="0.95"
                    />
                  </svg>

                  <h1
                    className="font-serif font-bold text-5xl sm:text-6xl tracking-[0.16em]"
                    style={{
                      color: '#F2DBA0',
                      textShadow: '0 2px 4px rgba(0,0,0,0.6), 0 -1px 0 rgba(255,244,210,0.2)',
                    }}
                  >
                    Selah
                  </h1>

                  <div className="flex items-center gap-2.5 text-[#DFC17E]/75">
                    <span className="w-8 h-px bg-[#DFC17E]/45" />
                    <span className="text-[0.625rem] sm:text-[0.6875rem] font-semibold uppercase tracking-[0.26em]">
                      Pause · Read · Listen
                    </span>
                    <span className="w-8 h-px bg-[#DFC17E]/45" />
                  </div>
                </div>

                {/* Bottom Colophon */}
                <div className="text-[0.6rem] uppercase tracking-[0.26em] text-[#DFC17E]/55">
                  Scripture Sanctuary
                </div>
              </div>
            </div>
          </div>

          {/* Inside Back Surface of Swinging Cover (Deep Sage Endpaper) */}
          <div
            className="absolute inset-0 sm:rounded-l-xl bg-[#EAE1CF] border border-[#D4C7AF]"
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
              boxShadow: 'inset -12px 0 26px rgba(24,30,24,0.2)',
            }}
          />
        </div>
      </div>
    </div>
  );
};
