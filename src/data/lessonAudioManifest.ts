import type { NarratorVoiceId } from './storyAudioManifest';

export interface LessonAudioVariant {
  url: string;
  durationSec: number;
}

export type LessonAudioEntry = Partial<Record<NarratorVoiceId, LessonAudioVariant>>;

export const LESSON_AUDIO_MANIFEST: Record<string, LessonAudioEntry> = {
  "lesson-love": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-love/clara.mp3",
      "durationSec": 123.45
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-love/michael.mp3",
      "durationSec": 135.18
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-love/george.mp3",
      "durationSec": 126.25
    }
  },
  "lesson-friendship": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-friendship/clara.mp3",
      "durationSec": 108.05
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-friendship/michael.mp3",
      "durationSec": 118.53
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-friendship/george.mp3",
      "durationSec": 111.15
    }
  },
  "lesson-difficult-people": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-difficult-people/clara.mp3",
      "durationSec": 111.47
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-difficult-people/michael.mp3",
      "durationSec": 121.58
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-difficult-people/george.mp3",
      "durationSec": 114.53
    }
  },
  "lesson-singleness": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-singleness/clara.mp3",
      "durationSec": 106.7
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-singleness/michael.mp3",
      "durationSec": 116.5
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-singleness/george.mp3",
      "durationSec": 110.0
    }
  },
  "lesson-family": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-family/clara.mp3",
      "durationSec": 104.05
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-family/michael.mp3",
      "durationSec": 115.5
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-family/george.mp3",
      "durationSec": 108.12
    }
  },
  "lesson-marriage": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-marriage/clara.mp3",
      "durationSec": 108.4
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-marriage/michael.mp3",
      "durationSec": 117.88
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-marriage/george.mp3",
      "durationSec": 112.78
    }
  },
  "lesson-parenting": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-parenting/clara.mp3",
      "durationSec": 102.7
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-parenting/michael.mp3",
      "durationSec": 112.6
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-parenting/george.mp3",
      "durationSec": 105.78
    }
  },
  "lesson-honoring-parents": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-honoring-parents/clara.mp3",
      "durationSec": 94.75
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-honoring-parents/michael.mp3",
      "durationSec": 103.03
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-honoring-parents/george.mp3",
      "durationSec": 98.35
    }
  },
  "lesson-peace": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-peace/clara.mp3",
      "durationSec": 105.95
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-peace/michael.mp3",
      "durationSec": 115.05
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-peace/george.mp3",
      "durationSec": 108.67
    }
  },
  "lesson-loneliness": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-loneliness/clara.mp3",
      "durationSec": 102.5
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-loneliness/michael.mp3",
      "durationSec": 113.2
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-loneliness/george.mp3",
      "durationSec": 105.28
    }
  },
  "lesson-anger": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-anger/clara.mp3",
      "durationSec": 99.45
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-anger/michael.mp3",
      "durationSec": 109.08
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-anger/george.mp3",
      "durationSec": 102.65
    }
  },
  "lesson-shame": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-shame/clara.mp3",
      "durationSec": 105.6
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-shame/michael.mp3",
      "durationSec": 115.62
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-shame/george.mp3",
      "durationSec": 108.65
    }
  },
  "lesson-wisdom": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-wisdom/clara.mp3",
      "durationSec": 101.28
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-wisdom/michael.mp3",
      "durationSec": 110.17
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-wisdom/george.mp3",
      "durationSec": 104.88
    }
  },
  "lesson-humility": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-humility/clara.mp3",
      "durationSec": 89.85
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-humility/michael.mp3",
      "durationSec": 98.5
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-humility/george.mp3",
      "durationSec": 94.6
    }
  },
  "lesson-integrity": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-integrity/clara.mp3",
      "durationSec": 95.72
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-integrity/michael.mp3",
      "durationSec": 104.42
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-integrity/george.mp3",
      "durationSec": 101.0
    }
  },
  "lesson-patience": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-patience/clara.mp3",
      "durationSec": 98.45
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-patience/michael.mp3",
      "durationSec": 106.95
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-patience/george.mp3",
      "durationSec": 101.35
    }
  },
  "lesson-prayer": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-prayer/clara.mp3",
      "durationSec": 97.15
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-prayer/michael.mp3",
      "durationSec": 106.62
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-prayer/george.mp3",
      "durationSec": 99.95
    }
  },
  "lesson-doubt": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-doubt/clara.mp3",
      "durationSec": 101.15
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-doubt/michael.mp3",
      "durationSec": 109.85
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-doubt/george.mp3",
      "durationSec": 105.1
    }
  },
  "lesson-timing": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-timing/clara.mp3",
      "durationSec": 90.62
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-timing/michael.mp3",
      "durationSec": 100.88
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-timing/george.mp3",
      "durationSec": 96.55
    }
  },
  "lesson-sabbath": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-sabbath/clara.mp3",
      "durationSec": 102.25
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-sabbath/michael.mp3",
      "durationSec": 111.35
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-sabbath/george.mp3",
      "durationSec": 104.53
    }
  },
  "lesson-scripture": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-scripture/clara.mp3",
      "durationSec": 89.55
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-scripture/michael.mp3",
      "durationSec": 97.7
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-scripture/george.mp3",
      "durationSec": 93.1
    }
  },
  "lesson-generosity": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-generosity/clara.mp3",
      "durationSec": 91.7
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-generosity/michael.mp3",
      "durationSec": 100.58
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-generosity/george.mp3",
      "durationSec": 94.38
    }
  },
  "lesson-contentment": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-contentment/clara.mp3",
      "durationSec": 96.15
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-contentment/michael.mp3",
      "durationSec": 104.28
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-contentment/george.mp3",
      "durationSec": 99.15
    }
  },
  "lesson-purpose-work": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-purpose-work/clara.mp3",
      "durationSec": 92.03
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-purpose-work/michael.mp3",
      "durationSec": 100.6
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-purpose-work/george.mp3",
      "durationSec": 94.28
    }
  },
  "lesson-hope": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-hope/clara.mp3",
      "durationSec": 93.97
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-hope/michael.mp3",
      "durationSec": 103.42
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-hope/george.mp3",
      "durationSec": 97.8
    }
  },
  "lesson-dating": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-dating/clara.mp3",
      "durationSec": 100.9
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-dating/michael.mp3",
      "durationSec": 109.05
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-dating/george.mp3",
      "durationSec": 104.25
    }
  },
  "lesson-hospitality": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-hospitality/clara.mp3",
      "durationSec": 97.25
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-hospitality/michael.mp3",
      "durationSec": 106.45
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-hospitality/george.mp3",
      "durationSec": 100.38
    }
  },
  "lesson-reconciliation": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-reconciliation/clara.mp3",
      "durationSec": 94.72
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-reconciliation/michael.mp3",
      "durationSec": 103.58
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-reconciliation/george.mp3",
      "durationSec": 98.25
    }
  },
  "lesson-encouragement": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-encouragement/clara.mp3",
      "durationSec": 92.55
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-encouragement/michael.mp3",
      "durationSec": 101.12
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-encouragement/george.mp3",
      "durationSec": 95.75
    }
  },
  "lesson-family-conflict": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-family-conflict/clara.mp3",
      "durationSec": 95.4
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-family-conflict/michael.mp3",
      "durationSec": 103.88
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-family-conflict/george.mp3",
      "durationSec": 99.03
    }
  },
  "lesson-legacy": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-legacy/clara.mp3",
      "durationSec": 96.58
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-legacy/michael.mp3",
      "durationSec": 105.25
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-legacy/george.mp3",
      "durationSec": 100.3
    }
  },
  "lesson-single-parent": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-single-parent/clara.mp3",
      "durationSec": 98.88
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-single-parent/michael.mp3",
      "durationSec": 108.53
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-single-parent/george.mp3",
      "durationSec": 102.45
    }
  },
  "lesson-teens-young-adults": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-teens-young-adults/clara.mp3",
      "durationSec": 91.65
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-teens-young-adults/michael.mp3",
      "durationSec": 100.5
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-teens-young-adults/george.mp3",
      "durationSec": 95.45
    }
  },
  "lesson-fear": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-fear/clara.mp3",
      "durationSec": 93.38
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-fear/michael.mp3",
      "durationSec": 103.42
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-fear/george.mp3",
      "durationSec": 96.35
    }
  },
  "lesson-jealousy": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-jealousy/clara.mp3",
      "durationSec": 86.05
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-jealousy/michael.mp3",
      "durationSec": 94.75
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-jealousy/george.mp3",
      "durationSec": 89.4
    }
  },
  "lesson-overthinking": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-overthinking/clara.mp3",
      "durationSec": 94.62
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-overthinking/michael.mp3",
      "durationSec": 103.47
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-overthinking/george.mp3",
      "durationSec": 97.53
    }
  },
  "lesson-disappointment": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-disappointment/clara.mp3",
      "durationSec": 86.5
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-disappointment/michael.mp3",
      "durationSec": 95.6
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-disappointment/george.mp3",
      "durationSec": 88.85
    }
  },
  "lesson-gossip": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-gossip/clara.mp3",
      "durationSec": 89.88
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-gossip/michael.mp3",
      "durationSec": 98.4
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-gossip/george.mp3",
      "durationSec": 93.42
    }
  },
  "lesson-decisions": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-decisions/clara.mp3",
      "durationSec": 96.05
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-decisions/michael.mp3",
      "durationSec": 105.25
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-decisions/george.mp3",
      "durationSec": 98.55
    }
  },
  "lesson-courage": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-courage/clara.mp3",
      "durationSec": 89.42
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-courage/michael.mp3",
      "durationSec": 98.08
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-courage/george.mp3",
      "durationSec": 92.7
    }
  },
  "lesson-teachability": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-teachability/clara.mp3",
      "durationSec": 88.47
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-teachability/michael.mp3",
      "durationSec": 96.78
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-teachability/george.mp3",
      "durationSec": 92.5
    }
  },
  "lesson-fasting": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-fasting/clara.mp3",
      "durationSec": 87.33
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-fasting/michael.mp3",
      "durationSec": 95.42
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-fasting/george.mp3",
      "durationSec": 90.72
    }
  },
  "lesson-worship": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-worship/clara.mp3",
      "durationSec": 86.6
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-worship/michael.mp3",
      "durationSec": 95.15
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-worship/george.mp3",
      "durationSec": 90.22
    }
  },
  "lesson-new-life": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-new-life/clara.mp3",
      "durationSec": 80.78
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-new-life/michael.mp3",
      "durationSec": 88.83
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-new-life/george.mp3",
      "durationSec": 83.75
    }
  },
  "lesson-holy-spirit": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-holy-spirit/clara.mp3",
      "durationSec": 89.33
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-holy-spirit/michael.mp3",
      "durationSec": 97.7
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-holy-spirit/george.mp3",
      "durationSec": 91.55
    }
  },
  "lesson-stewardship": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-stewardship/clara.mp3",
      "durationSec": 97.88
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-stewardship/michael.mp3",
      "durationSec": 105.75
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-stewardship/george.mp3",
      "durationSec": 101.03
    }
  },
  "lesson-starting-over": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-starting-over/clara.mp3",
      "durationSec": 89.35
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-starting-over/michael.mp3",
      "durationSec": 97.7
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-starting-over/george.mp3",
      "durationSec": 92.42
    }
  },
  "lesson-aging-season": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-aging-season/clara.mp3",
      "durationSec": 90.5
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-aging-season/michael.mp3",
      "durationSec": 98.97
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-aging-season/george.mp3",
      "durationSec": 92.92
    }
  },
  "lesson-suffering": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-suffering/clara.mp3",
      "durationSec": 93.95
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-suffering/michael.mp3",
      "durationSec": 103.38
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-suffering/george.mp3",
      "durationSec": 97.25
    }
  },
  "lesson-heaven-hope": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-heaven-hope/clara.mp3",
      "durationSec": 86.8
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-heaven-hope/michael.mp3",
      "durationSec": 95.08
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-heaven-hope/george.mp3",
      "durationSec": 91.22
    }
  },
  "lesson-forgiveness-depth": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-forgiveness-depth/clara.mp3",
      "durationSec": 98.4
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-forgiveness-depth/michael.mp3",
      "durationSec": 107.25
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-forgiveness-depth/george.mp3",
      "durationSec": 103.1
    }
  },
  "lesson-betrayal-recovery": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-betrayal-recovery/clara.mp3",
      "durationSec": 88.0
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-betrayal-recovery/michael.mp3",
      "durationSec": 96.25
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-betrayal-recovery/george.mp3",
      "durationSec": 91.25
    }
  },
  "lesson-mentorship": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-mentorship/clara.mp3",
      "durationSec": 90.83
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-mentorship/michael.mp3",
      "durationSec": 99.47
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-mentorship/george.mp3",
      "durationSec": 94.92
    }
  },
  "lesson-church-community": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-church-community/clara.mp3",
      "durationSec": 87.03
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-church-community/michael.mp3",
      "durationSec": 95.35
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-church-community/george.mp3",
      "durationSec": 91.55
    }
  },
  "lesson-in-laws-extended": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-in-laws-extended/clara.mp3",
      "durationSec": 90.45
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-in-laws-extended/michael.mp3",
      "durationSec": 97.97
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-in-laws-extended/george.mp3",
      "durationSec": 95.53
    }
  },
  "lesson-prodigal-prayers": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-prodigal-prayers/clara.mp3",
      "durationSec": 90.58
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-prodigal-prayers/michael.mp3",
      "durationSec": 98.97
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-prodigal-prayers/george.mp3",
      "durationSec": 94.75
    }
  },
  "lesson-home-peace": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-home-peace/clara.mp3",
      "durationSec": 84.7
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-home-peace/michael.mp3",
      "durationSec": 92.97
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-home-peace/george.mp3",
      "durationSec": 87.97
    }
  },
  "lesson-sibling-rivalry": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-sibling-rivalry/clara.mp3",
      "durationSec": 89.45
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-sibling-rivalry/michael.mp3",
      "durationSec": 96.47
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-sibling-rivalry/george.mp3",
      "durationSec": 92.97
    }
  },
  "lesson-burnout-exhaustion": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-burnout-exhaustion/clara.mp3",
      "durationSec": 92.8
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-burnout-exhaustion/michael.mp3",
      "durationSec": 101.55
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-burnout-exhaustion/george.mp3",
      "durationSec": 97.25
    }
  },
  "lesson-comparison-scroll": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-comparison-scroll/clara.mp3",
      "durationSec": 92.2
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-comparison-scroll/michael.mp3",
      "durationSec": 101.12
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-comparison-scroll/george.mp3",
      "durationSec": 95.45
    }
  },
  "lesson-grief-lament": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-grief-lament/clara.mp3",
      "durationSec": 88.17
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-grief-lament/michael.mp3",
      "durationSec": 96.28
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-grief-lament/george.mp3",
      "durationSec": 91.4
    }
  },
  "lesson-depression-night": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-depression-night/clara.mp3",
      "durationSec": 92.2
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-depression-night/michael.mp3",
      "durationSec": 100.38
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-depression-night/george.mp3",
      "durationSec": 96.45
    }
  },
  "lesson-temptation-patterns": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-temptation-patterns/clara.mp3",
      "durationSec": 92.0
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-temptation-patterns/michael.mp3",
      "durationSec": 100.42
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-temptation-patterns/george.mp3",
      "durationSec": 95.4
    }
  },
  "lesson-focus-distraction": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-focus-distraction/clara.mp3",
      "durationSec": 83.35
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-focus-distraction/michael.mp3",
      "durationSec": 91.35
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-focus-distraction/george.mp3",
      "durationSec": 87.4
    }
  },
  "lesson-humble-apology": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-humble-apology/clara.mp3",
      "durationSec": 84.5
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-humble-apology/michael.mp3",
      "durationSec": 92.92
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-humble-apology/george.mp3",
      "durationSec": 88.2
    }
  },
  "lesson-discernment-media": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-discernment-media/clara.mp3",
      "durationSec": 94.2
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-discernment-media/michael.mp3",
      "durationSec": 102.28
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-discernment-media/george.mp3",
      "durationSec": 97.53
    }
  },
  "lesson-unanswered-prayer": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-unanswered-prayer/clara.mp3",
      "durationSec": 82.3
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-unanswered-prayer/michael.mp3",
      "durationSec": 91.03
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-unanswered-prayer/george.mp3",
      "durationSec": 87.22
    }
  },
  "lesson-gratitude-habit": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-gratitude-habit/clara.mp3",
      "durationSec": 81.12
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-gratitude-habit/michael.mp3",
      "durationSec": 88.92
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-gratitude-habit/george.mp3",
      "durationSec": 84.88
    }
  },
  "lesson-hearing-god": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-hearing-god/clara.mp3",
      "durationSec": 85.83
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-hearing-god/michael.mp3",
      "durationSec": 94.2
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-hearing-god/george.mp3",
      "durationSec": 89.22
    }
  },
  "lesson-sharing-faith": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-sharing-faith/clara.mp3",
      "durationSec": 84.2
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-sharing-faith/michael.mp3",
      "durationSec": 92.17
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-sharing-faith/george.mp3",
      "durationSec": 88.42
    }
  },
  "lesson-spiritual-dryness": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-spiritual-dryness/clara.mp3",
      "durationSec": 86.6
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-spiritual-dryness/michael.mp3",
      "durationSec": 93.9
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-spiritual-dryness/george.mp3",
      "durationSec": 90.6
    }
  },
  "lesson-calling-vocation": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-calling-vocation/clara.mp3",
      "durationSec": 88.9
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-calling-vocation/michael.mp3",
      "durationSec": 97.22
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-calling-vocation/george.mp3",
      "durationSec": 92.47
    }
  },
  "lesson-debt-margin": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-debt-margin/clara.mp3",
      "durationSec": 83.92
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-debt-margin/michael.mp3",
      "durationSec": 91.78
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-debt-margin/george.mp3",
      "durationSec": 88.85
    }
  },
  "lesson-injustice-waiting": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-injustice-waiting/clara.mp3",
      "durationSec": 83.47
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-injustice-waiting/michael.mp3",
      "durationSec": 91.55
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-injustice-waiting/george.mp3",
      "durationSec": 87.55
    }
  },
  "lesson-uncertainty-storms": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-uncertainty-storms/clara.mp3",
      "durationSec": 89.72
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-uncertainty-storms/michael.mp3",
      "durationSec": 99.47
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-uncertainty-storms/george.mp3",
      "durationSec": 94.2
    }
  },
  "lesson-loving-enemies": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-loving-enemies/clara.mp3",
      "durationSec": 84.38
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-loving-enemies/michael.mp3",
      "durationSec": 92.67
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-loving-enemies/george.mp3",
      "durationSec": 88.75
    }
  },
  "lesson-active-listening": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-active-listening/clara.mp3",
      "durationSec": 82.0
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-active-listening/michael.mp3",
      "durationSec": 89.83
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-active-listening/george.mp3",
      "durationSec": 85.4
    }
  },
  "lesson-jealous-friendships": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-jealous-friendships/clara.mp3",
      "durationSec": 87.6
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-jealous-friendships/michael.mp3",
      "durationSec": 95.92
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-jealous-friendships/george.mp3",
      "durationSec": 90.83
    }
  },
  "lesson-making-peace": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-making-peace/clara.mp3",
      "durationSec": 81.58
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-making-peace/michael.mp3",
      "durationSec": 88.33
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-making-peace/george.mp3",
      "durationSec": 85.75
    }
  },
  "lesson-new-parents": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-new-parents/clara.mp3",
      "durationSec": 86.2
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-new-parents/michael.mp3",
      "durationSec": 95.12
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-new-parents/george.mp3",
      "durationSec": 89.8
    }
  },
  "lesson-empty-nest": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-empty-nest/clara.mp3",
      "durationSec": 89.78
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-empty-nest/michael.mp3",
      "durationSec": 98.4
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-empty-nest/george.mp3",
      "durationSec": 93.53
    }
  },
  "lesson-grief-in-family": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-grief-in-family/clara.mp3",
      "durationSec": 85.3
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-grief-in-family/michael.mp3",
      "durationSec": 93.22
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-grief-in-family/george.mp3",
      "durationSec": 89.45
    }
  },
  "lesson-family-devotions": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-family-devotions/clara.mp3",
      "durationSec": 90.45
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-family-devotions/michael.mp3",
      "durationSec": 98.12
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-family-devotions/george.mp3",
      "durationSec": 94.42
    }
  },
  "lesson-perfectionism": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-perfectionism/clara.mp3",
      "durationSec": 85.72
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-perfectionism/michael.mp3",
      "durationSec": 92.9
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-perfectionism/george.mp3",
      "durationSec": 89.7
    }
  },
  "lesson-people-pleasing": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-people-pleasing/clara.mp3",
      "durationSec": 88.53
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-people-pleasing/michael.mp3",
      "durationSec": 96.9
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-people-pleasing/george.mp3",
      "durationSec": 92.55
    }
  },
  "lesson-intrusive-thoughts": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-intrusive-thoughts/clara.mp3",
      "durationSec": 85.97
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-intrusive-thoughts/michael.mp3",
      "durationSec": 94.5
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-intrusive-thoughts/george.mp3",
      "durationSec": 89.8
    }
  },
  "lesson-impatience-waiting": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-impatience-waiting/clara.mp3",
      "durationSec": 85.38
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-impatience-waiting/michael.mp3",
      "durationSec": 93.67
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-impatience-waiting/george.mp3",
      "durationSec": 90.08
    }
  },
  "lesson-accountability-honesty": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-accountability-honesty/clara.mp3",
      "durationSec": 80.92
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-accountability-honesty/michael.mp3",
      "durationSec": 88.88
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-accountability-honesty/george.mp3",
      "durationSec": 85.17
    }
  },
  "lesson-keeping-promises": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-keeping-promises/clara.mp3",
      "durationSec": 81.53
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-keeping-promises/michael.mp3",
      "durationSec": 90.05
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-keeping-promises/george.mp3",
      "durationSec": 85.92
    }
  },
  "lesson-teachable-correction": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-teachable-correction/clara.mp3",
      "durationSec": 84.8
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-teachable-correction/michael.mp3",
      "durationSec": 92.75
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-teachable-correction/george.mp3",
      "durationSec": 89.35
    }
  },
  "lesson-generous-justice": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-generous-justice/clara.mp3",
      "durationSec": 87.33
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-generous-justice/michael.mp3",
      "durationSec": 95.5
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-generous-justice/george.mp3",
      "durationSec": 91.83
    }
  },
  "lesson-scripture-memory": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-scripture-memory/clara.mp3",
      "durationSec": 76.45
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-scripture-memory/michael.mp3",
      "durationSec": 83.92
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-scripture-memory/george.mp3",
      "durationSec": 80.8
    }
  },
  "lesson-solitude-silence": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-solitude-silence/clara.mp3",
      "durationSec": 86.1
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-solitude-silence/michael.mp3",
      "durationSec": 94.95
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-solitude-silence/george.mp3",
      "durationSec": 89.42
    }
  },
  "lesson-waiting-seasons": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-waiting-seasons/clara.mp3",
      "durationSec": 79.85
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-waiting-seasons/michael.mp3",
      "durationSec": 88.28
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-waiting-seasons/george.mp3",
      "durationSec": 83.65
    }
  },
  "lesson-confession-relief": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-confession-relief/clara.mp3",
      "durationSec": 88.35
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-confession-relief/michael.mp3",
      "durationSec": 96.53
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-confession-relief/george.mp3",
      "durationSec": 92.58
    }
  },
  "lesson-holy-week-rhythm": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-holy-week-rhythm/clara.mp3",
      "durationSec": 85.53
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-holy-week-rhythm/george.mp3",
      "durationSec": 89.42
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-holy-week-rhythm/michael.mp3",
      "durationSec": 93.42
    }
  },
  "lesson-ethical-shortcuts": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-ethical-shortcuts/clara.mp3",
      "durationSec": 83.03
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-ethical-shortcuts/michael.mp3",
      "durationSec": 91.42
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-ethical-shortcuts/george.mp3",
      "durationSec": 87.03
    }
  },
  "lesson-unemployment-transition": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-unemployment-transition/clara.mp3",
      "durationSec": 87.5
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-unemployment-transition/michael.mp3",
      "durationSec": 96.2
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-unemployment-transition/george.mp3",
      "durationSec": 92.03
    }
  },
  "lesson-chronic-illness": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-chronic-illness/clara.mp3",
      "durationSec": 90.83
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-chronic-illness/michael.mp3",
      "durationSec": 99.42
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-chronic-illness/george.mp3",
      "durationSec": 93.08
    }
  },
  "lesson-retirement-finishing-well": {
    "clara": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-retirement-finishing-well/clara.mp3",
      "durationSec": 87.42
    },
    "michael": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-retirement-finishing-well/michael.mp3",
      "durationSec": 95.88
    },
    "george": {
      "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/lessons/lesson-retirement-finishing-well/george.mp3",
      "durationSec": 91.05
    }
  }
};
