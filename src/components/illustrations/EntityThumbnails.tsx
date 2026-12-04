import React from 'react';
import { assetUrl } from '../../utils/assetUrl';
import { resolveEntityAsset } from '../../utils/entityAsset';

export const EntityThumbnail: React.FC<{
  type: string;
  iconSlug?: string;
  entityId?: string;
  characterId?: string;
  className?: string;
}> = ({ type, iconSlug, entityId, characterId, className = 'w-12 h-12' }) => {
  const { src, alt } = resolveEntityAsset({ type, iconSlug, entityId, characterId });

  return (
    <div className={`rounded-xl bg-[#F3EFE6] border border-[#E5DFD5] shadow-sm overflow-hidden flex-shrink-0 ${className}`}>
      <img
        src={assetUrl(src)}
        alt={alt}
        className="w-full h-full object-cover object-top"
        loading="lazy"
      />
    </div>
  );
};
