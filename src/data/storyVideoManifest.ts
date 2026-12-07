export const STORY_VIDEO_BASE_URL = 'https://pub-b521244d963e491aa70558f42bce419f.r2.dev/story-videos';

/**
 * Maps local bundled story beat `.webp` paths to lightweight R2 looping `.mp4` animations.
 * Stories keep their bundled `.webp` stills as instant posters and offline fallbacks.
 */
export const STORY_VIDEO_BEATS: Record<string, string> = {
  '/images/stories/andrew-1.webp': `${STORY_VIDEO_BASE_URL}/andrew-1.mp4`,
  '/images/stories/andrew-2.webp': `${STORY_VIDEO_BASE_URL}/andrew-2.mp4`,
  '/images/stories/andrew-3.webp': `${STORY_VIDEO_BASE_URL}/andrew-3.mp4`,
  '/images/stories/andrew-4.webp': `${STORY_VIDEO_BASE_URL}/andrew-4.mp4`,
  '/images/stories/andrew-5.webp': `${STORY_VIDEO_BASE_URL}/andrew-5.mp4`,
  '/images/stories/andrew-6.webp': `${STORY_VIDEO_BASE_URL}/andrew-6.mp4`,
  '/images/stories/james-john-6.webp': `${STORY_VIDEO_BASE_URL}/james-john-6.mp4`,
};

export function getStoryBeatVideoUrl(imageUrl?: string): string | null {
  if (!imageUrl) return null;
  return STORY_VIDEO_BEATS[imageUrl] ?? null;
}

export function getStoryVideoUrls(beats: Array<{ imageUrl?: string }>): string[] {
  const seen = new Set<string>();
  const urls: string[] = [];
  for (const beat of beats) {
    const url = getStoryBeatVideoUrl(beat.imageUrl);
    if (url && !seen.has(url)) {
      seen.add(url);
      urls.push(url);
    }
  }
  return urls;
}
