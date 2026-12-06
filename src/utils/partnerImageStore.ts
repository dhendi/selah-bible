import { useMemo } from 'react';
import {
  clearPartnerProfilePhoto,
  setPartnerProfilePhoto,
  usePartnerSocialProfile,
  usePartnerSocialProfiles,
} from './partnerProfileStore';

export function usePartnerImages(): Record<string, string> {
  const profiles = usePartnerSocialProfiles();
  return useMemo(() => {
    const out: Record<string, string> = {};
    for (const [id, prof] of Object.entries(profiles)) {
      if (prof.profilePhoto) out[id] = prof.profilePhoto;
    }
    return out;
  }, [profiles]);
}

export function usePartnerCustomImage(partnerId: string): string | null {
  const prof = usePartnerSocialProfile(partnerId);
  return prof.profilePhoto ?? null;
}

export const savePartnerCustomImage = setPartnerProfilePhoto;
export const removePartnerCustomImage = clearPartnerProfilePhoto;
