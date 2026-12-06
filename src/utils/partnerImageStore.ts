import { useSyncExternalStore } from 'react';

const STORAGE_KEY = 'selah_partner_custom_images_v1';

type ImageMap = Record<string, string>;

const listeners = new Set<() => void>();
let cachedMap: ImageMap | null = null;

function readMap(): ImageMap {
  if (cachedMap) return cachedMap;
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    cachedMap = raw ? (JSON.parse(raw) as ImageMap) : {};
  } catch {
    cachedMap = {};
  }
  return cachedMap;
}

function writeMap(next: ImageMap) {
  cachedMap = next;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore quota errors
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

export function usePartnerImages(): ImageMap {
  return useSyncExternalStore(subscribe, readMap, () => ({}));
}

export function usePartnerCustomImage(partnerId: string): string | null {
  const map = usePartnerImages();
  return map[partnerId] ?? null;
}

export async function savePartnerCustomImage(partnerId: string, file: File): Promise<string> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Unsupported image format'));
      img.onload = () => {
        const maxSide = 640;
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
        resolve(canvas.toDataURL('image/jpeg', 0.85));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });

  const current = readMap();
  writeMap({ ...current, [partnerId]: dataUrl });
  return dataUrl;
}

export function removePartnerCustomImage(partnerId: string): void {
  const current = readMap();
  if (!(partnerId in current)) return;
  const next = { ...current };
  delete next[partnerId];
  writeMap(next);
}
