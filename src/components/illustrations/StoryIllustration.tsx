import React from 'react';
import { assetUrl } from '../../utils/assetUrl';
import { resolveStoryIllustrationAsset } from '../../utils/storyIllustrationAsset';

export const StoryIllustration: React.FC<{
  illustrationId?: string;
  themeType?: string;
  className?: string;
}> = ({ illustrationId, themeType, className = 'w-full h-48' }) => {
  const asset = resolveStoryIllustrationAsset(illustrationId, themeType);

  return (
    <div className={`relative overflow-hidden rounded-2xl bg-[#EAE4D9] shadow-inner select-none ${className}`}>
      <img
        src={assetUrl(asset.src)}
        alt={asset.alt}
        className={`w-full h-full object-cover ${asset.isPortrait ? 'object-top' : 'object-center'} transition-transform duration-500`}
        loading="lazy"
      />
    </div>
  );
};
