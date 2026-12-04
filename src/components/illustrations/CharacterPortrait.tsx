import React from 'react';
import { assetUrl } from '../../utils/assetUrl';
import { PORTRAIT_URL_MAP } from '../../utils/portraitAsset';

export const CharacterPortrait: React.FC<{
  portraitId: string;
  className?: string;
}> = ({ portraitId, className = 'w-16 h-16' }) => {
  const asset = PORTRAIT_URL_MAP[portraitId] || PORTRAIT_URL_MAP['portrait-moses'];

  return (
    <div className={`rounded-2xl overflow-hidden border border-[#E5DFD5] bg-[#F3EFE6] shadow-xs flex-shrink-0 ${className}`}>
      <img
        src={assetUrl(asset.src)}
        alt={asset.alt}
        className="w-full h-full object-cover object-top"
        loading="lazy"
      />
    </div>
  );
};
