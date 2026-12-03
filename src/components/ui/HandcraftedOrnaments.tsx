import React from 'react';

/**
 * Hand-drawn botanical olive sprig & diamond fleuron divider.
 */
export const OliveSprigDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-3 my-5 text-[#8B3A2B]/60 ${className}`} aria-hidden="true">
    <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#D6CBB8] to-[#C8B99F]" />
    <svg
      width="44"
      height="16"
      viewBox="0 0 44 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
    >
      <path
        d="M4 8.5C10 8.5 14 7.5 18 8M40 8.5C34 8.5 30 7.5 26 8"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M11 8C9.5 5 11.5 3 14.5 4.5C13 6.5 12 7.5 11 8Z"
        stroke="#5A7D63"
        strokeWidth="1.1"
        fill="#7A9A82"
        fillOpacity="0.22"
      />
      <path
        d="M33 8C34.5 5 32.5 3 29.5 4.5C31 6.5 32 7.5 33 8Z"
        stroke="#5A7D63"
        strokeWidth="1.1"
        fill="#7A9A82"
        fillOpacity="0.22"
      />
      <path
        d="M22 3.5L25 8L22 12.5L19 8L22 3.5Z"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="#B8863B"
        fillOpacity="0.25"
      />
    </svg>
    <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#D6CBB8] to-[#C8B99F]" />
  </div>
);

/**
 * Hand-inked organic underline swoosh for key titles.
 */
export const HandUnderline: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 180 10"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`w-32 h-2.5 text-[#8B3A2B]/65 ${className}`}
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path
      d="M2 6.5C38 2.5 82 2.2 122 5.2C146 7 166 5.8 178 3.5"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * Subtle engraved corner flourishes for bookplate cards.
 */
export const BookplateCorners: React.FC = () => (
  <>
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      className="pointer-events-none absolute top-2 left-2 text-[#B8863B]/55"
      aria-hidden="true"
    >
      <path d="M1 12V2C1 1.45 1.45 1 2 1H12" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="4.5" cy="4.5" r="1.2" fill="currentColor" />
    </svg>
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      className="pointer-events-none absolute bottom-2 right-2 text-[#B8863B]/55"
      aria-hidden="true"
    >
      <path d="M17 6V16C17 16.55 16.55 17 16 17H6" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="13.5" cy="13.5" r="1.2" fill="currentColor" />
    </svg>
  </>
);

/**
 * Hand-drawn woodcut-style Scroll emblem (Stories).
 */
export const ScrollEmblem: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M6 4.5C4.6 4.5 3.5 5.6 3.5 7V17.5C3.5 18.9 4.6 20 6 20H16.5C17.9 20 19 18.9 19 17.5V7C19 5.6 17.9 4.5 16.5 4.5H6Z"
      stroke="currentColor"
      strokeWidth="1.5"
      fill="currentColor"
      fillOpacity="0.08"
    />
    <path d="M7.5 9H15M7.5 12.5H15M7.5 16H12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M19 7.5H20.5C21.1 7.5 21.5 7.9 21.5 8.5V16.5C21.5 17.6 20.6 18.5 19.5 18.5H19" stroke="currentColor" strokeWidth="1.4" />
  </svg>
);

/**
 * Hand-drawn woodcut-style Quill & Inkwell emblem (Quiz / Journal).
 */
export const QuillEmblem: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M19.5 4.5C15.5 4.5 11.5 7.2 9.2 11.5L7.5 15.5L11.5 13.8C15.8 11.5 18.5 8 19.5 4.5Z"
      stroke="currentColor"
      strokeWidth="1.5"
      fill="currentColor"
      fillOpacity="0.1"
    />
    <path d="M7.5 15.5L4.5 19.5M4.5 19.5H11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

/**
 * Hand-drawn Compass Rose emblem (Explore / Search).
 */
export const CompassRoseEmblem: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.4" strokeDasharray="2 1.5" />
    <path
      d="M12 5L14.2 10.2L19 12L14.2 13.8L12 19L9.8 13.8L5 12L9.8 10.2L12 5Z"
      stroke="currentColor"
      strokeWidth="1.4"
      fill="currentColor"
      fillOpacity="0.12"
    />
  </svg>
);

/**
 * Hand-drawn Lyre/Harp emblem (Hymnals).
 */
export const HarpEmblem: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M6.5 4.5C6.5 4.5 10.5 6 12 6C15.5 6 18.5 8.5 18.5 12.5C18.5 16 15.8 19 12 19H7.5V4.5H6.5Z"
      stroke="currentColor"
      strokeWidth="1.5"
      fill="currentColor"
      fillOpacity="0.08"
    />
    <path d="M10.5 6V19M13.5 6.5V18.8M16 8.2V17.2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);
