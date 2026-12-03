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
