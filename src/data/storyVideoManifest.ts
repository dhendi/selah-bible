export const STORY_VIDEO_BASE_URL = 'https://pub-b521244d963e491aa70558f42bce419f.r2.dev/story-videos';

/**
 * Maps opening Beat 1 / cover `.webp` paths to lightweight R2 looping `.mp4` animations.
 * Scenes 2-6 remain crisp still illustrations so reading stays calm and uncluttered.
 */
export const STORY_VIDEO_BEATS: Record<string, string> = {
  '/images/stories/andrew-1.webp': `${STORY_VIDEO_BASE_URL}/andrew-1.mp4`,
  '/images/stories/james-john-1.webp': `${STORY_VIDEO_BASE_URL}/james-john-1.mp4`,
  '/images/stories/noah-1.webp': `${STORY_VIDEO_BASE_URL}/noah-1.mp4`,
  '/images/stories/david-goliath-1.webp': `${STORY_VIDEO_BASE_URL}/david-goliath-1.mp4`,
  '/images/stories/daniel-lions-1.webp': `${STORY_VIDEO_BASE_URL}/daniel-lions-1.mp4`,
  '/images/stories/good-samaritan-1.webp': `${STORY_VIDEO_BASE_URL}/good-samaritan-1.mp4`,
  '/images/stories/creation-eden-1.webp': `${STORY_VIDEO_BASE_URL}/creation-eden-1.mp4`,
  '/images/stories/christmas-1.webp': `${STORY_VIDEO_BASE_URL}/christmas-1.mp4`,
  '/images/stories/empty-tomb-1.webp': `${STORY_VIDEO_BASE_URL}/empty-tomb-1.mp4`,
  '/images/stories/feeding-5000-1.webp': `${STORY_VIDEO_BASE_URL}/feeding-5000-1.mp4`,
  '/images/stories/walks-water-1.webp': `${STORY_VIDEO_BASE_URL}/walks-water-1.mp4`,
  '/images/stories/calms-storm-1.webp': `${STORY_VIDEO_BASE_URL}/calms-storm-1.mp4`,
  '/images/stories/baptism-jesus-1.webp': `${STORY_VIDEO_BASE_URL}/baptism-jesus-1.mp4`,
  '/images/stories/abraham-stars-1.webp': `${STORY_VIDEO_BASE_URL}/abraham-stars-1.mp4`,
  '/images/stories/joseph-1.webp': `${STORY_VIDEO_BASE_URL}/joseph-1.mp4`,
  '/images/stories/burning-bush-1.webp': `${STORY_VIDEO_BASE_URL}/burning-bush-1.mp4`,
  '/images/stories/baby-moses-1.webp': `${STORY_VIDEO_BASE_URL}/baby-moses-1.mp4`,
  '/images/stories/zacchaeus-1.webp': `${STORY_VIDEO_BASE_URL}/zacchaeus-1.mp4`,
  '/images/stories/lazarus-1.webp': `${STORY_VIDEO_BASE_URL}/lazarus-1.mp4`,
  '/images/stories/last-supper-1.webp': `${STORY_VIDEO_BASE_URL}/last-supper-1.mp4`,
  '/images/stories/the-cross-1.webp': `${STORY_VIDEO_BASE_URL}/the-cross-1.mp4`,
  '/images/stories/pentecost-1.webp': `${STORY_VIDEO_BASE_URL}/pentecost-1.mp4`,
  '/images/stories/saul-damascus-1.webp': `${STORY_VIDEO_BASE_URL}/saul-damascus-1.mp4`,
  '/images/stories/jacob-ladder-1.webp': `${STORY_VIDEO_BASE_URL}/jacob-ladder-1.mp4`,
  '/images/stories/sermon-mount-1.webp': `${STORY_VIDEO_BASE_URL}/sermon-mount-1.mp4`,
  '/images/stories/sower-1.webp': `${STORY_VIDEO_BASE_URL}/sower-1.mp4`,
  '/images/stories/sinai-1.webp': `${STORY_VIDEO_BASE_URL}/sinai-1.mp4`,
  '/images/stories/peter-restored-1.webp': `${STORY_VIDEO_BASE_URL}/peter-restored-1.mp4`,
  '/images/stories/prodigal-son-1.webp': `${STORY_VIDEO_BASE_URL}/prodigal-son-1.mp4`,
  '/images/stories/red-sea-1.webp': `${STORY_VIDEO_BASE_URL}/red-sea-1.mp4`,
  '/images/stories/jonah-1.webp': `${STORY_VIDEO_BASE_URL}/jonah-1.mp4`,
  '/images/stories/esther-1.webp': `${STORY_VIDEO_BASE_URL}/esther-1.mp4`,
  '/images/stories/ruth-1.webp': `${STORY_VIDEO_BASE_URL}/ruth-1.mp4`,
  '/images/stories/jericho-walls-1.webp': `${STORY_VIDEO_BASE_URL}/jericho-walls-1.mp4`,
  '/images/stories/elijah-carmel-1.webp': `${STORY_VIDEO_BASE_URL}/elijah-carmel-1.mp4`,
  '/images/stories/gideon-300-1.webp': `${STORY_VIDEO_BASE_URL}/gideon-300-1.mp4`,
  '/images/stories/solomon-wisdom-1.webp': `${STORY_VIDEO_BASE_URL}/solomon-wisdom-1.mp4`,
  '/images/stories/woman-well-1.webp': `${STORY_VIDEO_BASE_URL}/woman-well-1.mp4`,
  '/images/stories/lost-sheep-1.webp': `${STORY_VIDEO_BASE_URL}/lost-sheep-1.mp4`,
  '/images/stories/palm-sunday-1.webp': `${STORY_VIDEO_BASE_URL}/palm-sunday-1.mp4`,
  '/images/stories/wedding-cana-1.webp': `${STORY_VIDEO_BASE_URL}/wedding-cana-1.mp4`,
  '/images/stories/gethsemane-1.webp': `${STORY_VIDEO_BASE_URL}/gethsemane-1.mp4`,
  '/images/stories/ascension-1.webp': `${STORY_VIDEO_BASE_URL}/ascension-1.mp4`,
  '/images/stories/temptation-wilderness-1.webp': `${STORY_VIDEO_BASE_URL}/temptation-wilderness-1.mp4`,
  '/images/stories/transfiguration-1.webp': `${STORY_VIDEO_BASE_URL}/transfiguration-1.mp4`,
  '/images/stories/bartimaeus-1.webp': `${STORY_VIDEO_BASE_URL}/bartimaeus-1.mp4`,
  '/images/stories/calling-disciples-1.webp': `${STORY_VIDEO_BASE_URL}/calling-disciples-1.mp4`,
  '/images/stories/centurion-faith-1.webp': `${STORY_VIDEO_BASE_URL}/centurion-faith-1.mp4`,
  '/images/stories/emmaus-1.webp': `${STORY_VIDEO_BASE_URL}/emmaus-1.mp4`,
  '/images/stories/doubting-thomas-1.webp': `${STORY_VIDEO_BASE_URL}/doubting-thomas-1.mp4`,
  '/images/stories/jairus-daughter-1.webp': `${STORY_VIDEO_BASE_URL}/jairus-daughter-1.mp4`,
  '/images/stories/paralytic-roof-1.webp': `${STORY_VIDEO_BASE_URL}/paralytic-roof-1.mp4`,
  '/images/stories/nicodemus-1.webp': `${STORY_VIDEO_BASE_URL}/nicodemus-1.mp4`,
  '/images/stories/mary-martha-1.webp': `${STORY_VIDEO_BASE_URL}/mary-martha-1.mp4`,
  '/images/stories/peter-prison-1.webp': `${STORY_VIDEO_BASE_URL}/peter-prison-1.mp4`,
  '/images/stories/stephen-faith-1.webp': `${STORY_VIDEO_BASE_URL}/stephen-faith-1.mp4`,
  '/images/stories/paul-silas-1.webp': `${STORY_VIDEO_BASE_URL}/paul-silas-1.mp4`,
  '/images/stories/paul-shipwreck-1.webp': `${STORY_VIDEO_BASE_URL}/paul-shipwreck-1.mp4`,
  '/images/stories/philip-ethiopian-1.webp': `${STORY_VIDEO_BASE_URL}/philip-ethiopian-1.mp4`,
  '/images/stories/peter-cornelius-1.webp': `${STORY_VIDEO_BASE_URL}/peter-cornelius-1.mp4`,
  '/images/stories/clears-temple-1.webp': `${STORY_VIDEO_BASE_URL}/clears-temple-1.mp4`,
  '/images/stories/ten-lepers-1.webp': `${STORY_VIDEO_BASE_URL}/ten-lepers-1.mp4`,
  '/images/stories/job-faith-1.webp': `${STORY_VIDEO_BASE_URL}/job-faith-1.mp4`,
  '/images/stories/naaman-jordan-1.webp': `${STORY_VIDEO_BASE_URL}/naaman-jordan-1.mp4`,
  '/images/stories/nehemiah-walls-1.webp': `${STORY_VIDEO_BASE_URL}/nehemiah-walls-1.mp4`,
  '/images/stories/samuel-voice-1.webp': `${STORY_VIDEO_BASE_URL}/samuel-voice-1.mp4`,
  '/images/stories/wise-builders-1.webp': `${STORY_VIDEO_BASE_URL}/wise-builders-1.mp4`,
  '/images/stories/new-jerusalem-1.webp': `${STORY_VIDEO_BASE_URL}/new-jerusalem-1.mp4`,
  '/images/stories/talents-1.webp': `${STORY_VIDEO_BASE_URL}/talents-1.mp4`,
  '/images/stories/ten-bridesmaids-1.webp': `${STORY_VIDEO_BASE_URL}/ten-bridesmaids-1.mp4`,
  '/images/stories/lost-coin-1.webp': `${STORY_VIDEO_BASE_URL}/lost-coin-1.mp4`,
  '/images/stories/mustard-pearl-1.webp': `${STORY_VIDEO_BASE_URL}/mustard-pearl-1.mp4`,
};

export function getStoryBeatVideoUrl(imageUrl?: string): string | null {
  if (!imageUrl) return null;
  return STORY_VIDEO_BEATS[imageUrl] ?? null;
}

export function getStoryVideoUrls(beats: Array<{ imageUrl?: string }>): string[] {
  const firstBeatUrl = getStoryBeatVideoUrl(beats[0]?.imageUrl);
  return firstBeatUrl ? [firstBeatUrl] : [];
}
