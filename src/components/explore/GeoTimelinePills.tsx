import React from 'react';
import { Clock, MapPin } from 'lucide-react';
import { resolveScriptureGeoLinks } from '../../data/scriptureGeoLinks';
import { useStudyStore } from '../../store/useStudyStore';

interface GeoTimelinePillsProps {
  bookId?: string;
  chapterId?: string;
  title?: string;
  text?: string;
}

export const GeoTimelinePills: React.FC<GeoTimelinePillsProps> = ({
  bookId,
  chapterId,
  title,
  text,
}) => {
  const { navigateToMapPin, navigateToTimelineEra } = useStudyStore();
  const { era, mapPins } = resolveScriptureGeoLinks({ bookId, chapterId, title, text });

  return (
    <div className="flex flex-wrap items-center gap-1.5 pt-1">
      {mapPins.map((pin) => (
        <button
          key={pin.id}
          type="button"
          onClick={() => navigateToMapPin(pin.id)}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F3EFE6] hover:bg-[#EAE2D3] border border-[#DDD3C1] text-[11px] font-semibold text-[#5B564D] transition-colors cursor-pointer"
        >
          <MapPin className="w-3 h-3 text-[#8B3A2B] shrink-0" />
          <span>Map: {pin.label}</span>
        </button>
      ))}
      <button
        type="button"
        onClick={() => navigateToTimelineEra(era.id)}
        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EBF2ED] hover:bg-[#DFECE3] border border-[#C3D6C8] text-[11px] font-semibold text-[#285842] transition-colors cursor-pointer"
      >
        <Clock className="w-3 h-3 shrink-0" />
        <span>Timeline: {era.label}</span>
      </button>
    </div>
  );
};
