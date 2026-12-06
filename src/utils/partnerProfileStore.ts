import { useSyncExternalStore } from 'react';

const STORAGE_KEY = 'selah_partner_social_profiles_v1';

export interface PartnerAlbumPhoto {
  id: string;
  url: string;
  caption?: string;
}

export interface PartnerAlbum {
  id: string;
  title: string;
  description?: string;
  createdAt: string;
  photos: PartnerAlbumPhoto[];
}

export interface PartnerSocialOverride {
  profilePhoto?: string;
  coverPhoto?: string;
  livestreamUrl?: string;
  websiteUrl?: string;
  socialLinks?: Record<string, string>;
  albums?: PartnerAlbum[];
}

type ProfileMap = Record<string, PartnerSocialOverride>;

const listeners = new Set<() => void>();
let cachedMap: ProfileMap | null = null;

function readMap(): ProfileMap {
  if (cachedMap) return cachedMap;
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    cachedMap = raw ? (JSON.parse(raw) as ProfileMap) : {};
  } catch {
    cachedMap = {};
  }
  return cachedMap;
}

function writeMap(next: ProfileMap) {
  cachedMap = next;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage quota errors
    }
  }
  listeners.forEach((fn) => fn());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function usePartnerSocialProfiles(): ProfileMap {
  return useSyncExternalStore(subscribe, readMap, () => ({}));
}

export function usePartnerSocialProfile(partnerId: string): PartnerSocialOverride {
  const map = usePartnerSocialProfiles();
  return map[partnerId] ?? {};
}

export async function resizeImageFileToDataUrl(file: File, maxSide = 960): Promise<string> {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Unsupported image format'));
      img.onload = () => {
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', 0.84));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

function updatePartner(
  partnerId: string,
  updater: (prev: PartnerSocialOverride) => PartnerSocialOverride,
) {
  const current = readMap();
  const prev = current[partnerId] ?? {};
  writeMap({ ...current, [partnerId]: updater(prev) });
}

export async function setPartnerProfilePhoto(partnerId: string, file: File): Promise<string> {
  const dataUrl = await resizeImageFileToDataUrl(file, 640);
  updatePartner(partnerId, (p) => ({ ...p, profilePhoto: dataUrl }));
  return dataUrl;
}

export function clearPartnerProfilePhoto(partnerId: string): void {
  updatePartner(partnerId, (p) => {
    const next = { ...p };
    delete next.profilePhoto;
    return next;
  });
}

export async function setPartnerCoverPhoto(partnerId: string, file: File): Promise<string> {
  const dataUrl = await resizeImageFileToDataUrl(file, 1280);
  updatePartner(partnerId, (p) => ({ ...p, coverPhoto: dataUrl }));
  return dataUrl;
}

export function clearPartnerCoverPhoto(partnerId: string): void {
  updatePartner(partnerId, (p) => {
    const next = { ...p };
    delete next.coverPhoto;
    return next;
  });
}

export function updatePartnerLinks(
  partnerId: string,
  links: {
    livestreamUrl?: string;
    websiteUrl?: string;
    socialLinks?: Record<string, string>;
  },
): void {
  updatePartner(partnerId, (p) => ({
    ...p,
    livestreamUrl: links.livestreamUrl,
    websiteUrl: links.websiteUrl,
    socialLinks: links.socialLinks,
  }));
}

export async function createPartnerAlbum(
  partnerId: string,
  title: string,
  description: string,
  files: File[],
): Promise<PartnerAlbum> {
  const photos: PartnerAlbumPhoto[] = [];
  for (const file of files) {
    const url = await resizeImageFileToDataUrl(file, 960);
    photos.push({
      id: `ph-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      url,
    });
  }
  const album: PartnerAlbum = {
    id: `alb-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    title: title.trim() || 'Church Photos',
    description: description.trim() || undefined,
    createdAt: new Date().toISOString(),
    photos,
  };
  updatePartner(partnerId, (p) => ({
    ...p,
    albums: [album, ...(p.albums ?? [])],
  }));
  return album;
}

export async function addPhotosToPartnerAlbum(
  partnerId: string,
  albumId: string,
  files: File[],
): Promise<void> {
  const newPhotos: PartnerAlbumPhoto[] = [];
  for (const file of files) {
    const url = await resizeImageFileToDataUrl(file, 960);
    newPhotos.push({
      id: `ph-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      url,
    });
  }
  updatePartner(partnerId, (p) => ({
    ...p,
    albums: (p.albums ?? []).map((a) =>
      a.id === albumId ? { ...a, photos: [...a.photos, ...newPhotos] } : a,
    ),
  }));
}

export function deletePartnerAlbum(partnerId: string, albumId: string): void {
  updatePartner(partnerId, (p) => ({
    ...p,
    albums: (p.albums ?? []).filter((a) => a.id !== albumId),
  }));
}

export function deletePhotoFromPartnerAlbum(
  partnerId: string,
  albumId: string,
  photoId: string,
): void {
  updatePartner(partnerId, (p) => ({
    ...p,
    albums: (p.albums ?? []).map((a) =>
      a.id === albumId ? { ...a, photos: a.photos.filter((ph) => ph.id !== photoId) } : a,
    ),
  }));
}
