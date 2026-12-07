export type NarratorVoiceId = 'clara' | 'michael' | 'george';

export interface StoryAudioTiming {
  beatIndex: number;
  startRatio: number;
  narrStartRatio: number;
  endRatio: number;
}

export interface StoryAudioVariant {
  url: string;
  durationSec: number;
  timings: StoryAudioTiming[];
}

export interface StoryAudioEntry {
  url: string;
  durationSec: number;
  voice?: string;
  timings: StoryAudioTiming[];
  variants?: Partial<Record<NarratorVoiceId, StoryAudioVariant>>;
}

export const STORY_AUDIO_BASE_URL = 'https://pub-b521244d963e491aa70558f42bce419f.r2.dev';

export const STORY_AUDIO_MANIFEST: Record<string, StoryAudioEntry> = {
  "story-noah-flood": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-noah-flood/clara.mp3",
    "durationSec": 362.55,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.05537,
        "narrStartRatio": 0.06282,
        "endRatio": 0.20901
      },
      {
        "beatIndex": 1,
        "startRatio": 0.21052,
        "narrStartRatio": 0.21756,
        "endRatio": 0.35209
      },
      {
        "beatIndex": 2,
        "startRatio": 0.35361,
        "narrStartRatio": 0.36167,
        "endRatio": 0.47573
      },
      {
        "beatIndex": 3,
        "startRatio": 0.47724,
        "narrStartRatio": 0.48607,
        "endRatio": 0.60936
      },
      {
        "beatIndex": 4,
        "startRatio": 0.61088,
        "narrStartRatio": 0.61805,
        "endRatio": 0.74093
      },
      {
        "beatIndex": 5,
        "startRatio": 0.74245,
        "narrStartRatio": 0.74866,
        "endRatio": 0.88477
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-noah-flood/clara.mp3",
        "durationSec": 362.55,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.05537,
            "narrStartRatio": 0.06282,
            "endRatio": 0.20901
          },
          {
            "beatIndex": 1,
            "startRatio": 0.21052,
            "narrStartRatio": 0.21756,
            "endRatio": 0.35209
          },
          {
            "beatIndex": 2,
            "startRatio": 0.35361,
            "narrStartRatio": 0.36167,
            "endRatio": 0.47573
          },
          {
            "beatIndex": 3,
            "startRatio": 0.47724,
            "narrStartRatio": 0.48607,
            "endRatio": 0.60936
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61088,
            "narrStartRatio": 0.61805,
            "endRatio": 0.74093
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74245,
            "narrStartRatio": 0.74866,
            "endRatio": 0.88477
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-noah-flood/michael.mp3",
        "durationSec": 396.7,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.05464,
            "narrStartRatio": 0.06245,
            "endRatio": 0.2086
          },
          {
            "beatIndex": 1,
            "startRatio": 0.20998,
            "narrStartRatio": 0.21717,
            "endRatio": 0.35134
          },
          {
            "beatIndex": 2,
            "startRatio": 0.35272,
            "narrStartRatio": 0.36123,
            "endRatio": 0.47586
          },
          {
            "beatIndex": 3,
            "startRatio": 0.47725,
            "narrStartRatio": 0.4867,
            "endRatio": 0.60915
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61054,
            "narrStartRatio": 0.61791,
            "endRatio": 0.74219
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74357,
            "narrStartRatio": 0.74994,
            "endRatio": 0.88518
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-noah-flood/george.mp3",
        "durationSec": 371.85,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.05674,
            "narrStartRatio": 0.06589,
            "endRatio": 0.20667
          },
          {
            "beatIndex": 1,
            "startRatio": 0.20815,
            "narrStartRatio": 0.21716,
            "endRatio": 0.34859
          },
          {
            "beatIndex": 2,
            "startRatio": 0.35007,
            "narrStartRatio": 0.36009,
            "endRatio": 0.47425
          },
          {
            "beatIndex": 3,
            "startRatio": 0.47573,
            "narrStartRatio": 0.48628,
            "endRatio": 0.60939
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61086,
            "narrStartRatio": 0.6192,
            "endRatio": 0.74277
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74425,
            "narrStartRatio": 0.75104,
            "endRatio": 0.88463
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-david-goliath": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-david-goliath/clara.mp3",
    "durationSec": 354.35,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.05581,
        "narrStartRatio": 0.0642,
        "endRatio": 0.20213
      },
      {
        "beatIndex": 1,
        "startRatio": 0.20368,
        "narrStartRatio": 0.21293,
        "endRatio": 0.34641
      },
      {
        "beatIndex": 2,
        "startRatio": 0.34796,
        "narrStartRatio": 0.35509,
        "endRatio": 0.49986
      },
      {
        "beatIndex": 3,
        "startRatio": 0.50141,
        "narrStartRatio": 0.50981,
        "endRatio": 0.62953
      },
      {
        "beatIndex": 4,
        "startRatio": 0.63109,
        "narrStartRatio": 0.63835,
        "endRatio": 0.78051
      },
      {
        "beatIndex": 5,
        "startRatio": 0.78207,
        "narrStartRatio": 0.79103,
        "endRatio": 0.89135
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-david-goliath/clara.mp3",
        "durationSec": 354.35,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.05581,
            "narrStartRatio": 0.0642,
            "endRatio": 0.20213
          },
          {
            "beatIndex": 1,
            "startRatio": 0.20368,
            "narrStartRatio": 0.21293,
            "endRatio": 0.34641
          },
          {
            "beatIndex": 2,
            "startRatio": 0.34796,
            "narrStartRatio": 0.35509,
            "endRatio": 0.49986
          },
          {
            "beatIndex": 3,
            "startRatio": 0.50141,
            "narrStartRatio": 0.50981,
            "endRatio": 0.62953
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63109,
            "narrStartRatio": 0.63835,
            "endRatio": 0.78051
          },
          {
            "beatIndex": 5,
            "startRatio": 0.78207,
            "narrStartRatio": 0.79103,
            "endRatio": 0.89135
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-david-goliath/michael.mp3",
        "durationSec": 388.98,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.05547,
            "narrStartRatio": 0.06408,
            "endRatio": 0.20188
          },
          {
            "beatIndex": 1,
            "startRatio": 0.20329,
            "narrStartRatio": 0.21235,
            "endRatio": 0.34546
          },
          {
            "beatIndex": 2,
            "startRatio": 0.34687,
            "narrStartRatio": 0.35433,
            "endRatio": 0.49913
          },
          {
            "beatIndex": 3,
            "startRatio": 0.50055,
            "narrStartRatio": 0.50935,
            "endRatio": 0.6278
          },
          {
            "beatIndex": 4,
            "startRatio": 0.62922,
            "narrStartRatio": 0.63706,
            "endRatio": 0.77987
          },
          {
            "beatIndex": 5,
            "startRatio": 0.78128,
            "narrStartRatio": 0.79073,
            "endRatio": 0.89074
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-david-goliath/george.mp3",
        "durationSec": 363.38,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.05724,
            "narrStartRatio": 0.06777,
            "endRatio": 0.20427
          },
          {
            "beatIndex": 1,
            "startRatio": 0.20578,
            "narrStartRatio": 0.21589,
            "endRatio": 0.34826
          },
          {
            "beatIndex": 2,
            "startRatio": 0.34978,
            "narrStartRatio": 0.35851,
            "endRatio": 0.49818
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49969,
            "narrStartRatio": 0.50946,
            "endRatio": 0.63075
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63227,
            "narrStartRatio": 0.64183,
            "endRatio": 0.78363
          },
          {
            "beatIndex": 5,
            "startRatio": 0.78514,
            "narrStartRatio": 0.7956,
            "endRatio": 0.89412
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-daniel-lions": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-daniel-lions/clara.mp3",
    "durationSec": 320.95,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.06099,
        "narrStartRatio": 0.0701,
        "endRatio": 0.1899
      },
      {
        "beatIndex": 1,
        "startRatio": 0.19162,
        "narrStartRatio": 0.20167,
        "endRatio": 0.32856
      },
      {
        "beatIndex": 2,
        "startRatio": 0.33027,
        "narrStartRatio": 0.33954,
        "endRatio": 0.48723
      },
      {
        "beatIndex": 3,
        "startRatio": 0.48894,
        "narrStartRatio": 0.49844,
        "endRatio": 0.62035
      },
      {
        "beatIndex": 4,
        "startRatio": 0.62206,
        "narrStartRatio": 0.63047,
        "endRatio": 0.75175
      },
      {
        "beatIndex": 5,
        "startRatio": 0.75347,
        "narrStartRatio": 0.76538,
        "endRatio": 0.88098
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-daniel-lions/clara.mp3",
        "durationSec": 320.95,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.06099,
            "narrStartRatio": 0.0701,
            "endRatio": 0.1899
          },
          {
            "beatIndex": 1,
            "startRatio": 0.19162,
            "narrStartRatio": 0.20167,
            "endRatio": 0.32856
          },
          {
            "beatIndex": 2,
            "startRatio": 0.33027,
            "narrStartRatio": 0.33954,
            "endRatio": 0.48723
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48894,
            "narrStartRatio": 0.49844,
            "endRatio": 0.62035
          },
          {
            "beatIndex": 4,
            "startRatio": 0.62206,
            "narrStartRatio": 0.63047,
            "endRatio": 0.75175
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75347,
            "narrStartRatio": 0.76538,
            "endRatio": 0.88098
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-daniel-lions/michael.mp3",
        "durationSec": 354.88,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.05974,
            "narrStartRatio": 0.06897,
            "endRatio": 0.18915
          },
          {
            "beatIndex": 1,
            "startRatio": 0.1907,
            "narrStartRatio": 0.20063,
            "endRatio": 0.32814
          },
          {
            "beatIndex": 2,
            "startRatio": 0.32969,
            "narrStartRatio": 0.33899,
            "endRatio": 0.4851
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48665,
            "narrStartRatio": 0.49644,
            "endRatio": 0.61944
          },
          {
            "beatIndex": 4,
            "startRatio": 0.62099,
            "narrStartRatio": 0.62973,
            "endRatio": 0.75217
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75372,
            "narrStartRatio": 0.76569,
            "endRatio": 0.88059
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-daniel-lions/george.mp3",
        "durationSec": 332.88,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.06091,
            "narrStartRatio": 0.0718,
            "endRatio": 0.19317
          },
          {
            "beatIndex": 1,
            "startRatio": 0.19482,
            "narrStartRatio": 0.20638,
            "endRatio": 0.33383
          },
          {
            "beatIndex": 2,
            "startRatio": 0.33549,
            "narrStartRatio": 0.346,
            "endRatio": 0.4884
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49005,
            "narrStartRatio": 0.50101,
            "endRatio": 0.62373
          },
          {
            "beatIndex": 4,
            "startRatio": 0.62538,
            "narrStartRatio": 0.63545,
            "endRatio": 0.75419
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75584,
            "narrStartRatio": 0.76891,
            "endRatio": 0.88299
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-good-samaritan": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-good-samaritan/clara.mp3",
    "durationSec": 305.27,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.06216,
        "narrStartRatio": 0.07141,
        "endRatio": 0.21047
      },
      {
        "beatIndex": 1,
        "startRatio": 0.21227,
        "narrStartRatio": 0.22218,
        "endRatio": 0.33167
      },
      {
        "beatIndex": 2,
        "startRatio": 0.33347,
        "narrStartRatio": 0.34281,
        "endRatio": 0.46671
      },
      {
        "beatIndex": 3,
        "startRatio": 0.46851,
        "narrStartRatio": 0.47875,
        "endRatio": 0.60871
      },
      {
        "beatIndex": 4,
        "startRatio": 0.61052,
        "narrStartRatio": 0.61887,
        "endRatio": 0.72721
      },
      {
        "beatIndex": 5,
        "startRatio": 0.72901,
        "narrStartRatio": 0.73966,
        "endRatio": 0.87994
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-good-samaritan/clara.mp3",
        "durationSec": 305.27,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.06216,
            "narrStartRatio": 0.07141,
            "endRatio": 0.21047
          },
          {
            "beatIndex": 1,
            "startRatio": 0.21227,
            "narrStartRatio": 0.22218,
            "endRatio": 0.33167
          },
          {
            "beatIndex": 2,
            "startRatio": 0.33347,
            "narrStartRatio": 0.34281,
            "endRatio": 0.46671
          },
          {
            "beatIndex": 3,
            "startRatio": 0.46851,
            "narrStartRatio": 0.47875,
            "endRatio": 0.60871
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61052,
            "narrStartRatio": 0.61887,
            "endRatio": 0.72721
          },
          {
            "beatIndex": 5,
            "startRatio": 0.72901,
            "narrStartRatio": 0.73966,
            "endRatio": 0.87994
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-good-samaritan/michael.mp3",
        "durationSec": 335.32,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.06203,
            "narrStartRatio": 0.0715,
            "endRatio": 0.21084
          },
          {
            "beatIndex": 1,
            "startRatio": 0.21248,
            "narrStartRatio": 0.22269,
            "endRatio": 0.33326
          },
          {
            "beatIndex": 2,
            "startRatio": 0.3349,
            "narrStartRatio": 0.34474,
            "endRatio": 0.46902
          },
          {
            "beatIndex": 3,
            "startRatio": 0.47066,
            "narrStartRatio": 0.48117,
            "endRatio": 0.61105
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61269,
            "narrStartRatio": 0.62134,
            "endRatio": 0.72922
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73086,
            "narrStartRatio": 0.74174,
            "endRatio": 0.88161
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-good-samaritan/george.mp3",
        "durationSec": 317.62,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.06179,
            "narrStartRatio": 0.07304,
            "endRatio": 0.21055
          },
          {
            "beatIndex": 1,
            "startRatio": 0.21228,
            "narrStartRatio": 0.22385,
            "endRatio": 0.33648
          },
          {
            "beatIndex": 2,
            "startRatio": 0.33821,
            "narrStartRatio": 0.34923,
            "endRatio": 0.46958
          },
          {
            "beatIndex": 3,
            "startRatio": 0.47131,
            "narrStartRatio": 0.48367,
            "endRatio": 0.6144
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61614,
            "narrStartRatio": 0.6259,
            "endRatio": 0.73491
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73664,
            "narrStartRatio": 0.74852,
            "endRatio": 0.88398
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-prodigal-son": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-prodigal-son/clara.mp3",
    "durationSec": 315.85,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.05865,
        "narrStartRatio": 0.06688,
        "endRatio": 0.21173
      },
      {
        "beatIndex": 1,
        "startRatio": 0.21347,
        "narrStartRatio": 0.22265,
        "endRatio": 0.34423
      },
      {
        "beatIndex": 2,
        "startRatio": 0.34597,
        "narrStartRatio": 0.35523,
        "endRatio": 0.50317
      },
      {
        "beatIndex": 3,
        "startRatio": 0.50491,
        "narrStartRatio": 0.51512,
        "endRatio": 0.63005
      },
      {
        "beatIndex": 4,
        "startRatio": 0.63179,
        "narrStartRatio": 0.64224,
        "endRatio": 0.75186
      },
      {
        "beatIndex": 5,
        "startRatio": 0.7536,
        "narrStartRatio": 0.76334,
        "endRatio": 0.87787
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-prodigal-son/clara.mp3",
        "durationSec": 315.85,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.05865,
            "narrStartRatio": 0.06688,
            "endRatio": 0.21173
          },
          {
            "beatIndex": 1,
            "startRatio": 0.21347,
            "narrStartRatio": 0.22265,
            "endRatio": 0.34423
          },
          {
            "beatIndex": 2,
            "startRatio": 0.34597,
            "narrStartRatio": 0.35523,
            "endRatio": 0.50317
          },
          {
            "beatIndex": 3,
            "startRatio": 0.50491,
            "narrStartRatio": 0.51512,
            "endRatio": 0.63005
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63179,
            "narrStartRatio": 0.64224,
            "endRatio": 0.75186
          },
          {
            "beatIndex": 5,
            "startRatio": 0.7536,
            "narrStartRatio": 0.76334,
            "endRatio": 0.87787
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-prodigal-son/michael.mp3",
        "durationSec": 346.95,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.05808,
            "narrStartRatio": 0.06665,
            "endRatio": 0.21069
          },
          {
            "beatIndex": 1,
            "startRatio": 0.21228,
            "narrStartRatio": 0.22172,
            "endRatio": 0.34342
          },
          {
            "beatIndex": 2,
            "startRatio": 0.34501,
            "narrStartRatio": 0.35466,
            "endRatio": 0.50252
          },
          {
            "beatIndex": 3,
            "startRatio": 0.50411,
            "narrStartRatio": 0.51477,
            "endRatio": 0.62848
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63006,
            "narrStartRatio": 0.64094,
            "endRatio": 0.74989
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75148,
            "narrStartRatio": 0.76135,
            "endRatio": 0.87707
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-prodigal-son/george.mp3",
        "durationSec": 329.7,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.05907,
            "narrStartRatio": 0.0684,
            "endRatio": 0.21042
          },
          {
            "beatIndex": 1,
            "startRatio": 0.21209,
            "narrStartRatio": 0.22293,
            "endRatio": 0.34251
          },
          {
            "beatIndex": 2,
            "startRatio": 0.34418,
            "narrStartRatio": 0.35502,
            "endRatio": 0.49591
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49757,
            "narrStartRatio": 0.50948,
            "endRatio": 0.6242
          },
          {
            "beatIndex": 4,
            "startRatio": 0.62587,
            "narrStartRatio": 0.638,
            "endRatio": 0.74735
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74901,
            "narrStartRatio": 0.76016,
            "endRatio": 0.87413
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-red-sea": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-red-sea/clara.mp3",
    "durationSec": 318.48,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.06413,
        "narrStartRatio": 0.07206,
        "endRatio": 0.19091
      },
      {
        "beatIndex": 1,
        "startRatio": 0.19264,
        "narrStartRatio": 0.20151,
        "endRatio": 0.33857
      },
      {
        "beatIndex": 2,
        "startRatio": 0.34029,
        "narrStartRatio": 0.34932,
        "endRatio": 0.502
      },
      {
        "beatIndex": 3,
        "startRatio": 0.50373,
        "narrStartRatio": 0.51119,
        "endRatio": 0.6232
      },
      {
        "beatIndex": 4,
        "startRatio": 0.62493,
        "narrStartRatio": 0.63294,
        "endRatio": 0.76089
      },
      {
        "beatIndex": 5,
        "startRatio": 0.76262,
        "narrStartRatio": 0.77039,
        "endRatio": 0.88343
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-red-sea/clara.mp3",
        "durationSec": 318.48,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.06413,
            "narrStartRatio": 0.07206,
            "endRatio": 0.19091
          },
          {
            "beatIndex": 1,
            "startRatio": 0.19264,
            "narrStartRatio": 0.20151,
            "endRatio": 0.33857
          },
          {
            "beatIndex": 2,
            "startRatio": 0.34029,
            "narrStartRatio": 0.34932,
            "endRatio": 0.502
          },
          {
            "beatIndex": 3,
            "startRatio": 0.50373,
            "narrStartRatio": 0.51119,
            "endRatio": 0.6232
          },
          {
            "beatIndex": 4,
            "startRatio": 0.62493,
            "narrStartRatio": 0.63294,
            "endRatio": 0.76089
          },
          {
            "beatIndex": 5,
            "startRatio": 0.76262,
            "narrStartRatio": 0.77039,
            "endRatio": 0.88343
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-red-sea/michael.mp3",
        "durationSec": 350.5,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.06348,
            "narrStartRatio": 0.0719,
            "endRatio": 0.18973
          },
          {
            "beatIndex": 1,
            "startRatio": 0.1913,
            "narrStartRatio": 0.20057,
            "endRatio": 0.33787
          },
          {
            "beatIndex": 2,
            "startRatio": 0.33944,
            "narrStartRatio": 0.34879,
            "endRatio": 0.50143
          },
          {
            "beatIndex": 3,
            "startRatio": 0.503,
            "narrStartRatio": 0.51091,
            "endRatio": 0.62261
          },
          {
            "beatIndex": 4,
            "startRatio": 0.62418,
            "narrStartRatio": 0.63245,
            "endRatio": 0.76056
          },
          {
            "beatIndex": 5,
            "startRatio": 0.76213,
            "narrStartRatio": 0.77011,
            "endRatio": 0.88417
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-red-sea/george.mp3",
        "durationSec": 333.07,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.06387,
            "narrStartRatio": 0.07378,
            "endRatio": 0.19057
          },
          {
            "beatIndex": 1,
            "startRatio": 0.19222,
            "narrStartRatio": 0.20288,
            "endRatio": 0.33536
          },
          {
            "beatIndex": 2,
            "startRatio": 0.33701,
            "narrStartRatio": 0.34774,
            "endRatio": 0.49673
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49839,
            "narrStartRatio": 0.50724,
            "endRatio": 0.62043
          },
          {
            "beatIndex": 4,
            "startRatio": 0.62208,
            "narrStartRatio": 0.63199,
            "endRatio": 0.75711
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75876,
            "narrStartRatio": 0.76815,
            "endRatio": 0.88756
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-jonah-fish": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-jonah-fish/clara.mp3",
    "durationSec": 313.23,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.06465,
        "narrStartRatio": 0.07327,
        "endRatio": 0.20026
      },
      {
        "beatIndex": 1,
        "startRatio": 0.20201,
        "narrStartRatio": 0.21223,
        "endRatio": 0.35478
      },
      {
        "beatIndex": 2,
        "startRatio": 0.35653,
        "narrStartRatio": 0.36611,
        "endRatio": 0.47713
      },
      {
        "beatIndex": 3,
        "startRatio": 0.47889,
        "narrStartRatio": 0.48743,
        "endRatio": 0.59638
      },
      {
        "beatIndex": 4,
        "startRatio": 0.59813,
        "narrStartRatio": 0.60771,
        "endRatio": 0.7315
      },
      {
        "beatIndex": 5,
        "startRatio": 0.73326,
        "narrStartRatio": 0.74324,
        "endRatio": 0.87477
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-jonah-fish/clara.mp3",
        "durationSec": 313.23,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.06465,
            "narrStartRatio": 0.07327,
            "endRatio": 0.20026
          },
          {
            "beatIndex": 1,
            "startRatio": 0.20201,
            "narrStartRatio": 0.21223,
            "endRatio": 0.35478
          },
          {
            "beatIndex": 2,
            "startRatio": 0.35653,
            "narrStartRatio": 0.36611,
            "endRatio": 0.47713
          },
          {
            "beatIndex": 3,
            "startRatio": 0.47889,
            "narrStartRatio": 0.48743,
            "endRatio": 0.59638
          },
          {
            "beatIndex": 4,
            "startRatio": 0.59813,
            "narrStartRatio": 0.60771,
            "endRatio": 0.7315
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73326,
            "narrStartRatio": 0.74324,
            "endRatio": 0.87477
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-jonah-fish/michael.mp3",
        "durationSec": 344.23,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.06435,
            "narrStartRatio": 0.07343,
            "endRatio": 0.19922
          },
          {
            "beatIndex": 1,
            "startRatio": 0.20081,
            "narrStartRatio": 0.21113,
            "endRatio": 0.35355
          },
          {
            "beatIndex": 2,
            "startRatio": 0.35515,
            "narrStartRatio": 0.36502,
            "endRatio": 0.47629
          },
          {
            "beatIndex": 3,
            "startRatio": 0.47789,
            "narrStartRatio": 0.48711,
            "endRatio": 0.5967
          },
          {
            "beatIndex": 4,
            "startRatio": 0.5983,
            "narrStartRatio": 0.6084,
            "endRatio": 0.73114
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73273,
            "narrStartRatio": 0.74334,
            "endRatio": 0.87537
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-jonah-fish/george.mp3",
        "durationSec": 321.48,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.0654,
            "narrStartRatio": 0.07551,
            "endRatio": 0.20064
          },
          {
            "beatIndex": 1,
            "startRatio": 0.20235,
            "narrStartRatio": 0.21448,
            "endRatio": 0.35423
          },
          {
            "beatIndex": 2,
            "startRatio": 0.35594,
            "narrStartRatio": 0.3676,
            "endRatio": 0.47523
          },
          {
            "beatIndex": 3,
            "startRatio": 0.47694,
            "narrStartRatio": 0.48814,
            "endRatio": 0.5967
          },
          {
            "beatIndex": 4,
            "startRatio": 0.59841,
            "narrStartRatio": 0.60961,
            "endRatio": 0.73365
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73536,
            "narrStartRatio": 0.74765,
            "endRatio": 0.87682
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-queen-esther": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-queen-esther/clara.mp3",
    "durationSec": 299.52,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.06477,
        "narrStartRatio": 0.07328,
        "endRatio": 0.23262
      },
      {
        "beatIndex": 1,
        "startRatio": 0.23445,
        "narrStartRatio": 0.24531,
        "endRatio": 0.38169
      },
      {
        "beatIndex": 2,
        "startRatio": 0.38352,
        "narrStartRatio": 0.39312,
        "endRatio": 0.48276
      },
      {
        "beatIndex": 3,
        "startRatio": 0.4846,
        "narrStartRatio": 0.49345,
        "endRatio": 0.60955
      },
      {
        "beatIndex": 4,
        "startRatio": 0.61138,
        "narrStartRatio": 0.62157,
        "endRatio": 0.75344
      },
      {
        "beatIndex": 5,
        "startRatio": 0.75528,
        "narrStartRatio": 0.76613,
        "endRatio": 0.87747
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-queen-esther/clara.mp3",
        "durationSec": 299.52,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.06477,
            "narrStartRatio": 0.07328,
            "endRatio": 0.23262
          },
          {
            "beatIndex": 1,
            "startRatio": 0.23445,
            "narrStartRatio": 0.24531,
            "endRatio": 0.38169
          },
          {
            "beatIndex": 2,
            "startRatio": 0.38352,
            "narrStartRatio": 0.39312,
            "endRatio": 0.48276
          },
          {
            "beatIndex": 3,
            "startRatio": 0.4846,
            "narrStartRatio": 0.49345,
            "endRatio": 0.60955
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61138,
            "narrStartRatio": 0.62157,
            "endRatio": 0.75344
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75528,
            "narrStartRatio": 0.76613,
            "endRatio": 0.87747
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-queen-esther/michael.mp3",
        "durationSec": 328.6,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.06345,
            "narrStartRatio": 0.07228,
            "endRatio": 0.23022
          },
          {
            "beatIndex": 1,
            "startRatio": 0.23189,
            "narrStartRatio": 0.24292,
            "endRatio": 0.38017
          },
          {
            "beatIndex": 2,
            "startRatio": 0.38185,
            "narrStartRatio": 0.39197,
            "endRatio": 0.4809
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48258,
            "narrStartRatio": 0.49163,
            "endRatio": 0.60788
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60956,
            "narrStartRatio": 0.6196,
            "endRatio": 0.75426
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75593,
            "narrStartRatio": 0.76704,
            "endRatio": 0.87789
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-queen-esther/george.mp3",
        "durationSec": 309.27,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.06507,
            "narrStartRatio": 0.07469,
            "endRatio": 0.23208
          },
          {
            "beatIndex": 1,
            "startRatio": 0.23385,
            "narrStartRatio": 0.24654,
            "endRatio": 0.37968
          },
          {
            "beatIndex": 2,
            "startRatio": 0.38146,
            "narrStartRatio": 0.39294,
            "endRatio": 0.48129
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48307,
            "narrStartRatio": 0.49349,
            "endRatio": 0.60674
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60852,
            "narrStartRatio": 0.62048,
            "endRatio": 0.75095
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75273,
            "narrStartRatio": 0.7655,
            "endRatio": 0.87996
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-feeding-5000": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-feeding-5000/clara.mp3",
    "durationSec": 269.25,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.07502,
        "narrStartRatio": 0.08858,
        "endRatio": 0.23955
      },
      {
        "beatIndex": 1,
        "startRatio": 0.2416,
        "narrStartRatio": 0.25385,
        "endRatio": 0.38589
      },
      {
        "beatIndex": 2,
        "startRatio": 0.38793,
        "narrStartRatio": 0.39861,
        "endRatio": 0.50771
      },
      {
        "beatIndex": 3,
        "startRatio": 0.50975,
        "narrStartRatio": 0.52228,
        "endRatio": 0.63398
      },
      {
        "beatIndex": 4,
        "startRatio": 0.63603,
        "narrStartRatio": 0.64661,
        "endRatio": 0.7507
      },
      {
        "beatIndex": 5,
        "startRatio": 0.75274,
        "narrStartRatio": 0.7637,
        "endRatio": 0.86221
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-feeding-5000/clara.mp3",
        "durationSec": 269.25,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.07502,
            "narrStartRatio": 0.08858,
            "endRatio": 0.23955
          },
          {
            "beatIndex": 1,
            "startRatio": 0.2416,
            "narrStartRatio": 0.25385,
            "endRatio": 0.38589
          },
          {
            "beatIndex": 2,
            "startRatio": 0.38793,
            "narrStartRatio": 0.39861,
            "endRatio": 0.50771
          },
          {
            "beatIndex": 3,
            "startRatio": 0.50975,
            "narrStartRatio": 0.52228,
            "endRatio": 0.63398
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63603,
            "narrStartRatio": 0.64661,
            "endRatio": 0.7507
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75274,
            "narrStartRatio": 0.7637,
            "endRatio": 0.86221
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-feeding-5000/michael.mp3",
        "durationSec": 295.8,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.07395,
            "narrStartRatio": 0.08773,
            "endRatio": 0.23724
          },
          {
            "beatIndex": 1,
            "startRatio": 0.2391,
            "narrStartRatio": 0.25161,
            "endRatio": 0.38523
          },
          {
            "beatIndex": 2,
            "startRatio": 0.38709,
            "narrStartRatio": 0.39807,
            "endRatio": 0.50642
          },
          {
            "beatIndex": 3,
            "startRatio": 0.50828,
            "narrStartRatio": 0.52121,
            "endRatio": 0.63311
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63497,
            "narrStartRatio": 0.64579,
            "endRatio": 0.74949
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75135,
            "narrStartRatio": 0.76251,
            "endRatio": 0.86105
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-feeding-5000/george.mp3",
        "durationSec": 273.73,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.07535,
            "narrStartRatio": 0.09142,
            "endRatio": 0.23856
          },
          {
            "beatIndex": 1,
            "startRatio": 0.24057,
            "narrStartRatio": 0.25491,
            "endRatio": 0.38889
          },
          {
            "beatIndex": 2,
            "startRatio": 0.3909,
            "narrStartRatio": 0.40387,
            "endRatio": 0.51
          },
          {
            "beatIndex": 3,
            "startRatio": 0.51201,
            "narrStartRatio": 0.52745,
            "endRatio": 0.6344
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63641,
            "narrStartRatio": 0.6491,
            "endRatio": 0.75112
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75313,
            "narrStartRatio": 0.76591,
            "endRatio": 0.86346
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-parable-sower": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-parable-sower/clara.mp3",
    "durationSec": 288.12,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.0682,
        "narrStartRatio": 0.07852,
        "endRatio": 0.21241
      },
      {
        "beatIndex": 1,
        "startRatio": 0.21432,
        "narrStartRatio": 0.22412,
        "endRatio": 0.32503
      },
      {
        "beatIndex": 2,
        "startRatio": 0.32694,
        "narrStartRatio": 0.33718,
        "endRatio": 0.45232
      },
      {
        "beatIndex": 3,
        "startRatio": 0.45423,
        "narrStartRatio": 0.46317,
        "endRatio": 0.59714
      },
      {
        "beatIndex": 4,
        "startRatio": 0.59905,
        "narrStartRatio": 0.60859,
        "endRatio": 0.73145
      },
      {
        "beatIndex": 5,
        "startRatio": 0.73336,
        "narrStartRatio": 0.74438,
        "endRatio": 0.86898
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-parable-sower/clara.mp3",
        "durationSec": 288.12,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.0682,
            "narrStartRatio": 0.07852,
            "endRatio": 0.21241
          },
          {
            "beatIndex": 1,
            "startRatio": 0.21432,
            "narrStartRatio": 0.22412,
            "endRatio": 0.32503
          },
          {
            "beatIndex": 2,
            "startRatio": 0.32694,
            "narrStartRatio": 0.33718,
            "endRatio": 0.45232
          },
          {
            "beatIndex": 3,
            "startRatio": 0.45423,
            "narrStartRatio": 0.46317,
            "endRatio": 0.59714
          },
          {
            "beatIndex": 4,
            "startRatio": 0.59905,
            "narrStartRatio": 0.60859,
            "endRatio": 0.73145
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73336,
            "narrStartRatio": 0.74438,
            "endRatio": 0.86898
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-parable-sower/michael.mp3",
        "durationSec": 317.55,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.06889,
            "narrStartRatio": 0.07952,
            "endRatio": 0.21178
          },
          {
            "beatIndex": 1,
            "startRatio": 0.21351,
            "narrStartRatio": 0.22351,
            "endRatio": 0.32601
          },
          {
            "beatIndex": 2,
            "startRatio": 0.32774,
            "narrStartRatio": 0.33845,
            "endRatio": 0.45213
          },
          {
            "beatIndex": 3,
            "startRatio": 0.45387,
            "narrStartRatio": 0.46292,
            "endRatio": 0.59589
          },
          {
            "beatIndex": 4,
            "startRatio": 0.59762,
            "narrStartRatio": 0.60754,
            "endRatio": 0.73091
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73264,
            "narrStartRatio": 0.74374,
            "endRatio": 0.86758
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-parable-sower/george.mp3",
        "durationSec": 298.15,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.06943,
            "narrStartRatio": 0.08175,
            "endRatio": 0.21466
          },
          {
            "beatIndex": 1,
            "startRatio": 0.2165,
            "narrStartRatio": 0.22816,
            "endRatio": 0.32626
          },
          {
            "beatIndex": 2,
            "startRatio": 0.32811,
            "narrStartRatio": 0.34018,
            "endRatio": 0.45631
          },
          {
            "beatIndex": 3,
            "startRatio": 0.45816,
            "narrStartRatio": 0.46889,
            "endRatio": 0.60045
          },
          {
            "beatIndex": 4,
            "startRatio": 0.6023,
            "narrStartRatio": 0.61303,
            "endRatio": 0.7357
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73755,
            "narrStartRatio": 0.75038,
            "endRatio": 0.87045
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-joseph-coat": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-joseph-coat/clara.mp3",
    "durationSec": 330.95,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.06383,
        "narrStartRatio": 0.07282,
        "endRatio": 0.21544
      },
      {
        "beatIndex": 1,
        "startRatio": 0.2171,
        "narrStartRatio": 0.22753,
        "endRatio": 0.34469
      },
      {
        "beatIndex": 2,
        "startRatio": 0.34635,
        "narrStartRatio": 0.35647,
        "endRatio": 0.48738
      },
      {
        "beatIndex": 3,
        "startRatio": 0.48905,
        "narrStartRatio": 0.4994,
        "endRatio": 0.60991
      },
      {
        "beatIndex": 4,
        "startRatio": 0.61157,
        "narrStartRatio": 0.62034,
        "endRatio": 0.74392
      },
      {
        "beatIndex": 5,
        "startRatio": 0.74558,
        "narrStartRatio": 0.75344,
        "endRatio": 0.88503
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-joseph-coat/clara.mp3",
        "durationSec": 330.95,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.06383,
            "narrStartRatio": 0.07282,
            "endRatio": 0.21544
          },
          {
            "beatIndex": 1,
            "startRatio": 0.2171,
            "narrStartRatio": 0.22753,
            "endRatio": 0.34469
          },
          {
            "beatIndex": 2,
            "startRatio": 0.34635,
            "narrStartRatio": 0.35647,
            "endRatio": 0.48738
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48905,
            "narrStartRatio": 0.4994,
            "endRatio": 0.60991
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61157,
            "narrStartRatio": 0.62034,
            "endRatio": 0.74392
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74558,
            "narrStartRatio": 0.75344,
            "endRatio": 0.88503
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-joseph-coat/michael.mp3",
        "durationSec": 364.2,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.06267,
            "narrStartRatio": 0.07194,
            "endRatio": 0.21506
          },
          {
            "beatIndex": 1,
            "startRatio": 0.21657,
            "narrStartRatio": 0.22721,
            "endRatio": 0.34342
          },
          {
            "beatIndex": 2,
            "startRatio": 0.34493,
            "narrStartRatio": 0.35482,
            "endRatio": 0.48696
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48847,
            "narrStartRatio": 0.49911,
            "endRatio": 0.61107
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61258,
            "narrStartRatio": 0.6215,
            "endRatio": 0.74348
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74499,
            "narrStartRatio": 0.75268,
            "endRatio": 0.88447
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-joseph-coat/george.mp3",
        "durationSec": 341.9,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.06347,
            "narrStartRatio": 0.07436,
            "endRatio": 0.21512
          },
          {
            "beatIndex": 1,
            "startRatio": 0.21673,
            "narrStartRatio": 0.2285,
            "endRatio": 0.34557
          },
          {
            "beatIndex": 2,
            "startRatio": 0.34718,
            "narrStartRatio": 0.3591,
            "endRatio": 0.48859
          },
          {
            "beatIndex": 3,
            "startRatio": 0.4902,
            "narrStartRatio": 0.50212,
            "endRatio": 0.61451
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61612,
            "narrStartRatio": 0.62701,
            "endRatio": 0.74751
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74912,
            "narrStartRatio": 0.75826,
            "endRatio": 0.88747
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-ruth-naomi": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-ruth-naomi/clara.mp3",
    "durationSec": 315.85,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.0687,
        "narrStartRatio": 0.07686,
        "endRatio": 0.22257
      },
      {
        "beatIndex": 1,
        "startRatio": 0.22432,
        "narrStartRatio": 0.23334,
        "endRatio": 0.35444
      },
      {
        "beatIndex": 2,
        "startRatio": 0.35618,
        "narrStartRatio": 0.36449,
        "endRatio": 0.49652
      },
      {
        "beatIndex": 3,
        "startRatio": 0.49826,
        "narrStartRatio": 0.50886,
        "endRatio": 0.63598
      },
      {
        "beatIndex": 4,
        "startRatio": 0.63772,
        "narrStartRatio": 0.6473,
        "endRatio": 0.74339
      },
      {
        "beatIndex": 5,
        "startRatio": 0.74513,
        "narrStartRatio": 0.75566,
        "endRatio": 0.88278
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-ruth-naomi/clara.mp3",
        "durationSec": 315.85,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.0687,
            "narrStartRatio": 0.07686,
            "endRatio": 0.22257
          },
          {
            "beatIndex": 1,
            "startRatio": 0.22432,
            "narrStartRatio": 0.23334,
            "endRatio": 0.35444
          },
          {
            "beatIndex": 2,
            "startRatio": 0.35618,
            "narrStartRatio": 0.36449,
            "endRatio": 0.49652
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49826,
            "narrStartRatio": 0.50886,
            "endRatio": 0.63598
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63772,
            "narrStartRatio": 0.6473,
            "endRatio": 0.74339
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74513,
            "narrStartRatio": 0.75566,
            "endRatio": 0.88278
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-ruth-naomi/michael.mp3",
        "durationSec": 347.43,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.06757,
            "narrStartRatio": 0.07599,
            "endRatio": 0.22293
          },
          {
            "beatIndex": 1,
            "startRatio": 0.22451,
            "narrStartRatio": 0.23372,
            "endRatio": 0.35411
          },
          {
            "beatIndex": 2,
            "startRatio": 0.35569,
            "narrStartRatio": 0.36454,
            "endRatio": 0.49716
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49874,
            "narrStartRatio": 0.50925,
            "endRatio": 0.63596
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63755,
            "narrStartRatio": 0.64712,
            "endRatio": 0.74289
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74448,
            "narrStartRatio": 0.75513,
            "endRatio": 0.88185
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-ruth-naomi/george.mp3",
        "durationSec": 325.2,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.06842,
            "narrStartRatio": 0.07726,
            "endRatio": 0.22286
          },
          {
            "beatIndex": 1,
            "startRatio": 0.22455,
            "narrStartRatio": 0.23524,
            "endRatio": 0.35763
          },
          {
            "beatIndex": 2,
            "startRatio": 0.35932,
            "narrStartRatio": 0.36946,
            "endRatio": 0.49977
          },
          {
            "beatIndex": 3,
            "startRatio": 0.50146,
            "narrStartRatio": 0.5133,
            "endRatio": 0.63784
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63953,
            "narrStartRatio": 0.65168,
            "endRatio": 0.74439
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74608,
            "narrStartRatio": 0.75876,
            "endRatio": 0.88215
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-walks-water": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-walks-water/clara.mp3",
    "durationSec": 276.77,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.07226,
        "narrStartRatio": 0.08301,
        "endRatio": 0.21931
      },
      {
        "beatIndex": 1,
        "startRatio": 0.2213,
        "narrStartRatio": 0.23313,
        "endRatio": 0.35995
      },
      {
        "beatIndex": 2,
        "startRatio": 0.36194,
        "narrStartRatio": 0.37097,
        "endRatio": 0.51802
      },
      {
        "beatIndex": 3,
        "startRatio": 0.52001,
        "narrStartRatio": 0.53021,
        "endRatio": 0.63364
      },
      {
        "beatIndex": 4,
        "startRatio": 0.63562,
        "narrStartRatio": 0.64701,
        "endRatio": 0.7526
      },
      {
        "beatIndex": 5,
        "startRatio": 0.75458,
        "narrStartRatio": 0.7656,
        "endRatio": 0.86496
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-walks-water/clara.mp3",
        "durationSec": 276.77,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.07226,
            "narrStartRatio": 0.08301,
            "endRatio": 0.21931
          },
          {
            "beatIndex": 1,
            "startRatio": 0.2213,
            "narrStartRatio": 0.23313,
            "endRatio": 0.35995
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36194,
            "narrStartRatio": 0.37097,
            "endRatio": 0.51802
          },
          {
            "beatIndex": 3,
            "startRatio": 0.52001,
            "narrStartRatio": 0.53021,
            "endRatio": 0.63364
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63562,
            "narrStartRatio": 0.64701,
            "endRatio": 0.7526
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75458,
            "narrStartRatio": 0.7656,
            "endRatio": 0.86496
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-walks-water/michael.mp3",
        "durationSec": 306.0,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.07247,
            "narrStartRatio": 0.08325,
            "endRatio": 0.21871
          },
          {
            "beatIndex": 1,
            "startRatio": 0.22051,
            "narrStartRatio": 0.23252,
            "endRatio": 0.35972
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36152,
            "narrStartRatio": 0.371,
            "endRatio": 0.51928
          },
          {
            "beatIndex": 3,
            "startRatio": 0.52108,
            "narrStartRatio": 0.53194,
            "endRatio": 0.63587
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63766,
            "narrStartRatio": 0.64918,
            "endRatio": 0.75278
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75458,
            "narrStartRatio": 0.76577,
            "endRatio": 0.86511
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-walks-water/george.mp3",
        "durationSec": 289.85,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.07237,
            "narrStartRatio": 0.08461,
            "endRatio": 0.22175
          },
          {
            "beatIndex": 1,
            "startRatio": 0.22365,
            "narrStartRatio": 0.23736,
            "endRatio": 0.36019
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36208,
            "narrStartRatio": 0.372,
            "endRatio": 0.51501
          },
          {
            "beatIndex": 3,
            "startRatio": 0.51691,
            "narrStartRatio": 0.52872,
            "endRatio": 0.62627
          },
          {
            "beatIndex": 4,
            "startRatio": 0.62817,
            "narrStartRatio": 0.64162,
            "endRatio": 0.7516
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75349,
            "narrStartRatio": 0.76626,
            "endRatio": 0.86114
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-lost-sheep": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-lost-sheep/clara.mp3",
    "durationSec": 269.77,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.07182,
        "narrStartRatio": 0.08312,
        "endRatio": 0.22435
      },
      {
        "beatIndex": 1,
        "startRatio": 0.22639,
        "narrStartRatio": 0.23705,
        "endRatio": 0.36577
      },
      {
        "beatIndex": 2,
        "startRatio": 0.36781,
        "narrStartRatio": 0.37828,
        "endRatio": 0.51256
      },
      {
        "beatIndex": 3,
        "startRatio": 0.5146,
        "narrStartRatio": 0.52581,
        "endRatio": 0.63451
      },
      {
        "beatIndex": 4,
        "startRatio": 0.63655,
        "narrStartRatio": 0.64869,
        "endRatio": 0.74321
      },
      {
        "beatIndex": 5,
        "startRatio": 0.74525,
        "narrStartRatio": 0.75795,
        "endRatio": 0.8647
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-lost-sheep/clara.mp3",
        "durationSec": 269.77,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.07182,
            "narrStartRatio": 0.08312,
            "endRatio": 0.22435
          },
          {
            "beatIndex": 1,
            "startRatio": 0.22639,
            "narrStartRatio": 0.23705,
            "endRatio": 0.36577
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36781,
            "narrStartRatio": 0.37828,
            "endRatio": 0.51256
          },
          {
            "beatIndex": 3,
            "startRatio": 0.5146,
            "narrStartRatio": 0.52581,
            "endRatio": 0.63451
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63655,
            "narrStartRatio": 0.64869,
            "endRatio": 0.74321
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74525,
            "narrStartRatio": 0.75795,
            "endRatio": 0.8647
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-lost-sheep/michael.mp3",
        "durationSec": 296.8,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.07151,
            "narrStartRatio": 0.08314,
            "endRatio": 0.22448
          },
          {
            "beatIndex": 1,
            "startRatio": 0.22633,
            "narrStartRatio": 0.23728,
            "endRatio": 0.36675
          },
          {
            "beatIndex": 2,
            "startRatio": 0.3686,
            "narrStartRatio": 0.37938,
            "endRatio": 0.51508
          },
          {
            "beatIndex": 3,
            "startRatio": 0.51693,
            "narrStartRatio": 0.52855,
            "endRatio": 0.6362
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63806,
            "narrStartRatio": 0.6501,
            "endRatio": 0.74292
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74478,
            "narrStartRatio": 0.75783,
            "endRatio": 0.86447
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-lost-sheep/george.mp3",
        "durationSec": 285.15,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.07189,
            "narrStartRatio": 0.08531,
            "endRatio": 0.22751
          },
          {
            "beatIndex": 1,
            "startRatio": 0.22944,
            "narrStartRatio": 0.24207,
            "endRatio": 0.36674
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36867,
            "narrStartRatio": 0.3812,
            "endRatio": 0.51455
          },
          {
            "beatIndex": 3,
            "startRatio": 0.51648,
            "narrStartRatio": 0.52998,
            "endRatio": 0.63116
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63309,
            "narrStartRatio": 0.64676,
            "endRatio": 0.73777
          },
          {
            "beatIndex": 5,
            "startRatio": 0.7397,
            "narrStartRatio": 0.75241,
            "endRatio": 0.87059
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-first-christmas": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-first-christmas/clara.mp3",
    "durationSec": 285.35,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.07561,
        "narrStartRatio": 0.08455,
        "endRatio": 0.22744
      },
      {
        "beatIndex": 1,
        "startRatio": 0.22937,
        "narrStartRatio": 0.24128,
        "endRatio": 0.36858
      },
      {
        "beatIndex": 2,
        "startRatio": 0.37051,
        "narrStartRatio": 0.38111,
        "endRatio": 0.51008
      },
      {
        "beatIndex": 3,
        "startRatio": 0.512,
        "narrStartRatio": 0.52234,
        "endRatio": 0.62564
      },
      {
        "beatIndex": 4,
        "startRatio": 0.62756,
        "narrStartRatio": 0.63711,
        "endRatio": 0.73252
      },
      {
        "beatIndex": 5,
        "startRatio": 0.73445,
        "narrStartRatio": 0.74426,
        "endRatio": 0.86517
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-first-christmas/clara.mp3",
        "durationSec": 285.35,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.07561,
            "narrStartRatio": 0.08455,
            "endRatio": 0.22744
          },
          {
            "beatIndex": 1,
            "startRatio": 0.22937,
            "narrStartRatio": 0.24128,
            "endRatio": 0.36858
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37051,
            "narrStartRatio": 0.38111,
            "endRatio": 0.51008
          },
          {
            "beatIndex": 3,
            "startRatio": 0.512,
            "narrStartRatio": 0.52234,
            "endRatio": 0.62564
          },
          {
            "beatIndex": 4,
            "startRatio": 0.62756,
            "narrStartRatio": 0.63711,
            "endRatio": 0.73252
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73445,
            "narrStartRatio": 0.74426,
            "endRatio": 0.86517
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-first-christmas/michael.mp3",
        "durationSec": 313.55,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.07327,
            "narrStartRatio": 0.083,
            "endRatio": 0.2258
          },
          {
            "beatIndex": 1,
            "startRatio": 0.22756,
            "narrStartRatio": 0.23967,
            "endRatio": 0.36605
          },
          {
            "beatIndex": 2,
            "startRatio": 0.3678,
            "narrStartRatio": 0.37905,
            "endRatio": 0.50757
          },
          {
            "beatIndex": 3,
            "startRatio": 0.50933,
            "narrStartRatio": 0.52025,
            "endRatio": 0.62438
          },
          {
            "beatIndex": 4,
            "startRatio": 0.62614,
            "narrStartRatio": 0.63602,
            "endRatio": 0.7329
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73465,
            "narrStartRatio": 0.74486,
            "endRatio": 0.86493
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-first-christmas/george.mp3",
        "durationSec": 298.27,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.07418,
            "narrStartRatio": 0.08516,
            "endRatio": 0.22974
          },
          {
            "beatIndex": 1,
            "startRatio": 0.23158,
            "narrStartRatio": 0.24625,
            "endRatio": 0.37331
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37516,
            "narrStartRatio": 0.38739,
            "endRatio": 0.51555
          },
          {
            "beatIndex": 3,
            "startRatio": 0.51739,
            "narrStartRatio": 0.53038,
            "endRatio": 0.62937
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63121,
            "narrStartRatio": 0.64219,
            "endRatio": 0.73489
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73674,
            "narrStartRatio": 0.74864,
            "endRatio": 0.86833
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-fiery-furnace": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-fiery-furnace/clara.mp3",
    "durationSec": 249.43,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.09031,
        "narrStartRatio": 0.10374,
        "endRatio": 0.22502
      },
      {
        "beatIndex": 1,
        "startRatio": 0.22722,
        "narrStartRatio": 0.23835,
        "endRatio": 0.35923
      },
      {
        "beatIndex": 2,
        "startRatio": 0.36143,
        "narrStartRatio": 0.37186,
        "endRatio": 0.49975
      },
      {
        "beatIndex": 3,
        "startRatio": 0.50195,
        "narrStartRatio": 0.51298,
        "endRatio": 0.61311
      },
      {
        "beatIndex": 4,
        "startRatio": 0.61532,
        "narrStartRatio": 0.62664,
        "endRatio": 0.7381
      },
      {
        "beatIndex": 5,
        "startRatio": 0.7403,
        "narrStartRatio": 0.75163,
        "endRatio": 0.85577
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-fiery-furnace/clara.mp3",
        "durationSec": 249.43,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.09031,
            "narrStartRatio": 0.10374,
            "endRatio": 0.22502
          },
          {
            "beatIndex": 1,
            "startRatio": 0.22722,
            "narrStartRatio": 0.23835,
            "endRatio": 0.35923
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36143,
            "narrStartRatio": 0.37186,
            "endRatio": 0.49975
          },
          {
            "beatIndex": 3,
            "startRatio": 0.50195,
            "narrStartRatio": 0.51298,
            "endRatio": 0.61311
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61532,
            "narrStartRatio": 0.62664,
            "endRatio": 0.7381
          },
          {
            "beatIndex": 5,
            "startRatio": 0.7403,
            "narrStartRatio": 0.75163,
            "endRatio": 0.85577
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-fiery-furnace/michael.mp3",
        "durationSec": 274.2,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.08953,
            "narrStartRatio": 0.10357,
            "endRatio": 0.22383
          },
          {
            "beatIndex": 1,
            "startRatio": 0.22584,
            "narrStartRatio": 0.23742,
            "endRatio": 0.3595
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36151,
            "narrStartRatio": 0.37208,
            "endRatio": 0.50128
          },
          {
            "beatIndex": 3,
            "startRatio": 0.50328,
            "narrStartRatio": 0.51468,
            "endRatio": 0.61379
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61579,
            "narrStartRatio": 0.62746,
            "endRatio": 0.73961
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74161,
            "narrStartRatio": 0.75274,
            "endRatio": 0.85768
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-fiery-furnace/george.mp3",
        "durationSec": 259.73,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.08836,
            "narrStartRatio": 0.10463,
            "endRatio": 0.23948
          },
          {
            "beatIndex": 1,
            "startRatio": 0.2416,
            "narrStartRatio": 0.25517,
            "endRatio": 0.36962
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37174,
            "narrStartRatio": 0.38406,
            "endRatio": 0.51208
          },
          {
            "beatIndex": 3,
            "startRatio": 0.5142,
            "narrStartRatio": 0.52681,
            "endRatio": 0.62412
          },
          {
            "beatIndex": 4,
            "startRatio": 0.62624,
            "narrStartRatio": 0.63991,
            "endRatio": 0.74637
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74848,
            "narrStartRatio": 0.76186,
            "endRatio": 0.86149
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-zacchaeus": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-zacchaeus/clara.mp3",
    "durationSec": 225.18,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.09326,
        "narrStartRatio": 0.10503,
        "endRatio": 0.23093
      },
      {
        "beatIndex": 1,
        "startRatio": 0.23337,
        "narrStartRatio": 0.24636,
        "endRatio": 0.35261
      },
      {
        "beatIndex": 2,
        "startRatio": 0.35506,
        "narrStartRatio": 0.36894,
        "endRatio": 0.48151
      },
      {
        "beatIndex": 3,
        "startRatio": 0.48396,
        "narrStartRatio": 0.49595,
        "endRatio": 0.60142
      },
      {
        "beatIndex": 4,
        "startRatio": 0.60386,
        "narrStartRatio": 0.61741,
        "endRatio": 0.72732
      },
      {
        "beatIndex": 5,
        "startRatio": 0.72977,
        "narrStartRatio": 0.7412,
        "endRatio": 0.84301
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-zacchaeus/clara.mp3",
        "durationSec": 225.18,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.09326,
            "narrStartRatio": 0.10503,
            "endRatio": 0.23093
          },
          {
            "beatIndex": 1,
            "startRatio": 0.23337,
            "narrStartRatio": 0.24636,
            "endRatio": 0.35261
          },
          {
            "beatIndex": 2,
            "startRatio": 0.35506,
            "narrStartRatio": 0.36894,
            "endRatio": 0.48151
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48396,
            "narrStartRatio": 0.49595,
            "endRatio": 0.60142
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60386,
            "narrStartRatio": 0.61741,
            "endRatio": 0.72732
          },
          {
            "beatIndex": 5,
            "startRatio": 0.72977,
            "narrStartRatio": 0.7412,
            "endRatio": 0.84301
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-zacchaeus/michael.mp3",
        "durationSec": 246.47,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.09291,
            "narrStartRatio": 0.10478,
            "endRatio": 0.22883
          },
          {
            "beatIndex": 1,
            "startRatio": 0.23106,
            "narrStartRatio": 0.24404,
            "endRatio": 0.34993
          },
          {
            "beatIndex": 2,
            "startRatio": 0.35217,
            "narrStartRatio": 0.36606,
            "endRatio": 0.48078
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48301,
            "narrStartRatio": 0.49528,
            "endRatio": 0.60128
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60351,
            "narrStartRatio": 0.6173,
            "endRatio": 0.72867
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73091,
            "narrStartRatio": 0.74247,
            "endRatio": 0.8442
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-zacchaeus/george.mp3",
        "durationSec": 231.88,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.09358,
            "narrStartRatio": 0.1076,
            "endRatio": 0.22792
          },
          {
            "beatIndex": 1,
            "startRatio": 0.2303,
            "narrStartRatio": 0.24604,
            "endRatio": 0.35094
          },
          {
            "beatIndex": 2,
            "startRatio": 0.35332,
            "narrStartRatio": 0.36916,
            "endRatio": 0.47914
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48151,
            "narrStartRatio": 0.49574,
            "endRatio": 0.59871
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60108,
            "narrStartRatio": 0.61725,
            "endRatio": 0.72712
          },
          {
            "beatIndex": 5,
            "startRatio": 0.72949,
            "narrStartRatio": 0.74329,
            "endRatio": 0.84323
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-paul-silas": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-paul-silas/clara.mp3",
    "durationSec": 219.8,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.09293,
        "narrStartRatio": 0.10589,
        "endRatio": 0.23112
      },
      {
        "beatIndex": 1,
        "startRatio": 0.23362,
        "narrStartRatio": 0.2475,
        "endRatio": 0.3626
      },
      {
        "beatIndex": 2,
        "startRatio": 0.3651,
        "narrStartRatio": 0.37875,
        "endRatio": 0.47953
      },
      {
        "beatIndex": 3,
        "startRatio": 0.48203,
        "narrStartRatio": 0.49591,
        "endRatio": 0.60885
      },
      {
        "beatIndex": 4,
        "startRatio": 0.61135,
        "narrStartRatio": 0.62455,
        "endRatio": 0.73135
      },
      {
        "beatIndex": 5,
        "startRatio": 0.73385,
        "narrStartRatio": 0.74932,
        "endRatio": 0.86192
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-paul-silas/clara.mp3",
        "durationSec": 219.8,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.09293,
            "narrStartRatio": 0.10589,
            "endRatio": 0.23112
          },
          {
            "beatIndex": 1,
            "startRatio": 0.23362,
            "narrStartRatio": 0.2475,
            "endRatio": 0.3626
          },
          {
            "beatIndex": 2,
            "startRatio": 0.3651,
            "narrStartRatio": 0.37875,
            "endRatio": 0.47953
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48203,
            "narrStartRatio": 0.49591,
            "endRatio": 0.60885
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61135,
            "narrStartRatio": 0.62455,
            "endRatio": 0.73135
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73385,
            "narrStartRatio": 0.74932,
            "endRatio": 0.86192
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-paul-silas/michael.mp3",
        "durationSec": 241.35,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.09281,
            "narrStartRatio": 0.10607,
            "endRatio": 0.23151
          },
          {
            "beatIndex": 1,
            "startRatio": 0.23379,
            "narrStartRatio": 0.24839,
            "endRatio": 0.36348
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36576,
            "narrStartRatio": 0.37964,
            "endRatio": 0.48073
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48301,
            "narrStartRatio": 0.49741,
            "endRatio": 0.61073
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61301,
            "narrStartRatio": 0.62648,
            "endRatio": 0.73203
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73431,
            "narrStartRatio": 0.75016,
            "endRatio": 0.86192
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-paul-silas/george.mp3",
        "durationSec": 225.38,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.0934,
            "narrStartRatio": 0.10882,
            "endRatio": 0.22917
          },
          {
            "beatIndex": 1,
            "startRatio": 0.23161,
            "narrStartRatio": 0.2487,
            "endRatio": 0.36162
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36406,
            "narrStartRatio": 0.38048,
            "endRatio": 0.4792
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48164,
            "narrStartRatio": 0.49762,
            "endRatio": 0.60921
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61165,
            "narrStartRatio": 0.62751,
            "endRatio": 0.73389
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73633,
            "narrStartRatio": 0.75474,
            "endRatio": 0.866
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-wedding-cana": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-wedding-cana/clara.mp3",
    "durationSec": 210.47,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.10203,
        "narrStartRatio": 0.11759,
        "endRatio": 0.22782
      },
      {
        "beatIndex": 1,
        "startRatio": 0.23043,
        "narrStartRatio": 0.24563,
        "endRatio": 0.35479
      },
      {
        "beatIndex": 2,
        "startRatio": 0.35741,
        "narrStartRatio": 0.37249,
        "endRatio": 0.46835
      },
      {
        "beatIndex": 3,
        "startRatio": 0.47096,
        "narrStartRatio": 0.48248,
        "endRatio": 0.58831
      },
      {
        "beatIndex": 4,
        "startRatio": 0.59093,
        "narrStartRatio": 0.60209,
        "endRatio": 0.69842
      },
      {
        "beatIndex": 5,
        "startRatio": 0.70103,
        "narrStartRatio": 0.71636,
        "endRatio": 0.83395
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-wedding-cana/clara.mp3",
        "durationSec": 210.47,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.10203,
            "narrStartRatio": 0.11759,
            "endRatio": 0.22782
          },
          {
            "beatIndex": 1,
            "startRatio": 0.23043,
            "narrStartRatio": 0.24563,
            "endRatio": 0.35479
          },
          {
            "beatIndex": 2,
            "startRatio": 0.35741,
            "narrStartRatio": 0.37249,
            "endRatio": 0.46835
          },
          {
            "beatIndex": 3,
            "startRatio": 0.47096,
            "narrStartRatio": 0.48248,
            "endRatio": 0.58831
          },
          {
            "beatIndex": 4,
            "startRatio": 0.59093,
            "narrStartRatio": 0.60209,
            "endRatio": 0.69842
          },
          {
            "beatIndex": 5,
            "startRatio": 0.70103,
            "narrStartRatio": 0.71636,
            "endRatio": 0.83395
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-wedding-cana/michael.mp3",
        "durationSec": 229.85,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.10159,
            "narrStartRatio": 0.11769,
            "endRatio": 0.22787
          },
          {
            "beatIndex": 1,
            "startRatio": 0.23026,
            "narrStartRatio": 0.24538,
            "endRatio": 0.3561
          },
          {
            "beatIndex": 2,
            "startRatio": 0.35849,
            "narrStartRatio": 0.3747,
            "endRatio": 0.47031
          },
          {
            "beatIndex": 3,
            "startRatio": 0.4727,
            "narrStartRatio": 0.48466,
            "endRatio": 0.59147
          },
          {
            "beatIndex": 4,
            "startRatio": 0.59387,
            "narrStartRatio": 0.60507,
            "endRatio": 0.70144
          },
          {
            "beatIndex": 5,
            "startRatio": 0.70383,
            "narrStartRatio": 0.71982,
            "endRatio": 0.83478
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-wedding-cana/george.mp3",
        "durationSec": 218.55,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.10021,
            "narrStartRatio": 0.11862,
            "endRatio": 0.22855
          },
          {
            "beatIndex": 1,
            "startRatio": 0.23107,
            "narrStartRatio": 0.24868,
            "endRatio": 0.35655
          },
          {
            "beatIndex": 2,
            "startRatio": 0.35907,
            "narrStartRatio": 0.37646,
            "endRatio": 0.4706
          },
          {
            "beatIndex": 3,
            "startRatio": 0.47312,
            "narrStartRatio": 0.48627,
            "endRatio": 0.59346
          },
          {
            "beatIndex": 4,
            "startRatio": 0.59597,
            "narrStartRatio": 0.6089,
            "endRatio": 0.70213
          },
          {
            "beatIndex": 5,
            "startRatio": 0.70464,
            "narrStartRatio": 0.72283,
            "endRatio": 0.83837
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-jericho-walls": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-jericho-walls/clara.mp3",
    "durationSec": 224.75,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.10534,
        "narrStartRatio": 0.1178,
        "endRatio": 0.2208
      },
      {
        "beatIndex": 1,
        "startRatio": 0.22325,
        "narrStartRatio": 0.23526,
        "endRatio": 0.34004
      },
      {
        "beatIndex": 2,
        "startRatio": 0.34249,
        "narrStartRatio": 0.35462,
        "endRatio": 0.48042
      },
      {
        "beatIndex": 3,
        "startRatio": 0.48287,
        "narrStartRatio": 0.49622,
        "endRatio": 0.60412
      },
      {
        "beatIndex": 4,
        "startRatio": 0.60656,
        "narrStartRatio": 0.62102,
        "endRatio": 0.73315
      },
      {
        "beatIndex": 5,
        "startRatio": 0.7356,
        "narrStartRatio": 0.74816,
        "endRatio": 0.85373
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-jericho-walls/clara.mp3",
        "durationSec": 224.75,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.10534,
            "narrStartRatio": 0.1178,
            "endRatio": 0.2208
          },
          {
            "beatIndex": 1,
            "startRatio": 0.22325,
            "narrStartRatio": 0.23526,
            "endRatio": 0.34004
          },
          {
            "beatIndex": 2,
            "startRatio": 0.34249,
            "narrStartRatio": 0.35462,
            "endRatio": 0.48042
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48287,
            "narrStartRatio": 0.49622,
            "endRatio": 0.60412
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60656,
            "narrStartRatio": 0.62102,
            "endRatio": 0.73315
          },
          {
            "beatIndex": 5,
            "startRatio": 0.7356,
            "narrStartRatio": 0.74816,
            "endRatio": 0.85373
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-jericho-walls/michael.mp3",
        "durationSec": 247.4,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.106,
            "narrStartRatio": 0.11914,
            "endRatio": 0.2209
          },
          {
            "beatIndex": 1,
            "startRatio": 0.22312,
            "narrStartRatio": 0.23565,
            "endRatio": 0.33842
          },
          {
            "beatIndex": 2,
            "startRatio": 0.34064,
            "narrStartRatio": 0.35297,
            "endRatio": 0.47807
          },
          {
            "beatIndex": 3,
            "startRatio": 0.4803,
            "narrStartRatio": 0.49363,
            "endRatio": 0.60125
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60348,
            "narrStartRatio": 0.61823,
            "endRatio": 0.73009
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73232,
            "narrStartRatio": 0.74535,
            "endRatio": 0.85186
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-jericho-walls/george.mp3",
        "durationSec": 230.62,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.1045,
            "narrStartRatio": 0.11946,
            "endRatio": 0.22168
          },
          {
            "beatIndex": 1,
            "startRatio": 0.22407,
            "narrStartRatio": 0.23881,
            "endRatio": 0.34331
          },
          {
            "beatIndex": 2,
            "startRatio": 0.34569,
            "narrStartRatio": 0.36,
            "endRatio": 0.48076
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48314,
            "narrStartRatio": 0.49799,
            "endRatio": 0.60293
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60531,
            "narrStartRatio": 0.62276,
            "endRatio": 0.73344
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73583,
            "narrStartRatio": 0.7497,
            "endRatio": 0.85203
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-solomon-wisdom": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-solomon-wisdom/clara.mp3",
    "durationSec": 203.85,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.08732,
        "narrStartRatio": 0.10056,
        "endRatio": 0.21462
      },
      {
        "beatIndex": 1,
        "startRatio": 0.21732,
        "narrStartRatio": 0.22897,
        "endRatio": 0.3635
      },
      {
        "beatIndex": 2,
        "startRatio": 0.3662,
        "narrStartRatio": 0.37871,
        "endRatio": 0.49154
      },
      {
        "beatIndex": 3,
        "startRatio": 0.49424,
        "narrStartRatio": 0.5076,
        "endRatio": 0.62742
      },
      {
        "beatIndex": 4,
        "startRatio": 0.63012,
        "narrStartRatio": 0.64251,
        "endRatio": 0.72701
      },
      {
        "beatIndex": 5,
        "startRatio": 0.7297,
        "narrStartRatio": 0.74234,
        "endRatio": 0.85737
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-solomon-wisdom/clara.mp3",
        "durationSec": 203.85,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.08732,
            "narrStartRatio": 0.10056,
            "endRatio": 0.21462
          },
          {
            "beatIndex": 1,
            "startRatio": 0.21732,
            "narrStartRatio": 0.22897,
            "endRatio": 0.3635
          },
          {
            "beatIndex": 2,
            "startRatio": 0.3662,
            "narrStartRatio": 0.37871,
            "endRatio": 0.49154
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49424,
            "narrStartRatio": 0.5076,
            "endRatio": 0.62742
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63012,
            "narrStartRatio": 0.64251,
            "endRatio": 0.72701
          },
          {
            "beatIndex": 5,
            "startRatio": 0.7297,
            "narrStartRatio": 0.74234,
            "endRatio": 0.85737
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-solomon-wisdom/michael.mp3",
        "durationSec": 221.47,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.08669,
            "narrStartRatio": 0.10091,
            "endRatio": 0.21752
          },
          {
            "beatIndex": 1,
            "startRatio": 0.22,
            "narrStartRatio": 0.23231,
            "endRatio": 0.36325
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36573,
            "narrStartRatio": 0.37928,
            "endRatio": 0.49103
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49351,
            "narrStartRatio": 0.50762,
            "endRatio": 0.62829
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63077,
            "narrStartRatio": 0.6442,
            "endRatio": 0.72875
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73123,
            "narrStartRatio": 0.74489,
            "endRatio": 0.85924
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-solomon-wisdom/george.mp3",
        "durationSec": 210.2,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.08849,
            "narrStartRatio": 0.10454,
            "endRatio": 0.21706
          },
          {
            "beatIndex": 1,
            "startRatio": 0.21967,
            "narrStartRatio": 0.23299,
            "endRatio": 0.36227
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36489,
            "narrStartRatio": 0.38,
            "endRatio": 0.49275
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49536,
            "narrStartRatio": 0.51106,
            "endRatio": 0.62762
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63023,
            "narrStartRatio": 0.64593,
            "endRatio": 0.73192
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73454,
            "narrStartRatio": 0.74988,
            "endRatio": 0.86358
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-elijah-carmel": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-elijah-carmel/clara.mp3",
    "durationSec": 189.12,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.09253,
        "narrStartRatio": 0.10641,
        "endRatio": 0.21613
      },
      {
        "beatIndex": 1,
        "startRatio": 0.21904,
        "narrStartRatio": 0.23397,
        "endRatio": 0.34131
      },
      {
        "beatIndex": 2,
        "startRatio": 0.34422,
        "narrStartRatio": 0.35836,
        "endRatio": 0.47257
      },
      {
        "beatIndex": 3,
        "startRatio": 0.47548,
        "narrStartRatio": 0.49108,
        "endRatio": 0.59326
      },
      {
        "beatIndex": 4,
        "startRatio": 0.59617,
        "narrStartRatio": 0.60952,
        "endRatio": 0.72201
      },
      {
        "beatIndex": 5,
        "startRatio": 0.72492,
        "narrStartRatio": 0.74025,
        "endRatio": 0.84759
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-elijah-carmel/clara.mp3",
        "durationSec": 189.12,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.09253,
            "narrStartRatio": 0.10641,
            "endRatio": 0.21613
          },
          {
            "beatIndex": 1,
            "startRatio": 0.21904,
            "narrStartRatio": 0.23397,
            "endRatio": 0.34131
          },
          {
            "beatIndex": 2,
            "startRatio": 0.34422,
            "narrStartRatio": 0.35836,
            "endRatio": 0.47257
          },
          {
            "beatIndex": 3,
            "startRatio": 0.47548,
            "narrStartRatio": 0.49108,
            "endRatio": 0.59326
          },
          {
            "beatIndex": 4,
            "startRatio": 0.59617,
            "narrStartRatio": 0.60952,
            "endRatio": 0.72201
          },
          {
            "beatIndex": 5,
            "startRatio": 0.72492,
            "narrStartRatio": 0.74025,
            "endRatio": 0.84759
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-elijah-carmel/michael.mp3",
        "durationSec": 208.43,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.0914,
            "narrStartRatio": 0.10615,
            "endRatio": 0.21519
          },
          {
            "beatIndex": 1,
            "startRatio": 0.21782,
            "narrStartRatio": 0.23282,
            "endRatio": 0.33933
          },
          {
            "beatIndex": 2,
            "startRatio": 0.34197,
            "narrStartRatio": 0.35672,
            "endRatio": 0.46935
          },
          {
            "beatIndex": 3,
            "startRatio": 0.47199,
            "narrStartRatio": 0.48843,
            "endRatio": 0.5905
          },
          {
            "beatIndex": 4,
            "startRatio": 0.59314,
            "narrStartRatio": 0.60729,
            "endRatio": 0.71992
          },
          {
            "beatIndex": 5,
            "startRatio": 0.72256,
            "narrStartRatio": 0.7384,
            "endRatio": 0.84671
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-elijah-carmel/george.mp3",
        "durationSec": 195.97,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.09223,
            "narrStartRatio": 0.10933,
            "endRatio": 0.21674
          },
          {
            "beatIndex": 1,
            "startRatio": 0.21954,
            "narrStartRatio": 0.23728,
            "endRatio": 0.34392
          },
          {
            "beatIndex": 2,
            "startRatio": 0.34673,
            "narrStartRatio": 0.36433,
            "endRatio": 0.47506
          },
          {
            "beatIndex": 3,
            "startRatio": 0.47787,
            "narrStartRatio": 0.49662,
            "endRatio": 0.59574
          },
          {
            "beatIndex": 4,
            "startRatio": 0.59855,
            "narrStartRatio": 0.61513,
            "endRatio": 0.7256
          },
          {
            "beatIndex": 5,
            "startRatio": 0.72841,
            "narrStartRatio": 0.7464,
            "endRatio": 0.8524
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-abraham-stars": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-abraham-stars/clara.mp3",
    "durationSec": 197.5,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.09481,
        "narrStartRatio": 0.10747,
        "endRatio": 0.23241
      },
      {
        "beatIndex": 1,
        "startRatio": 0.23519,
        "narrStartRatio": 0.24772,
        "endRatio": 0.35747
      },
      {
        "beatIndex": 2,
        "startRatio": 0.36025,
        "narrStartRatio": 0.37278,
        "endRatio": 0.48392
      },
      {
        "beatIndex": 3,
        "startRatio": 0.48671,
        "narrStartRatio": 0.50038,
        "endRatio": 0.60557
      },
      {
        "beatIndex": 4,
        "startRatio": 0.60835,
        "narrStartRatio": 0.6219,
        "endRatio": 0.73924
      },
      {
        "beatIndex": 5,
        "startRatio": 0.74203,
        "narrStartRatio": 0.75494,
        "endRatio": 0.84684
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-abraham-stars/clara.mp3",
        "durationSec": 197.5,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.09481,
            "narrStartRatio": 0.10747,
            "endRatio": 0.23241
          },
          {
            "beatIndex": 1,
            "startRatio": 0.23519,
            "narrStartRatio": 0.24772,
            "endRatio": 0.35747
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36025,
            "narrStartRatio": 0.37278,
            "endRatio": 0.48392
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48671,
            "narrStartRatio": 0.50038,
            "endRatio": 0.60557
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60835,
            "narrStartRatio": 0.6219,
            "endRatio": 0.73924
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74203,
            "narrStartRatio": 0.75494,
            "endRatio": 0.84684
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-abraham-stars/michael.mp3",
        "durationSec": 216.15,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.09577,
            "narrStartRatio": 0.10895,
            "endRatio": 0.23398
          },
          {
            "beatIndex": 1,
            "startRatio": 0.23653,
            "narrStartRatio": 0.24925,
            "endRatio": 0.35878
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36132,
            "narrStartRatio": 0.37474,
            "endRatio": 0.48566
          },
          {
            "beatIndex": 3,
            "startRatio": 0.4882,
            "narrStartRatio": 0.50208,
            "endRatio": 0.60618
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60872,
            "narrStartRatio": 0.62295,
            "endRatio": 0.73953
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74208,
            "narrStartRatio": 0.75561,
            "endRatio": 0.84918
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-abraham-stars/george.mp3",
        "durationSec": 204.32,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.09446,
            "narrStartRatio": 0.10914,
            "endRatio": 0.23174
          },
          {
            "beatIndex": 1,
            "startRatio": 0.23443,
            "narrStartRatio": 0.24972,
            "endRatio": 0.35972
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36241,
            "narrStartRatio": 0.37758,
            "endRatio": 0.4866
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48929,
            "narrStartRatio": 0.50581,
            "endRatio": 0.61018
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61287,
            "narrStartRatio": 0.62914,
            "endRatio": 0.74673
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74942,
            "narrStartRatio": 0.76398,
            "endRatio": 0.85623
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-road-emmaus": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-road-emmaus/clara.mp3",
    "durationSec": 174.03,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.09568,
        "narrStartRatio": 0.11119,
        "endRatio": 0.23431
      },
      {
        "beatIndex": 1,
        "startRatio": 0.23747,
        "narrStartRatio": 0.25399,
        "endRatio": 0.36216
      },
      {
        "beatIndex": 2,
        "startRatio": 0.36532,
        "narrStartRatio": 0.38098,
        "endRatio": 0.48987
      },
      {
        "beatIndex": 3,
        "startRatio": 0.49303,
        "narrStartRatio": 0.50898,
        "endRatio": 0.60853
      },
      {
        "beatIndex": 4,
        "startRatio": 0.61169,
        "narrStartRatio": 0.62663,
        "endRatio": 0.71901
      },
      {
        "beatIndex": 5,
        "startRatio": 0.72217,
        "narrStartRatio": 0.73754,
        "endRatio": 0.83465
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-road-emmaus/clara.mp3",
        "durationSec": 174.03,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.09568,
            "narrStartRatio": 0.11119,
            "endRatio": 0.23431
          },
          {
            "beatIndex": 1,
            "startRatio": 0.23747,
            "narrStartRatio": 0.25399,
            "endRatio": 0.36216
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36532,
            "narrStartRatio": 0.38098,
            "endRatio": 0.48987
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49303,
            "narrStartRatio": 0.50898,
            "endRatio": 0.60853
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61169,
            "narrStartRatio": 0.62663,
            "endRatio": 0.71901
          },
          {
            "beatIndex": 5,
            "startRatio": 0.72217,
            "narrStartRatio": 0.73754,
            "endRatio": 0.83465
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-road-emmaus/michael.mp3",
        "durationSec": 190.55,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.09656,
            "narrStartRatio": 0.11244,
            "endRatio": 0.2359
          },
          {
            "beatIndex": 1,
            "startRatio": 0.23878,
            "narrStartRatio": 0.25636,
            "endRatio": 0.36513
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36801,
            "narrStartRatio": 0.38428,
            "endRatio": 0.49305
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49593,
            "narrStartRatio": 0.51207,
            "endRatio": 0.61126
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61414,
            "narrStartRatio": 0.62976,
            "endRatio": 0.72068
          },
          {
            "beatIndex": 5,
            "startRatio": 0.72356,
            "narrStartRatio": 0.73957,
            "endRatio": 0.83692
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-road-emmaus/george.mp3",
        "durationSec": 182.25,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.09671,
            "narrStartRatio": 0.11523,
            "endRatio": 0.23635
          },
          {
            "beatIndex": 1,
            "startRatio": 0.23937,
            "narrStartRatio": 0.25912,
            "endRatio": 0.36653
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36955,
            "narrStartRatio": 0.38848,
            "endRatio": 0.49616
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49918,
            "narrStartRatio": 0.51742,
            "endRatio": 0.61605
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61907,
            "narrStartRatio": 0.63621,
            "endRatio": 0.7273
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73032,
            "narrStartRatio": 0.74746,
            "endRatio": 0.84486
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-creation-eden": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-creation-eden/clara.mp3",
    "durationSec": 154.32,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.12133,
        "narrStartRatio": 0.13478,
        "endRatio": 0.24251
      },
      {
        "beatIndex": 1,
        "startRatio": 0.24607,
        "narrStartRatio": 0.26341,
        "endRatio": 0.36724
      },
      {
        "beatIndex": 2,
        "startRatio": 0.37081,
        "narrStartRatio": 0.38587,
        "endRatio": 0.48032
      },
      {
        "beatIndex": 3,
        "startRatio": 0.48388,
        "narrStartRatio": 0.50316,
        "endRatio": 0.60522
      },
      {
        "beatIndex": 4,
        "startRatio": 0.60878,
        "narrStartRatio": 0.62952,
        "endRatio": 0.73967
      },
      {
        "beatIndex": 5,
        "startRatio": 0.74324,
        "narrStartRatio": 0.76122,
        "endRatio": 0.86117
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-creation-eden/clara.mp3",
        "durationSec": 154.32,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.12133,
            "narrStartRatio": 0.13478,
            "endRatio": 0.24251
          },
          {
            "beatIndex": 1,
            "startRatio": 0.24607,
            "narrStartRatio": 0.26341,
            "endRatio": 0.36724
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37081,
            "narrStartRatio": 0.38587,
            "endRatio": 0.48032
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48388,
            "narrStartRatio": 0.50316,
            "endRatio": 0.60522
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60878,
            "narrStartRatio": 0.62952,
            "endRatio": 0.73967
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74324,
            "narrStartRatio": 0.76122,
            "endRatio": 0.86117
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-creation-eden/michael.mp3",
        "durationSec": 170.3,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.12184,
            "narrStartRatio": 0.1352,
            "endRatio": 0.24266
          },
          {
            "beatIndex": 1,
            "startRatio": 0.24589,
            "narrStartRatio": 0.26336,
            "endRatio": 0.36876
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37199,
            "narrStartRatio": 0.3877,
            "endRatio": 0.48224
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48547,
            "narrStartRatio": 0.50573,
            "endRatio": 0.60834
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61157,
            "narrStartRatio": 0.63241,
            "endRatio": 0.74193
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74516,
            "narrStartRatio": 0.76336,
            "endRatio": 0.86304
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-creation-eden/george.mp3",
        "durationSec": 163.55,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.11877,
            "narrStartRatio": 0.13192,
            "endRatio": 0.23647
          },
          {
            "beatIndex": 1,
            "startRatio": 0.23983,
            "narrStartRatio": 0.26017,
            "endRatio": 0.36182
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36518,
            "narrStartRatio": 0.38337,
            "endRatio": 0.47891
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48227,
            "narrStartRatio": 0.50596,
            "endRatio": 0.60593
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60929,
            "narrStartRatio": 0.63345,
            "endRatio": 0.7409
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74427,
            "narrStartRatio": 0.76506,
            "endRatio": 0.86503
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-burning-bush": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-burning-bush/clara.mp3",
    "durationSec": 147.15,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.11689,
        "narrStartRatio": 0.13626,
        "endRatio": 0.23327
      },
      {
        "beatIndex": 1,
        "startRatio": 0.237,
        "narrStartRatio": 0.2596,
        "endRatio": 0.35542
      },
      {
        "beatIndex": 2,
        "startRatio": 0.35916,
        "narrStartRatio": 0.37292,
        "endRatio": 0.48522
      },
      {
        "beatIndex": 3,
        "startRatio": 0.48896,
        "narrStartRatio": 0.5034,
        "endRatio": 0.60737
      },
      {
        "beatIndex": 4,
        "startRatio": 0.61111,
        "narrStartRatio": 0.62708,
        "endRatio": 0.73751
      },
      {
        "beatIndex": 5,
        "startRatio": 0.74125,
        "narrStartRatio": 0.75943,
        "endRatio": 0.85321
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-burning-bush/clara.mp3",
        "durationSec": 147.15,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.11689,
            "narrStartRatio": 0.13626,
            "endRatio": 0.23327
          },
          {
            "beatIndex": 1,
            "startRatio": 0.237,
            "narrStartRatio": 0.2596,
            "endRatio": 0.35542
          },
          {
            "beatIndex": 2,
            "startRatio": 0.35916,
            "narrStartRatio": 0.37292,
            "endRatio": 0.48522
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48896,
            "narrStartRatio": 0.5034,
            "endRatio": 0.60737
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61111,
            "narrStartRatio": 0.62708,
            "endRatio": 0.73751
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74125,
            "narrStartRatio": 0.75943,
            "endRatio": 0.85321
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-burning-bush/michael.mp3",
        "durationSec": 162.35,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.11734,
            "narrStartRatio": 0.13828,
            "endRatio": 0.23499
          },
          {
            "beatIndex": 1,
            "startRatio": 0.23837,
            "narrStartRatio": 0.26224,
            "endRatio": 0.35787
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36126,
            "narrStartRatio": 0.37512,
            "endRatio": 0.48691
          },
          {
            "beatIndex": 3,
            "startRatio": 0.4903,
            "narrStartRatio": 0.50539,
            "endRatio": 0.60579
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60918,
            "narrStartRatio": 0.62565,
            "endRatio": 0.73606
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73945,
            "narrStartRatio": 0.75808,
            "endRatio": 0.85371
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-burning-bush/george.mp3",
        "durationSec": 157.4,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.11515,
            "narrStartRatio": 0.13771,
            "endRatio": 0.23682
          },
          {
            "beatIndex": 1,
            "startRatio": 0.24031,
            "narrStartRatio": 0.26668,
            "endRatio": 0.36007
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36356,
            "narrStartRatio": 0.37722,
            "endRatio": 0.48586
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48936,
            "narrStartRatio": 0.50619,
            "endRatio": 0.60769
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61118,
            "narrStartRatio": 0.62849,
            "endRatio": 0.73968
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74317,
            "narrStartRatio": 0.76445,
            "endRatio": 0.8588
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-mount-sinai": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-mount-sinai/clara.mp3",
    "durationSec": 166.07,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.12118,
        "narrStartRatio": 0.13578,
        "endRatio": 0.25997
      },
      {
        "beatIndex": 1,
        "startRatio": 0.26328,
        "narrStartRatio": 0.27939,
        "endRatio": 0.37498
      },
      {
        "beatIndex": 2,
        "startRatio": 0.37829,
        "narrStartRatio": 0.3947,
        "endRatio": 0.50851
      },
      {
        "beatIndex": 3,
        "startRatio": 0.51182,
        "narrStartRatio": 0.52883,
        "endRatio": 0.6339
      },
      {
        "beatIndex": 4,
        "startRatio": 0.63721,
        "narrStartRatio": 0.65166,
        "endRatio": 0.74259
      },
      {
        "beatIndex": 5,
        "startRatio": 0.7459,
        "narrStartRatio": 0.76291,
        "endRatio": 0.85669
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-mount-sinai/clara.mp3",
        "durationSec": 166.07,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.12118,
            "narrStartRatio": 0.13578,
            "endRatio": 0.25997
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26328,
            "narrStartRatio": 0.27939,
            "endRatio": 0.37498
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37829,
            "narrStartRatio": 0.3947,
            "endRatio": 0.50851
          },
          {
            "beatIndex": 3,
            "startRatio": 0.51182,
            "narrStartRatio": 0.52883,
            "endRatio": 0.6339
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63721,
            "narrStartRatio": 0.65166,
            "endRatio": 0.74259
          },
          {
            "beatIndex": 5,
            "startRatio": 0.7459,
            "narrStartRatio": 0.76291,
            "endRatio": 0.85669
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-mount-sinai/michael.mp3",
        "durationSec": 181.82,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.12141,
            "narrStartRatio": 0.13626,
            "endRatio": 0.25945
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26248,
            "narrStartRatio": 0.27856,
            "endRatio": 0.3744
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37742,
            "narrStartRatio": 0.39489,
            "endRatio": 0.50901
          },
          {
            "beatIndex": 3,
            "startRatio": 0.51203,
            "narrStartRatio": 0.52949,
            "endRatio": 0.6333
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63633,
            "narrStartRatio": 0.65186,
            "endRatio": 0.74357
          },
          {
            "beatIndex": 5,
            "startRatio": 0.7466,
            "narrStartRatio": 0.76365,
            "endRatio": 0.85701
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-mount-sinai/george.mp3",
        "durationSec": 175.45,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.1167,
            "narrStartRatio": 0.13252,
            "endRatio": 0.25449
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25762,
            "narrStartRatio": 0.27657,
            "endRatio": 0.37176
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37489,
            "narrStartRatio": 0.3947,
            "endRatio": 0.50812
          },
          {
            "beatIndex": 3,
            "startRatio": 0.51126,
            "narrStartRatio": 0.53106,
            "endRatio": 0.63337
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63651,
            "narrStartRatio": 0.65361,
            "endRatio": 0.74637
          },
          {
            "beatIndex": 5,
            "startRatio": 0.7495,
            "narrStartRatio": 0.76817,
            "endRatio": 0.86307
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-lazarus-raised": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-lazarus-raised/clara.mp3",
    "durationSec": 165.4,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.11215,
        "narrStartRatio": 0.12576,
        "endRatio": 0.25151
      },
      {
        "beatIndex": 1,
        "startRatio": 0.25484,
        "narrStartRatio": 0.27192,
        "endRatio": 0.3818
      },
      {
        "beatIndex": 2,
        "startRatio": 0.38513,
        "narrStartRatio": 0.39782,
        "endRatio": 0.51179
      },
      {
        "beatIndex": 3,
        "startRatio": 0.51511,
        "narrStartRatio": 0.52902,
        "endRatio": 0.62863
      },
      {
        "beatIndex": 4,
        "startRatio": 0.63195,
        "narrStartRatio": 0.64541,
        "endRatio": 0.75302
      },
      {
        "beatIndex": 5,
        "startRatio": 0.75635,
        "narrStartRatio": 0.77252,
        "endRatio": 0.86397
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-lazarus-raised/clara.mp3",
        "durationSec": 165.4,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.11215,
            "narrStartRatio": 0.12576,
            "endRatio": 0.25151
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25484,
            "narrStartRatio": 0.27192,
            "endRatio": 0.3818
          },
          {
            "beatIndex": 2,
            "startRatio": 0.38513,
            "narrStartRatio": 0.39782,
            "endRatio": 0.51179
          },
          {
            "beatIndex": 3,
            "startRatio": 0.51511,
            "narrStartRatio": 0.52902,
            "endRatio": 0.62863
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63195,
            "narrStartRatio": 0.64541,
            "endRatio": 0.75302
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75635,
            "narrStartRatio": 0.77252,
            "endRatio": 0.86397
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-lazarus-raised/michael.mp3",
        "durationSec": 181.62,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.11191,
            "narrStartRatio": 0.12553,
            "endRatio": 0.25038
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25341,
            "narrStartRatio": 0.2713,
            "endRatio": 0.38293
          },
          {
            "beatIndex": 2,
            "startRatio": 0.38596,
            "narrStartRatio": 0.39794,
            "endRatio": 0.51493
          },
          {
            "beatIndex": 3,
            "startRatio": 0.51796,
            "narrStartRatio": 0.53283,
            "endRatio": 0.63345
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63648,
            "narrStartRatio": 0.65065,
            "endRatio": 0.75692
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75994,
            "narrStartRatio": 0.77646,
            "endRatio": 0.86524
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-lazarus-raised/george.mp3",
        "durationSec": 172.1,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.11098,
            "narrStartRatio": 0.12551,
            "endRatio": 0.24782
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25102,
            "narrStartRatio": 0.27179,
            "endRatio": 0.38103
          },
          {
            "beatIndex": 2,
            "startRatio": 0.38422,
            "narrStartRatio": 0.39759,
            "endRatio": 0.51235
          },
          {
            "beatIndex": 3,
            "startRatio": 0.51554,
            "narrStartRatio": 0.53181,
            "endRatio": 0.6319
          },
          {
            "beatIndex": 4,
            "startRatio": 0.6351,
            "narrStartRatio": 0.64991,
            "endRatio": 0.75697
          },
          {
            "beatIndex": 5,
            "startRatio": 0.76017,
            "narrStartRatio": 0.77862,
            "endRatio": 0.86912
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-sermon-mount": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-sermon-mount/clara.mp3",
    "durationSec": 160.7,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.13021,
        "narrStartRatio": 0.1481,
        "endRatio": 0.24642
      },
      {
        "beatIndex": 1,
        "startRatio": 0.24984,
        "narrStartRatio": 0.26851,
        "endRatio": 0.37103
      },
      {
        "beatIndex": 2,
        "startRatio": 0.37446,
        "narrStartRatio": 0.39219,
        "endRatio": 0.49098
      },
      {
        "beatIndex": 3,
        "startRatio": 0.4944,
        "narrStartRatio": 0.51447,
        "endRatio": 0.61574
      },
      {
        "beatIndex": 4,
        "startRatio": 0.61917,
        "narrStartRatio": 0.6369,
        "endRatio": 0.73942
      },
      {
        "beatIndex": 5,
        "startRatio": 0.74284,
        "narrStartRatio": 0.75825,
        "endRatio": 0.8673
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-sermon-mount/clara.mp3",
        "durationSec": 160.7,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13021,
            "narrStartRatio": 0.1481,
            "endRatio": 0.24642
          },
          {
            "beatIndex": 1,
            "startRatio": 0.24984,
            "narrStartRatio": 0.26851,
            "endRatio": 0.37103
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37446,
            "narrStartRatio": 0.39219,
            "endRatio": 0.49098
          },
          {
            "beatIndex": 3,
            "startRatio": 0.4944,
            "narrStartRatio": 0.51447,
            "endRatio": 0.61574
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61917,
            "narrStartRatio": 0.6369,
            "endRatio": 0.73942
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74284,
            "narrStartRatio": 0.75825,
            "endRatio": 0.8673
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-sermon-mount/michael.mp3",
        "durationSec": 175.7,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.12934,
            "narrStartRatio": 0.14769,
            "endRatio": 0.24772
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25085,
            "narrStartRatio": 0.26978,
            "endRatio": 0.3718
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37493,
            "narrStartRatio": 0.39314,
            "endRatio": 0.49189
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49502,
            "narrStartRatio": 0.51451,
            "endRatio": 0.61867
          },
          {
            "beatIndex": 4,
            "startRatio": 0.6218,
            "narrStartRatio": 0.64101,
            "endRatio": 0.74189
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74502,
            "narrStartRatio": 0.76096,
            "endRatio": 0.86966
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-sermon-mount/george.mp3",
        "durationSec": 168.15,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.12385,
            "narrStartRatio": 0.14437,
            "endRatio": 0.24324
          },
          {
            "beatIndex": 1,
            "startRatio": 0.24651,
            "narrStartRatio": 0.26836,
            "endRatio": 0.36708
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37035,
            "narrStartRatio": 0.39057,
            "endRatio": 0.48855
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49182,
            "narrStartRatio": 0.51502,
            "endRatio": 0.61701
          },
          {
            "beatIndex": 4,
            "startRatio": 0.62028,
            "narrStartRatio": 0.64199,
            "endRatio": 0.74175
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74502,
            "narrStartRatio": 0.76241,
            "endRatio": 0.86991
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-empty-tomb": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-empty-tomb/clara.mp3",
    "durationSec": 145.7,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.11668,
        "narrStartRatio": 0.13126,
        "endRatio": 0.25704
      },
      {
        "beatIndex": 1,
        "startRatio": 0.26081,
        "narrStartRatio": 0.27694,
        "endRatio": 0.38006
      },
      {
        "beatIndex": 2,
        "startRatio": 0.38384,
        "narrStartRatio": 0.40305,
        "endRatio": 0.51476
      },
      {
        "beatIndex": 3,
        "startRatio": 0.51853,
        "narrStartRatio": 0.53706,
        "endRatio": 0.6292
      },
      {
        "beatIndex": 4,
        "startRatio": 0.63298,
        "narrStartRatio": 0.6546,
        "endRatio": 0.76201
      },
      {
        "beatIndex": 5,
        "startRatio": 0.76579,
        "narrStartRatio": 0.78329,
        "endRatio": 0.87354
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-empty-tomb/clara.mp3",
        "durationSec": 145.7,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.11668,
            "narrStartRatio": 0.13126,
            "endRatio": 0.25704
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26081,
            "narrStartRatio": 0.27694,
            "endRatio": 0.38006
          },
          {
            "beatIndex": 2,
            "startRatio": 0.38384,
            "narrStartRatio": 0.40305,
            "endRatio": 0.51476
          },
          {
            "beatIndex": 3,
            "startRatio": 0.51853,
            "narrStartRatio": 0.53706,
            "endRatio": 0.6292
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63298,
            "narrStartRatio": 0.6546,
            "endRatio": 0.76201
          },
          {
            "beatIndex": 5,
            "startRatio": 0.76579,
            "narrStartRatio": 0.78329,
            "endRatio": 0.87354
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-empty-tomb/michael.mp3",
        "durationSec": 159.65,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.1176,
            "narrStartRatio": 0.13185,
            "endRatio": 0.2554
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25885,
            "narrStartRatio": 0.27592,
            "endRatio": 0.37974
          },
          {
            "beatIndex": 2,
            "startRatio": 0.38318,
            "narrStartRatio": 0.40276,
            "endRatio": 0.51472
          },
          {
            "beatIndex": 3,
            "startRatio": 0.51816,
            "narrStartRatio": 0.53805,
            "endRatio": 0.63028
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63373,
            "narrStartRatio": 0.65456,
            "endRatio": 0.75916
          },
          {
            "beatIndex": 5,
            "startRatio": 0.76261,
            "narrStartRatio": 0.78108,
            "endRatio": 0.87253
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-empty-tomb/george.mp3",
        "durationSec": 153.43,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.11374,
            "narrStartRatio": 0.12873,
            "endRatio": 0.25322
          },
          {
            "beatIndex": 1,
            "startRatio": 0.2568,
            "narrStartRatio": 0.2757,
            "endRatio": 0.38032
          },
          {
            "beatIndex": 2,
            "startRatio": 0.3839,
            "narrStartRatio": 0.40443,
            "endRatio": 0.51247
          },
          {
            "beatIndex": 3,
            "startRatio": 0.51605,
            "narrStartRatio": 0.53968,
            "endRatio": 0.63321
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63679,
            "narrStartRatio": 0.65863,
            "endRatio": 0.7608
          },
          {
            "beatIndex": 5,
            "startRatio": 0.76438,
            "narrStartRatio": 0.78589,
            "endRatio": 0.87616
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-pentecost": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-pentecost/clara.mp3",
    "durationSec": 131.88,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.14047,
        "narrStartRatio": 0.16171,
        "endRatio": 0.26256
      },
      {
        "beatIndex": 1,
        "startRatio": 0.26673,
        "narrStartRatio": 0.28474,
        "endRatio": 0.35602
      },
      {
        "beatIndex": 2,
        "startRatio": 0.36019,
        "narrStartRatio": 0.37573,
        "endRatio": 0.4582
      },
      {
        "beatIndex": 3,
        "startRatio": 0.46237,
        "narrStartRatio": 0.48171,
        "endRatio": 0.56019
      },
      {
        "beatIndex": 4,
        "startRatio": 0.56436,
        "narrStartRatio": 0.58332,
        "endRatio": 0.68607
      },
      {
        "beatIndex": 5,
        "startRatio": 0.69024,
        "narrStartRatio": 0.71697,
        "endRatio": 0.81555
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-pentecost/clara.mp3",
        "durationSec": 131.88,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14047,
            "narrStartRatio": 0.16171,
            "endRatio": 0.26256
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26673,
            "narrStartRatio": 0.28474,
            "endRatio": 0.35602
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36019,
            "narrStartRatio": 0.37573,
            "endRatio": 0.4582
          },
          {
            "beatIndex": 3,
            "startRatio": 0.46237,
            "narrStartRatio": 0.48171,
            "endRatio": 0.56019
          },
          {
            "beatIndex": 4,
            "startRatio": 0.56436,
            "narrStartRatio": 0.58332,
            "endRatio": 0.68607
          },
          {
            "beatIndex": 5,
            "startRatio": 0.69024,
            "narrStartRatio": 0.71697,
            "endRatio": 0.81555
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-pentecost/michael.mp3",
        "durationSec": 144.68,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14031,
            "narrStartRatio": 0.16122,
            "endRatio": 0.26335
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26715,
            "narrStartRatio": 0.28633,
            "endRatio": 0.35735
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36115,
            "narrStartRatio": 0.37688,
            "endRatio": 0.46051
          },
          {
            "beatIndex": 3,
            "startRatio": 0.46432,
            "narrStartRatio": 0.48471,
            "endRatio": 0.56229
          },
          {
            "beatIndex": 4,
            "startRatio": 0.5661,
            "narrStartRatio": 0.58493,
            "endRatio": 0.68827
          },
          {
            "beatIndex": 5,
            "startRatio": 0.69207,
            "narrStartRatio": 0.71885,
            "endRatio": 0.81821
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-pentecost/george.mp3",
        "durationSec": 141.95,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13279,
            "narrStartRatio": 0.15604,
            "endRatio": 0.25784
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26171,
            "narrStartRatio": 0.28302,
            "endRatio": 0.35664
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36051,
            "narrStartRatio": 0.37795,
            "endRatio": 0.46002
          },
          {
            "beatIndex": 3,
            "startRatio": 0.4639,
            "narrStartRatio": 0.48609,
            "endRatio": 0.56781
          },
          {
            "beatIndex": 4,
            "startRatio": 0.57168,
            "narrStartRatio": 0.59281,
            "endRatio": 0.69672
          },
          {
            "beatIndex": 5,
            "startRatio": 0.7006,
            "narrStartRatio": 0.72983,
            "endRatio": 0.82881
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-baptism-temptation": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-baptism-temptation/clara.mp3",
    "durationSec": 146.65,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.12547,
        "narrStartRatio": 0.14303,
        "endRatio": 0.26406
      },
      {
        "beatIndex": 1,
        "startRatio": 0.26781,
        "narrStartRatio": 0.28537,
        "endRatio": 0.40215
      },
      {
        "beatIndex": 2,
        "startRatio": 0.4059,
        "narrStartRatio": 0.42414,
        "endRatio": 0.50818
      },
      {
        "beatIndex": 3,
        "startRatio": 0.51193,
        "narrStartRatio": 0.52693,
        "endRatio": 0.65223
      },
      {
        "beatIndex": 4,
        "startRatio": 0.65598,
        "narrStartRatio": 0.67252,
        "endRatio": 0.78179
      },
      {
        "beatIndex": 5,
        "startRatio": 0.78554,
        "narrStartRatio": 0.80344,
        "endRatio": 0.87896
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-baptism-temptation/clara.mp3",
        "durationSec": 146.65,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.12547,
            "narrStartRatio": 0.14303,
            "endRatio": 0.26406
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26781,
            "narrStartRatio": 0.28537,
            "endRatio": 0.40215
          },
          {
            "beatIndex": 2,
            "startRatio": 0.4059,
            "narrStartRatio": 0.42414,
            "endRatio": 0.50818
          },
          {
            "beatIndex": 3,
            "startRatio": 0.51193,
            "narrStartRatio": 0.52693,
            "endRatio": 0.65223
          },
          {
            "beatIndex": 4,
            "startRatio": 0.65598,
            "narrStartRatio": 0.67252,
            "endRatio": 0.78179
          },
          {
            "beatIndex": 5,
            "startRatio": 0.78554,
            "narrStartRatio": 0.80344,
            "endRatio": 0.87896
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-baptism-temptation/michael.mp3",
        "durationSec": 162.35,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.12442,
            "narrStartRatio": 0.14259,
            "endRatio": 0.26286
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26625,
            "narrStartRatio": 0.28488,
            "endRatio": 0.40253
          },
          {
            "beatIndex": 2,
            "startRatio": 0.40591,
            "narrStartRatio": 0.42455,
            "endRatio": 0.51109
          },
          {
            "beatIndex": 3,
            "startRatio": 0.51447,
            "narrStartRatio": 0.52957,
            "endRatio": 0.65537
          },
          {
            "beatIndex": 4,
            "startRatio": 0.65876,
            "narrStartRatio": 0.67585,
            "endRatio": 0.78534
          },
          {
            "beatIndex": 5,
            "startRatio": 0.78873,
            "narrStartRatio": 0.80674,
            "endRatio": 0.88174
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-baptism-temptation/george.mp3",
        "durationSec": 156.88,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.12398,
            "narrStartRatio": 0.14263,
            "endRatio": 0.26327
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26677,
            "narrStartRatio": 0.28749,
            "endRatio": 0.40271
          },
          {
            "beatIndex": 2,
            "startRatio": 0.40622,
            "narrStartRatio": 0.42773,
            "endRatio": 0.5141
          },
          {
            "beatIndex": 3,
            "startRatio": 0.51761,
            "narrStartRatio": 0.53418,
            "endRatio": 0.65466
          },
          {
            "beatIndex": 4,
            "startRatio": 0.65817,
            "narrStartRatio": 0.67681,
            "endRatio": 0.78422
          },
          {
            "beatIndex": 5,
            "startRatio": 0.78773,
            "narrStartRatio": 0.80892,
            "endRatio": 0.88494
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-calling-disciples": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-calling-disciples/clara.mp3",
    "durationSec": 130.28,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.1257,
        "narrStartRatio": 0.1445,
        "endRatio": 0.2487
      },
      {
        "beatIndex": 1,
        "startRatio": 0.25293,
        "narrStartRatio": 0.2702,
        "endRatio": 0.36346
      },
      {
        "beatIndex": 2,
        "startRatio": 0.36768,
        "narrStartRatio": 0.38591,
        "endRatio": 0.4859
      },
      {
        "beatIndex": 3,
        "startRatio": 0.49012,
        "narrStartRatio": 0.50835,
        "endRatio": 0.60545
      },
      {
        "beatIndex": 4,
        "startRatio": 0.60967,
        "narrStartRatio": 0.62598,
        "endRatio": 0.74324
      },
      {
        "beatIndex": 5,
        "startRatio": 0.74746,
        "narrStartRatio": 0.76742,
        "endRatio": 0.8532
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-calling-disciples/clara.mp3",
        "durationSec": 130.28,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.1257,
            "narrStartRatio": 0.1445,
            "endRatio": 0.2487
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25293,
            "narrStartRatio": 0.2702,
            "endRatio": 0.36346
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36768,
            "narrStartRatio": 0.38591,
            "endRatio": 0.4859
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49012,
            "narrStartRatio": 0.50835,
            "endRatio": 0.60545
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60967,
            "narrStartRatio": 0.62598,
            "endRatio": 0.74324
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74746,
            "narrStartRatio": 0.76742,
            "endRatio": 0.8532
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-calling-disciples/michael.mp3",
        "durationSec": 144.38,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.12606,
            "narrStartRatio": 0.14545,
            "endRatio": 0.24831
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25212,
            "narrStartRatio": 0.26874,
            "endRatio": 0.36277
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36658,
            "narrStartRatio": 0.38615,
            "endRatio": 0.48571
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48952,
            "narrStartRatio": 0.50823,
            "endRatio": 0.60831
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61212,
            "narrStartRatio": 0.62961,
            "endRatio": 0.74424
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74805,
            "narrStartRatio": 0.76918,
            "endRatio": 0.85645
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-calling-disciples/george.mp3",
        "durationSec": 138.5,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.12383,
            "narrStartRatio": 0.14639,
            "endRatio": 0.2491
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25307,
            "narrStartRatio": 0.2713,
            "endRatio": 0.36498
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36895,
            "narrStartRatio": 0.39097,
            "endRatio": 0.49025
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49422,
            "narrStartRatio": 0.51444,
            "endRatio": 0.61245
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61643,
            "narrStartRatio": 0.63339,
            "endRatio": 0.74422
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74819,
            "narrStartRatio": 0.77112,
            "endRatio": 0.85812
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-calms-storm": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-calms-storm/clara.mp3",
    "durationSec": 125.45,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.12017,
        "narrStartRatio": 0.1377,
        "endRatio": 0.24233
      },
      {
        "beatIndex": 1,
        "startRatio": 0.24671,
        "narrStartRatio": 0.26425,
        "endRatio": 0.37106
      },
      {
        "beatIndex": 2,
        "startRatio": 0.37545,
        "narrStartRatio": 0.39498,
        "endRatio": 0.50339
      },
      {
        "beatIndex": 3,
        "startRatio": 0.50777,
        "narrStartRatio": 0.52611,
        "endRatio": 0.6106
      },
      {
        "beatIndex": 4,
        "startRatio": 0.61499,
        "narrStartRatio": 0.63193,
        "endRatio": 0.73456
      },
      {
        "beatIndex": 5,
        "startRatio": 0.73894,
        "narrStartRatio": 0.75528,
        "endRatio": 0.86409
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-calms-storm/clara.mp3",
        "durationSec": 125.45,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.12017,
            "narrStartRatio": 0.1377,
            "endRatio": 0.24233
          },
          {
            "beatIndex": 1,
            "startRatio": 0.24671,
            "narrStartRatio": 0.26425,
            "endRatio": 0.37106
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37545,
            "narrStartRatio": 0.39498,
            "endRatio": 0.50339
          },
          {
            "beatIndex": 3,
            "startRatio": 0.50777,
            "narrStartRatio": 0.52611,
            "endRatio": 0.6106
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61499,
            "narrStartRatio": 0.63193,
            "endRatio": 0.73456
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73894,
            "narrStartRatio": 0.75528,
            "endRatio": 0.86409
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-calms-storm/michael.mp3",
        "durationSec": 137.97,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.11868,
            "narrStartRatio": 0.13571,
            "endRatio": 0.24117
          },
          {
            "beatIndex": 1,
            "startRatio": 0.24515,
            "narrStartRatio": 0.26327,
            "endRatio": 0.37181
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37579,
            "narrStartRatio": 0.39518,
            "endRatio": 0.50245
          },
          {
            "beatIndex": 3,
            "startRatio": 0.50643,
            "narrStartRatio": 0.52528,
            "endRatio": 0.61243
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61642,
            "narrStartRatio": 0.63309,
            "endRatio": 0.73618
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74017,
            "narrStartRatio": 0.75648,
            "endRatio": 0.86574
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-calms-storm/george.mp3",
        "durationSec": 132.78,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.1173,
            "narrStartRatio": 0.13519,
            "endRatio": 0.2427
          },
          {
            "beatIndex": 1,
            "startRatio": 0.24685,
            "narrStartRatio": 0.26586,
            "endRatio": 0.37262
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37677,
            "narrStartRatio": 0.39804,
            "endRatio": 0.50574
          },
          {
            "beatIndex": 3,
            "startRatio": 0.50989,
            "narrStartRatio": 0.53003,
            "endRatio": 0.61533
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61947,
            "narrStartRatio": 0.63698,
            "endRatio": 0.73979
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74393,
            "narrStartRatio": 0.76031,
            "endRatio": 0.86801
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-transfiguration": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-transfiguration/clara.mp3",
    "durationSec": 131.05,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.12114,
        "narrStartRatio": 0.13831,
        "endRatio": 0.21957
      },
      {
        "beatIndex": 1,
        "startRatio": 0.22377,
        "narrStartRatio": 0.24094,
        "endRatio": 0.33613
      },
      {
        "beatIndex": 2,
        "startRatio": 0.34033,
        "narrStartRatio": 0.35998,
        "endRatio": 0.46509
      },
      {
        "beatIndex": 3,
        "startRatio": 0.46929,
        "narrStartRatio": 0.48798,
        "endRatio": 0.58852
      },
      {
        "beatIndex": 4,
        "startRatio": 0.59271,
        "narrStartRatio": 0.61885,
        "endRatio": 0.71747
      },
      {
        "beatIndex": 5,
        "startRatio": 0.72167,
        "narrStartRatio": 0.74056,
        "endRatio": 0.84109
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-transfiguration/clara.mp3",
        "durationSec": 131.05,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.12114,
            "narrStartRatio": 0.13831,
            "endRatio": 0.21957
          },
          {
            "beatIndex": 1,
            "startRatio": 0.22377,
            "narrStartRatio": 0.24094,
            "endRatio": 0.33613
          },
          {
            "beatIndex": 2,
            "startRatio": 0.34033,
            "narrStartRatio": 0.35998,
            "endRatio": 0.46509
          },
          {
            "beatIndex": 3,
            "startRatio": 0.46929,
            "narrStartRatio": 0.48798,
            "endRatio": 0.58852
          },
          {
            "beatIndex": 4,
            "startRatio": 0.59271,
            "narrStartRatio": 0.61885,
            "endRatio": 0.71747
          },
          {
            "beatIndex": 5,
            "startRatio": 0.72167,
            "narrStartRatio": 0.74056,
            "endRatio": 0.84109
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-transfiguration/michael.mp3",
        "durationSec": 142.32,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.11927,
            "narrStartRatio": 0.13754,
            "endRatio": 0.21974
          },
          {
            "beatIndex": 1,
            "startRatio": 0.22361,
            "narrStartRatio": 0.24117,
            "endRatio": 0.3369
          },
          {
            "beatIndex": 2,
            "startRatio": 0.34077,
            "narrStartRatio": 0.36202,
            "endRatio": 0.46619
          },
          {
            "beatIndex": 3,
            "startRatio": 0.47005,
            "narrStartRatio": 0.48814,
            "endRatio": 0.5909
          },
          {
            "beatIndex": 4,
            "startRatio": 0.59477,
            "narrStartRatio": 0.62111,
            "endRatio": 0.71843
          },
          {
            "beatIndex": 5,
            "startRatio": 0.72229,
            "narrStartRatio": 0.74284,
            "endRatio": 0.84349
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-transfiguration/george.mp3",
        "durationSec": 138.72,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.11642,
            "narrStartRatio": 0.13714,
            "endRatio": 0.22202
          },
          {
            "beatIndex": 1,
            "startRatio": 0.22599,
            "narrStartRatio": 0.24419,
            "endRatio": 0.34024
          },
          {
            "beatIndex": 2,
            "startRatio": 0.34421,
            "narrStartRatio": 0.36998,
            "endRatio": 0.47432
          },
          {
            "beatIndex": 3,
            "startRatio": 0.47828,
            "narrStartRatio": 0.49883,
            "endRatio": 0.59614
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60011,
            "narrStartRatio": 0.62804,
            "endRatio": 0.72554
          },
          {
            "beatIndex": 5,
            "startRatio": 0.7295,
            "narrStartRatio": 0.75023,
            "endRatio": 0.85078
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-palm-sunday": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-palm-sunday/clara.mp3",
    "durationSec": 121.9,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.14028,
        "narrStartRatio": 0.16079,
        "endRatio": 0.27892
      },
      {
        "beatIndex": 1,
        "startRatio": 0.28343,
        "narrStartRatio": 0.30189,
        "endRatio": 0.38577
      },
      {
        "beatIndex": 2,
        "startRatio": 0.39028,
        "narrStartRatio": 0.41571,
        "endRatio": 0.51333
      },
      {
        "beatIndex": 3,
        "startRatio": 0.51784,
        "narrStartRatio": 0.53938,
        "endRatio": 0.62715
      },
      {
        "beatIndex": 4,
        "startRatio": 0.63167,
        "narrStartRatio": 0.65135,
        "endRatio": 0.72539
      },
      {
        "beatIndex": 5,
        "startRatio": 0.7299,
        "narrStartRatio": 0.75328,
        "endRatio": 0.83388
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-palm-sunday/clara.mp3",
        "durationSec": 121.9,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14028,
            "narrStartRatio": 0.16079,
            "endRatio": 0.27892
          },
          {
            "beatIndex": 1,
            "startRatio": 0.28343,
            "narrStartRatio": 0.30189,
            "endRatio": 0.38577
          },
          {
            "beatIndex": 2,
            "startRatio": 0.39028,
            "narrStartRatio": 0.41571,
            "endRatio": 0.51333
          },
          {
            "beatIndex": 3,
            "startRatio": 0.51784,
            "narrStartRatio": 0.53938,
            "endRatio": 0.62715
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63167,
            "narrStartRatio": 0.65135,
            "endRatio": 0.72539
          },
          {
            "beatIndex": 5,
            "startRatio": 0.7299,
            "narrStartRatio": 0.75328,
            "endRatio": 0.83388
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-palm-sunday/michael.mp3",
        "durationSec": 135.25,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13697,
            "narrStartRatio": 0.15915,
            "endRatio": 0.27782
          },
          {
            "beatIndex": 1,
            "startRatio": 0.28189,
            "narrStartRatio": 0.30129,
            "endRatio": 0.38355
          },
          {
            "beatIndex": 2,
            "startRatio": 0.38762,
            "narrStartRatio": 0.41405,
            "endRatio": 0.51423
          },
          {
            "beatIndex": 3,
            "startRatio": 0.5183,
            "narrStartRatio": 0.5403,
            "endRatio": 0.62773
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63179,
            "narrStartRatio": 0.65213,
            "endRatio": 0.72699
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73105,
            "narrStartRatio": 0.75545,
            "endRatio": 0.83771
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-palm-sunday/george.mp3",
        "durationSec": 132.12,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.1351,
            "narrStartRatio": 0.15951,
            "endRatio": 0.27436
          },
          {
            "beatIndex": 1,
            "startRatio": 0.27852,
            "narrStartRatio": 0.29915,
            "endRatio": 0.38505
          },
          {
            "beatIndex": 2,
            "startRatio": 0.38921,
            "narrStartRatio": 0.41911,
            "endRatio": 0.51561
          },
          {
            "beatIndex": 3,
            "startRatio": 0.51977,
            "narrStartRatio": 0.54494,
            "endRatio": 0.6299
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63406,
            "narrStartRatio": 0.65847,
            "endRatio": 0.73529
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73945,
            "narrStartRatio": 0.76575,
            "endRatio": 0.84674
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-last-supper": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-last-supper/clara.mp3",
    "durationSec": 119.67,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.13599,
        "narrStartRatio": 0.15647,
        "endRatio": 0.2465
      },
      {
        "beatIndex": 1,
        "startRatio": 0.2511,
        "narrStartRatio": 0.27032,
        "endRatio": 0.371
      },
      {
        "beatIndex": 2,
        "startRatio": 0.3756,
        "narrStartRatio": 0.40234,
        "endRatio": 0.48841
      },
      {
        "beatIndex": 3,
        "startRatio": 0.493,
        "narrStartRatio": 0.51849,
        "endRatio": 0.60476
      },
      {
        "beatIndex": 4,
        "startRatio": 0.60936,
        "narrStartRatio": 0.63004,
        "endRatio": 0.72634
      },
      {
        "beatIndex": 5,
        "startRatio": 0.73094,
        "narrStartRatio": 0.75162,
        "endRatio": 0.83351
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-last-supper/clara.mp3",
        "durationSec": 119.67,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13599,
            "narrStartRatio": 0.15647,
            "endRatio": 0.2465
          },
          {
            "beatIndex": 1,
            "startRatio": 0.2511,
            "narrStartRatio": 0.27032,
            "endRatio": 0.371
          },
          {
            "beatIndex": 2,
            "startRatio": 0.3756,
            "narrStartRatio": 0.40234,
            "endRatio": 0.48841
          },
          {
            "beatIndex": 3,
            "startRatio": 0.493,
            "narrStartRatio": 0.51849,
            "endRatio": 0.60476
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60936,
            "narrStartRatio": 0.63004,
            "endRatio": 0.72634
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73094,
            "narrStartRatio": 0.75162,
            "endRatio": 0.83351
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-last-supper/michael.mp3",
        "durationSec": 131.85,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13424,
            "narrStartRatio": 0.15472,
            "endRatio": 0.24384
          },
          {
            "beatIndex": 1,
            "startRatio": 0.24801,
            "narrStartRatio": 0.26811,
            "endRatio": 0.37088
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37505,
            "narrStartRatio": 0.4033,
            "endRatio": 0.48995
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49412,
            "narrStartRatio": 0.52181,
            "endRatio": 0.60675
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61092,
            "narrStartRatio": 0.6333,
            "endRatio": 0.72962
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73379,
            "narrStartRatio": 0.75484,
            "endRatio": 0.83694
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-last-supper/george.mp3",
        "durationSec": 128.53,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.12994,
            "narrStartRatio": 0.15211,
            "endRatio": 0.24217
          },
          {
            "beatIndex": 1,
            "startRatio": 0.24645,
            "narrStartRatio": 0.26843,
            "endRatio": 0.36724
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37152,
            "narrStartRatio": 0.40128,
            "endRatio": 0.48687
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49115,
            "narrStartRatio": 0.51935,
            "endRatio": 0.60494
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60922,
            "narrStartRatio": 0.63295,
            "endRatio": 0.7304
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73468,
            "narrStartRatio": 0.75705,
            "endRatio": 0.84205
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-gethsemane": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-gethsemane/clara.mp3",
    "durationSec": 121.97,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.12708,
        "narrStartRatio": 0.14716,
        "endRatio": 0.24472
      },
      {
        "beatIndex": 1,
        "startRatio": 0.24923,
        "narrStartRatio": 0.26911,
        "endRatio": 0.36134
      },
      {
        "beatIndex": 2,
        "startRatio": 0.36585,
        "narrStartRatio": 0.39168,
        "endRatio": 0.49088
      },
      {
        "beatIndex": 3,
        "startRatio": 0.49539,
        "narrStartRatio": 0.51506,
        "endRatio": 0.59397
      },
      {
        "beatIndex": 4,
        "startRatio": 0.59848,
        "narrStartRatio": 0.61857,
        "endRatio": 0.71511
      },
      {
        "beatIndex": 5,
        "startRatio": 0.71961,
        "narrStartRatio": 0.74114,
        "endRatio": 0.82906
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-gethsemane/clara.mp3",
        "durationSec": 121.97,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.12708,
            "narrStartRatio": 0.14716,
            "endRatio": 0.24472
          },
          {
            "beatIndex": 1,
            "startRatio": 0.24923,
            "narrStartRatio": 0.26911,
            "endRatio": 0.36134
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36585,
            "narrStartRatio": 0.39168,
            "endRatio": 0.49088
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49539,
            "narrStartRatio": 0.51506,
            "endRatio": 0.59397
          },
          {
            "beatIndex": 4,
            "startRatio": 0.59848,
            "narrStartRatio": 0.61857,
            "endRatio": 0.71511
          },
          {
            "beatIndex": 5,
            "startRatio": 0.71961,
            "narrStartRatio": 0.74114,
            "endRatio": 0.82906
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-gethsemane/michael.mp3",
        "durationSec": 134.25,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.12831,
            "narrStartRatio": 0.14935,
            "endRatio": 0.24749
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25158,
            "narrStartRatio": 0.27151,
            "endRatio": 0.36518
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36927,
            "narrStartRatio": 0.39479,
            "endRatio": 0.49274
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49683,
            "narrStartRatio": 0.51732,
            "endRatio": 0.59553
          },
          {
            "beatIndex": 4,
            "startRatio": 0.59963,
            "narrStartRatio": 0.62067,
            "endRatio": 0.71583
          },
          {
            "beatIndex": 5,
            "startRatio": 0.71993,
            "narrStartRatio": 0.74339,
            "endRatio": 0.83166
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-gethsemane/george.mp3",
        "durationSec": 132.38,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.12465,
            "narrStartRatio": 0.14636,
            "endRatio": 0.24457
          },
          {
            "beatIndex": 1,
            "startRatio": 0.24873,
            "narrStartRatio": 0.27252,
            "endRatio": 0.36204
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36619,
            "narrStartRatio": 0.3932,
            "endRatio": 0.49122
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49537,
            "narrStartRatio": 0.51785,
            "endRatio": 0.59736
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60151,
            "narrStartRatio": 0.62361,
            "endRatio": 0.71709
          },
          {
            "beatIndex": 5,
            "startRatio": 0.72125,
            "narrStartRatio": 0.74674,
            "endRatio": 0.8389
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-the-cross": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-the-cross/clara.mp3",
    "durationSec": 132.1,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.1268,
        "narrStartRatio": 0.14402,
        "endRatio": 0.23751
      },
      {
        "beatIndex": 1,
        "startRatio": 0.24167,
        "narrStartRatio": 0.25852,
        "endRatio": 0.35125
      },
      {
        "beatIndex": 2,
        "startRatio": 0.35541,
        "narrStartRatio": 0.37188,
        "endRatio": 0.47369
      },
      {
        "beatIndex": 3,
        "startRatio": 0.47786,
        "narrStartRatio": 0.49338,
        "endRatio": 0.58119
      },
      {
        "beatIndex": 4,
        "startRatio": 0.58535,
        "narrStartRatio": 0.60901,
        "endRatio": 0.74129
      },
      {
        "beatIndex": 5,
        "startRatio": 0.74546,
        "narrStartRatio": 0.76722,
        "endRatio": 0.86298
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-the-cross/clara.mp3",
        "durationSec": 132.1,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.1268,
            "narrStartRatio": 0.14402,
            "endRatio": 0.23751
          },
          {
            "beatIndex": 1,
            "startRatio": 0.24167,
            "narrStartRatio": 0.25852,
            "endRatio": 0.35125
          },
          {
            "beatIndex": 2,
            "startRatio": 0.35541,
            "narrStartRatio": 0.37188,
            "endRatio": 0.47369
          },
          {
            "beatIndex": 3,
            "startRatio": 0.47786,
            "narrStartRatio": 0.49338,
            "endRatio": 0.58119
          },
          {
            "beatIndex": 4,
            "startRatio": 0.58535,
            "narrStartRatio": 0.60901,
            "endRatio": 0.74129
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74546,
            "narrStartRatio": 0.76722,
            "endRatio": 0.86298
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-the-cross/michael.mp3",
        "durationSec": 145.78,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.12159,
            "narrStartRatio": 0.13943,
            "endRatio": 0.23461
          },
          {
            "beatIndex": 1,
            "startRatio": 0.23838,
            "narrStartRatio": 0.2557,
            "endRatio": 0.35277
          },
          {
            "beatIndex": 2,
            "startRatio": 0.35654,
            "narrStartRatio": 0.37318,
            "endRatio": 0.48002
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48379,
            "narrStartRatio": 0.49957,
            "endRatio": 0.58566
          },
          {
            "beatIndex": 4,
            "startRatio": 0.58944,
            "narrStartRatio": 0.61345,
            "endRatio": 0.74207
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74584,
            "narrStartRatio": 0.76779,
            "endRatio": 0.86486
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-the-cross/george.mp3",
        "durationSec": 140.1,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.11759,
            "narrStartRatio": 0.13722,
            "endRatio": 0.23733
          },
          {
            "beatIndex": 1,
            "startRatio": 0.24126,
            "narrStartRatio": 0.26053,
            "endRatio": 0.35296
          },
          {
            "beatIndex": 2,
            "startRatio": 0.35689,
            "narrStartRatio": 0.37509,
            "endRatio": 0.47627
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48019,
            "narrStartRatio": 0.49714,
            "endRatio": 0.58333
          },
          {
            "beatIndex": 4,
            "startRatio": 0.58726,
            "narrStartRatio": 0.61367,
            "endRatio": 0.74215
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74607,
            "narrStartRatio": 0.77088,
            "endRatio": 0.86706
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-ascension": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-ascension/clara.mp3",
    "durationSec": 121.3,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.13438,
        "narrStartRatio": 0.15849,
        "endRatio": 0.26649
      },
      {
        "beatIndex": 1,
        "startRatio": 0.27102,
        "narrStartRatio": 0.29081,
        "endRatio": 0.36851
      },
      {
        "beatIndex": 2,
        "startRatio": 0.37304,
        "narrStartRatio": 0.39345,
        "endRatio": 0.50371
      },
      {
        "beatIndex": 3,
        "startRatio": 0.50824,
        "narrStartRatio": 0.52906,
        "endRatio": 0.6014
      },
      {
        "beatIndex": 4,
        "startRatio": 0.60594,
        "narrStartRatio": 0.62881,
        "endRatio": 0.72341
      },
      {
        "beatIndex": 5,
        "startRatio": 0.72795,
        "narrStartRatio": 0.74794,
        "endRatio": 0.83697
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-ascension/clara.mp3",
        "durationSec": 121.3,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13438,
            "narrStartRatio": 0.15849,
            "endRatio": 0.26649
          },
          {
            "beatIndex": 1,
            "startRatio": 0.27102,
            "narrStartRatio": 0.29081,
            "endRatio": 0.36851
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37304,
            "narrStartRatio": 0.39345,
            "endRatio": 0.50371
          },
          {
            "beatIndex": 3,
            "startRatio": 0.50824,
            "narrStartRatio": 0.52906,
            "endRatio": 0.6014
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60594,
            "narrStartRatio": 0.62881,
            "endRatio": 0.72341
          },
          {
            "beatIndex": 5,
            "startRatio": 0.72795,
            "narrStartRatio": 0.74794,
            "endRatio": 0.83697
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-ascension/michael.mp3",
        "durationSec": 133.18,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13178,
            "narrStartRatio": 0.15694,
            "endRatio": 0.26413
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26826,
            "narrStartRatio": 0.28872,
            "endRatio": 0.3655
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36963,
            "narrStartRatio": 0.39065,
            "endRatio": 0.49953
          },
          {
            "beatIndex": 3,
            "startRatio": 0.50366,
            "narrStartRatio": 0.526,
            "endRatio": 0.59921
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60334,
            "narrStartRatio": 0.62681,
            "endRatio": 0.72499
          },
          {
            "beatIndex": 5,
            "startRatio": 0.72912,
            "narrStartRatio": 0.75033,
            "endRatio": 0.8395
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-ascension/george.mp3",
        "durationSec": 130.45,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.12898,
            "narrStartRatio": 0.15619,
            "endRatio": 0.26313
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26734,
            "narrStartRatio": 0.29034,
            "endRatio": 0.37102
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37524,
            "narrStartRatio": 0.39651,
            "endRatio": 0.50326
          },
          {
            "beatIndex": 3,
            "startRatio": 0.50747,
            "narrStartRatio": 0.53085,
            "endRatio": 0.60291
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60713,
            "narrStartRatio": 0.63358,
            "endRatio": 0.73055
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73476,
            "narrStartRatio": 0.75814,
            "endRatio": 0.84707
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-temptation-wilderness": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-temptation-wilderness/clara.mp3",
    "durationSec": 154.95,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.1223,
        "narrStartRatio": 0.14279,
        "endRatio": 0.25379
      },
      {
        "beatIndex": 1,
        "startRatio": 0.25734,
        "narrStartRatio": 0.27412,
        "endRatio": 0.40174
      },
      {
        "beatIndex": 2,
        "startRatio": 0.40529,
        "narrStartRatio": 0.42159,
        "endRatio": 0.53695
      },
      {
        "beatIndex": 3,
        "startRatio": 0.5405,
        "narrStartRatio": 0.55663,
        "endRatio": 0.6344
      },
      {
        "beatIndex": 4,
        "startRatio": 0.63795,
        "narrStartRatio": 0.65247,
        "endRatio": 0.75153
      },
      {
        "beatIndex": 5,
        "startRatio": 0.75508,
        "narrStartRatio": 0.77283,
        "endRatio": 0.85334
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-temptation-wilderness/clara.mp3",
        "durationSec": 154.95,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.1223,
            "narrStartRatio": 0.14279,
            "endRatio": 0.25379
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25734,
            "narrStartRatio": 0.27412,
            "endRatio": 0.40174
          },
          {
            "beatIndex": 2,
            "startRatio": 0.40529,
            "narrStartRatio": 0.42159,
            "endRatio": 0.53695
          },
          {
            "beatIndex": 3,
            "startRatio": 0.5405,
            "narrStartRatio": 0.55663,
            "endRatio": 0.6344
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63795,
            "narrStartRatio": 0.65247,
            "endRatio": 0.75153
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75508,
            "narrStartRatio": 0.77283,
            "endRatio": 0.85334
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-temptation-wilderness/michael.mp3",
        "durationSec": 171.15,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.12124,
            "narrStartRatio": 0.14183,
            "endRatio": 0.25285
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25606,
            "narrStartRatio": 0.27388,
            "endRatio": 0.40169
          },
          {
            "beatIndex": 2,
            "startRatio": 0.40491,
            "narrStartRatio": 0.422,
            "endRatio": 0.53754
          },
          {
            "beatIndex": 3,
            "startRatio": 0.54075,
            "narrStartRatio": 0.55814,
            "endRatio": 0.63716
          },
          {
            "beatIndex": 4,
            "startRatio": 0.64037,
            "narrStartRatio": 0.656,
            "endRatio": 0.7546
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75781,
            "narrStartRatio": 0.77549,
            "endRatio": 0.8551
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-temptation-wilderness/george.mp3",
        "durationSec": 164.0,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.11738,
            "narrStartRatio": 0.14131,
            "endRatio": 0.25335
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25671,
            "narrStartRatio": 0.27744,
            "endRatio": 0.40061
          },
          {
            "beatIndex": 2,
            "startRatio": 0.40396,
            "narrStartRatio": 0.42348,
            "endRatio": 0.53689
          },
          {
            "beatIndex": 3,
            "startRatio": 0.54024,
            "narrStartRatio": 0.55915,
            "endRatio": 0.6372
          },
          {
            "beatIndex": 4,
            "startRatio": 0.64055,
            "narrStartRatio": 0.65777,
            "endRatio": 0.75579
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75915,
            "narrStartRatio": 0.78018,
            "endRatio": 0.86052
          }
        ]
      }
    }
  },
  "story-nicodemus": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-nicodemus/clara.mp3",
    "durationSec": 147.1,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.12559,
        "narrStartRatio": 0.14259,
        "endRatio": 0.25442
      },
      {
        "beatIndex": 1,
        "startRatio": 0.25816,
        "narrStartRatio": 0.2743,
        "endRatio": 0.36965
      },
      {
        "beatIndex": 2,
        "startRatio": 0.37339,
        "narrStartRatio": 0.3914,
        "endRatio": 0.51717
      },
      {
        "beatIndex": 3,
        "startRatio": 0.5209,
        "narrStartRatio": 0.53841,
        "endRatio": 0.64208
      },
      {
        "beatIndex": 4,
        "startRatio": 0.64582,
        "narrStartRatio": 0.66366,
        "endRatio": 0.75816
      },
      {
        "beatIndex": 5,
        "startRatio": 0.7619,
        "narrStartRatio": 0.77702,
        "endRatio": 0.86591
      }
    ],
    "variants": {
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-nicodemus.mp3",
        "durationSec": 156.1,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.12316,
            "narrStartRatio": 0.1427,
            "endRatio": 0.25192
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25545,
            "narrStartRatio": 0.27274,
            "endRatio": 0.36611
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36963,
            "narrStartRatio": 0.39013,
            "endRatio": 0.51345
          },
          {
            "beatIndex": 3,
            "startRatio": 0.51698,
            "narrStartRatio": 0.5378,
            "endRatio": 0.6411
          },
          {
            "beatIndex": 4,
            "startRatio": 0.64462,
            "narrStartRatio": 0.66672,
            "endRatio": 0.76281
          },
          {
            "beatIndex": 5,
            "startRatio": 0.76634,
            "narrStartRatio": 0.78315,
            "endRatio": 0.87316
          }
        ]
      },
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-nicodemus/clara.mp3",
        "durationSec": 147.1,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.12559,
            "narrStartRatio": 0.14259,
            "endRatio": 0.25442
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25816,
            "narrStartRatio": 0.2743,
            "endRatio": 0.36965
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37339,
            "narrStartRatio": 0.3914,
            "endRatio": 0.51717
          },
          {
            "beatIndex": 3,
            "startRatio": 0.5209,
            "narrStartRatio": 0.53841,
            "endRatio": 0.64208
          },
          {
            "beatIndex": 4,
            "startRatio": 0.64582,
            "narrStartRatio": 0.66366,
            "endRatio": 0.75816
          },
          {
            "beatIndex": 5,
            "startRatio": 0.7619,
            "narrStartRatio": 0.77702,
            "endRatio": 0.86591
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-nicodemus/michael.mp3",
        "durationSec": 162.22,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.12406,
            "narrStartRatio": 0.14147,
            "endRatio": 0.2515
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25489,
            "narrStartRatio": 0.27184,
            "endRatio": 0.37016
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37356,
            "narrStartRatio": 0.39205,
            "endRatio": 0.51749
          },
          {
            "beatIndex": 3,
            "startRatio": 0.52088,
            "narrStartRatio": 0.53984,
            "endRatio": 0.64386
          },
          {
            "beatIndex": 4,
            "startRatio": 0.64725,
            "narrStartRatio": 0.66605,
            "endRatio": 0.76175
          },
          {
            "beatIndex": 5,
            "startRatio": 0.76514,
            "narrStartRatio": 0.78071,
            "endRatio": 0.86947
          }
        ]
      }
    }
  },
  "story-woman-well": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-woman-well/clara.mp3",
    "durationSec": 123.55,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.13031,
        "narrStartRatio": 0.14893,
        "endRatio": 0.23108
      },
      {
        "beatIndex": 1,
        "startRatio": 0.23553,
        "narrStartRatio": 0.25395,
        "endRatio": 0.34763
      },
      {
        "beatIndex": 2,
        "startRatio": 0.35208,
        "narrStartRatio": 0.37212,
        "endRatio": 0.47612
      },
      {
        "beatIndex": 3,
        "startRatio": 0.48057,
        "narrStartRatio": 0.50627,
        "endRatio": 0.59247
      },
      {
        "beatIndex": 4,
        "startRatio": 0.59692,
        "narrStartRatio": 0.61959,
        "endRatio": 0.71914
      },
      {
        "beatIndex": 5,
        "startRatio": 0.72359,
        "narrStartRatio": 0.74605,
        "endRatio": 0.8359
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-woman-well/clara.mp3",
        "durationSec": 123.55,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13031,
            "narrStartRatio": 0.14893,
            "endRatio": 0.23108
          },
          {
            "beatIndex": 1,
            "startRatio": 0.23553,
            "narrStartRatio": 0.25395,
            "endRatio": 0.34763
          },
          {
            "beatIndex": 2,
            "startRatio": 0.35208,
            "narrStartRatio": 0.37212,
            "endRatio": 0.47612
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48057,
            "narrStartRatio": 0.50627,
            "endRatio": 0.59247
          },
          {
            "beatIndex": 4,
            "startRatio": 0.59692,
            "narrStartRatio": 0.61959,
            "endRatio": 0.71914
          },
          {
            "beatIndex": 5,
            "startRatio": 0.72359,
            "narrStartRatio": 0.74605,
            "endRatio": 0.8359
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-woman-well/michael.mp3",
        "durationSec": 136.85,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.1297,
            "narrStartRatio": 0.14889,
            "endRatio": 0.22945
          },
          {
            "beatIndex": 1,
            "startRatio": 0.23347,
            "narrStartRatio": 0.2532,
            "endRatio": 0.34728
          },
          {
            "beatIndex": 2,
            "startRatio": 0.3513,
            "narrStartRatio": 0.37231,
            "endRatio": 0.47643
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48045,
            "narrStartRatio": 0.50767,
            "endRatio": 0.59499
          },
          {
            "beatIndex": 4,
            "startRatio": 0.59901,
            "narrStartRatio": 0.62258,
            "endRatio": 0.72232
          },
          {
            "beatIndex": 5,
            "startRatio": 0.72634,
            "narrStartRatio": 0.74973,
            "endRatio": 0.84235
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-woman-well/george.mp3",
        "durationSec": 131.82,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.12668,
            "narrStartRatio": 0.14754,
            "endRatio": 0.23156
          },
          {
            "beatIndex": 1,
            "startRatio": 0.23573,
            "narrStartRatio": 0.25564,
            "endRatio": 0.34515
          },
          {
            "beatIndex": 2,
            "startRatio": 0.34933,
            "narrStartRatio": 0.37379,
            "endRatio": 0.47866
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48284,
            "narrStartRatio": 0.51034,
            "endRatio": 0.59681
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60099,
            "narrStartRatio": 0.62773,
            "endRatio": 0.72274
          },
          {
            "beatIndex": 5,
            "startRatio": 0.72691,
            "narrStartRatio": 0.75365,
            "endRatio": 0.84392
          }
        ]
      }
    }
  },
  "story-paralytic-roof": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-paralytic-roof/clara.mp3",
    "durationSec": 120.17,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.13023,
        "narrStartRatio": 0.15124,
        "endRatio": 0.25234
      },
      {
        "beatIndex": 1,
        "startRatio": 0.25692,
        "narrStartRatio": 0.27918,
        "endRatio": 0.38049
      },
      {
        "beatIndex": 2,
        "startRatio": 0.38506,
        "narrStartRatio": 0.4042,
        "endRatio": 0.50218
      },
      {
        "beatIndex": 3,
        "startRatio": 0.50676,
        "narrStartRatio": 0.53006,
        "endRatio": 0.60454
      },
      {
        "beatIndex": 4,
        "startRatio": 0.60911,
        "narrStartRatio": 0.632,
        "endRatio": 0.72353
      },
      {
        "beatIndex": 5,
        "startRatio": 0.7281,
        "narrStartRatio": 0.75265,
        "endRatio": 0.82505
      }
    ],
    "variants": {
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-paralytic-roof.mp3",
        "durationSec": 133.55,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.12935,
            "narrStartRatio": 0.15051,
            "endRatio": 0.25066
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25477,
            "narrStartRatio": 0.27799,
            "endRatio": 0.37851
          },
          {
            "beatIndex": 2,
            "startRatio": 0.38263,
            "narrStartRatio": 0.40228,
            "endRatio": 0.50037
          },
          {
            "beatIndex": 3,
            "startRatio": 0.50449,
            "narrStartRatio": 0.52864,
            "endRatio": 0.60352
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60764,
            "narrStartRatio": 0.63029,
            "endRatio": 0.72314
          },
          {
            "beatIndex": 5,
            "startRatio": 0.72726,
            "narrStartRatio": 0.75328,
            "endRatio": 0.82853
          }
        ]
      },
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-paralytic-roof/clara.mp3",
        "durationSec": 120.17,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13023,
            "narrStartRatio": 0.15124,
            "endRatio": 0.25234
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25692,
            "narrStartRatio": 0.27918,
            "endRatio": 0.38049
          },
          {
            "beatIndex": 2,
            "startRatio": 0.38506,
            "narrStartRatio": 0.4042,
            "endRatio": 0.50218
          },
          {
            "beatIndex": 3,
            "startRatio": 0.50676,
            "narrStartRatio": 0.53006,
            "endRatio": 0.60454
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60911,
            "narrStartRatio": 0.632,
            "endRatio": 0.72353
          },
          {
            "beatIndex": 5,
            "startRatio": 0.7281,
            "narrStartRatio": 0.75265,
            "endRatio": 0.82505
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-paralytic-roof/george.mp3",
        "durationSec": 129.93,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.12276,
            "narrStartRatio": 0.14701,
            "endRatio": 0.24803
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25226,
            "narrStartRatio": 0.27766,
            "endRatio": 0.37868
          },
          {
            "beatIndex": 2,
            "startRatio": 0.38291,
            "narrStartRatio": 0.40331,
            "endRatio": 0.5026
          },
          {
            "beatIndex": 3,
            "startRatio": 0.50683,
            "narrStartRatio": 0.53242,
            "endRatio": 0.6067
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61093,
            "narrStartRatio": 0.63748,
            "endRatio": 0.72888
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73312,
            "narrStartRatio": 0.76082,
            "endRatio": 0.83567
          }
        ]
      }
    }
  },
  "story-jairus-daughter": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-jairus-daughter/clara.mp3",
    "durationSec": 122.83,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.1323,
        "narrStartRatio": 0.15225,
        "endRatio": 0.24486
      },
      {
        "beatIndex": 1,
        "startRatio": 0.24934,
        "narrStartRatio": 0.26929,
        "endRatio": 0.37126
      },
      {
        "beatIndex": 2,
        "startRatio": 0.37574,
        "narrStartRatio": 0.39955,
        "endRatio": 0.47507
      },
      {
        "beatIndex": 3,
        "startRatio": 0.47954,
        "narrStartRatio": 0.50295,
        "endRatio": 0.60065
      },
      {
        "beatIndex": 4,
        "startRatio": 0.60513,
        "narrStartRatio": 0.62874,
        "endRatio": 0.72502
      },
      {
        "beatIndex": 5,
        "startRatio": 0.72949,
        "narrStartRatio": 0.7527,
        "endRatio": 0.84063
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-jairus-daughter/clara.mp3",
        "durationSec": 122.83,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.1323,
            "narrStartRatio": 0.15225,
            "endRatio": 0.24486
          },
          {
            "beatIndex": 1,
            "startRatio": 0.24934,
            "narrStartRatio": 0.26929,
            "endRatio": 0.37126
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37574,
            "narrStartRatio": 0.39955,
            "endRatio": 0.47507
          },
          {
            "beatIndex": 3,
            "startRatio": 0.47954,
            "narrStartRatio": 0.50295,
            "endRatio": 0.60065
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60513,
            "narrStartRatio": 0.62874,
            "endRatio": 0.72502
          },
          {
            "beatIndex": 5,
            "startRatio": 0.72949,
            "narrStartRatio": 0.7527,
            "endRatio": 0.84063
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-jairus-daughter/michael.mp3",
        "durationSec": 135.78,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13276,
            "narrStartRatio": 0.15338,
            "endRatio": 0.24636
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25041,
            "narrStartRatio": 0.27159,
            "endRatio": 0.37323
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37728,
            "narrStartRatio": 0.4014,
            "endRatio": 0.47689
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48094,
            "narrStartRatio": 0.50396,
            "endRatio": 0.6032
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60725,
            "narrStartRatio": 0.63193,
            "endRatio": 0.72804
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73209,
            "narrStartRatio": 0.75603,
            "endRatio": 0.84331
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-jairus-daughter/george.mp3",
        "durationSec": 132.82,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.12799,
            "narrStartRatio": 0.14869,
            "endRatio": 0.24073
          },
          {
            "beatIndex": 1,
            "startRatio": 0.24487,
            "narrStartRatio": 0.26821,
            "endRatio": 0.37192
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37606,
            "narrStartRatio": 0.40241,
            "endRatio": 0.47751
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48165,
            "narrStartRatio": 0.50687,
            "endRatio": 0.60154
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60568,
            "narrStartRatio": 0.63279,
            "endRatio": 0.72784
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73198,
            "narrStartRatio": 0.75871,
            "endRatio": 0.84717
          }
        ]
      }
    }
  },
  "story-centurion-faith": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-centurion-faith/clara.mp3",
    "durationSec": 117.8,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.13688,
        "narrStartRatio": 0.15705,
        "endRatio": 0.26825
      },
      {
        "beatIndex": 1,
        "startRatio": 0.27292,
        "narrStartRatio": 0.29499,
        "endRatio": 0.40492
      },
      {
        "beatIndex": 2,
        "startRatio": 0.40959,
        "narrStartRatio": 0.42827,
        "endRatio": 0.5225
      },
      {
        "beatIndex": 3,
        "startRatio": 0.52716,
        "narrStartRatio": 0.54839,
        "endRatio": 0.61694
      },
      {
        "beatIndex": 4,
        "startRatio": 0.6216,
        "narrStartRatio": 0.6475,
        "endRatio": 0.73175
      },
      {
        "beatIndex": 5,
        "startRatio": 0.73642,
        "narrStartRatio": 0.75722,
        "endRatio": 0.82683
      }
    ],
    "variants": {
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-centurion-faith.mp3",
        "durationSec": 126.4,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.1339,
            "narrStartRatio": 0.15585,
            "endRatio": 0.26266
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26701,
            "narrStartRatio": 0.29351,
            "endRatio": 0.40309
          },
          {
            "beatIndex": 2,
            "startRatio": 0.40744,
            "narrStartRatio": 0.4284,
            "endRatio": 0.52354
          },
          {
            "beatIndex": 3,
            "startRatio": 0.52789,
            "narrStartRatio": 0.55202,
            "endRatio": 0.62045
          },
          {
            "beatIndex": 4,
            "startRatio": 0.6248,
            "narrStartRatio": 0.65348,
            "endRatio": 0.73794
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74229,
            "narrStartRatio": 0.76602,
            "endRatio": 0.83604
          }
        ]
      },
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-centurion-faith/clara.mp3",
        "durationSec": 117.8,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13688,
            "narrStartRatio": 0.15705,
            "endRatio": 0.26825
          },
          {
            "beatIndex": 1,
            "startRatio": 0.27292,
            "narrStartRatio": 0.29499,
            "endRatio": 0.40492
          },
          {
            "beatIndex": 2,
            "startRatio": 0.40959,
            "narrStartRatio": 0.42827,
            "endRatio": 0.5225
          },
          {
            "beatIndex": 3,
            "startRatio": 0.52716,
            "narrStartRatio": 0.54839,
            "endRatio": 0.61694
          },
          {
            "beatIndex": 4,
            "startRatio": 0.6216,
            "narrStartRatio": 0.6475,
            "endRatio": 0.73175
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73642,
            "narrStartRatio": 0.75722,
            "endRatio": 0.82683
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-centurion-faith/michael.mp3",
        "durationSec": 130.65,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13567,
            "narrStartRatio": 0.15691,
            "endRatio": 0.2677
          },
          {
            "beatIndex": 1,
            "startRatio": 0.27191,
            "narrStartRatio": 0.29392,
            "endRatio": 0.40662
          },
          {
            "beatIndex": 2,
            "startRatio": 0.41083,
            "narrStartRatio": 0.43054,
            "endRatio": 0.5243
          },
          {
            "beatIndex": 3,
            "startRatio": 0.52851,
            "narrStartRatio": 0.55033,
            "endRatio": 0.62113
          },
          {
            "beatIndex": 4,
            "startRatio": 0.62533,
            "narrStartRatio": 0.65212,
            "endRatio": 0.73594
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74015,
            "narrStartRatio": 0.76139,
            "endRatio": 0.8318
          }
        ]
      }
    }
  },
  "story-clears-temple": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-clears-temple/clara.mp3",
    "durationSec": 127.08,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.14617,
        "narrStartRatio": 0.16585,
        "endRatio": 0.26048
      },
      {
        "beatIndex": 1,
        "startRatio": 0.2648,
        "narrStartRatio": 0.28389,
        "endRatio": 0.37124
      },
      {
        "beatIndex": 2,
        "startRatio": 0.37557,
        "narrStartRatio": 0.39917,
        "endRatio": 0.48928
      },
      {
        "beatIndex": 3,
        "startRatio": 0.49361,
        "narrStartRatio": 0.51544,
        "endRatio": 0.59473
      },
      {
        "beatIndex": 4,
        "startRatio": 0.59906,
        "narrStartRatio": 0.61971,
        "endRatio": 0.74366
      },
      {
        "beatIndex": 5,
        "startRatio": 0.74798,
        "narrStartRatio": 0.76746,
        "endRatio": 0.83789
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-clears-temple/clara.mp3",
        "durationSec": 127.08,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14617,
            "narrStartRatio": 0.16585,
            "endRatio": 0.26048
          },
          {
            "beatIndex": 1,
            "startRatio": 0.2648,
            "narrStartRatio": 0.28389,
            "endRatio": 0.37124
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37557,
            "narrStartRatio": 0.39917,
            "endRatio": 0.48928
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49361,
            "narrStartRatio": 0.51544,
            "endRatio": 0.59473
          },
          {
            "beatIndex": 4,
            "startRatio": 0.59906,
            "narrStartRatio": 0.61971,
            "endRatio": 0.74366
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74798,
            "narrStartRatio": 0.76746,
            "endRatio": 0.83789
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-clears-temple/michael.mp3",
        "durationSec": 140.4,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14352,
            "narrStartRatio": 0.16364,
            "endRatio": 0.25908
          },
          {
            "beatIndex": 1,
            "startRatio": 0.263,
            "narrStartRatio": 0.28259,
            "endRatio": 0.37108
          },
          {
            "beatIndex": 2,
            "startRatio": 0.375,
            "narrStartRatio": 0.39957,
            "endRatio": 0.4911
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49501,
            "narrStartRatio": 0.51798,
            "endRatio": 0.59758
          },
          {
            "beatIndex": 4,
            "startRatio": 0.6015,
            "narrStartRatio": 0.62269,
            "endRatio": 0.74822
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75214,
            "narrStartRatio": 0.77244,
            "endRatio": 0.84135
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-clears-temple/george.mp3",
        "durationSec": 136.72,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14061,
            "narrStartRatio": 0.16292,
            "endRatio": 0.26093
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26495,
            "narrStartRatio": 0.28707,
            "endRatio": 0.37429
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37831,
            "narrStartRatio": 0.40391,
            "endRatio": 0.49168
          },
          {
            "beatIndex": 3,
            "startRatio": 0.4957,
            "narrStartRatio": 0.52094,
            "endRatio": 0.59956
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60358,
            "narrStartRatio": 0.62681,
            "endRatio": 0.74749
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75151,
            "narrStartRatio": 0.774,
            "endRatio": 0.8475
          }
        ]
      }
    }
  },
  "story-mary-martha": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-mary-martha/clara.mp3",
    "durationSec": 111.22,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.15284,
        "narrStartRatio": 0.17375,
        "endRatio": 0.26141
      },
      {
        "beatIndex": 1,
        "startRatio": 0.26635,
        "narrStartRatio": 0.28771,
        "endRatio": 0.36165
      },
      {
        "beatIndex": 2,
        "startRatio": 0.3666,
        "narrStartRatio": 0.39357,
        "endRatio": 0.47426
      },
      {
        "beatIndex": 3,
        "startRatio": 0.47921,
        "narrStartRatio": 0.49876,
        "endRatio": 0.57878
      },
      {
        "beatIndex": 4,
        "startRatio": 0.58373,
        "narrStartRatio": 0.60351,
        "endRatio": 0.70915
      },
      {
        "beatIndex": 5,
        "startRatio": 0.71409,
        "narrStartRatio": 0.73612,
        "endRatio": 0.83524
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-mary-martha/clara.mp3",
        "durationSec": 111.22,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.15284,
            "narrStartRatio": 0.17375,
            "endRatio": 0.26141
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26635,
            "narrStartRatio": 0.28771,
            "endRatio": 0.36165
          },
          {
            "beatIndex": 2,
            "startRatio": 0.3666,
            "narrStartRatio": 0.39357,
            "endRatio": 0.47426
          },
          {
            "beatIndex": 3,
            "startRatio": 0.47921,
            "narrStartRatio": 0.49876,
            "endRatio": 0.57878
          },
          {
            "beatIndex": 4,
            "startRatio": 0.58373,
            "narrStartRatio": 0.60351,
            "endRatio": 0.70915
          },
          {
            "beatIndex": 5,
            "startRatio": 0.71409,
            "narrStartRatio": 0.73612,
            "endRatio": 0.83524
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-mary-martha/michael.mp3",
        "durationSec": 122.15,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.15227,
            "narrStartRatio": 0.17376,
            "endRatio": 0.263
          },
          {
            "beatIndex": 1,
            "startRatio": 0.2675,
            "narrStartRatio": 0.28878,
            "endRatio": 0.36205
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36656,
            "narrStartRatio": 0.39337,
            "endRatio": 0.4738
          },
          {
            "beatIndex": 3,
            "startRatio": 0.47831,
            "narrStartRatio": 0.49918,
            "endRatio": 0.58064
          },
          {
            "beatIndex": 4,
            "startRatio": 0.58514,
            "narrStartRatio": 0.60499,
            "endRatio": 0.7104
          },
          {
            "beatIndex": 5,
            "startRatio": 0.7149,
            "narrStartRatio": 0.73844,
            "endRatio": 0.83893
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-mary-martha/george.mp3",
        "durationSec": 118.4,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.15118,
            "narrStartRatio": 0.17356,
            "endRatio": 0.26225
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26689,
            "narrStartRatio": 0.29181,
            "endRatio": 0.36508
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36972,
            "narrStartRatio": 0.40139,
            "endRatio": 0.48163
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48628,
            "narrStartRatio": 0.50802,
            "endRatio": 0.5872
          },
          {
            "beatIndex": 4,
            "startRatio": 0.59185,
            "narrStartRatio": 0.61486,
            "endRatio": 0.72023
          },
          {
            "beatIndex": 5,
            "startRatio": 0.72487,
            "narrStartRatio": 0.74768,
            "endRatio": 0.84438
          }
        ]
      }
    }
  },
  "story-ten-lepers": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-ten-lepers/clara.mp3",
    "durationSec": 120.05,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.1489,
        "narrStartRatio": 0.16826,
        "endRatio": 0.26947
      },
      {
        "beatIndex": 1,
        "startRatio": 0.27405,
        "narrStartRatio": 0.29967,
        "endRatio": 0.3611
      },
      {
        "beatIndex": 2,
        "startRatio": 0.36568,
        "narrStartRatio": 0.38505,
        "endRatio": 0.48896
      },
      {
        "beatIndex": 3,
        "startRatio": 0.49354,
        "narrStartRatio": 0.51541,
        "endRatio": 0.61079
      },
      {
        "beatIndex": 4,
        "startRatio": 0.61537,
        "narrStartRatio": 0.63411,
        "endRatio": 0.74469
      },
      {
        "beatIndex": 5,
        "startRatio": 0.74927,
        "narrStartRatio": 0.77843,
        "endRatio": 0.84298
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-ten-lepers/clara.mp3",
        "durationSec": 120.05,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.1489,
            "narrStartRatio": 0.16826,
            "endRatio": 0.26947
          },
          {
            "beatIndex": 1,
            "startRatio": 0.27405,
            "narrStartRatio": 0.29967,
            "endRatio": 0.3611
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36568,
            "narrStartRatio": 0.38505,
            "endRatio": 0.48896
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49354,
            "narrStartRatio": 0.51541,
            "endRatio": 0.61079
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61537,
            "narrStartRatio": 0.63411,
            "endRatio": 0.74469
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74927,
            "narrStartRatio": 0.77843,
            "endRatio": 0.84298
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-ten-lepers/michael.mp3",
        "durationSec": 132.2,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14599,
            "narrStartRatio": 0.16566,
            "endRatio": 0.2674
          },
          {
            "beatIndex": 1,
            "startRatio": 0.27156,
            "narrStartRatio": 0.29728,
            "endRatio": 0.36006
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36422,
            "narrStartRatio": 0.38408,
            "endRatio": 0.48771
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49187,
            "narrStartRatio": 0.51418,
            "endRatio": 0.60741
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61157,
            "narrStartRatio": 0.63086,
            "endRatio": 0.74073
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74489,
            "narrStartRatio": 0.77591,
            "endRatio": 0.84323
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-ten-lepers/george.mp3",
        "durationSec": 126.9,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14362,
            "narrStartRatio": 0.16588,
            "endRatio": 0.26458
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26891,
            "narrStartRatio": 0.29689,
            "endRatio": 0.36013
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36446,
            "narrStartRatio": 0.38652,
            "endRatio": 0.48916
          },
          {
            "beatIndex": 3,
            "startRatio": 0.4935,
            "narrStartRatio": 0.51734,
            "endRatio": 0.61229
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61663,
            "narrStartRatio": 0.63731,
            "endRatio": 0.74665
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75099,
            "narrStartRatio": 0.78231,
            "endRatio": 0.8485
          }
        ]
      }
    }
  },
  "story-blind-bartimaeus": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-blind-bartimaeus/clara.mp3",
    "durationSec": 114.05,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.14533,
        "narrStartRatio": 0.16769,
        "endRatio": 0.26392
      },
      {
        "beatIndex": 1,
        "startRatio": 0.26874,
        "narrStartRatio": 0.29263,
        "endRatio": 0.39149
      },
      {
        "beatIndex": 2,
        "startRatio": 0.39632,
        "narrStartRatio": 0.41933,
        "endRatio": 0.51337
      },
      {
        "beatIndex": 3,
        "startRatio": 0.51819,
        "narrStartRatio": 0.53946,
        "endRatio": 0.61048
      },
      {
        "beatIndex": 4,
        "startRatio": 0.6153,
        "narrStartRatio": 0.63547,
        "endRatio": 0.72402
      },
      {
        "beatIndex": 5,
        "startRatio": 0.72885,
        "narrStartRatio": 0.75384,
        "endRatio": 0.83648
      }
    ],
    "variants": {
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-blind-bartimaeus.mp3",
        "durationSec": 125.45,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14747,
            "narrStartRatio": 0.17039,
            "endRatio": 0.26684
          },
          {
            "beatIndex": 1,
            "startRatio": 0.27122,
            "narrStartRatio": 0.29613,
            "endRatio": 0.39597
          },
          {
            "beatIndex": 2,
            "startRatio": 0.40036,
            "narrStartRatio": 0.42367,
            "endRatio": 0.51694
          },
          {
            "beatIndex": 3,
            "startRatio": 0.52132,
            "narrStartRatio": 0.54344,
            "endRatio": 0.61519
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61957,
            "narrStartRatio": 0.64069,
            "endRatio": 0.72539
          },
          {
            "beatIndex": 5,
            "startRatio": 0.72977,
            "narrStartRatio": 0.75568,
            "endRatio": 0.83798
          }
        ]
      },
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-blind-bartimaeus/clara.mp3",
        "durationSec": 114.05,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14533,
            "narrStartRatio": 0.16769,
            "endRatio": 0.26392
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26874,
            "narrStartRatio": 0.29263,
            "endRatio": 0.39149
          },
          {
            "beatIndex": 2,
            "startRatio": 0.39632,
            "narrStartRatio": 0.41933,
            "endRatio": 0.51337
          },
          {
            "beatIndex": 3,
            "startRatio": 0.51819,
            "narrStartRatio": 0.53946,
            "endRatio": 0.61048
          },
          {
            "beatIndex": 4,
            "startRatio": 0.6153,
            "narrStartRatio": 0.63547,
            "endRatio": 0.72402
          },
          {
            "beatIndex": 5,
            "startRatio": 0.72885,
            "narrStartRatio": 0.75384,
            "endRatio": 0.83648
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-blind-bartimaeus/george.mp3",
        "durationSec": 125.58,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14215,
            "narrStartRatio": 0.16743,
            "endRatio": 0.26498
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26936,
            "narrStartRatio": 0.29644,
            "endRatio": 0.39478
          },
          {
            "beatIndex": 2,
            "startRatio": 0.39916,
            "narrStartRatio": 0.42445,
            "endRatio": 0.51822
          },
          {
            "beatIndex": 3,
            "startRatio": 0.5226,
            "narrStartRatio": 0.54469,
            "endRatio": 0.61836
          },
          {
            "beatIndex": 4,
            "startRatio": 0.62274,
            "narrStartRatio": 0.64463,
            "endRatio": 0.72805
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73243,
            "narrStartRatio": 0.7611,
            "endRatio": 0.8473
          }
        ]
      }
    }
  },
  "story-peter-restored": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-peter-restored/clara.mp3",
    "durationSec": 130.8,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.14507,
        "narrStartRatio": 0.16418,
        "endRatio": 0.25497
      },
      {
        "beatIndex": 1,
        "startRatio": 0.25917,
        "narrStartRatio": 0.27695,
        "endRatio": 0.36086
      },
      {
        "beatIndex": 2,
        "startRatio": 0.36506,
        "narrStartRatio": 0.38131,
        "endRatio": 0.51472
      },
      {
        "beatIndex": 3,
        "startRatio": 0.51892,
        "narrStartRatio": 0.54243,
        "endRatio": 0.62863
      },
      {
        "beatIndex": 4,
        "startRatio": 0.63284,
        "narrStartRatio": 0.65061,
        "endRatio": 0.75459
      },
      {
        "beatIndex": 5,
        "startRatio": 0.75879,
        "narrStartRatio": 0.77771,
        "endRatio": 0.85531
      }
    ],
    "variants": {
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-peter-restored.mp3",
        "durationSec": 145.0,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14466,
            "narrStartRatio": 0.165,
            "endRatio": 0.25603
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25983,
            "narrStartRatio": 0.27948,
            "endRatio": 0.36241
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36621,
            "narrStartRatio": 0.38259,
            "endRatio": 0.51793
          },
          {
            "beatIndex": 3,
            "startRatio": 0.52172,
            "narrStartRatio": 0.545,
            "endRatio": 0.63224
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63603,
            "narrStartRatio": 0.65448,
            "endRatio": 0.75586
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75966,
            "narrStartRatio": 0.77897,
            "endRatio": 0.85552
          }
        ]
      },
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-peter-restored/clara.mp3",
        "durationSec": 130.8,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14507,
            "narrStartRatio": 0.16418,
            "endRatio": 0.25497
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25917,
            "narrStartRatio": 0.27695,
            "endRatio": 0.36086
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36506,
            "narrStartRatio": 0.38131,
            "endRatio": 0.51472
          },
          {
            "beatIndex": 3,
            "startRatio": 0.51892,
            "narrStartRatio": 0.54243,
            "endRatio": 0.62863
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63284,
            "narrStartRatio": 0.65061,
            "endRatio": 0.75459
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75879,
            "narrStartRatio": 0.77771,
            "endRatio": 0.85531
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-peter-restored/george.mp3",
        "durationSec": 140.38,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14301,
            "narrStartRatio": 0.16509,
            "endRatio": 0.25574
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25966,
            "narrStartRatio": 0.28192,
            "endRatio": 0.36723
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37115,
            "narrStartRatio": 0.38825,
            "endRatio": 0.51647
          },
          {
            "beatIndex": 3,
            "startRatio": 0.52039,
            "narrStartRatio": 0.54497,
            "endRatio": 0.63206
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63598,
            "narrStartRatio": 0.65539,
            "endRatio": 0.75637
          },
          {
            "beatIndex": 5,
            "startRatio": 0.76028,
            "narrStartRatio": 0.78166,
            "endRatio": 0.85931
          }
        ]
      }
    }
  },
  "story-doubting-thomas": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-doubting-thomas/clara.mp3",
    "durationSec": 121.78,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.14473,
        "narrStartRatio": 0.16629,
        "endRatio": 0.27079
      },
      {
        "beatIndex": 1,
        "startRatio": 0.2753,
        "narrStartRatio": 0.29747,
        "endRatio": 0.39807
      },
      {
        "beatIndex": 2,
        "startRatio": 0.40259,
        "narrStartRatio": 0.42681,
        "endRatio": 0.50729
      },
      {
        "beatIndex": 3,
        "startRatio": 0.5118,
        "narrStartRatio": 0.53562,
        "endRatio": 0.63149
      },
      {
        "beatIndex": 4,
        "startRatio": 0.63601,
        "narrStartRatio": 0.6551,
        "endRatio": 0.73086
      },
      {
        "beatIndex": 5,
        "startRatio": 0.73537,
        "narrStartRatio": 0.75796,
        "endRatio": 0.84829
      }
    ],
    "variants": {
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-doubting-thomas.mp3",
        "durationSec": 130.32,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13716,
            "narrStartRatio": 0.16114,
            "endRatio": 0.26319
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26741,
            "narrStartRatio": 0.29273,
            "endRatio": 0.39363
          },
          {
            "beatIndex": 2,
            "startRatio": 0.39785,
            "narrStartRatio": 0.42432,
            "endRatio": 0.50489
          },
          {
            "beatIndex": 3,
            "startRatio": 0.50911,
            "narrStartRatio": 0.53635,
            "endRatio": 0.63284
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63706,
            "narrStartRatio": 0.6597,
            "endRatio": 0.73413
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73835,
            "narrStartRatio": 0.76348,
            "endRatio": 0.85421
          }
        ]
      },
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-doubting-thomas/clara.mp3",
        "durationSec": 121.78,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14473,
            "narrStartRatio": 0.16629,
            "endRatio": 0.27079
          },
          {
            "beatIndex": 1,
            "startRatio": 0.2753,
            "narrStartRatio": 0.29747,
            "endRatio": 0.39807
          },
          {
            "beatIndex": 2,
            "startRatio": 0.40259,
            "narrStartRatio": 0.42681,
            "endRatio": 0.50729
          },
          {
            "beatIndex": 3,
            "startRatio": 0.5118,
            "narrStartRatio": 0.53562,
            "endRatio": 0.63149
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63601,
            "narrStartRatio": 0.6551,
            "endRatio": 0.73086
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73537,
            "narrStartRatio": 0.75796,
            "endRatio": 0.84829
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-doubting-thomas/michael.mp3",
        "durationSec": 134.35,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.1431,
            "narrStartRatio": 0.16561,
            "endRatio": 0.26963
          },
          {
            "beatIndex": 1,
            "startRatio": 0.27373,
            "narrStartRatio": 0.29699,
            "endRatio": 0.39933
          },
          {
            "beatIndex": 2,
            "startRatio": 0.40342,
            "narrStartRatio": 0.42668,
            "endRatio": 0.50856
          },
          {
            "beatIndex": 3,
            "startRatio": 0.51265,
            "narrStartRatio": 0.53722,
            "endRatio": 0.63156
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63565,
            "narrStartRatio": 0.65575,
            "endRatio": 0.73204
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73614,
            "narrStartRatio": 0.76014,
            "endRatio": 0.85114
          }
        ]
      }
    }
  },
  "story-saul-damascus": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-saul-damascus/clara.mp3",
    "durationSec": 132.22,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.12781,
        "narrStartRatio": 0.14729,
        "endRatio": 0.25733
      },
      {
        "beatIndex": 1,
        "startRatio": 0.26149,
        "narrStartRatio": 0.28039,
        "endRatio": 0.37077
      },
      {
        "beatIndex": 2,
        "startRatio": 0.37493,
        "narrStartRatio": 0.3997,
        "endRatio": 0.48138
      },
      {
        "beatIndex": 3,
        "startRatio": 0.48554,
        "narrStartRatio": 0.50614,
        "endRatio": 0.60635
      },
      {
        "beatIndex": 4,
        "startRatio": 0.61051,
        "narrStartRatio": 0.63339,
        "endRatio": 0.75269
      },
      {
        "beatIndex": 5,
        "startRatio": 0.75685,
        "narrStartRatio": 0.77708,
        "endRatio": 0.86841
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-saul-damascus/clara.mp3",
        "durationSec": 132.22,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.12781,
            "narrStartRatio": 0.14729,
            "endRatio": 0.25733
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26149,
            "narrStartRatio": 0.28039,
            "endRatio": 0.37077
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37493,
            "narrStartRatio": 0.3997,
            "endRatio": 0.48138
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48554,
            "narrStartRatio": 0.50614,
            "endRatio": 0.60635
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61051,
            "narrStartRatio": 0.63339,
            "endRatio": 0.75269
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75685,
            "narrStartRatio": 0.77708,
            "endRatio": 0.86841
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-saul-damascus/michael.mp3",
        "durationSec": 146.05,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.12855,
            "narrStartRatio": 0.14807,
            "endRatio": 0.25693
          },
          {
            "beatIndex": 1,
            "startRatio": 0.2607,
            "narrStartRatio": 0.28021,
            "endRatio": 0.36871
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37248,
            "narrStartRatio": 0.39849,
            "endRatio": 0.47946
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48322,
            "narrStartRatio": 0.50462,
            "endRatio": 0.60442
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60818,
            "narrStartRatio": 0.63232,
            "endRatio": 0.75128
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75505,
            "narrStartRatio": 0.77576,
            "endRatio": 0.86802
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-saul-damascus/george.mp3",
        "durationSec": 142.32,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.12717,
            "narrStartRatio": 0.14931,
            "endRatio": 0.25979
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26366,
            "narrStartRatio": 0.28509,
            "endRatio": 0.37239
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37625,
            "narrStartRatio": 0.4026,
            "endRatio": 0.48252
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48639,
            "narrStartRatio": 0.51063,
            "endRatio": 0.60934
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61321,
            "narrStartRatio": 0.63903,
            "endRatio": 0.75602
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75988,
            "narrStartRatio": 0.78307,
            "endRatio": 0.87388
          }
        ]
      }
    }
  },
  "story-philip-ethiopian": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-philip-ethiopian/clara.mp3",
    "durationSec": 131.72,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.13456,
        "narrStartRatio": 0.15525,
        "endRatio": 0.26419
      },
      {
        "beatIndex": 1,
        "startRatio": 0.26836,
        "narrStartRatio": 0.28924,
        "endRatio": 0.37521
      },
      {
        "beatIndex": 2,
        "startRatio": 0.37939,
        "narrStartRatio": 0.40065,
        "endRatio": 0.50826
      },
      {
        "beatIndex": 3,
        "startRatio": 0.51243,
        "narrStartRatio": 0.53293,
        "endRatio": 0.63447
      },
      {
        "beatIndex": 4,
        "startRatio": 0.63864,
        "narrStartRatio": 0.65553,
        "endRatio": 0.74132
      },
      {
        "beatIndex": 5,
        "startRatio": 0.74549,
        "narrStartRatio": 0.7658,
        "endRatio": 0.85975
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-philip-ethiopian/clara.mp3",
        "durationSec": 131.72,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13456,
            "narrStartRatio": 0.15525,
            "endRatio": 0.26419
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26836,
            "narrStartRatio": 0.28924,
            "endRatio": 0.37521
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37939,
            "narrStartRatio": 0.40065,
            "endRatio": 0.50826
          },
          {
            "beatIndex": 3,
            "startRatio": 0.51243,
            "narrStartRatio": 0.53293,
            "endRatio": 0.63447
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63864,
            "narrStartRatio": 0.65553,
            "endRatio": 0.74132
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74549,
            "narrStartRatio": 0.7658,
            "endRatio": 0.85975
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-philip-ethiopian/michael.mp3",
        "durationSec": 145.85,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13164,
            "narrStartRatio": 0.15307,
            "endRatio": 0.26294
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26671,
            "narrStartRatio": 0.28865,
            "endRatio": 0.37401
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37779,
            "narrStartRatio": 0.40024,
            "endRatio": 0.5072
          },
          {
            "beatIndex": 3,
            "startRatio": 0.51097,
            "narrStartRatio": 0.53257,
            "endRatio": 0.63644
          },
          {
            "beatIndex": 4,
            "startRatio": 0.64021,
            "narrStartRatio": 0.65718,
            "endRatio": 0.74374
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74751,
            "narrStartRatio": 0.7686,
            "endRatio": 0.86373
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-philip-ethiopian/george.mp3",
        "durationSec": 141.75,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.12822,
            "narrStartRatio": 0.15132,
            "endRatio": 0.25855
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26243,
            "narrStartRatio": 0.28624,
            "endRatio": 0.37372
          },
          {
            "beatIndex": 2,
            "startRatio": 0.3776,
            "narrStartRatio": 0.40212,
            "endRatio": 0.50758
          },
          {
            "beatIndex": 3,
            "startRatio": 0.51146,
            "narrStartRatio": 0.53598,
            "endRatio": 0.63757
          },
          {
            "beatIndex": 4,
            "startRatio": 0.64145,
            "narrStartRatio": 0.66085,
            "endRatio": 0.74392
          },
          {
            "beatIndex": 5,
            "startRatio": 0.7478,
            "narrStartRatio": 0.7709,
            "endRatio": 0.86473
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-stephen-faith": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-stephen-faith/clara.mp3",
    "durationSec": 133.15,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.13162,
        "narrStartRatio": 0.1519,
        "endRatio": 0.24653
      },
      {
        "beatIndex": 1,
        "startRatio": 0.25066,
        "narrStartRatio": 0.26831,
        "endRatio": 0.34848
      },
      {
        "beatIndex": 2,
        "startRatio": 0.35261,
        "narrStartRatio": 0.3757,
        "endRatio": 0.47709
      },
      {
        "beatIndex": 3,
        "startRatio": 0.48122,
        "narrStartRatio": 0.50131,
        "endRatio": 0.59895
      },
      {
        "beatIndex": 4,
        "startRatio": 0.60308,
        "narrStartRatio": 0.62167,
        "endRatio": 0.71911
      },
      {
        "beatIndex": 5,
        "startRatio": 0.72324,
        "narrStartRatio": 0.7424,
        "endRatio": 0.83778
      }
    ],
    "variants": {
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-stephen-faith.mp3",
        "durationSec": 142.18,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.12907,
            "narrStartRatio": 0.15263,
            "endRatio": 0.24846
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25233,
            "narrStartRatio": 0.27255,
            "endRatio": 0.35186
          },
          {
            "beatIndex": 2,
            "startRatio": 0.35572,
            "narrStartRatio": 0.38263,
            "endRatio": 0.48198
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48584,
            "narrStartRatio": 0.51011,
            "endRatio": 0.60454
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60841,
            "narrStartRatio": 0.62968,
            "endRatio": 0.72393
          },
          {
            "beatIndex": 5,
            "startRatio": 0.7278,
            "narrStartRatio": 0.75013,
            "endRatio": 0.84579
          }
        ]
      },
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-stephen-faith/clara.mp3",
        "durationSec": 133.15,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13162,
            "narrStartRatio": 0.1519,
            "endRatio": 0.24653
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25066,
            "narrStartRatio": 0.26831,
            "endRatio": 0.34848
          },
          {
            "beatIndex": 2,
            "startRatio": 0.35261,
            "narrStartRatio": 0.3757,
            "endRatio": 0.47709
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48122,
            "narrStartRatio": 0.50131,
            "endRatio": 0.59895
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60308,
            "narrStartRatio": 0.62167,
            "endRatio": 0.71911
          },
          {
            "beatIndex": 5,
            "startRatio": 0.72324,
            "narrStartRatio": 0.7424,
            "endRatio": 0.83778
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-stephen-faith/michael.mp3",
        "durationSec": 146.3,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13158,
            "narrStartRatio": 0.15226,
            "endRatio": 0.24539
          },
          {
            "beatIndex": 1,
            "startRatio": 0.24915,
            "narrStartRatio": 0.2676,
            "endRatio": 0.34928
          },
          {
            "beatIndex": 2,
            "startRatio": 0.35304,
            "narrStartRatio": 0.37628,
            "endRatio": 0.47949
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48325,
            "narrStartRatio": 0.50478,
            "endRatio": 0.6027
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60646,
            "narrStartRatio": 0.62543,
            "endRatio": 0.72351
          },
          {
            "beatIndex": 5,
            "startRatio": 0.72727,
            "narrStartRatio": 0.7471,
            "endRatio": 0.84159
          }
        ]
      }
    }
  },
  "story-peter-cornelius": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-peter-cornelius/clara.mp3",
    "durationSec": 141.22,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.11931,
        "narrStartRatio": 0.13702,
        "endRatio": 0.26182
      },
      {
        "beatIndex": 1,
        "startRatio": 0.26571,
        "narrStartRatio": 0.28465,
        "endRatio": 0.37299
      },
      {
        "beatIndex": 2,
        "startRatio": 0.37688,
        "narrStartRatio": 0.40113,
        "endRatio": 0.48309
      },
      {
        "beatIndex": 3,
        "startRatio": 0.48699,
        "narrStartRatio": 0.50646,
        "endRatio": 0.60967
      },
      {
        "beatIndex": 4,
        "startRatio": 0.61356,
        "narrStartRatio": 0.63321,
        "endRatio": 0.74898
      },
      {
        "beatIndex": 5,
        "startRatio": 0.75288,
        "narrStartRatio": 0.77288,
        "endRatio": 0.86759
      }
    ],
    "variants": {
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-peter-cornelius.mp3",
        "durationSec": 156.1,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.11899,
            "narrStartRatio": 0.13741,
            "endRatio": 0.26057
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26409,
            "narrStartRatio": 0.28331,
            "endRatio": 0.373
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37652,
            "narrStartRatio": 0.40183,
            "endRatio": 0.48414
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48767,
            "narrStartRatio": 0.50769,
            "endRatio": 0.60987
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61339,
            "narrStartRatio": 0.63389,
            "endRatio": 0.74904
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75256,
            "narrStartRatio": 0.77338,
            "endRatio": 0.86851
          }
        ]
      },
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-peter-cornelius/clara.mp3",
        "durationSec": 141.22,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.11931,
            "narrStartRatio": 0.13702,
            "endRatio": 0.26182
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26571,
            "narrStartRatio": 0.28465,
            "endRatio": 0.37299
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37688,
            "narrStartRatio": 0.40113,
            "endRatio": 0.48309
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48699,
            "narrStartRatio": 0.50646,
            "endRatio": 0.60967
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61356,
            "narrStartRatio": 0.63321,
            "endRatio": 0.74898
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75288,
            "narrStartRatio": 0.77288,
            "endRatio": 0.86759
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-peter-cornelius/george.mp3",
        "durationSec": 150.4,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.11818,
            "narrStartRatio": 0.13913,
            "endRatio": 0.2608
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26446,
            "narrStartRatio": 0.2869,
            "endRatio": 0.37301
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37666,
            "narrStartRatio": 0.40409,
            "endRatio": 0.48787
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49152,
            "narrStartRatio": 0.5138,
            "endRatio": 0.6137
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61735,
            "narrStartRatio": 0.64013,
            "endRatio": 0.75133
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75499,
            "narrStartRatio": 0.77776,
            "endRatio": 0.87201
          }
        ]
      }
    }
  },
  "story-peter-prison-escape": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-peter-prison-escape/clara.mp3",
    "durationSec": 130.1,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.13605,
        "narrStartRatio": 0.15565,
        "endRatio": 0.26576
      },
      {
        "beatIndex": 1,
        "startRatio": 0.26998,
        "narrStartRatio": 0.28939,
        "endRatio": 0.36049
      },
      {
        "beatIndex": 2,
        "startRatio": 0.36472,
        "narrStartRatio": 0.3872,
        "endRatio": 0.47963
      },
      {
        "beatIndex": 3,
        "startRatio": 0.48386,
        "narrStartRatio": 0.50634,
        "endRatio": 0.6005
      },
      {
        "beatIndex": 4,
        "startRatio": 0.60473,
        "narrStartRatio": 0.62836,
        "endRatio": 0.73616
      },
      {
        "beatIndex": 5,
        "startRatio": 0.74039,
        "narrStartRatio": 0.75596,
        "endRatio": 0.8555
      }
    ],
    "variants": {
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-peter-prison-escape.mp3",
        "durationSec": 143.88,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13623,
            "narrStartRatio": 0.15586,
            "endRatio": 0.26464
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26846,
            "narrStartRatio": 0.28897,
            "endRatio": 0.36073
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36455,
            "narrStartRatio": 0.38732,
            "endRatio": 0.47958
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48341,
            "narrStartRatio": 0.50634,
            "endRatio": 0.60122
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60504,
            "narrStartRatio": 0.62937,
            "endRatio": 0.73727
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74109,
            "narrStartRatio": 0.75708,
            "endRatio": 0.85543
          }
        ]
      },
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-peter-prison-escape/clara.mp3",
        "durationSec": 130.1,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13605,
            "narrStartRatio": 0.15565,
            "endRatio": 0.26576
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26998,
            "narrStartRatio": 0.28939,
            "endRatio": 0.36049
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36472,
            "narrStartRatio": 0.3872,
            "endRatio": 0.47963
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48386,
            "narrStartRatio": 0.50634,
            "endRatio": 0.6005
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60473,
            "narrStartRatio": 0.62836,
            "endRatio": 0.73616
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74039,
            "narrStartRatio": 0.75596,
            "endRatio": 0.8555
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-peter-prison-escape/george.mp3",
        "durationSec": 139.25,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13393,
            "narrStartRatio": 0.15601,
            "endRatio": 0.26391
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26786,
            "narrStartRatio": 0.28977,
            "endRatio": 0.35961
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36355,
            "narrStartRatio": 0.39084,
            "endRatio": 0.47882
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48276,
            "narrStartRatio": 0.5088,
            "endRatio": 0.60233
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60628,
            "narrStartRatio": 0.63285,
            "endRatio": 0.73896
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74291,
            "narrStartRatio": 0.75835,
            "endRatio": 0.86014
          }
        ]
      }
    }
  },
  "story-paul-shipwreck": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-paul-shipwreck/clara.mp3",
    "durationSec": 138.75,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.13351,
        "narrStartRatio": 0.15153,
        "endRatio": 0.25135
      },
      {
        "beatIndex": 1,
        "startRatio": 0.25532,
        "narrStartRatio": 0.27045,
        "endRatio": 0.37802
      },
      {
        "beatIndex": 2,
        "startRatio": 0.38198,
        "narrStartRatio": 0.40108,
        "endRatio": 0.50523
      },
      {
        "beatIndex": 3,
        "startRatio": 0.50919,
        "narrStartRatio": 0.53315,
        "endRatio": 0.63532
      },
      {
        "beatIndex": 4,
        "startRatio": 0.63928,
        "narrStartRatio": 0.65892,
        "endRatio": 0.75207
      },
      {
        "beatIndex": 5,
        "startRatio": 0.75604,
        "narrStartRatio": 0.77838,
        "endRatio": 0.86342
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-paul-shipwreck/clara.mp3",
        "durationSec": 138.75,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13351,
            "narrStartRatio": 0.15153,
            "endRatio": 0.25135
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25532,
            "narrStartRatio": 0.27045,
            "endRatio": 0.37802
          },
          {
            "beatIndex": 2,
            "startRatio": 0.38198,
            "narrStartRatio": 0.40108,
            "endRatio": 0.50523
          },
          {
            "beatIndex": 3,
            "startRatio": 0.50919,
            "narrStartRatio": 0.53315,
            "endRatio": 0.63532
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63928,
            "narrStartRatio": 0.65892,
            "endRatio": 0.75207
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75604,
            "narrStartRatio": 0.77838,
            "endRatio": 0.86342
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-paul-shipwreck/michael.mp3",
        "durationSec": 153.4,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13217,
            "narrStartRatio": 0.14993,
            "endRatio": 0.24902
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25261,
            "narrStartRatio": 0.26842,
            "endRatio": 0.37761
          },
          {
            "beatIndex": 2,
            "startRatio": 0.38119,
            "narrStartRatio": 0.4001,
            "endRatio": 0.50456
          },
          {
            "beatIndex": 3,
            "startRatio": 0.50815,
            "narrStartRatio": 0.53259,
            "endRatio": 0.6351
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63869,
            "narrStartRatio": 0.65939,
            "endRatio": 0.7544
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75799,
            "narrStartRatio": 0.78031,
            "endRatio": 0.86522
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-paul-shipwreck/george.mp3",
        "durationSec": 149.32,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13159,
            "narrStartRatio": 0.15101,
            "endRatio": 0.24711
          },
          {
            "beatIndex": 1,
            "startRatio": 0.2508,
            "narrStartRatio": 0.26703,
            "endRatio": 0.37167
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37536,
            "narrStartRatio": 0.39695,
            "endRatio": 0.50075
          },
          {
            "beatIndex": 3,
            "startRatio": 0.50444,
            "narrStartRatio": 0.53122,
            "endRatio": 0.63151
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63519,
            "narrStartRatio": 0.65813,
            "endRatio": 0.75155
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75523,
            "narrStartRatio": 0.78068,
            "endRatio": 0.86858
          }
        ]
      }
    }
  },
  "story-new-jerusalem": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-new-jerusalem/clara.mp3",
    "durationSec": 129.97,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.13329,
        "narrStartRatio": 0.15561,
        "endRatio": 0.23832
      },
      {
        "beatIndex": 1,
        "startRatio": 0.24255,
        "narrStartRatio": 0.26255,
        "endRatio": 0.35391
      },
      {
        "beatIndex": 2,
        "startRatio": 0.35815,
        "narrStartRatio": 0.37815,
        "endRatio": 0.48509
      },
      {
        "beatIndex": 3,
        "startRatio": 0.48932,
        "narrStartRatio": 0.50721,
        "endRatio": 0.61031
      },
      {
        "beatIndex": 4,
        "startRatio": 0.61454,
        "narrStartRatio": 0.63339,
        "endRatio": 0.71975
      },
      {
        "beatIndex": 5,
        "startRatio": 0.72399,
        "narrStartRatio": 0.74303,
        "endRatio": 0.8417
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-new-jerusalem/clara.mp3",
        "durationSec": 129.97,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13329,
            "narrStartRatio": 0.15561,
            "endRatio": 0.23832
          },
          {
            "beatIndex": 1,
            "startRatio": 0.24255,
            "narrStartRatio": 0.26255,
            "endRatio": 0.35391
          },
          {
            "beatIndex": 2,
            "startRatio": 0.35815,
            "narrStartRatio": 0.37815,
            "endRatio": 0.48509
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48932,
            "narrStartRatio": 0.50721,
            "endRatio": 0.61031
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61454,
            "narrStartRatio": 0.63339,
            "endRatio": 0.71975
          },
          {
            "beatIndex": 5,
            "startRatio": 0.72399,
            "narrStartRatio": 0.74303,
            "endRatio": 0.8417
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-new-jerusalem/michael.mp3",
        "durationSec": 144.15,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13181,
            "narrStartRatio": 0.15487,
            "endRatio": 0.23777
          },
          {
            "beatIndex": 1,
            "startRatio": 0.24159,
            "narrStartRatio": 0.26309,
            "endRatio": 0.35467
          },
          {
            "beatIndex": 2,
            "startRatio": 0.35848,
            "narrStartRatio": 0.37877,
            "endRatio": 0.48526
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48907,
            "narrStartRatio": 0.5078,
            "endRatio": 0.61152
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61533,
            "narrStartRatio": 0.63493,
            "endRatio": 0.72355
          },
          {
            "beatIndex": 5,
            "startRatio": 0.72737,
            "narrStartRatio": 0.74783,
            "endRatio": 0.84582
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-new-jerusalem/george.mp3",
        "durationSec": 139.55,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.12917,
            "narrStartRatio": 0.15532,
            "endRatio": 0.23809
          },
          {
            "beatIndex": 1,
            "startRatio": 0.24203,
            "narrStartRatio": 0.26514,
            "endRatio": 0.35489
          },
          {
            "beatIndex": 2,
            "startRatio": 0.35883,
            "narrStartRatio": 0.38069,
            "endRatio": 0.48406
          },
          {
            "beatIndex": 3,
            "startRatio": 0.488,
            "narrStartRatio": 0.51021,
            "endRatio": 0.6091
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61304,
            "narrStartRatio": 0.63508,
            "endRatio": 0.7225
          },
          {
            "beatIndex": 5,
            "startRatio": 0.72644,
            "narrStartRatio": 0.75027,
            "endRatio": 0.85041
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-jacob-ladder": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-jacob-ladder/clara.mp3",
    "durationSec": 133.4,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.12687,
        "narrStartRatio": 0.14468,
        "endRatio": 0.25525
      },
      {
        "beatIndex": 1,
        "startRatio": 0.25937,
        "narrStartRatio": 0.27661,
        "endRatio": 0.38418
      },
      {
        "beatIndex": 2,
        "startRatio": 0.38831,
        "narrStartRatio": 0.40948,
        "endRatio": 0.49344
      },
      {
        "beatIndex": 3,
        "startRatio": 0.49756,
        "narrStartRatio": 0.51687,
        "endRatio": 0.60701
      },
      {
        "beatIndex": 4,
        "startRatio": 0.61113,
        "narrStartRatio": 0.63062,
        "endRatio": 0.71833
      },
      {
        "beatIndex": 5,
        "startRatio": 0.72245,
        "narrStartRatio": 0.7455,
        "endRatio": 0.8452
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-jacob-ladder/clara.mp3",
        "durationSec": 133.4,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.12687,
            "narrStartRatio": 0.14468,
            "endRatio": 0.25525
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25937,
            "narrStartRatio": 0.27661,
            "endRatio": 0.38418
          },
          {
            "beatIndex": 2,
            "startRatio": 0.38831,
            "narrStartRatio": 0.40948,
            "endRatio": 0.49344
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49756,
            "narrStartRatio": 0.51687,
            "endRatio": 0.60701
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61113,
            "narrStartRatio": 0.63062,
            "endRatio": 0.71833
          },
          {
            "beatIndex": 5,
            "startRatio": 0.72245,
            "narrStartRatio": 0.7455,
            "endRatio": 0.8452
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-jacob-ladder/michael.mp3",
        "durationSec": 147.3,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.12559,
            "narrStartRatio": 0.14341,
            "endRatio": 0.25272
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25645,
            "narrStartRatio": 0.27427,
            "endRatio": 0.38408
          },
          {
            "beatIndex": 2,
            "startRatio": 0.38781,
            "narrStartRatio": 0.40988,
            "endRatio": 0.49542
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49915,
            "narrStartRatio": 0.51867,
            "endRatio": 0.60777
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61151,
            "narrStartRatio": 0.63119,
            "endRatio": 0.72013
          },
          {
            "beatIndex": 5,
            "startRatio": 0.72386,
            "narrStartRatio": 0.74661,
            "endRatio": 0.84827
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-jacob-ladder/george.mp3",
        "durationSec": 141.7,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.12315,
            "narrStartRatio": 0.14326,
            "endRatio": 0.25229
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25618,
            "narrStartRatio": 0.27576,
            "endRatio": 0.3832
          },
          {
            "beatIndex": 2,
            "startRatio": 0.38709,
            "narrStartRatio": 0.41196,
            "endRatio": 0.49524
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49912,
            "narrStartRatio": 0.52117,
            "endRatio": 0.61203
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61591,
            "narrStartRatio": 0.63744,
            "endRatio": 0.72477
          },
          {
            "beatIndex": 5,
            "startRatio": 0.72865,
            "narrStartRatio": 0.75335,
            "endRatio": 0.8518
          }
        ]
      }
    }
  },
  "story-baby-moses": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-baby-moses/clara.mp3",
    "durationSec": 133.15,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.14777,
        "narrStartRatio": 0.16654,
        "endRatio": 0.27544
      },
      {
        "beatIndex": 1,
        "startRatio": 0.27957,
        "narrStartRatio": 0.29929,
        "endRatio": 0.37871
      },
      {
        "beatIndex": 2,
        "startRatio": 0.38284,
        "narrStartRatio": 0.40443,
        "endRatio": 0.46752
      },
      {
        "beatIndex": 3,
        "startRatio": 0.47165,
        "narrStartRatio": 0.49324,
        "endRatio": 0.5967
      },
      {
        "beatIndex": 4,
        "startRatio": 0.60083,
        "narrStartRatio": 0.61885,
        "endRatio": 0.71986
      },
      {
        "beatIndex": 5,
        "startRatio": 0.724,
        "narrStartRatio": 0.74071,
        "endRatio": 0.84548
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-baby-moses/clara.mp3",
        "durationSec": 133.15,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14777,
            "narrStartRatio": 0.16654,
            "endRatio": 0.27544
          },
          {
            "beatIndex": 1,
            "startRatio": 0.27957,
            "narrStartRatio": 0.29929,
            "endRatio": 0.37871
          },
          {
            "beatIndex": 2,
            "startRatio": 0.38284,
            "narrStartRatio": 0.40443,
            "endRatio": 0.46752
          },
          {
            "beatIndex": 3,
            "startRatio": 0.47165,
            "narrStartRatio": 0.49324,
            "endRatio": 0.5967
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60083,
            "narrStartRatio": 0.61885,
            "endRatio": 0.71986
          },
          {
            "beatIndex": 5,
            "startRatio": 0.724,
            "narrStartRatio": 0.74071,
            "endRatio": 0.84548
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-baby-moses/michael.mp3",
        "durationSec": 146.82,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14677,
            "narrStartRatio": 0.16652,
            "endRatio": 0.27448
          },
          {
            "beatIndex": 1,
            "startRatio": 0.27822,
            "narrStartRatio": 0.29883,
            "endRatio": 0.37919
          },
          {
            "beatIndex": 2,
            "startRatio": 0.38294,
            "narrStartRatio": 0.4049,
            "endRatio": 0.46841
          },
          {
            "beatIndex": 3,
            "startRatio": 0.47216,
            "narrStartRatio": 0.49396,
            "endRatio": 0.5985
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60225,
            "narrStartRatio": 0.62081,
            "endRatio": 0.72144
          },
          {
            "beatIndex": 5,
            "startRatio": 0.72518,
            "narrStartRatio": 0.74255,
            "endRatio": 0.84727
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-baby-moses/george.mp3",
        "durationSec": 143.18,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14231,
            "narrStartRatio": 0.16239,
            "endRatio": 0.26908
          },
          {
            "beatIndex": 1,
            "startRatio": 0.27292,
            "narrStartRatio": 0.29754,
            "endRatio": 0.37995
          },
          {
            "beatIndex": 2,
            "startRatio": 0.3838,
            "narrStartRatio": 0.40772,
            "endRatio": 0.47372
          },
          {
            "beatIndex": 3,
            "startRatio": 0.47756,
            "narrStartRatio": 0.50288,
            "endRatio": 0.60398
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60782,
            "narrStartRatio": 0.62668,
            "endRatio": 0.72254
          },
          {
            "beatIndex": 5,
            "startRatio": 0.72638,
            "narrStartRatio": 0.74646,
            "endRatio": 0.85175
          }
        ]
      }
    }
  },
  "story-gideon-300": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-gideon-300/clara.mp3",
    "durationSec": 137.9,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.13832,
        "narrStartRatio": 0.1599,
        "endRatio": 0.25018
      },
      {
        "beatIndex": 1,
        "startRatio": 0.25417,
        "narrStartRatio": 0.27937,
        "endRatio": 0.40247
      },
      {
        "beatIndex": 2,
        "startRatio": 0.40645,
        "narrStartRatio": 0.4293,
        "endRatio": 0.52683
      },
      {
        "beatIndex": 3,
        "startRatio": 0.53082,
        "narrStartRatio": 0.55094,
        "endRatio": 0.62636
      },
      {
        "beatIndex": 4,
        "startRatio": 0.63035,
        "narrStartRatio": 0.65754,
        "endRatio": 0.75145
      },
      {
        "beatIndex": 5,
        "startRatio": 0.75544,
        "narrStartRatio": 0.77538,
        "endRatio": 0.85914
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-gideon-300/clara.mp3",
        "durationSec": 137.9,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13832,
            "narrStartRatio": 0.1599,
            "endRatio": 0.25018
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25417,
            "narrStartRatio": 0.27937,
            "endRatio": 0.40247
          },
          {
            "beatIndex": 2,
            "startRatio": 0.40645,
            "narrStartRatio": 0.4293,
            "endRatio": 0.52683
          },
          {
            "beatIndex": 3,
            "startRatio": 0.53082,
            "narrStartRatio": 0.55094,
            "endRatio": 0.62636
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63035,
            "narrStartRatio": 0.65754,
            "endRatio": 0.75145
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75544,
            "narrStartRatio": 0.77538,
            "endRatio": 0.85914
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-gideon-300/michael.mp3",
        "durationSec": 151.9,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13693,
            "narrStartRatio": 0.15981,
            "endRatio": 0.25066
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25428,
            "narrStartRatio": 0.27946,
            "endRatio": 0.40537
          },
          {
            "beatIndex": 2,
            "startRatio": 0.40899,
            "narrStartRatio": 0.4312,
            "endRatio": 0.52979
          },
          {
            "beatIndex": 3,
            "startRatio": 0.53341,
            "narrStartRatio": 0.55365,
            "endRatio": 0.6292
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63282,
            "narrStartRatio": 0.65948,
            "endRatio": 0.75329
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75691,
            "narrStartRatio": 0.77732,
            "endRatio": 0.86224
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-gideon-300/george.mp3",
        "durationSec": 147.32,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.131,
            "narrStartRatio": 0.15646,
            "endRatio": 0.24538
          },
          {
            "beatIndex": 1,
            "startRatio": 0.24911,
            "narrStartRatio": 0.27626,
            "endRatio": 0.39471
          },
          {
            "beatIndex": 2,
            "startRatio": 0.39844,
            "narrStartRatio": 0.42355,
            "endRatio": 0.52079
          },
          {
            "beatIndex": 3,
            "startRatio": 0.52452,
            "narrStartRatio": 0.54862,
            "endRatio": 0.62769
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63143,
            "narrStartRatio": 0.66027,
            "endRatio": 0.75344
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75717,
            "narrStartRatio": 0.78127,
            "endRatio": 0.86696
          }
        ]
      }
    }
  },
  "story-samuel-voice": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-samuel-voice/clara.mp3",
    "durationSec": 126.62,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.14334,
        "narrStartRatio": 0.16387,
        "endRatio": 0.24936
      },
      {
        "beatIndex": 1,
        "startRatio": 0.2537,
        "narrStartRatio": 0.27483,
        "endRatio": 0.38973
      },
      {
        "beatIndex": 2,
        "startRatio": 0.39408,
        "narrStartRatio": 0.41461,
        "endRatio": 0.51194
      },
      {
        "beatIndex": 3,
        "startRatio": 0.51629,
        "narrStartRatio": 0.54314,
        "endRatio": 0.61955
      },
      {
        "beatIndex": 4,
        "startRatio": 0.62389,
        "narrStartRatio": 0.64324,
        "endRatio": 0.74571
      },
      {
        "beatIndex": 5,
        "startRatio": 0.75005,
        "narrStartRatio": 0.77374,
        "endRatio": 0.85271
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-samuel-voice/clara.mp3",
        "durationSec": 126.62,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14334,
            "narrStartRatio": 0.16387,
            "endRatio": 0.24936
          },
          {
            "beatIndex": 1,
            "startRatio": 0.2537,
            "narrStartRatio": 0.27483,
            "endRatio": 0.38973
          },
          {
            "beatIndex": 2,
            "startRatio": 0.39408,
            "narrStartRatio": 0.41461,
            "endRatio": 0.51194
          },
          {
            "beatIndex": 3,
            "startRatio": 0.51629,
            "narrStartRatio": 0.54314,
            "endRatio": 0.61955
          },
          {
            "beatIndex": 4,
            "startRatio": 0.62389,
            "narrStartRatio": 0.64324,
            "endRatio": 0.74571
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75005,
            "narrStartRatio": 0.77374,
            "endRatio": 0.85271
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-samuel-voice/michael.mp3",
        "durationSec": 139.05,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14186,
            "narrStartRatio": 0.16379,
            "endRatio": 0.25279
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25674,
            "narrStartRatio": 0.27742,
            "endRatio": 0.38673
          },
          {
            "beatIndex": 2,
            "startRatio": 0.39069,
            "narrStartRatio": 0.41226,
            "endRatio": 0.50899
          },
          {
            "beatIndex": 3,
            "startRatio": 0.51294,
            "narrStartRatio": 0.53937,
            "endRatio": 0.61794
          },
          {
            "beatIndex": 4,
            "startRatio": 0.6219,
            "narrStartRatio": 0.64257,
            "endRatio": 0.74362
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74757,
            "narrStartRatio": 0.77184,
            "endRatio": 0.85203
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-samuel-voice/george.mp3",
        "durationSec": 132.85,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14038,
            "narrStartRatio": 0.16447,
            "endRatio": 0.25047
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25461,
            "narrStartRatio": 0.277,
            "endRatio": 0.38747
          },
          {
            "beatIndex": 2,
            "startRatio": 0.39161,
            "narrStartRatio": 0.41776,
            "endRatio": 0.51242
          },
          {
            "beatIndex": 3,
            "startRatio": 0.51656,
            "narrStartRatio": 0.5446,
            "endRatio": 0.62119
          },
          {
            "beatIndex": 4,
            "startRatio": 0.62533,
            "narrStartRatio": 0.64979,
            "endRatio": 0.74595
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75009,
            "narrStartRatio": 0.77606,
            "endRatio": 0.85773
          }
        ]
      }
    }
  },
  "story-naaman-jordan": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-naaman-jordan/clara.mp3",
    "durationSec": 140.72,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.1343,
        "narrStartRatio": 0.15545,
        "endRatio": 0.24765
      },
      {
        "beatIndex": 1,
        "startRatio": 0.25155,
        "narrStartRatio": 0.26879,
        "endRatio": 0.34731
      },
      {
        "beatIndex": 2,
        "startRatio": 0.35122,
        "narrStartRatio": 0.372,
        "endRatio": 0.48126
      },
      {
        "beatIndex": 3,
        "startRatio": 0.48517,
        "narrStartRatio": 0.50417,
        "endRatio": 0.62675
      },
      {
        "beatIndex": 4,
        "startRatio": 0.63066,
        "narrStartRatio": 0.64683,
        "endRatio": 0.74205
      },
      {
        "beatIndex": 5,
        "startRatio": 0.74596,
        "narrStartRatio": 0.77154,
        "endRatio": 0.85415
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-naaman-jordan/clara.mp3",
        "durationSec": 140.72,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.1343,
            "narrStartRatio": 0.15545,
            "endRatio": 0.24765
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25155,
            "narrStartRatio": 0.26879,
            "endRatio": 0.34731
          },
          {
            "beatIndex": 2,
            "startRatio": 0.35122,
            "narrStartRatio": 0.372,
            "endRatio": 0.48126
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48517,
            "narrStartRatio": 0.50417,
            "endRatio": 0.62675
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63066,
            "narrStartRatio": 0.64683,
            "endRatio": 0.74205
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74596,
            "narrStartRatio": 0.77154,
            "endRatio": 0.85415
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-naaman-jordan/michael.mp3",
        "durationSec": 154.47,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13109,
            "narrStartRatio": 0.15261,
            "endRatio": 0.24486
          },
          {
            "beatIndex": 1,
            "startRatio": 0.24842,
            "narrStartRatio": 0.26687,
            "endRatio": 0.34779
          },
          {
            "beatIndex": 2,
            "startRatio": 0.35135,
            "narrStartRatio": 0.37239,
            "endRatio": 0.48082
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48438,
            "narrStartRatio": 0.50397,
            "endRatio": 0.62615
          },
          {
            "beatIndex": 4,
            "startRatio": 0.62971,
            "narrStartRatio": 0.64606,
            "endRatio": 0.73976
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74332,
            "narrStartRatio": 0.77003,
            "endRatio": 0.85321
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-naaman-jordan/george.mp3",
        "durationSec": 148.05,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13137,
            "narrStartRatio": 0.15518,
            "endRatio": 0.24384
          },
          {
            "beatIndex": 1,
            "startRatio": 0.24755,
            "narrStartRatio": 0.26832,
            "endRatio": 0.34971
          },
          {
            "beatIndex": 2,
            "startRatio": 0.35343,
            "narrStartRatio": 0.37808,
            "endRatio": 0.48531
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48902,
            "narrStartRatio": 0.51047,
            "endRatio": 0.628
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63171,
            "narrStartRatio": 0.64894,
            "endRatio": 0.74147
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74519,
            "narrStartRatio": 0.77508,
            "endRatio": 0.85748
          }
        ]
      }
    }
  },
  "story-nehemiah-walls": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-nehemiah-walls/clara.mp3",
    "durationSec": 131.78,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.14437,
        "narrStartRatio": 0.16316,
        "endRatio": 0.25764
      },
      {
        "beatIndex": 1,
        "startRatio": 0.26181,
        "narrStartRatio": 0.28287,
        "endRatio": 0.3874
      },
      {
        "beatIndex": 2,
        "startRatio": 0.39158,
        "narrStartRatio": 0.4132,
        "endRatio": 0.50844
      },
      {
        "beatIndex": 3,
        "startRatio": 0.51262,
        "narrStartRatio": 0.53121,
        "endRatio": 0.60615
      },
      {
        "beatIndex": 4,
        "startRatio": 0.61032,
        "narrStartRatio": 0.63593,
        "endRatio": 0.72908
      },
      {
        "beatIndex": 5,
        "startRatio": 0.73326,
        "narrStartRatio": 0.75356,
        "endRatio": 0.85411
      }
    ],
    "variants": {
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-nehemiah-walls.mp3",
        "durationSec": 140.93,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13944,
            "narrStartRatio": 0.16072,
            "endRatio": 0.25634
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26024,
            "narrStartRatio": 0.28384,
            "endRatio": 0.38602
          },
          {
            "beatIndex": 2,
            "startRatio": 0.38992,
            "narrStartRatio": 0.41529,
            "endRatio": 0.50789
          },
          {
            "beatIndex": 3,
            "startRatio": 0.5118,
            "narrStartRatio": 0.53326,
            "endRatio": 0.60848
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61238,
            "narrStartRatio": 0.63952,
            "endRatio": 0.73142
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73532,
            "narrStartRatio": 0.75767,
            "endRatio": 0.8595
          }
        ]
      },
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-nehemiah-walls/clara.mp3",
        "durationSec": 131.78,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14437,
            "narrStartRatio": 0.16316,
            "endRatio": 0.25764
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26181,
            "narrStartRatio": 0.28287,
            "endRatio": 0.3874
          },
          {
            "beatIndex": 2,
            "startRatio": 0.39158,
            "narrStartRatio": 0.4132,
            "endRatio": 0.50844
          },
          {
            "beatIndex": 3,
            "startRatio": 0.51262,
            "narrStartRatio": 0.53121,
            "endRatio": 0.60615
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61032,
            "narrStartRatio": 0.63593,
            "endRatio": 0.72908
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73326,
            "narrStartRatio": 0.75356,
            "endRatio": 0.85411
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-nehemiah-walls/michael.mp3",
        "durationSec": 146.38,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14381,
            "narrStartRatio": 0.1626,
            "endRatio": 0.2579
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26166,
            "narrStartRatio": 0.28352,
            "endRatio": 0.38941
          },
          {
            "beatIndex": 2,
            "startRatio": 0.39317,
            "narrStartRatio": 0.4152,
            "endRatio": 0.5117
          },
          {
            "beatIndex": 3,
            "startRatio": 0.51546,
            "narrStartRatio": 0.53459,
            "endRatio": 0.60922
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61298,
            "narrStartRatio": 0.63928,
            "endRatio": 0.731
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73476,
            "narrStartRatio": 0.75576,
            "endRatio": 0.8579
          }
        ]
      }
    }
  },
  "story-job-faith": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-job-faith/clara.mp3",
    "durationSec": 145.18,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.1276,
        "narrStartRatio": 0.1481,
        "endRatio": 0.20975
      },
      {
        "beatIndex": 1,
        "startRatio": 0.21354,
        "narrStartRatio": 0.23386,
        "endRatio": 0.37317
      },
      {
        "beatIndex": 2,
        "startRatio": 0.37696,
        "narrStartRatio": 0.3947,
        "endRatio": 0.49492
      },
      {
        "beatIndex": 3,
        "startRatio": 0.49871,
        "narrStartRatio": 0.518,
        "endRatio": 0.60479
      },
      {
        "beatIndex": 4,
        "startRatio": 0.60858,
        "narrStartRatio": 0.62717,
        "endRatio": 0.74686
      },
      {
        "beatIndex": 5,
        "startRatio": 0.75065,
        "narrStartRatio": 0.77165,
        "endRatio": 0.86155
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-job-faith/clara.mp3",
        "durationSec": 145.18,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.1276,
            "narrStartRatio": 0.1481,
            "endRatio": 0.20975
          },
          {
            "beatIndex": 1,
            "startRatio": 0.21354,
            "narrStartRatio": 0.23386,
            "endRatio": 0.37317
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37696,
            "narrStartRatio": 0.3947,
            "endRatio": 0.49492
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49871,
            "narrStartRatio": 0.518,
            "endRatio": 0.60479
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60858,
            "narrStartRatio": 0.62717,
            "endRatio": 0.74686
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75065,
            "narrStartRatio": 0.77165,
            "endRatio": 0.86155
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-job-faith/michael.mp3",
        "durationSec": 160.6,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.12687,
            "narrStartRatio": 0.14804,
            "endRatio": 0.21326
          },
          {
            "beatIndex": 1,
            "startRatio": 0.21669,
            "narrStartRatio": 0.23739,
            "endRatio": 0.37375
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37718,
            "narrStartRatio": 0.39477,
            "endRatio": 0.4958
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49922,
            "narrStartRatio": 0.51884,
            "endRatio": 0.60741
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61083,
            "narrStartRatio": 0.6306,
            "endRatio": 0.7486
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75202,
            "narrStartRatio": 0.7721,
            "endRatio": 0.8627
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-job-faith/george.mp3",
        "durationSec": 154.8,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.12516,
            "narrStartRatio": 0.14971,
            "endRatio": 0.21318
          },
          {
            "beatIndex": 1,
            "startRatio": 0.21673,
            "narrStartRatio": 0.23918,
            "endRatio": 0.37435
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37791,
            "narrStartRatio": 0.39874,
            "endRatio": 0.49839
          },
          {
            "beatIndex": 3,
            "startRatio": 0.50194,
            "narrStartRatio": 0.5239,
            "endRatio": 0.61014
          },
          {
            "beatIndex": 4,
            "startRatio": 0.6137,
            "narrStartRatio": 0.63501,
            "endRatio": 0.74919
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75275,
            "narrStartRatio": 0.77568,
            "endRatio": 0.86806
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-parable-talents": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-parable-talents/clara.mp3",
    "durationSec": 130.43,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.14357,
        "narrStartRatio": 0.16657,
        "endRatio": 0.2787
      },
      {
        "beatIndex": 1,
        "startRatio": 0.28292,
        "narrStartRatio": 0.3019,
        "endRatio": 0.38375
      },
      {
        "beatIndex": 2,
        "startRatio": 0.38796,
        "narrStartRatio": 0.40886,
        "endRatio": 0.48457
      },
      {
        "beatIndex": 3,
        "startRatio": 0.48879,
        "narrStartRatio": 0.51428,
        "endRatio": 0.62661
      },
      {
        "beatIndex": 4,
        "startRatio": 0.63082,
        "narrStartRatio": 0.65076,
        "endRatio": 0.74621
      },
      {
        "beatIndex": 5,
        "startRatio": 0.75043,
        "narrStartRatio": 0.76941,
        "endRatio": 0.85528
      }
    ],
    "variants": {
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-parable-talents.mp3",
        "durationSec": 138.28,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13867,
            "narrStartRatio": 0.1638,
            "endRatio": 0.2759
          },
          {
            "beatIndex": 1,
            "startRatio": 0.27988,
            "narrStartRatio": 0.30284,
            "endRatio": 0.38456
          },
          {
            "beatIndex": 2,
            "startRatio": 0.38854,
            "narrStartRatio": 0.4124,
            "endRatio": 0.48762
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49159,
            "narrStartRatio": 0.51944,
            "endRatio": 0.62846
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63244,
            "narrStartRatio": 0.6554,
            "endRatio": 0.75104
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75502,
            "narrStartRatio": 0.77635,
            "endRatio": 0.8606
          }
        ]
      },
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-parable-talents/clara.mp3",
        "durationSec": 130.43,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14357,
            "narrStartRatio": 0.16657,
            "endRatio": 0.2787
          },
          {
            "beatIndex": 1,
            "startRatio": 0.28292,
            "narrStartRatio": 0.3019,
            "endRatio": 0.38375
          },
          {
            "beatIndex": 2,
            "startRatio": 0.38796,
            "narrStartRatio": 0.40886,
            "endRatio": 0.48457
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48879,
            "narrStartRatio": 0.51428,
            "endRatio": 0.62661
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63082,
            "narrStartRatio": 0.65076,
            "endRatio": 0.74621
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75043,
            "narrStartRatio": 0.76941,
            "endRatio": 0.85528
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-parable-talents/michael.mp3",
        "durationSec": 144.1,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14348,
            "narrStartRatio": 0.1669,
            "endRatio": 0.28001
          },
          {
            "beatIndex": 1,
            "startRatio": 0.28383,
            "narrStartRatio": 0.30378,
            "endRatio": 0.38567
          },
          {
            "beatIndex": 2,
            "startRatio": 0.38949,
            "narrStartRatio": 0.411,
            "endRatio": 0.4882
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49202,
            "narrStartRatio": 0.517,
            "endRatio": 0.63116
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63498,
            "narrStartRatio": 0.65527,
            "endRatio": 0.74931
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75312,
            "narrStartRatio": 0.77273,
            "endRatio": 0.85774
          }
        ]
      }
    }
  },
  "story-mustard-pearl": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-mustard-pearl/clara.mp3",
    "durationSec": 120.03,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.15726,
        "narrStartRatio": 0.1785,
        "endRatio": 0.27848
      },
      {
        "beatIndex": 1,
        "startRatio": 0.28307,
        "narrStartRatio": 0.30639,
        "endRatio": 0.41262
      },
      {
        "beatIndex": 2,
        "startRatio": 0.4172,
        "narrStartRatio": 0.43762,
        "endRatio": 0.51427
      },
      {
        "beatIndex": 3,
        "startRatio": 0.51885,
        "narrStartRatio": 0.54343,
        "endRatio": 0.63174
      },
      {
        "beatIndex": 4,
        "startRatio": 0.63633,
        "narrStartRatio": 0.65757,
        "endRatio": 0.74276
      },
      {
        "beatIndex": 5,
        "startRatio": 0.74734,
        "narrStartRatio": 0.76838,
        "endRatio": 0.83941
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-mustard-pearl/clara.mp3",
        "durationSec": 120.03,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.15726,
            "narrStartRatio": 0.1785,
            "endRatio": 0.27848
          },
          {
            "beatIndex": 1,
            "startRatio": 0.28307,
            "narrStartRatio": 0.30639,
            "endRatio": 0.41262
          },
          {
            "beatIndex": 2,
            "startRatio": 0.4172,
            "narrStartRatio": 0.43762,
            "endRatio": 0.51427
          },
          {
            "beatIndex": 3,
            "startRatio": 0.51885,
            "narrStartRatio": 0.54343,
            "endRatio": 0.63174
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63633,
            "narrStartRatio": 0.65757,
            "endRatio": 0.74276
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74734,
            "narrStartRatio": 0.76838,
            "endRatio": 0.83941
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-mustard-pearl/michael.mp3",
        "durationSec": 132.47,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.15493,
            "narrStartRatio": 0.17701,
            "endRatio": 0.27949
          },
          {
            "beatIndex": 1,
            "startRatio": 0.28364,
            "narrStartRatio": 0.30723,
            "endRatio": 0.41461
          },
          {
            "beatIndex": 2,
            "startRatio": 0.41876,
            "narrStartRatio": 0.44046,
            "endRatio": 0.51651
          },
          {
            "beatIndex": 3,
            "startRatio": 0.52066,
            "narrStartRatio": 0.54614,
            "endRatio": 0.63446
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63861,
            "narrStartRatio": 0.6605,
            "endRatio": 0.74523
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74939,
            "narrStartRatio": 0.77184,
            "endRatio": 0.84299
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-mustard-pearl/george.mp3",
        "durationSec": 130.12,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14851,
            "narrStartRatio": 0.17406,
            "endRatio": 0.27281
          },
          {
            "beatIndex": 1,
            "startRatio": 0.27704,
            "narrStartRatio": 0.30125,
            "endRatio": 0.4073
          },
          {
            "beatIndex": 2,
            "startRatio": 0.41153,
            "narrStartRatio": 0.43612,
            "endRatio": 0.51239
          },
          {
            "beatIndex": 3,
            "startRatio": 0.51662,
            "narrStartRatio": 0.54467,
            "endRatio": 0.63631
          },
          {
            "beatIndex": 4,
            "startRatio": 0.64054,
            "narrStartRatio": 0.66417,
            "endRatio": 0.74851
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75274,
            "narrStartRatio": 0.77541,
            "endRatio": 0.85053
          }
        ]
      }
    }
  },
  "story-unforgiving-servant": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-unforgiving-servant/clara.mp3",
    "durationSec": 123.22,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.15216,
        "narrStartRatio": 0.17387,
        "endRatio": 0.28809
      },
      {
        "beatIndex": 1,
        "startRatio": 0.29255,
        "narrStartRatio": 0.31507,
        "endRatio": 0.40028
      },
      {
        "beatIndex": 2,
        "startRatio": 0.40475,
        "narrStartRatio": 0.42848,
        "endRatio": 0.52566
      },
      {
        "beatIndex": 3,
        "startRatio": 0.53013,
        "narrStartRatio": 0.55508,
        "endRatio": 0.63907
      },
      {
        "beatIndex": 4,
        "startRatio": 0.64354,
        "narrStartRatio": 0.66342,
        "endRatio": 0.76486
      },
      {
        "beatIndex": 5,
        "startRatio": 0.76932,
        "narrStartRatio": 0.78779,
        "endRatio": 0.86164
      }
    ],
    "variants": {
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-unforgiving-servant.mp3",
        "durationSec": 132.55,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14523,
            "narrStartRatio": 0.17069,
            "endRatio": 0.27876
          },
          {
            "beatIndex": 1,
            "startRatio": 0.28291,
            "narrStartRatio": 0.30819,
            "endRatio": 0.39117
          },
          {
            "beatIndex": 2,
            "startRatio": 0.39532,
            "narrStartRatio": 0.4238,
            "endRatio": 0.51867
          },
          {
            "beatIndex": 3,
            "startRatio": 0.52282,
            "narrStartRatio": 0.5513,
            "endRatio": 0.63618
          },
          {
            "beatIndex": 4,
            "startRatio": 0.64032,
            "narrStartRatio": 0.66051,
            "endRatio": 0.76254
          },
          {
            "beatIndex": 5,
            "startRatio": 0.76669,
            "narrStartRatio": 0.788,
            "endRatio": 0.86175
          }
        ]
      },
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-unforgiving-servant/clara.mp3",
        "durationSec": 123.22,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.15216,
            "narrStartRatio": 0.17387,
            "endRatio": 0.28809
          },
          {
            "beatIndex": 1,
            "startRatio": 0.29255,
            "narrStartRatio": 0.31507,
            "endRatio": 0.40028
          },
          {
            "beatIndex": 2,
            "startRatio": 0.40475,
            "narrStartRatio": 0.42848,
            "endRatio": 0.52566
          },
          {
            "beatIndex": 3,
            "startRatio": 0.53013,
            "narrStartRatio": 0.55508,
            "endRatio": 0.63907
          },
          {
            "beatIndex": 4,
            "startRatio": 0.64354,
            "narrStartRatio": 0.66342,
            "endRatio": 0.76486
          },
          {
            "beatIndex": 5,
            "startRatio": 0.76932,
            "narrStartRatio": 0.78779,
            "endRatio": 0.86164
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-unforgiving-servant/michael.mp3",
        "durationSec": 134.93,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14953,
            "narrStartRatio": 0.17324,
            "endRatio": 0.28331
          },
          {
            "beatIndex": 1,
            "startRatio": 0.28738,
            "narrStartRatio": 0.31054,
            "endRatio": 0.39466
          },
          {
            "beatIndex": 2,
            "startRatio": 0.39874,
            "narrStartRatio": 0.42338,
            "endRatio": 0.51807
          },
          {
            "beatIndex": 3,
            "startRatio": 0.52214,
            "narrStartRatio": 0.54827,
            "endRatio": 0.63517
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63924,
            "narrStartRatio": 0.65944,
            "endRatio": 0.76228
          },
          {
            "beatIndex": 5,
            "startRatio": 0.76635,
            "narrStartRatio": 0.78581,
            "endRatio": 0.86085
          }
        ]
      }
    }
  },
  "story-pharisee-tax-collector": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-pharisee-tax-collector/clara.mp3",
    "durationSec": 120.6,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.1449,
        "narrStartRatio": 0.16376,
        "endRatio": 0.2614
      },
      {
        "beatIndex": 1,
        "startRatio": 0.26596,
        "narrStartRatio": 0.28648,
        "endRatio": 0.38578
      },
      {
        "beatIndex": 2,
        "startRatio": 0.39034,
        "narrStartRatio": 0.41231,
        "endRatio": 0.49544
      },
      {
        "beatIndex": 3,
        "startRatio": 0.5,
        "narrStartRatio": 0.52239,
        "endRatio": 0.58831
      },
      {
        "beatIndex": 4,
        "startRatio": 0.59287,
        "narrStartRatio": 0.61816,
        "endRatio": 0.71124
      },
      {
        "beatIndex": 5,
        "startRatio": 0.7158,
        "narrStartRatio": 0.73715,
        "endRatio": 0.84992
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-pharisee-tax-collector/clara.mp3",
        "durationSec": 120.6,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.1449,
            "narrStartRatio": 0.16376,
            "endRatio": 0.2614
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26596,
            "narrStartRatio": 0.28648,
            "endRatio": 0.38578
          },
          {
            "beatIndex": 2,
            "startRatio": 0.39034,
            "narrStartRatio": 0.41231,
            "endRatio": 0.49544
          },
          {
            "beatIndex": 3,
            "startRatio": 0.5,
            "narrStartRatio": 0.52239,
            "endRatio": 0.58831
          },
          {
            "beatIndex": 4,
            "startRatio": 0.59287,
            "narrStartRatio": 0.61816,
            "endRatio": 0.71124
          },
          {
            "beatIndex": 5,
            "startRatio": 0.7158,
            "narrStartRatio": 0.73715,
            "endRatio": 0.84992
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-pharisee-tax-collector/michael.mp3",
        "durationSec": 133.12,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14329,
            "narrStartRatio": 0.16338,
            "endRatio": 0.26085
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26498,
            "narrStartRatio": 0.28601,
            "endRatio": 0.38554
          },
          {
            "beatIndex": 2,
            "startRatio": 0.38967,
            "narrStartRatio": 0.41277,
            "endRatio": 0.49521
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49934,
            "narrStartRatio": 0.52282,
            "endRatio": 0.58967
          },
          {
            "beatIndex": 4,
            "startRatio": 0.5938,
            "narrStartRatio": 0.61878,
            "endRatio": 0.71042
          },
          {
            "beatIndex": 5,
            "startRatio": 0.71455,
            "narrStartRatio": 0.73709,
            "endRatio": 0.85089
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-pharisee-tax-collector/george.mp3",
        "durationSec": 128.7,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.1385,
            "narrStartRatio": 0.16026,
            "endRatio": 0.26049
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26476,
            "narrStartRatio": 0.28866,
            "endRatio": 0.38753
          },
          {
            "beatIndex": 2,
            "startRatio": 0.3918,
            "narrStartRatio": 0.41764,
            "endRatio": 0.50039
          },
          {
            "beatIndex": 3,
            "startRatio": 0.50466,
            "narrStartRatio": 0.53205,
            "endRatio": 0.59635
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60062,
            "narrStartRatio": 0.6284,
            "endRatio": 0.72125
          },
          {
            "beatIndex": 5,
            "startRatio": 0.72552,
            "narrStartRatio": 0.75019,
            "endRatio": 0.8582
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-ten-bridesmaids": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-ten-bridesmaids/clara.mp3",
    "durationSec": 118.15,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.14494,
        "narrStartRatio": 0.17055,
        "endRatio": 0.24968
      },
      {
        "beatIndex": 1,
        "startRatio": 0.25434,
        "narrStartRatio": 0.27656,
        "endRatio": 0.37727
      },
      {
        "beatIndex": 2,
        "startRatio": 0.38193,
        "narrStartRatio": 0.40542,
        "endRatio": 0.48392
      },
      {
        "beatIndex": 3,
        "startRatio": 0.48857,
        "narrStartRatio": 0.5165,
        "endRatio": 0.58781
      },
      {
        "beatIndex": 4,
        "startRatio": 0.59247,
        "narrStartRatio": 0.61638,
        "endRatio": 0.7008
      },
      {
        "beatIndex": 5,
        "startRatio": 0.70546,
        "narrStartRatio": 0.72958,
        "endRatio": 0.82797
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-ten-bridesmaids/clara.mp3",
        "durationSec": 118.15,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14494,
            "narrStartRatio": 0.17055,
            "endRatio": 0.24968
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25434,
            "narrStartRatio": 0.27656,
            "endRatio": 0.37727
          },
          {
            "beatIndex": 2,
            "startRatio": 0.38193,
            "narrStartRatio": 0.40542,
            "endRatio": 0.48392
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48857,
            "narrStartRatio": 0.5165,
            "endRatio": 0.58781
          },
          {
            "beatIndex": 4,
            "startRatio": 0.59247,
            "narrStartRatio": 0.61638,
            "endRatio": 0.7008
          },
          {
            "beatIndex": 5,
            "startRatio": 0.70546,
            "narrStartRatio": 0.72958,
            "endRatio": 0.82797
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-ten-bridesmaids/michael.mp3",
        "durationSec": 130.97,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14507,
            "narrStartRatio": 0.17103,
            "endRatio": 0.25062
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25482,
            "narrStartRatio": 0.2783,
            "endRatio": 0.37927
          },
          {
            "beatIndex": 2,
            "startRatio": 0.38347,
            "narrStartRatio": 0.40809,
            "endRatio": 0.48597
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49017,
            "narrStartRatio": 0.51861,
            "endRatio": 0.58943
          },
          {
            "beatIndex": 4,
            "startRatio": 0.59362,
            "narrStartRatio": 0.61825,
            "endRatio": 0.70242
          },
          {
            "beatIndex": 5,
            "startRatio": 0.70662,
            "narrStartRatio": 0.73106,
            "endRatio": 0.8305
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-ten-bridesmaids/george.mp3",
        "durationSec": 126.72,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14026,
            "narrStartRatio": 0.16749,
            "endRatio": 0.24818
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25252,
            "narrStartRatio": 0.27816,
            "endRatio": 0.38075
          },
          {
            "beatIndex": 2,
            "startRatio": 0.38509,
            "narrStartRatio": 0.41152,
            "endRatio": 0.48905
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49339,
            "narrStartRatio": 0.52259,
            "endRatio": 0.59203
          },
          {
            "beatIndex": 4,
            "startRatio": 0.59637,
            "narrStartRatio": 0.62438,
            "endRatio": 0.70902
          },
          {
            "beatIndex": 5,
            "startRatio": 0.71336,
            "narrStartRatio": 0.7394,
            "endRatio": 0.83646
          }
        ]
      }
    }
  },
  "story-workers-vineyard": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-workers-vineyard/clara.mp3",
    "durationSec": 126.65,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.14765,
        "narrStartRatio": 0.16739,
        "endRatio": 0.24694
      },
      {
        "beatIndex": 1,
        "startRatio": 0.25128,
        "narrStartRatio": 0.27714,
        "endRatio": 0.37584
      },
      {
        "beatIndex": 2,
        "startRatio": 0.38018,
        "narrStartRatio": 0.40268,
        "endRatio": 0.50138
      },
      {
        "beatIndex": 3,
        "startRatio": 0.50572,
        "narrStartRatio": 0.53139,
        "endRatio": 0.60561
      },
      {
        "beatIndex": 4,
        "startRatio": 0.60995,
        "narrStartRatio": 0.63482,
        "endRatio": 0.73648
      },
      {
        "beatIndex": 5,
        "startRatio": 0.74082,
        "narrStartRatio": 0.75898,
        "endRatio": 0.85018
      }
    ],
    "variants": {
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-workers-vineyard.mp3",
        "durationSec": 134.07,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.1419,
            "narrStartRatio": 0.1639,
            "endRatio": 0.24371
          },
          {
            "beatIndex": 1,
            "startRatio": 0.24781,
            "narrStartRatio": 0.27783,
            "endRatio": 0.37684
          },
          {
            "beatIndex": 2,
            "startRatio": 0.38094,
            "narrStartRatio": 0.40574,
            "endRatio": 0.50233
          },
          {
            "beatIndex": 3,
            "startRatio": 0.50643,
            "narrStartRatio": 0.53627,
            "endRatio": 0.61272
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61682,
            "narrStartRatio": 0.64386,
            "endRatio": 0.74212
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74622,
            "narrStartRatio": 0.76636,
            "endRatio": 0.85381
          }
        ]
      },
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-workers-vineyard/clara.mp3",
        "durationSec": 126.65,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14765,
            "narrStartRatio": 0.16739,
            "endRatio": 0.24694
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25128,
            "narrStartRatio": 0.27714,
            "endRatio": 0.37584
          },
          {
            "beatIndex": 2,
            "startRatio": 0.38018,
            "narrStartRatio": 0.40268,
            "endRatio": 0.50138
          },
          {
            "beatIndex": 3,
            "startRatio": 0.50572,
            "narrStartRatio": 0.53139,
            "endRatio": 0.60561
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60995,
            "narrStartRatio": 0.63482,
            "endRatio": 0.73648
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74082,
            "narrStartRatio": 0.75898,
            "endRatio": 0.85018
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-workers-vineyard/michael.mp3",
        "durationSec": 138.97,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14643,
            "narrStartRatio": 0.1673,
            "endRatio": 0.24861
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25256,
            "narrStartRatio": 0.27919,
            "endRatio": 0.37579
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37974,
            "narrStartRatio": 0.40205,
            "endRatio": 0.49955
          },
          {
            "beatIndex": 3,
            "startRatio": 0.50351,
            "narrStartRatio": 0.52923,
            "endRatio": 0.60496
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60892,
            "narrStartRatio": 0.63465,
            "endRatio": 0.73574
          },
          {
            "beatIndex": 5,
            "startRatio": 0.7397,
            "narrStartRatio": 0.75949,
            "endRatio": 0.85087
          }
        ]
      }
    }
  },
  "story-rich-fool": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-rich-fool/clara.mp3",
    "durationSec": 111.22,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.1425,
        "narrStartRatio": 0.16633,
        "endRatio": 0.28681
      },
      {
        "beatIndex": 1,
        "startRatio": 0.29175,
        "narrStartRatio": 0.3131,
        "endRatio": 0.40773
      },
      {
        "beatIndex": 2,
        "startRatio": 0.41268,
        "narrStartRatio": 0.4356,
        "endRatio": 0.52192
      },
      {
        "beatIndex": 3,
        "startRatio": 0.52686,
        "narrStartRatio": 0.54799,
        "endRatio": 0.61699
      },
      {
        "beatIndex": 4,
        "startRatio": 0.62194,
        "narrStartRatio": 0.64082,
        "endRatio": 0.71454
      },
      {
        "beatIndex": 5,
        "startRatio": 0.71949,
        "narrStartRatio": 0.73927,
        "endRatio": 0.833
      }
    ],
    "variants": {
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-rich-fool.mp3",
        "durationSec": 123.75,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14061,
            "narrStartRatio": 0.16404,
            "endRatio": 0.28263
          },
          {
            "beatIndex": 1,
            "startRatio": 0.28707,
            "narrStartRatio": 0.3101,
            "endRatio": 0.40687
          },
          {
            "beatIndex": 2,
            "startRatio": 0.41131,
            "narrStartRatio": 0.43495,
            "endRatio": 0.5204
          },
          {
            "beatIndex": 3,
            "startRatio": 0.52485,
            "narrStartRatio": 0.54646,
            "endRatio": 0.61576
          },
          {
            "beatIndex": 4,
            "startRatio": 0.6202,
            "narrStartRatio": 0.64,
            "endRatio": 0.71737
          },
          {
            "beatIndex": 5,
            "startRatio": 0.72182,
            "narrStartRatio": 0.74162,
            "endRatio": 0.83576
          }
        ]
      },
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-rich-fool/clara.mp3",
        "durationSec": 111.22,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.1425,
            "narrStartRatio": 0.16633,
            "endRatio": 0.28681
          },
          {
            "beatIndex": 1,
            "startRatio": 0.29175,
            "narrStartRatio": 0.3131,
            "endRatio": 0.40773
          },
          {
            "beatIndex": 2,
            "startRatio": 0.41268,
            "narrStartRatio": 0.4356,
            "endRatio": 0.52192
          },
          {
            "beatIndex": 3,
            "startRatio": 0.52686,
            "narrStartRatio": 0.54799,
            "endRatio": 0.61699
          },
          {
            "beatIndex": 4,
            "startRatio": 0.62194,
            "narrStartRatio": 0.64082,
            "endRatio": 0.71454
          },
          {
            "beatIndex": 5,
            "startRatio": 0.71949,
            "narrStartRatio": 0.73927,
            "endRatio": 0.833
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-rich-fool/george.mp3",
        "durationSec": 119.2,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13863,
            "narrStartRatio": 0.16611,
            "endRatio": 0.28167
          },
          {
            "beatIndex": 1,
            "startRatio": 0.28628,
            "narrStartRatio": 0.31124,
            "endRatio": 0.4052
          },
          {
            "beatIndex": 2,
            "startRatio": 0.40982,
            "narrStartRatio": 0.43771,
            "endRatio": 0.52013
          },
          {
            "beatIndex": 3,
            "startRatio": 0.52475,
            "narrStartRatio": 0.55055,
            "endRatio": 0.62039
          },
          {
            "beatIndex": 4,
            "startRatio": 0.625,
            "narrStartRatio": 0.64451,
            "endRatio": 0.71959
          },
          {
            "beatIndex": 5,
            "startRatio": 0.7242,
            "narrStartRatio": 0.74539,
            "endRatio": 0.84018
          }
        ]
      }
    }
  },
  "story-lost-coin": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-lost-coin/clara.mp3",
    "durationSec": 107.03,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.15931,
        "narrStartRatio": 0.18407,
        "endRatio": 0.26723
      },
      {
        "beatIndex": 1,
        "startRatio": 0.27237,
        "narrStartRatio": 0.29573,
        "endRatio": 0.37188
      },
      {
        "beatIndex": 2,
        "startRatio": 0.37701,
        "narrStartRatio": 0.40248,
        "endRatio": 0.50105
      },
      {
        "beatIndex": 3,
        "startRatio": 0.50619,
        "narrStartRatio": 0.52628,
        "endRatio": 0.60383
      },
      {
        "beatIndex": 4,
        "startRatio": 0.60897,
        "narrStartRatio": 0.62953,
        "endRatio": 0.71572
      },
      {
        "beatIndex": 5,
        "startRatio": 0.72086,
        "narrStartRatio": 0.74655,
        "endRatio": 0.83392
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-lost-coin/clara.mp3",
        "durationSec": 107.03,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.15931,
            "narrStartRatio": 0.18407,
            "endRatio": 0.26723
          },
          {
            "beatIndex": 1,
            "startRatio": 0.27237,
            "narrStartRatio": 0.29573,
            "endRatio": 0.37188
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37701,
            "narrStartRatio": 0.40248,
            "endRatio": 0.50105
          },
          {
            "beatIndex": 3,
            "startRatio": 0.50619,
            "narrStartRatio": 0.52628,
            "endRatio": 0.60383
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60897,
            "narrStartRatio": 0.62953,
            "endRatio": 0.71572
          },
          {
            "beatIndex": 5,
            "startRatio": 0.72086,
            "narrStartRatio": 0.74655,
            "endRatio": 0.83392
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-lost-coin/michael.mp3",
        "durationSec": 119.35,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.15752,
            "narrStartRatio": 0.18287,
            "endRatio": 0.26707
          },
          {
            "beatIndex": 1,
            "startRatio": 0.27168,
            "narrStartRatio": 0.29535,
            "endRatio": 0.3695
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37411,
            "narrStartRatio": 0.40008,
            "endRatio": 0.50147
          },
          {
            "beatIndex": 3,
            "startRatio": 0.50607,
            "narrStartRatio": 0.52744,
            "endRatio": 0.60494
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60955,
            "narrStartRatio": 0.6305,
            "endRatio": 0.71743
          },
          {
            "beatIndex": 5,
            "startRatio": 0.72204,
            "narrStartRatio": 0.74885,
            "endRatio": 0.83578
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-lost-coin/george.mp3",
        "durationSec": 116.28,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.15438,
            "narrStartRatio": 0.1834,
            "endRatio": 0.26682
          },
          {
            "beatIndex": 1,
            "startRatio": 0.27155,
            "narrStartRatio": 0.29843,
            "endRatio": 0.37282
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37755,
            "narrStartRatio": 0.40443,
            "endRatio": 0.50398
          },
          {
            "beatIndex": 3,
            "startRatio": 0.50871,
            "narrStartRatio": 0.53128,
            "endRatio": 0.61148
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61621,
            "narrStartRatio": 0.63836,
            "endRatio": 0.72243
          },
          {
            "beatIndex": 5,
            "startRatio": 0.72716,
            "narrStartRatio": 0.75747,
            "endRatio": 0.84218
          }
        ]
      }
    }
  },
  "story-persistent-widow": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-persistent-widow/clara.mp3",
    "durationSec": 115.08,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.14273,
        "narrStartRatio": 0.16468,
        "endRatio": 0.2468
      },
      {
        "beatIndex": 1,
        "startRatio": 0.25158,
        "narrStartRatio": 0.27178,
        "endRatio": 0.36954
      },
      {
        "beatIndex": 2,
        "startRatio": 0.37432,
        "narrStartRatio": 0.39561,
        "endRatio": 0.48925
      },
      {
        "beatIndex": 3,
        "startRatio": 0.49403,
        "narrStartRatio": 0.51184,
        "endRatio": 0.61004
      },
      {
        "beatIndex": 4,
        "startRatio": 0.61482,
        "narrStartRatio": 0.63763,
        "endRatio": 0.70671
      },
      {
        "beatIndex": 5,
        "startRatio": 0.71149,
        "narrStartRatio": 0.73496,
        "endRatio": 0.8325
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-persistent-widow/clara.mp3",
        "durationSec": 115.08,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14273,
            "narrStartRatio": 0.16468,
            "endRatio": 0.2468
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25158,
            "narrStartRatio": 0.27178,
            "endRatio": 0.36954
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37432,
            "narrStartRatio": 0.39561,
            "endRatio": 0.48925
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49403,
            "narrStartRatio": 0.51184,
            "endRatio": 0.61004
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61482,
            "narrStartRatio": 0.63763,
            "endRatio": 0.70671
          },
          {
            "beatIndex": 5,
            "startRatio": 0.71149,
            "narrStartRatio": 0.73496,
            "endRatio": 0.8325
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-persistent-widow/michael.mp3",
        "durationSec": 126.58,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13984,
            "narrStartRatio": 0.16275,
            "endRatio": 0.24373
          },
          {
            "beatIndex": 1,
            "startRatio": 0.24807,
            "narrStartRatio": 0.26941,
            "endRatio": 0.36856
          },
          {
            "beatIndex": 2,
            "startRatio": 0.3729,
            "narrStartRatio": 0.3968,
            "endRatio": 0.48864
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49299,
            "narrStartRatio": 0.51195,
            "endRatio": 0.6113
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61564,
            "narrStartRatio": 0.63895,
            "endRatio": 0.70749
          },
          {
            "beatIndex": 5,
            "startRatio": 0.71183,
            "narrStartRatio": 0.73652,
            "endRatio": 0.8337
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-persistent-widow/george.mp3",
        "durationSec": 124.05,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14067,
            "narrStartRatio": 0.16647,
            "endRatio": 0.25071
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25514,
            "narrStartRatio": 0.27751,
            "endRatio": 0.37364
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37807,
            "narrStartRatio": 0.40468,
            "endRatio": 0.49678
          },
          {
            "beatIndex": 3,
            "startRatio": 0.50121,
            "narrStartRatio": 0.51975,
            "endRatio": 0.61487
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61931,
            "narrStartRatio": 0.64369,
            "endRatio": 0.71544
          },
          {
            "beatIndex": 5,
            "startRatio": 0.71987,
            "narrStartRatio": 0.74909,
            "endRatio": 0.84401
          }
        ]
      }
    }
  },
  "story-wise-foolish-builders": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-wise-foolish-builders/clara.mp3",
    "durationSec": 119.17,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.14475,
        "narrStartRatio": 0.16719,
        "endRatio": 0.25886
      },
      {
        "beatIndex": 1,
        "startRatio": 0.26348,
        "narrStartRatio": 0.28718,
        "endRatio": 0.37466
      },
      {
        "beatIndex": 2,
        "startRatio": 0.37927,
        "narrStartRatio": 0.40109,
        "endRatio": 0.49423
      },
      {
        "beatIndex": 3,
        "startRatio": 0.49885,
        "narrStartRatio": 0.52276,
        "endRatio": 0.60961
      },
      {
        "beatIndex": 4,
        "startRatio": 0.61422,
        "narrStartRatio": 0.64338,
        "endRatio": 0.73233
      },
      {
        "beatIndex": 5,
        "startRatio": 0.73694,
        "narrStartRatio": 0.76295,
        "endRatio": 0.84162
      }
    ],
    "variants": {
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-wise-foolish-builders.mp3",
        "durationSec": 131.5,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14563,
            "narrStartRatio": 0.16825,
            "endRatio": 0.26141
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26559,
            "narrStartRatio": 0.28897,
            "endRatio": 0.37833
          },
          {
            "beatIndex": 2,
            "startRatio": 0.38251,
            "narrStartRatio": 0.4057,
            "endRatio": 0.49829
          },
          {
            "beatIndex": 3,
            "startRatio": 0.50247,
            "narrStartRatio": 0.52681,
            "endRatio": 0.6135
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61768,
            "narrStartRatio": 0.64639,
            "endRatio": 0.73783
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74202,
            "narrStartRatio": 0.76749,
            "endRatio": 0.84487
          }
        ]
      },
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-wise-foolish-builders/clara.mp3",
        "durationSec": 119.17,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14475,
            "narrStartRatio": 0.16719,
            "endRatio": 0.25886
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26348,
            "narrStartRatio": 0.28718,
            "endRatio": 0.37466
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37927,
            "narrStartRatio": 0.40109,
            "endRatio": 0.49423
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49885,
            "narrStartRatio": 0.52276,
            "endRatio": 0.60961
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61422,
            "narrStartRatio": 0.64338,
            "endRatio": 0.73233
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73694,
            "narrStartRatio": 0.76295,
            "endRatio": 0.84162
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-wise-foolish-builders/george.mp3",
        "durationSec": 128.25,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.1384,
            "narrStartRatio": 0.16394,
            "endRatio": 0.25634
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26062,
            "narrStartRatio": 0.28713,
            "endRatio": 0.37446
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37875,
            "narrStartRatio": 0.40507,
            "endRatio": 0.49552
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49981,
            "narrStartRatio": 0.52671,
            "endRatio": 0.61365
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61793,
            "narrStartRatio": 0.64834,
            "endRatio": 0.73626
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74055,
            "narrStartRatio": 0.77037,
            "endRatio": 0.85029
          }
        ]
      }
    }
  },
  "story-wheat-weeds": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-wheat-weeds/clara.mp3",
    "durationSec": 110.9,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.14495,
        "narrStartRatio": 0.16682,
        "endRatio": 0.26037
      },
      {
        "beatIndex": 1,
        "startRatio": 0.26533,
        "narrStartRatio": 0.28562,
        "endRatio": 0.35933
      },
      {
        "beatIndex": 2,
        "startRatio": 0.36429,
        "narrStartRatio": 0.38458,
        "endRatio": 0.47949
      },
      {
        "beatIndex": 3,
        "startRatio": 0.48445,
        "narrStartRatio": 0.5124,
        "endRatio": 0.594
      },
      {
        "beatIndex": 4,
        "startRatio": 0.59896,
        "narrStartRatio": 0.62556,
        "endRatio": 0.70627
      },
      {
        "beatIndex": 5,
        "startRatio": 0.71123,
        "narrStartRatio": 0.73151,
        "endRatio": 0.83589
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-wheat-weeds/clara.mp3",
        "durationSec": 110.9,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14495,
            "narrStartRatio": 0.16682,
            "endRatio": 0.26037
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26533,
            "narrStartRatio": 0.28562,
            "endRatio": 0.35933
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36429,
            "narrStartRatio": 0.38458,
            "endRatio": 0.47949
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48445,
            "narrStartRatio": 0.5124,
            "endRatio": 0.594
          },
          {
            "beatIndex": 4,
            "startRatio": 0.59896,
            "narrStartRatio": 0.62556,
            "endRatio": 0.70627
          },
          {
            "beatIndex": 5,
            "startRatio": 0.71123,
            "narrStartRatio": 0.73151,
            "endRatio": 0.83589
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-wheat-weeds/michael.mp3",
        "durationSec": 122.85,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14367,
            "narrStartRatio": 0.16606,
            "endRatio": 0.25926
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26374,
            "narrStartRatio": 0.28429,
            "endRatio": 0.35958
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36406,
            "narrStartRatio": 0.38604,
            "endRatio": 0.4825
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48698,
            "narrStartRatio": 0.51689,
            "endRatio": 0.60073
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60521,
            "narrStartRatio": 0.63289,
            "endRatio": 0.71408
          },
          {
            "beatIndex": 5,
            "startRatio": 0.71856,
            "narrStartRatio": 0.73891,
            "endRatio": 0.83842
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-wheat-weeds/george.mp3",
        "durationSec": 119.97,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13753,
            "narrStartRatio": 0.16274,
            "endRatio": 0.25651
          },
          {
            "beatIndex": 1,
            "startRatio": 0.2611,
            "narrStartRatio": 0.28423,
            "endRatio": 0.36028
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36487,
            "narrStartRatio": 0.38675,
            "endRatio": 0.48114
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48573,
            "narrStartRatio": 0.51782,
            "endRatio": 0.59846
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60304,
            "narrStartRatio": 0.63409,
            "endRatio": 0.7164
          },
          {
            "beatIndex": 5,
            "startRatio": 0.72098,
            "narrStartRatio": 0.74203,
            "endRatio": 0.84559
          }
        ]
      }
    }
  },
  "story-great-banquet": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-great-banquet/clara.mp3",
    "durationSec": 119.2,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.14513,
        "narrStartRatio": 0.16653,
        "endRatio": 0.25336
      },
      {
        "beatIndex": 1,
        "startRatio": 0.25797,
        "narrStartRatio": 0.28146,
        "endRatio": 0.36619
      },
      {
        "beatIndex": 2,
        "startRatio": 0.37081,
        "narrStartRatio": 0.39052,
        "endRatio": 0.49224
      },
      {
        "beatIndex": 3,
        "startRatio": 0.49685,
        "narrStartRatio": 0.52307,
        "endRatio": 0.6185
      },
      {
        "beatIndex": 4,
        "startRatio": 0.62311,
        "narrStartRatio": 0.64052,
        "endRatio": 0.7349
      },
      {
        "beatIndex": 5,
        "startRatio": 0.73951,
        "narrStartRatio": 0.75944,
        "endRatio": 0.84123
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-great-banquet/clara.mp3",
        "durationSec": 119.2,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14513,
            "narrStartRatio": 0.16653,
            "endRatio": 0.25336
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25797,
            "narrStartRatio": 0.28146,
            "endRatio": 0.36619
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37081,
            "narrStartRatio": 0.39052,
            "endRatio": 0.49224
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49685,
            "narrStartRatio": 0.52307,
            "endRatio": 0.6185
          },
          {
            "beatIndex": 4,
            "startRatio": 0.62311,
            "narrStartRatio": 0.64052,
            "endRatio": 0.7349
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73951,
            "narrStartRatio": 0.75944,
            "endRatio": 0.84123
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-great-banquet/michael.mp3",
        "durationSec": 131.05,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14384,
            "narrStartRatio": 0.16616,
            "endRatio": 0.25238
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25658,
            "narrStartRatio": 0.281,
            "endRatio": 0.36379
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36799,
            "narrStartRatio": 0.38783,
            "endRatio": 0.4897
          },
          {
            "beatIndex": 3,
            "startRatio": 0.4939,
            "narrStartRatio": 0.52175,
            "endRatio": 0.61961
          },
          {
            "beatIndex": 4,
            "startRatio": 0.62381,
            "narrStartRatio": 0.64212,
            "endRatio": 0.73636
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74056,
            "narrStartRatio": 0.76097,
            "endRatio": 0.84166
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-great-banquet/george.mp3",
        "durationSec": 127.38,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14151,
            "narrStartRatio": 0.16565,
            "endRatio": 0.25162
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25594,
            "narrStartRatio": 0.28204,
            "endRatio": 0.36408
          },
          {
            "beatIndex": 2,
            "startRatio": 0.3684,
            "narrStartRatio": 0.39058,
            "endRatio": 0.49225
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49657,
            "narrStartRatio": 0.5264,
            "endRatio": 0.62139
          },
          {
            "beatIndex": 4,
            "startRatio": 0.62571,
            "narrStartRatio": 0.64416,
            "endRatio": 0.73582
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74014,
            "narrStartRatio": 0.7631,
            "endRatio": 0.84848
          }
        ]
      }
    }
  },
  "story-rich-man-lazarus": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-rich-man-lazarus/clara.mp3",
    "durationSec": 120.95,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.15213,
        "narrStartRatio": 0.1759,
        "endRatio": 0.24142
      },
      {
        "beatIndex": 1,
        "startRatio": 0.24597,
        "narrStartRatio": 0.26519,
        "endRatio": 0.36358
      },
      {
        "beatIndex": 2,
        "startRatio": 0.36813,
        "narrStartRatio": 0.38962,
        "endRatio": 0.4754
      },
      {
        "beatIndex": 3,
        "startRatio": 0.47995,
        "narrStartRatio": 0.49917,
        "endRatio": 0.5926
      },
      {
        "beatIndex": 4,
        "startRatio": 0.59715,
        "narrStartRatio": 0.62174,
        "endRatio": 0.73625
      },
      {
        "beatIndex": 5,
        "startRatio": 0.7408,
        "narrStartRatio": 0.75961,
        "endRatio": 0.84601
      }
    ],
    "variants": {
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-rich-man-lazarus.mp3",
        "durationSec": 129.82,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14635,
            "narrStartRatio": 0.1735,
            "endRatio": 0.24186
          },
          {
            "beatIndex": 1,
            "startRatio": 0.2461,
            "narrStartRatio": 0.26709,
            "endRatio": 0.36357
          },
          {
            "beatIndex": 2,
            "startRatio": 0.3678,
            "narrStartRatio": 0.39226,
            "endRatio": 0.47641
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48065,
            "narrStartRatio": 0.50125,
            "endRatio": 0.59657
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60081,
            "narrStartRatio": 0.62777,
            "endRatio": 0.74215
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74639,
            "narrStartRatio": 0.76853,
            "endRatio": 0.85192
          }
        ]
      },
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-rich-man-lazarus/clara.mp3",
        "durationSec": 120.95,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.15213,
            "narrStartRatio": 0.1759,
            "endRatio": 0.24142
          },
          {
            "beatIndex": 1,
            "startRatio": 0.24597,
            "narrStartRatio": 0.26519,
            "endRatio": 0.36358
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36813,
            "narrStartRatio": 0.38962,
            "endRatio": 0.4754
          },
          {
            "beatIndex": 3,
            "startRatio": 0.47995,
            "narrStartRatio": 0.49917,
            "endRatio": 0.5926
          },
          {
            "beatIndex": 4,
            "startRatio": 0.59715,
            "narrStartRatio": 0.62174,
            "endRatio": 0.73625
          },
          {
            "beatIndex": 5,
            "startRatio": 0.7408,
            "narrStartRatio": 0.75961,
            "endRatio": 0.84601
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-rich-man-lazarus/michael.mp3",
        "durationSec": 133.03,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14809,
            "narrStartRatio": 0.17196,
            "endRatio": 0.23811
          },
          {
            "beatIndex": 1,
            "startRatio": 0.24225,
            "narrStartRatio": 0.26142,
            "endRatio": 0.36234
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36647,
            "narrStartRatio": 0.38808,
            "endRatio": 0.47435
          },
          {
            "beatIndex": 3,
            "startRatio": 0.47848,
            "narrStartRatio": 0.49803,
            "endRatio": 0.59425
          },
          {
            "beatIndex": 4,
            "startRatio": 0.59838,
            "narrStartRatio": 0.62319,
            "endRatio": 0.73952
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74366,
            "narrStartRatio": 0.76395,
            "endRatio": 0.84777
          }
        ]
      }
    }
  },
  "story-shrewd-wedding-seats": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-shrewd-wedding-seats/clara.mp3",
    "durationSec": 109.3,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.14181,
        "narrStartRatio": 0.16491,
        "endRatio": 0.25801
      },
      {
        "beatIndex": 1,
        "startRatio": 0.26304,
        "narrStartRatio": 0.2866,
        "endRatio": 0.37466
      },
      {
        "beatIndex": 2,
        "startRatio": 0.37969,
        "narrStartRatio": 0.4021,
        "endRatio": 0.48262
      },
      {
        "beatIndex": 3,
        "startRatio": 0.48765,
        "narrStartRatio": 0.51441,
        "endRatio": 0.59607
      },
      {
        "beatIndex": 4,
        "startRatio": 0.6011,
        "narrStartRatio": 0.62763,
        "endRatio": 0.7333
      },
      {
        "beatIndex": 5,
        "startRatio": 0.73833,
        "narrStartRatio": 0.76052,
        "endRatio": 0.84401
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-shrewd-wedding-seats/clara.mp3",
        "durationSec": 109.3,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14181,
            "narrStartRatio": 0.16491,
            "endRatio": 0.25801
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26304,
            "narrStartRatio": 0.2866,
            "endRatio": 0.37466
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37969,
            "narrStartRatio": 0.4021,
            "endRatio": 0.48262
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48765,
            "narrStartRatio": 0.51441,
            "endRatio": 0.59607
          },
          {
            "beatIndex": 4,
            "startRatio": 0.6011,
            "narrStartRatio": 0.62763,
            "endRatio": 0.7333
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73833,
            "narrStartRatio": 0.76052,
            "endRatio": 0.84401
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-shrewd-wedding-seats/michael.mp3",
        "durationSec": 121.35,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13885,
            "narrStartRatio": 0.16275,
            "endRatio": 0.2567
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26123,
            "narrStartRatio": 0.28595,
            "endRatio": 0.37618
          },
          {
            "beatIndex": 2,
            "startRatio": 0.38072,
            "narrStartRatio": 0.40235,
            "endRatio": 0.48537
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48991,
            "narrStartRatio": 0.51689,
            "endRatio": 0.59992
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60445,
            "narrStartRatio": 0.63164,
            "endRatio": 0.73898
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74351,
            "narrStartRatio": 0.76617,
            "endRatio": 0.84899
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-shrewd-wedding-seats/george.mp3",
        "durationSec": 116.53,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13817,
            "narrStartRatio": 0.16263,
            "endRatio": 0.25617
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26089,
            "narrStartRatio": 0.28663,
            "endRatio": 0.37567
          },
          {
            "beatIndex": 2,
            "startRatio": 0.38039,
            "narrStartRatio": 0.40485,
            "endRatio": 0.48552
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49024,
            "narrStartRatio": 0.51749,
            "endRatio": 0.59687
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60159,
            "narrStartRatio": 0.63334,
            "endRatio": 0.73976
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74448,
            "narrStartRatio": 0.76936,
            "endRatio": 0.85475
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-two-sons": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-two-sons/clara.mp3",
    "durationSec": 113.95,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.14019,
        "narrStartRatio": 0.16235,
        "endRatio": 0.24792
      },
      {
        "beatIndex": 1,
        "startRatio": 0.25274,
        "narrStartRatio": 0.27819,
        "endRatio": 0.37889
      },
      {
        "beatIndex": 2,
        "startRatio": 0.38372,
        "narrStartRatio": 0.40983,
        "endRatio": 0.50329
      },
      {
        "beatIndex": 3,
        "startRatio": 0.50812,
        "narrStartRatio": 0.53357,
        "endRatio": 0.61979
      },
      {
        "beatIndex": 4,
        "startRatio": 0.62462,
        "narrStartRatio": 0.65555,
        "endRatio": 0.74287
      },
      {
        "beatIndex": 5,
        "startRatio": 0.7477,
        "narrStartRatio": 0.77315,
        "endRatio": 0.83677
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-two-sons/clara.mp3",
        "durationSec": 113.95,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14019,
            "narrStartRatio": 0.16235,
            "endRatio": 0.24792
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25274,
            "narrStartRatio": 0.27819,
            "endRatio": 0.37889
          },
          {
            "beatIndex": 2,
            "startRatio": 0.38372,
            "narrStartRatio": 0.40983,
            "endRatio": 0.50329
          },
          {
            "beatIndex": 3,
            "startRatio": 0.50812,
            "narrStartRatio": 0.53357,
            "endRatio": 0.61979
          },
          {
            "beatIndex": 4,
            "startRatio": 0.62462,
            "narrStartRatio": 0.65555,
            "endRatio": 0.74287
          },
          {
            "beatIndex": 5,
            "startRatio": 0.7477,
            "narrStartRatio": 0.77315,
            "endRatio": 0.83677
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-two-sons/michael.mp3",
        "durationSec": 125.5,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13606,
            "narrStartRatio": 0.15976,
            "endRatio": 0.24343
          },
          {
            "beatIndex": 1,
            "startRatio": 0.24781,
            "narrStartRatio": 0.2747,
            "endRatio": 0.37131
          },
          {
            "beatIndex": 2,
            "startRatio": 0.3757,
            "narrStartRatio": 0.40179,
            "endRatio": 0.49562
          },
          {
            "beatIndex": 3,
            "startRatio": 0.5,
            "narrStartRatio": 0.5261,
            "endRatio": 0.61713
          },
          {
            "beatIndex": 4,
            "startRatio": 0.62151,
            "narrStartRatio": 0.65359,
            "endRatio": 0.73964
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74402,
            "narrStartRatio": 0.77131,
            "endRatio": 0.83845
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-two-sons/george.mp3",
        "durationSec": 122.55,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13219,
            "narrStartRatio": 0.1581,
            "endRatio": 0.24092
          },
          {
            "beatIndex": 1,
            "startRatio": 0.24541,
            "narrStartRatio": 0.27234,
            "endRatio": 0.37169
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37617,
            "narrStartRatio": 0.4029,
            "endRatio": 0.49714
          },
          {
            "beatIndex": 3,
            "startRatio": 0.50163,
            "narrStartRatio": 0.53162,
            "endRatio": 0.62097
          },
          {
            "beatIndex": 4,
            "startRatio": 0.62546,
            "narrStartRatio": 0.6581,
            "endRatio": 0.74337
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74786,
            "narrStartRatio": 0.77621,
            "endRatio": 0.84211
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-barren-fig-tree": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-barren-fig-tree/clara.mp3",
    "durationSec": 113.05,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.13843,
        "narrStartRatio": 0.16453,
        "endRatio": 0.26249
      },
      {
        "beatIndex": 1,
        "startRatio": 0.26736,
        "narrStartRatio": 0.28483,
        "endRatio": 0.38125
      },
      {
        "beatIndex": 2,
        "startRatio": 0.38611,
        "narrStartRatio": 0.41066,
        "endRatio": 0.48098
      },
      {
        "beatIndex": 3,
        "startRatio": 0.48585,
        "narrStartRatio": 0.51526,
        "endRatio": 0.59797
      },
      {
        "beatIndex": 4,
        "startRatio": 0.60283,
        "narrStartRatio": 0.6276,
        "endRatio": 0.7291
      },
      {
        "beatIndex": 5,
        "startRatio": 0.73397,
        "narrStartRatio": 0.75763,
        "endRatio": 0.83414
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-barren-fig-tree/clara.mp3",
        "durationSec": 113.05,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13843,
            "narrStartRatio": 0.16453,
            "endRatio": 0.26249
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26736,
            "narrStartRatio": 0.28483,
            "endRatio": 0.38125
          },
          {
            "beatIndex": 2,
            "startRatio": 0.38611,
            "narrStartRatio": 0.41066,
            "endRatio": 0.48098
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48585,
            "narrStartRatio": 0.51526,
            "endRatio": 0.59797
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60283,
            "narrStartRatio": 0.6276,
            "endRatio": 0.7291
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73397,
            "narrStartRatio": 0.75763,
            "endRatio": 0.83414
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-barren-fig-tree/michael.mp3",
        "durationSec": 125.78,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14013,
            "narrStartRatio": 0.16637,
            "endRatio": 0.26734
          },
          {
            "beatIndex": 1,
            "startRatio": 0.27172,
            "narrStartRatio": 0.28881,
            "endRatio": 0.3874
          },
          {
            "beatIndex": 2,
            "startRatio": 0.39177,
            "narrStartRatio": 0.41721,
            "endRatio": 0.48937
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49374,
            "narrStartRatio": 0.52336,
            "endRatio": 0.60763
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61201,
            "narrStartRatio": 0.63844,
            "endRatio": 0.73703
          },
          {
            "beatIndex": 5,
            "startRatio": 0.7414,
            "narrStartRatio": 0.76526,
            "endRatio": 0.84079
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-barren-fig-tree/george.mp3",
        "durationSec": 122.42,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.136,
            "narrStartRatio": 0.16663,
            "endRatio": 0.26363
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26812,
            "narrStartRatio": 0.28548,
            "endRatio": 0.38248
          },
          {
            "beatIndex": 2,
            "startRatio": 0.38697,
            "narrStartRatio": 0.41495,
            "endRatio": 0.48458
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48907,
            "narrStartRatio": 0.52154,
            "endRatio": 0.60527
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60976,
            "narrStartRatio": 0.63753,
            "endRatio": 0.73535
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73984,
            "narrStartRatio": 0.76639,
            "endRatio": 0.84297
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-andrew-introducer": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-andrew-introducer/clara.mp3",
    "durationSec": 127.2,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.13817,
        "narrStartRatio": 0.15704,
        "endRatio": 0.26317
      },
      {
        "beatIndex": 1,
        "startRatio": 0.26749,
        "narrStartRatio": 0.29285,
        "endRatio": 0.37264
      },
      {
        "beatIndex": 2,
        "startRatio": 0.37697,
        "narrStartRatio": 0.39682,
        "endRatio": 0.49155
      },
      {
        "beatIndex": 3,
        "startRatio": 0.49587,
        "narrStartRatio": 0.51867,
        "endRatio": 0.62638
      },
      {
        "beatIndex": 4,
        "startRatio": 0.6307,
        "narrStartRatio": 0.65841,
        "endRatio": 0.75216
      },
      {
        "beatIndex": 5,
        "startRatio": 0.75649,
        "narrStartRatio": 0.77516,
        "endRatio": 0.86065
      }
    ],
    "variants": {
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-andrew-introducer.mp3",
        "durationSec": 140.57,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13818,
            "narrStartRatio": 0.15757,
            "endRatio": 0.26481
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26872,
            "narrStartRatio": 0.29379,
            "endRatio": 0.37347
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37738,
            "narrStartRatio": 0.39783,
            "endRatio": 0.49226
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49618,
            "narrStartRatio": 0.51947,
            "endRatio": 0.626
          },
          {
            "beatIndex": 4,
            "startRatio": 0.62991,
            "narrStartRatio": 0.65748,
            "endRatio": 0.75084
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75476,
            "narrStartRatio": 0.77521,
            "endRatio": 0.862
          }
        ]
      },
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-andrew-introducer/clara.mp3",
        "durationSec": 127.2,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13817,
            "narrStartRatio": 0.15704,
            "endRatio": 0.26317
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26749,
            "narrStartRatio": 0.29285,
            "endRatio": 0.37264
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37697,
            "narrStartRatio": 0.39682,
            "endRatio": 0.49155
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49587,
            "narrStartRatio": 0.51867,
            "endRatio": 0.62638
          },
          {
            "beatIndex": 4,
            "startRatio": 0.6307,
            "narrStartRatio": 0.65841,
            "endRatio": 0.75216
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75649,
            "narrStartRatio": 0.77516,
            "endRatio": 0.86065
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-andrew-introducer/george.mp3",
        "durationSec": 136.97,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13415,
            "narrStartRatio": 0.15459,
            "endRatio": 0.26008
          },
          {
            "beatIndex": 1,
            "startRatio": 0.2641,
            "narrStartRatio": 0.28965,
            "endRatio": 0.36996
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37397,
            "narrStartRatio": 0.39679,
            "endRatio": 0.4875
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49151,
            "narrStartRatio": 0.51761,
            "endRatio": 0.62219
          },
          {
            "beatIndex": 4,
            "startRatio": 0.62621,
            "narrStartRatio": 0.65778,
            "endRatio": 0.75087
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75488,
            "narrStartRatio": 0.77697,
            "endRatio": 0.86293
          }
        ]
      }
    }
  },
  "story-james-john-thunder": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-james-john-thunder/clara.mp3",
    "durationSec": 129.28,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.1404,
        "narrStartRatio": 0.15819,
        "endRatio": 0.24019
      },
      {
        "beatIndex": 1,
        "startRatio": 0.24444,
        "narrStartRatio": 0.26629,
        "endRatio": 0.3655
      },
      {
        "beatIndex": 2,
        "startRatio": 0.36975,
        "narrStartRatio": 0.38832,
        "endRatio": 0.47341
      },
      {
        "beatIndex": 3,
        "startRatio": 0.47766,
        "narrStartRatio": 0.49952,
        "endRatio": 0.59698
      },
      {
        "beatIndex": 4,
        "startRatio": 0.60124,
        "narrStartRatio": 0.61903,
        "endRatio": 0.70799
      },
      {
        "beatIndex": 5,
        "startRatio": 0.71224,
        "narrStartRatio": 0.73738,
        "endRatio": 0.83833
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-james-john-thunder/clara.mp3",
        "durationSec": 129.28,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.1404,
            "narrStartRatio": 0.15819,
            "endRatio": 0.24019
          },
          {
            "beatIndex": 1,
            "startRatio": 0.24444,
            "narrStartRatio": 0.26629,
            "endRatio": 0.3655
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36975,
            "narrStartRatio": 0.38832,
            "endRatio": 0.47341
          },
          {
            "beatIndex": 3,
            "startRatio": 0.47766,
            "narrStartRatio": 0.49952,
            "endRatio": 0.59698
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60124,
            "narrStartRatio": 0.61903,
            "endRatio": 0.70799
          },
          {
            "beatIndex": 5,
            "startRatio": 0.71224,
            "narrStartRatio": 0.73738,
            "endRatio": 0.83833
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-james-john-thunder/michael.mp3",
        "durationSec": 142.85,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13983,
            "narrStartRatio": 0.15838,
            "endRatio": 0.24151
          },
          {
            "beatIndex": 1,
            "startRatio": 0.24536,
            "narrStartRatio": 0.26864,
            "endRatio": 0.36787
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37172,
            "narrStartRatio": 0.39079,
            "endRatio": 0.47585
          },
          {
            "beatIndex": 3,
            "startRatio": 0.4797,
            "narrStartRatio": 0.50333,
            "endRatio": 0.60116
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60501,
            "narrStartRatio": 0.62356,
            "endRatio": 0.71106
          },
          {
            "beatIndex": 5,
            "startRatio": 0.71491,
            "narrStartRatio": 0.74029,
            "endRatio": 0.84459
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-james-john-thunder/george.mp3",
        "durationSec": 137.65,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13476,
            "narrStartRatio": 0.1551,
            "endRatio": 0.23683
          },
          {
            "beatIndex": 1,
            "startRatio": 0.24083,
            "narrStartRatio": 0.26553,
            "endRatio": 0.3636
          },
          {
            "beatIndex": 2,
            "startRatio": 0.3676,
            "narrStartRatio": 0.38703,
            "endRatio": 0.47512
          },
          {
            "beatIndex": 3,
            "startRatio": 0.47911,
            "narrStartRatio": 0.50509,
            "endRatio": 0.60243
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60643,
            "narrStartRatio": 0.62677,
            "endRatio": 0.71449
          },
          {
            "beatIndex": 5,
            "startRatio": 0.71849,
            "narrStartRatio": 0.74737,
            "endRatio": 0.84798
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-matthew-table": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-matthew-table/clara.mp3",
    "durationSec": 124.8,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.14984,
        "narrStartRatio": 0.17107,
        "endRatio": 0.27204
      },
      {
        "beatIndex": 1,
        "startRatio": 0.27644,
        "narrStartRatio": 0.29908,
        "endRatio": 0.3732
      },
      {
        "beatIndex": 2,
        "startRatio": 0.3776,
        "narrStartRatio": 0.39884,
        "endRatio": 0.48438
      },
      {
        "beatIndex": 3,
        "startRatio": 0.48878,
        "narrStartRatio": 0.50881,
        "endRatio": 0.58834
      },
      {
        "beatIndex": 4,
        "startRatio": 0.59275,
        "narrStartRatio": 0.61138,
        "endRatio": 0.71234
      },
      {
        "beatIndex": 5,
        "startRatio": 0.71675,
        "narrStartRatio": 0.73758,
        "endRatio": 0.83714
      }
    ],
    "variants": {
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-matthew-table.mp3",
        "durationSec": 137.03,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14778,
            "narrStartRatio": 0.16986,
            "endRatio": 0.27313
          },
          {
            "beatIndex": 1,
            "startRatio": 0.27714,
            "narrStartRatio": 0.30031,
            "endRatio": 0.37493
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37895,
            "narrStartRatio": 0.40157,
            "endRatio": 0.48695
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49097,
            "narrStartRatio": 0.5114,
            "endRatio": 0.59022
          },
          {
            "beatIndex": 4,
            "startRatio": 0.59423,
            "narrStartRatio": 0.61376,
            "endRatio": 0.71593
          },
          {
            "beatIndex": 5,
            "startRatio": 0.71994,
            "narrStartRatio": 0.74147,
            "endRatio": 0.84018
          }
        ]
      },
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-matthew-table/clara.mp3",
        "durationSec": 124.8,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14984,
            "narrStartRatio": 0.17107,
            "endRatio": 0.27204
          },
          {
            "beatIndex": 1,
            "startRatio": 0.27644,
            "narrStartRatio": 0.29908,
            "endRatio": 0.3732
          },
          {
            "beatIndex": 2,
            "startRatio": 0.3776,
            "narrStartRatio": 0.39884,
            "endRatio": 0.48438
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48878,
            "narrStartRatio": 0.50881,
            "endRatio": 0.58834
          },
          {
            "beatIndex": 4,
            "startRatio": 0.59275,
            "narrStartRatio": 0.61138,
            "endRatio": 0.71234
          },
          {
            "beatIndex": 5,
            "startRatio": 0.71675,
            "narrStartRatio": 0.73758,
            "endRatio": 0.83714
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-matthew-table/george.mp3",
        "durationSec": 133.7,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14211,
            "narrStartRatio": 0.1681,
            "endRatio": 0.2672
          },
          {
            "beatIndex": 1,
            "startRatio": 0.27132,
            "narrStartRatio": 0.29712,
            "endRatio": 0.37154
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37565,
            "narrStartRatio": 0.3994,
            "endRatio": 0.48467
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48878,
            "narrStartRatio": 0.51028,
            "endRatio": 0.5905
          },
          {
            "beatIndex": 4,
            "startRatio": 0.59461,
            "narrStartRatio": 0.61593,
            "endRatio": 0.71503
          },
          {
            "beatIndex": 5,
            "startRatio": 0.71915,
            "narrStartRatio": 0.74346,
            "endRatio": 0.84387
          }
        ]
      }
    }
  },
  "story-philip-nathanael": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-philip-nathanael/clara.mp3",
    "durationSec": 113.2,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.15989,
        "narrStartRatio": 0.18794,
        "endRatio": 0.27142
      },
      {
        "beatIndex": 1,
        "startRatio": 0.27628,
        "narrStartRatio": 0.30345,
        "endRatio": 0.39686
      },
      {
        "beatIndex": 2,
        "startRatio": 0.40172,
        "narrStartRatio": 0.41873,
        "endRatio": 0.48498
      },
      {
        "beatIndex": 3,
        "startRatio": 0.48984,
        "narrStartRatio": 0.51369,
        "endRatio": 0.59673
      },
      {
        "beatIndex": 4,
        "startRatio": 0.60159,
        "narrStartRatio": 0.62456,
        "endRatio": 0.73741
      },
      {
        "beatIndex": 5,
        "startRatio": 0.74227,
        "narrStartRatio": 0.76678,
        "endRatio": 0.83657
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-philip-nathanael/clara.mp3",
        "durationSec": 113.2,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.15989,
            "narrStartRatio": 0.18794,
            "endRatio": 0.27142
          },
          {
            "beatIndex": 1,
            "startRatio": 0.27628,
            "narrStartRatio": 0.30345,
            "endRatio": 0.39686
          },
          {
            "beatIndex": 2,
            "startRatio": 0.40172,
            "narrStartRatio": 0.41873,
            "endRatio": 0.48498
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48984,
            "narrStartRatio": 0.51369,
            "endRatio": 0.59673
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60159,
            "narrStartRatio": 0.62456,
            "endRatio": 0.73741
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74227,
            "narrStartRatio": 0.76678,
            "endRatio": 0.83657
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-philip-nathanael/michael.mp3",
        "durationSec": 125.72,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.1549,
            "narrStartRatio": 0.18354,
            "endRatio": 0.26844
          },
          {
            "beatIndex": 1,
            "startRatio": 0.27282,
            "narrStartRatio": 0.30165,
            "endRatio": 0.39471
          },
          {
            "beatIndex": 2,
            "startRatio": 0.39909,
            "narrStartRatio": 0.41599,
            "endRatio": 0.4832
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48757,
            "narrStartRatio": 0.51104,
            "endRatio": 0.59376
          },
          {
            "beatIndex": 4,
            "startRatio": 0.59813,
            "narrStartRatio": 0.62259,
            "endRatio": 0.73792
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74229,
            "narrStartRatio": 0.76894,
            "endRatio": 0.83774
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-philip-nathanael/george.mp3",
        "durationSec": 121.62,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14861,
            "narrStartRatio": 0.18171,
            "endRatio": 0.26804
          },
          {
            "beatIndex": 1,
            "startRatio": 0.27256,
            "narrStartRatio": 0.30277,
            "endRatio": 0.39281
          },
          {
            "beatIndex": 2,
            "startRatio": 0.39733,
            "narrStartRatio": 0.41562,
            "endRatio": 0.48325
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48777,
            "narrStartRatio": 0.5147,
            "endRatio": 0.59651
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60103,
            "narrStartRatio": 0.62837,
            "endRatio": 0.73751
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74203,
            "narrStartRatio": 0.77143,
            "endRatio": 0.84296
          }
        ]
      }
    }
  },
  "story-simon-zealot-judas": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-simon-zealot-judas/clara.mp3",
    "durationSec": 129.7,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.15382,
        "narrStartRatio": 0.17463,
        "endRatio": 0.24614
      },
      {
        "beatIndex": 1,
        "startRatio": 0.25039,
        "narrStartRatio": 0.2714,
        "endRatio": 0.38994
      },
      {
        "beatIndex": 2,
        "startRatio": 0.39418,
        "narrStartRatio": 0.42251,
        "endRatio": 0.51715
      },
      {
        "beatIndex": 3,
        "startRatio": 0.5214,
        "narrStartRatio": 0.54125,
        "endRatio": 0.6251
      },
      {
        "beatIndex": 4,
        "startRatio": 0.62934,
        "narrStartRatio": 0.65227,
        "endRatio": 0.7473
      },
      {
        "beatIndex": 5,
        "startRatio": 0.75154,
        "narrStartRatio": 0.77352,
        "endRatio": 0.85062
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-simon-zealot-judas/clara.mp3",
        "durationSec": 129.7,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.15382,
            "narrStartRatio": 0.17463,
            "endRatio": 0.24614
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25039,
            "narrStartRatio": 0.2714,
            "endRatio": 0.38994
          },
          {
            "beatIndex": 2,
            "startRatio": 0.39418,
            "narrStartRatio": 0.42251,
            "endRatio": 0.51715
          },
          {
            "beatIndex": 3,
            "startRatio": 0.5214,
            "narrStartRatio": 0.54125,
            "endRatio": 0.6251
          },
          {
            "beatIndex": 4,
            "startRatio": 0.62934,
            "narrStartRatio": 0.65227,
            "endRatio": 0.7473
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75154,
            "narrStartRatio": 0.77352,
            "endRatio": 0.85062
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-simon-zealot-judas/michael.mp3",
        "durationSec": 142.85,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.15593,
            "narrStartRatio": 0.17763,
            "endRatio": 0.25044
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25429,
            "narrStartRatio": 0.27564,
            "endRatio": 0.39342
          },
          {
            "beatIndex": 2,
            "startRatio": 0.39727,
            "narrStartRatio": 0.42702,
            "endRatio": 0.52135
          },
          {
            "beatIndex": 3,
            "startRatio": 0.5252,
            "narrStartRatio": 0.54568,
            "endRatio": 0.62811
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63196,
            "narrStartRatio": 0.65523,
            "endRatio": 0.75009
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75394,
            "narrStartRatio": 0.77721,
            "endRatio": 0.85404
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-simon-zealot-judas/george.mp3",
        "durationSec": 139.22,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14814,
            "narrStartRatio": 0.17166,
            "endRatio": 0.24439
          },
          {
            "beatIndex": 1,
            "startRatio": 0.24834,
            "narrStartRatio": 0.27384,
            "endRatio": 0.3875
          },
          {
            "beatIndex": 2,
            "startRatio": 0.39145,
            "narrStartRatio": 0.42216,
            "endRatio": 0.51571
          },
          {
            "beatIndex": 3,
            "startRatio": 0.51966,
            "narrStartRatio": 0.54265,
            "endRatio": 0.62632
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63027,
            "narrStartRatio": 0.65541,
            "endRatio": 0.75202
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75597,
            "narrStartRatio": 0.78165,
            "endRatio": 0.85707
          }
        ]
      }
    },
    "voice": "af_heart"
  },
  "story-barnabas-encourager": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-barnabas-encourager/clara.mp3",
    "durationSec": 127.7,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.14037,
        "narrStartRatio": 0.16249,
        "endRatio": 0.27545
      },
      {
        "beatIndex": 1,
        "startRatio": 0.27976,
        "narrStartRatio": 0.30384,
        "endRatio": 0.40466
      },
      {
        "beatIndex": 2,
        "startRatio": 0.40897,
        "narrStartRatio": 0.43383,
        "endRatio": 0.52565
      },
      {
        "beatIndex": 3,
        "startRatio": 0.52995,
        "narrStartRatio": 0.55129,
        "endRatio": 0.63724
      },
      {
        "beatIndex": 4,
        "startRatio": 0.64154,
        "narrStartRatio": 0.66327,
        "endRatio": 0.74687
      },
      {
        "beatIndex": 5,
        "startRatio": 0.75117,
        "narrStartRatio": 0.77486,
        "endRatio": 0.86042
      }
    ],
    "variants": {
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-barnabas-encourager.mp3",
        "durationSec": 141.62,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13751,
            "narrStartRatio": 0.1594,
            "endRatio": 0.27167
          },
          {
            "beatIndex": 1,
            "startRatio": 0.27555,
            "narrStartRatio": 0.30062,
            "endRatio": 0.40229
          },
          {
            "beatIndex": 2,
            "startRatio": 0.40618,
            "narrStartRatio": 0.43177,
            "endRatio": 0.5241
          },
          {
            "beatIndex": 3,
            "startRatio": 0.52798,
            "narrStartRatio": 0.5504,
            "endRatio": 0.63778
          },
          {
            "beatIndex": 4,
            "startRatio": 0.64166,
            "narrStartRatio": 0.66425,
            "endRatio": 0.74828
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75216,
            "narrStartRatio": 0.77705,
            "endRatio": 0.86443
          }
        ]
      },
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-barnabas-encourager/clara.mp3",
        "durationSec": 127.7,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14037,
            "narrStartRatio": 0.16249,
            "endRatio": 0.27545
          },
          {
            "beatIndex": 1,
            "startRatio": 0.27976,
            "narrStartRatio": 0.30384,
            "endRatio": 0.40466
          },
          {
            "beatIndex": 2,
            "startRatio": 0.40897,
            "narrStartRatio": 0.43383,
            "endRatio": 0.52565
          },
          {
            "beatIndex": 3,
            "startRatio": 0.52995,
            "narrStartRatio": 0.55129,
            "endRatio": 0.63724
          },
          {
            "beatIndex": 4,
            "startRatio": 0.64154,
            "narrStartRatio": 0.66327,
            "endRatio": 0.74687
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75117,
            "narrStartRatio": 0.77486,
            "endRatio": 0.86042
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-barnabas-encourager/george.mp3",
        "durationSec": 138.32,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13157,
            "narrStartRatio": 0.15652,
            "endRatio": 0.26387
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26785,
            "narrStartRatio": 0.29514,
            "endRatio": 0.39545
          },
          {
            "beatIndex": 2,
            "startRatio": 0.39942,
            "narrStartRatio": 0.42707,
            "endRatio": 0.5178
          },
          {
            "beatIndex": 3,
            "startRatio": 0.52178,
            "narrStartRatio": 0.54762,
            "endRatio": 0.63365
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63763,
            "narrStartRatio": 0.66347,
            "endRatio": 0.74806
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75203,
            "narrStartRatio": 0.77914,
            "endRatio": 0.86806
          }
        ]
      }
    }
  },
  "story-tower-babel": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-tower-babel/clara.mp3",
    "durationSec": 126.6,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.13784,
        "narrStartRatio": 0.16133,
        "endRatio": 0.24645
      },
      {
        "beatIndex": 1,
        "startRatio": 0.25079,
        "narrStartRatio": 0.2733,
        "endRatio": 0.3671
      },
      {
        "beatIndex": 2,
        "startRatio": 0.37145,
        "narrStartRatio": 0.38981,
        "endRatio": 0.45241
      },
      {
        "beatIndex": 3,
        "startRatio": 0.45675,
        "narrStartRatio": 0.4767,
        "endRatio": 0.56378
      },
      {
        "beatIndex": 4,
        "startRatio": 0.56813,
        "narrStartRatio": 0.59182,
        "endRatio": 0.70241
      },
      {
        "beatIndex": 5,
        "startRatio": 0.70675,
        "narrStartRatio": 0.72551,
        "endRatio": 0.83827
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-tower-babel/clara.mp3",
        "durationSec": 126.6,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13784,
            "narrStartRatio": 0.16133,
            "endRatio": 0.24645
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25079,
            "narrStartRatio": 0.2733,
            "endRatio": 0.3671
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37145,
            "narrStartRatio": 0.38981,
            "endRatio": 0.45241
          },
          {
            "beatIndex": 3,
            "startRatio": 0.45675,
            "narrStartRatio": 0.4767,
            "endRatio": 0.56378
          },
          {
            "beatIndex": 4,
            "startRatio": 0.56813,
            "narrStartRatio": 0.59182,
            "endRatio": 0.70241
          },
          {
            "beatIndex": 5,
            "startRatio": 0.70675,
            "narrStartRatio": 0.72551,
            "endRatio": 0.83827
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-tower-babel/michael.mp3",
        "durationSec": 139.4,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13791,
            "narrStartRatio": 0.16159,
            "endRatio": 0.24731
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25126,
            "narrStartRatio": 0.27296,
            "endRatio": 0.36783
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37177,
            "narrStartRatio": 0.39168,
            "endRatio": 0.45642
          },
          {
            "beatIndex": 3,
            "startRatio": 0.46037,
            "narrStartRatio": 0.48117,
            "endRatio": 0.56779
          },
          {
            "beatIndex": 4,
            "startRatio": 0.57174,
            "narrStartRatio": 0.59631,
            "endRatio": 0.7057
          },
          {
            "beatIndex": 5,
            "startRatio": 0.70965,
            "narrStartRatio": 0.7292,
            "endRatio": 0.84057
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-tower-babel/george.mp3",
        "durationSec": 136.25,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13798,
            "narrStartRatio": 0.16532,
            "endRatio": 0.24844
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25248,
            "narrStartRatio": 0.27633,
            "endRatio": 0.37009
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37413,
            "narrStartRatio": 0.39596,
            "endRatio": 0.45798
          },
          {
            "beatIndex": 3,
            "startRatio": 0.46202,
            "narrStartRatio": 0.48367,
            "endRatio": 0.57248
          },
          {
            "beatIndex": 4,
            "startRatio": 0.57651,
            "narrStartRatio": 0.60404,
            "endRatio": 0.71284
          },
          {
            "beatIndex": 5,
            "startRatio": 0.71688,
            "narrStartRatio": 0.73927,
            "endRatio": 0.84734
          }
        ]
      }
    }
  },
  "story-samson-strength": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-samson-strength/clara.mp3",
    "durationSec": 134.05,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.15461,
        "narrStartRatio": 0.17195,
        "endRatio": 0.26259
      },
      {
        "beatIndex": 1,
        "startRatio": 0.26669,
        "narrStartRatio": 0.28777,
        "endRatio": 0.3577
      },
      {
        "beatIndex": 2,
        "startRatio": 0.36181,
        "narrStartRatio": 0.38251,
        "endRatio": 0.47072
      },
      {
        "beatIndex": 3,
        "startRatio": 0.47482,
        "narrStartRatio": 0.49832,
        "endRatio": 0.59586
      },
      {
        "beatIndex": 4,
        "startRatio": 0.59996,
        "narrStartRatio": 0.61954,
        "endRatio": 0.71969
      },
      {
        "beatIndex": 5,
        "startRatio": 0.7238,
        "narrStartRatio": 0.74282,
        "endRatio": 0.84372
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-samson-strength/clara.mp3",
        "durationSec": 134.05,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.15461,
            "narrStartRatio": 0.17195,
            "endRatio": 0.26259
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26669,
            "narrStartRatio": 0.28777,
            "endRatio": 0.3577
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36181,
            "narrStartRatio": 0.38251,
            "endRatio": 0.47072
          },
          {
            "beatIndex": 3,
            "startRatio": 0.47482,
            "narrStartRatio": 0.49832,
            "endRatio": 0.59586
          },
          {
            "beatIndex": 4,
            "startRatio": 0.59996,
            "narrStartRatio": 0.61954,
            "endRatio": 0.71969
          },
          {
            "beatIndex": 5,
            "startRatio": 0.7238,
            "narrStartRatio": 0.74282,
            "endRatio": 0.84372
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-samson-strength/michael.mp3",
        "durationSec": 148.5,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.15253,
            "narrStartRatio": 0.16987,
            "endRatio": 0.26178
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26549,
            "narrStartRatio": 0.28721,
            "endRatio": 0.35707
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36077,
            "narrStartRatio": 0.38249,
            "endRatio": 0.47071
          },
          {
            "beatIndex": 3,
            "startRatio": 0.47441,
            "narrStartRatio": 0.49731,
            "endRatio": 0.59545
          },
          {
            "beatIndex": 4,
            "startRatio": 0.59916,
            "narrStartRatio": 0.62003,
            "endRatio": 0.72189
          },
          {
            "beatIndex": 5,
            "startRatio": 0.72559,
            "narrStartRatio": 0.74562,
            "endRatio": 0.84461
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-samson-strength/george.mp3",
        "durationSec": 142.38,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14978,
            "narrStartRatio": 0.16804,
            "endRatio": 0.25988
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26374,
            "narrStartRatio": 0.2892,
            "endRatio": 0.35979
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36365,
            "narrStartRatio": 0.38806,
            "endRatio": 0.47691
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48077,
            "narrStartRatio": 0.50571,
            "endRatio": 0.60158
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60544,
            "narrStartRatio": 0.62704,
            "endRatio": 0.72695
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73082,
            "narrStartRatio": 0.75048,
            "endRatio": 0.85075
          }
        ]
      }
    }
  },
  "story-david-jonathan": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-david-jonathan/clara.mp3",
    "durationSec": 132.35,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.13714,
        "narrStartRatio": 0.15905,
        "endRatio": 0.25689
      },
      {
        "beatIndex": 1,
        "startRatio": 0.26105,
        "narrStartRatio": 0.28258,
        "endRatio": 0.37854
      },
      {
        "beatIndex": 2,
        "startRatio": 0.3827,
        "narrStartRatio": 0.40423,
        "endRatio": 0.49622
      },
      {
        "beatIndex": 3,
        "startRatio": 0.50038,
        "narrStartRatio": 0.52229,
        "endRatio": 0.61787
      },
      {
        "beatIndex": 4,
        "startRatio": 0.62202,
        "narrStartRatio": 0.6428,
        "endRatio": 0.73744
      },
      {
        "beatIndex": 5,
        "startRatio": 0.74159,
        "narrStartRatio": 0.76162,
        "endRatio": 0.85417
      }
    ],
    "variants": {
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-david-jonathan.mp3",
        "durationSec": 145.03,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13394,
            "narrStartRatio": 0.15601,
            "endRatio": 0.25013
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25392,
            "narrStartRatio": 0.27633,
            "endRatio": 0.37407
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37787,
            "narrStartRatio": 0.39976,
            "endRatio": 0.49267
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49647,
            "narrStartRatio": 0.52043,
            "endRatio": 0.61817
          },
          {
            "beatIndex": 4,
            "startRatio": 0.62196,
            "narrStartRatio": 0.64368,
            "endRatio": 0.7397
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74349,
            "narrStartRatio": 0.76435,
            "endRatio": 0.85623
          }
        ]
      },
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-david-jonathan/clara.mp3",
        "durationSec": 132.35,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13714,
            "narrStartRatio": 0.15905,
            "endRatio": 0.25689
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26105,
            "narrStartRatio": 0.28258,
            "endRatio": 0.37854
          },
          {
            "beatIndex": 2,
            "startRatio": 0.3827,
            "narrStartRatio": 0.40423,
            "endRatio": 0.49622
          },
          {
            "beatIndex": 3,
            "startRatio": 0.50038,
            "narrStartRatio": 0.52229,
            "endRatio": 0.61787
          },
          {
            "beatIndex": 4,
            "startRatio": 0.62202,
            "narrStartRatio": 0.6428,
            "endRatio": 0.73744
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74159,
            "narrStartRatio": 0.76162,
            "endRatio": 0.85417
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-david-jonathan/george.mp3",
        "durationSec": 142.4,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.12939,
            "narrStartRatio": 0.15362,
            "endRatio": 0.25123
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25509,
            "narrStartRatio": 0.2802,
            "endRatio": 0.37658
          },
          {
            "beatIndex": 2,
            "startRatio": 0.38044,
            "narrStartRatio": 0.40432,
            "endRatio": 0.49631
          },
          {
            "beatIndex": 3,
            "startRatio": 0.50018,
            "narrStartRatio": 0.52633,
            "endRatio": 0.61903
          },
          {
            "beatIndex": 4,
            "startRatio": 0.62289,
            "narrStartRatio": 0.648,
            "endRatio": 0.74105
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74491,
            "narrStartRatio": 0.76826,
            "endRatio": 0.86131
          }
        ]
      }
    }
  },
  "story-elisha-widow-oil": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-elisha-widow-oil/clara.mp3",
    "durationSec": 133.62,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.15285,
        "narrStartRatio": 0.17381,
        "endRatio": 0.28344
      },
      {
        "beatIndex": 1,
        "startRatio": 0.28756,
        "narrStartRatio": 0.31001,
        "endRatio": 0.40355
      },
      {
        "beatIndex": 2,
        "startRatio": 0.40767,
        "narrStartRatio": 0.42844,
        "endRatio": 0.51768
      },
      {
        "beatIndex": 3,
        "startRatio": 0.5218,
        "narrStartRatio": 0.53957,
        "endRatio": 0.63648
      },
      {
        "beatIndex": 4,
        "startRatio": 0.6406,
        "narrStartRatio": 0.66399,
        "endRatio": 0.76801
      },
      {
        "beatIndex": 5,
        "startRatio": 0.77212,
        "narrStartRatio": 0.79214,
        "endRatio": 0.87484
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-elisha-widow-oil/clara.mp3",
        "durationSec": 133.62,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.15285,
            "narrStartRatio": 0.17381,
            "endRatio": 0.28344
          },
          {
            "beatIndex": 1,
            "startRatio": 0.28756,
            "narrStartRatio": 0.31001,
            "endRatio": 0.40355
          },
          {
            "beatIndex": 2,
            "startRatio": 0.40767,
            "narrStartRatio": 0.42844,
            "endRatio": 0.51768
          },
          {
            "beatIndex": 3,
            "startRatio": 0.5218,
            "narrStartRatio": 0.53957,
            "endRatio": 0.63648
          },
          {
            "beatIndex": 4,
            "startRatio": 0.6406,
            "narrStartRatio": 0.66399,
            "endRatio": 0.76801
          },
          {
            "beatIndex": 5,
            "startRatio": 0.77212,
            "narrStartRatio": 0.79214,
            "endRatio": 0.87484
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-elisha-widow-oil/michael.mp3",
        "durationSec": 147.9,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14993,
            "narrStartRatio": 0.17174,
            "endRatio": 0.28127
          },
          {
            "beatIndex": 1,
            "startRatio": 0.28499,
            "narrStartRatio": 0.30899,
            "endRatio": 0.40213
          },
          {
            "beatIndex": 2,
            "startRatio": 0.40585,
            "narrStartRatio": 0.42732,
            "endRatio": 0.51842
          },
          {
            "beatIndex": 3,
            "startRatio": 0.52214,
            "narrStartRatio": 0.54006,
            "endRatio": 0.63573
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63945,
            "narrStartRatio": 0.66329,
            "endRatio": 0.76707
          },
          {
            "beatIndex": 5,
            "startRatio": 0.77079,
            "narrStartRatio": 0.79141,
            "endRatio": 0.87424
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-elisha-widow-oil/george.mp3",
        "durationSec": 141.15,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14683,
            "narrStartRatio": 0.17163,
            "endRatio": 0.28002
          },
          {
            "beatIndex": 1,
            "startRatio": 0.28392,
            "narrStartRatio": 0.30995,
            "endRatio": 0.40135
          },
          {
            "beatIndex": 2,
            "startRatio": 0.40524,
            "narrStartRatio": 0.42915,
            "endRatio": 0.51789
          },
          {
            "beatIndex": 3,
            "startRatio": 0.52179,
            "narrStartRatio": 0.54109,
            "endRatio": 0.63603
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63992,
            "narrStartRatio": 0.6656,
            "endRatio": 0.76886
          },
          {
            "beatIndex": 5,
            "startRatio": 0.77276,
            "narrStartRatio": 0.79578,
            "endRatio": 0.87956
          }
        ]
      }
    }
  },
  "story-king-josiah-scroll": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-king-josiah-scroll/clara.mp3",
    "durationSec": 125.38,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.14656,
        "narrStartRatio": 0.1673,
        "endRatio": 0.26261
      },
      {
        "beatIndex": 1,
        "startRatio": 0.267,
        "narrStartRatio": 0.28953,
        "endRatio": 0.38504
      },
      {
        "beatIndex": 2,
        "startRatio": 0.38943,
        "narrStartRatio": 0.40917,
        "endRatio": 0.48614
      },
      {
        "beatIndex": 3,
        "startRatio": 0.49053,
        "narrStartRatio": 0.51466,
        "endRatio": 0.61735
      },
      {
        "beatIndex": 4,
        "startRatio": 0.62173,
        "narrStartRatio": 0.64487,
        "endRatio": 0.74457
      },
      {
        "beatIndex": 5,
        "startRatio": 0.74895,
        "narrStartRatio": 0.76969,
        "endRatio": 0.84487
      }
    ],
    "variants": {
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-king-josiah-scroll.mp3",
        "durationSec": 135.43,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14085,
            "narrStartRatio": 0.16707,
            "endRatio": 0.26048
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26454,
            "narrStartRatio": 0.29094,
            "endRatio": 0.38638
          },
          {
            "beatIndex": 2,
            "startRatio": 0.39044,
            "narrStartRatio": 0.4137,
            "endRatio": 0.49289
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49695,
            "narrStartRatio": 0.52317,
            "endRatio": 0.62341
          },
          {
            "beatIndex": 4,
            "startRatio": 0.62747,
            "narrStartRatio": 0.65461,
            "endRatio": 0.7506
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75466,
            "narrStartRatio": 0.77811,
            "endRatio": 0.85416
          }
        ]
      },
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-king-josiah-scroll/clara.mp3",
        "durationSec": 125.38,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14656,
            "narrStartRatio": 0.1673,
            "endRatio": 0.26261
          },
          {
            "beatIndex": 1,
            "startRatio": 0.267,
            "narrStartRatio": 0.28953,
            "endRatio": 0.38504
          },
          {
            "beatIndex": 2,
            "startRatio": 0.38943,
            "narrStartRatio": 0.40917,
            "endRatio": 0.48614
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49053,
            "narrStartRatio": 0.51466,
            "endRatio": 0.61735
          },
          {
            "beatIndex": 4,
            "startRatio": 0.62173,
            "narrStartRatio": 0.64487,
            "endRatio": 0.74457
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74895,
            "narrStartRatio": 0.76969,
            "endRatio": 0.84487
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-king-josiah-scroll/michael.mp3",
        "durationSec": 138.28,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14609,
            "narrStartRatio": 0.16796,
            "endRatio": 0.26288
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26686,
            "narrStartRatio": 0.29,
            "endRatio": 0.38293
          },
          {
            "beatIndex": 2,
            "startRatio": 0.38691,
            "narrStartRatio": 0.4068,
            "endRatio": 0.48563
          },
          {
            "beatIndex": 3,
            "startRatio": 0.4896,
            "narrStartRatio": 0.51474,
            "endRatio": 0.61797
          },
          {
            "beatIndex": 4,
            "startRatio": 0.62195,
            "narrStartRatio": 0.64527,
            "endRatio": 0.742
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74598,
            "narrStartRatio": 0.76822,
            "endRatio": 0.84397
          }
        ]
      }
    }
  },
  "story-shadrach-prayer-hezekiah": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-shadrach-prayer-hezekiah/clara.mp3",
    "durationSec": 130.2,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.14996,
        "narrStartRatio": 0.17012,
        "endRatio": 0.26978
      },
      {
        "beatIndex": 1,
        "startRatio": 0.274,
        "narrStartRatio": 0.29493,
        "endRatio": 0.38422
      },
      {
        "beatIndex": 2,
        "startRatio": 0.38844,
        "narrStartRatio": 0.40783,
        "endRatio": 0.5071
      },
      {
        "beatIndex": 3,
        "startRatio": 0.51133,
        "narrStartRatio": 0.53168,
        "endRatio": 0.61598
      },
      {
        "beatIndex": 4,
        "startRatio": 0.6202,
        "narrStartRatio": 0.64017,
        "endRatio": 0.74021
      },
      {
        "beatIndex": 5,
        "startRatio": 0.74443,
        "narrStartRatio": 0.76171,
        "endRatio": 0.8606
      }
    ],
    "variants": {
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-shadrach-prayer-hezekiah.mp3",
        "durationSec": 144.55,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14718,
            "narrStartRatio": 0.16759,
            "endRatio": 0.27032
          },
          {
            "beatIndex": 1,
            "startRatio": 0.27413,
            "narrStartRatio": 0.29626,
            "endRatio": 0.38706
          },
          {
            "beatIndex": 2,
            "startRatio": 0.39087,
            "narrStartRatio": 0.41076,
            "endRatio": 0.5102
          },
          {
            "beatIndex": 3,
            "startRatio": 0.51401,
            "narrStartRatio": 0.53545,
            "endRatio": 0.62107
          },
          {
            "beatIndex": 4,
            "startRatio": 0.62487,
            "narrStartRatio": 0.64528,
            "endRatio": 0.74524
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74905,
            "narrStartRatio": 0.766,
            "endRatio": 0.86389
          }
        ]
      },
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-shadrach-prayer-hezekiah/clara.mp3",
        "durationSec": 130.2,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14996,
            "narrStartRatio": 0.17012,
            "endRatio": 0.26978
          },
          {
            "beatIndex": 1,
            "startRatio": 0.274,
            "narrStartRatio": 0.29493,
            "endRatio": 0.38422
          },
          {
            "beatIndex": 2,
            "startRatio": 0.38844,
            "narrStartRatio": 0.40783,
            "endRatio": 0.5071
          },
          {
            "beatIndex": 3,
            "startRatio": 0.51133,
            "narrStartRatio": 0.53168,
            "endRatio": 0.61598
          },
          {
            "beatIndex": 4,
            "startRatio": 0.6202,
            "narrStartRatio": 0.64017,
            "endRatio": 0.74021
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74443,
            "narrStartRatio": 0.76171,
            "endRatio": 0.8606
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-shadrach-prayer-hezekiah/george.mp3",
        "durationSec": 139.03,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.1417,
            "narrStartRatio": 0.16562,
            "endRatio": 0.26488
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26884,
            "narrStartRatio": 0.29383,
            "endRatio": 0.38428
          },
          {
            "beatIndex": 2,
            "startRatio": 0.38824,
            "narrStartRatio": 0.41126,
            "endRatio": 0.5062
          },
          {
            "beatIndex": 3,
            "startRatio": 0.51016,
            "narrStartRatio": 0.5339,
            "endRatio": 0.61877
          },
          {
            "beatIndex": 4,
            "startRatio": 0.62273,
            "narrStartRatio": 0.64611,
            "endRatio": 0.74789
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75184,
            "narrStartRatio": 0.76893,
            "endRatio": 0.86711
          }
        ]
      }
    }
  },
  "story-sarah-laughter": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-sarah-laughter/clara.mp3",
    "durationSec": 126.12,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.13816,
        "narrStartRatio": 0.16353,
        "endRatio": 0.26878
      },
      {
        "beatIndex": 1,
        "startRatio": 0.27314,
        "narrStartRatio": 0.29098,
        "endRatio": 0.39167
      },
      {
        "beatIndex": 2,
        "startRatio": 0.39604,
        "narrStartRatio": 0.42042,
        "endRatio": 0.53003
      },
      {
        "beatIndex": 3,
        "startRatio": 0.53439,
        "narrStartRatio": 0.55659,
        "endRatio": 0.63766
      },
      {
        "beatIndex": 4,
        "startRatio": 0.64202,
        "narrStartRatio": 0.66383,
        "endRatio": 0.74212
      },
      {
        "beatIndex": 5,
        "startRatio": 0.74648,
        "narrStartRatio": 0.76571,
        "endRatio": 0.85748
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-sarah-laughter/clara.mp3",
        "durationSec": 126.12,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13816,
            "narrStartRatio": 0.16353,
            "endRatio": 0.26878
          },
          {
            "beatIndex": 1,
            "startRatio": 0.27314,
            "narrStartRatio": 0.29098,
            "endRatio": 0.39167
          },
          {
            "beatIndex": 2,
            "startRatio": 0.39604,
            "narrStartRatio": 0.42042,
            "endRatio": 0.53003
          },
          {
            "beatIndex": 3,
            "startRatio": 0.53439,
            "narrStartRatio": 0.55659,
            "endRatio": 0.63766
          },
          {
            "beatIndex": 4,
            "startRatio": 0.64202,
            "narrStartRatio": 0.66383,
            "endRatio": 0.74212
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74648,
            "narrStartRatio": 0.76571,
            "endRatio": 0.85748
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-sarah-laughter/michael.mp3",
        "durationSec": 139.93,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13686,
            "narrStartRatio": 0.16366,
            "endRatio": 0.26711
          },
          {
            "beatIndex": 1,
            "startRatio": 0.27104,
            "narrStartRatio": 0.2898,
            "endRatio": 0.38896
          },
          {
            "beatIndex": 2,
            "startRatio": 0.39289,
            "narrStartRatio": 0.41772,
            "endRatio": 0.52778
          },
          {
            "beatIndex": 3,
            "startRatio": 0.53171,
            "narrStartRatio": 0.5553,
            "endRatio": 0.63713
          },
          {
            "beatIndex": 4,
            "startRatio": 0.64106,
            "narrStartRatio": 0.66268,
            "endRatio": 0.74254
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74647,
            "narrStartRatio": 0.7672,
            "endRatio": 0.85903
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-sarah-laughter/george.mp3",
        "durationSec": 135.38,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13813,
            "narrStartRatio": 0.16713,
            "endRatio": 0.27091
          },
          {
            "beatIndex": 1,
            "startRatio": 0.27498,
            "narrStartRatio": 0.29455,
            "endRatio": 0.39261
          },
          {
            "beatIndex": 2,
            "startRatio": 0.39668,
            "narrStartRatio": 0.42401,
            "endRatio": 0.53149
          },
          {
            "beatIndex": 3,
            "startRatio": 0.53555,
            "narrStartRatio": 0.55974,
            "endRatio": 0.64026
          },
          {
            "beatIndex": 4,
            "startRatio": 0.64432,
            "narrStartRatio": 0.66907,
            "endRatio": 0.74811
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75217,
            "narrStartRatio": 0.77359,
            "endRatio": 0.86279
          }
        ]
      }
    }
  },
  "story-deborah-courage": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-deborah-courage/clara.mp3",
    "durationSec": 126.62,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.13899,
        "narrStartRatio": 0.16071,
        "endRatio": 0.26436
      },
      {
        "beatIndex": 1,
        "startRatio": 0.26871,
        "narrStartRatio": 0.28924,
        "endRatio": 0.40829
      },
      {
        "beatIndex": 2,
        "startRatio": 0.41264,
        "narrStartRatio": 0.43475,
        "endRatio": 0.52932
      },
      {
        "beatIndex": 3,
        "startRatio": 0.53366,
        "narrStartRatio": 0.55301,
        "endRatio": 0.6233
      },
      {
        "beatIndex": 4,
        "startRatio": 0.62764,
        "narrStartRatio": 0.65054,
        "endRatio": 0.77335
      },
      {
        "beatIndex": 5,
        "startRatio": 0.77769,
        "narrStartRatio": 0.80494,
        "endRatio": 0.8845
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-deborah-courage/clara.mp3",
        "durationSec": 126.62,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13899,
            "narrStartRatio": 0.16071,
            "endRatio": 0.26436
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26871,
            "narrStartRatio": 0.28924,
            "endRatio": 0.40829
          },
          {
            "beatIndex": 2,
            "startRatio": 0.41264,
            "narrStartRatio": 0.43475,
            "endRatio": 0.52932
          },
          {
            "beatIndex": 3,
            "startRatio": 0.53366,
            "narrStartRatio": 0.55301,
            "endRatio": 0.6233
          },
          {
            "beatIndex": 4,
            "startRatio": 0.62764,
            "narrStartRatio": 0.65054,
            "endRatio": 0.77335
          },
          {
            "beatIndex": 5,
            "startRatio": 0.77769,
            "narrStartRatio": 0.80494,
            "endRatio": 0.8845
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-deborah-courage/michael.mp3",
        "durationSec": 139.8,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14002,
            "narrStartRatio": 0.16273,
            "endRatio": 0.26502
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26896,
            "narrStartRatio": 0.29024,
            "endRatio": 0.40898
          },
          {
            "beatIndex": 2,
            "startRatio": 0.41291,
            "narrStartRatio": 0.43598,
            "endRatio": 0.52933
          },
          {
            "beatIndex": 3,
            "startRatio": 0.53326,
            "narrStartRatio": 0.55347,
            "endRatio": 0.62446
          },
          {
            "beatIndex": 4,
            "startRatio": 0.6284,
            "narrStartRatio": 0.65308,
            "endRatio": 0.77575
          },
          {
            "beatIndex": 5,
            "startRatio": 0.77969,
            "narrStartRatio": 0.80651,
            "endRatio": 0.88555
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-deborah-courage/george.mp3",
        "durationSec": 135.55,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13833,
            "narrStartRatio": 0.16451,
            "endRatio": 0.26651
          },
          {
            "beatIndex": 1,
            "startRatio": 0.27056,
            "narrStartRatio": 0.29307,
            "endRatio": 0.40944
          },
          {
            "beatIndex": 2,
            "startRatio": 0.4135,
            "narrStartRatio": 0.4384,
            "endRatio": 0.53062
          },
          {
            "beatIndex": 3,
            "startRatio": 0.53467,
            "narrStartRatio": 0.55625,
            "endRatio": 0.63021
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63427,
            "narrStartRatio": 0.65843,
            "endRatio": 0.77352
          },
          {
            "beatIndex": 5,
            "startRatio": 0.77757,
            "narrStartRatio": 0.80727,
            "endRatio": 0.8875
          }
        ]
      }
    }
  },
  "story-hannah-prayer": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-hannah-prayer/clara.mp3",
    "durationSec": 130.25,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.1334,
        "narrStartRatio": 0.15144,
        "endRatio": 0.23225
      },
      {
        "beatIndex": 1,
        "startRatio": 0.23647,
        "narrStartRatio": 0.25988,
        "endRatio": 0.36871
      },
      {
        "beatIndex": 2,
        "startRatio": 0.37294,
        "narrStartRatio": 0.38887,
        "endRatio": 0.50403
      },
      {
        "beatIndex": 3,
        "startRatio": 0.50825,
        "narrStartRatio": 0.53225,
        "endRatio": 0.60864
      },
      {
        "beatIndex": 4,
        "startRatio": 0.61286,
        "narrStartRatio": 0.63263,
        "endRatio": 0.73724
      },
      {
        "beatIndex": 5,
        "startRatio": 0.74146,
        "narrStartRatio": 0.76756,
        "endRatio": 0.85528
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-hannah-prayer/clara.mp3",
        "durationSec": 130.25,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.1334,
            "narrStartRatio": 0.15144,
            "endRatio": 0.23225
          },
          {
            "beatIndex": 1,
            "startRatio": 0.23647,
            "narrStartRatio": 0.25988,
            "endRatio": 0.36871
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37294,
            "narrStartRatio": 0.38887,
            "endRatio": 0.50403
          },
          {
            "beatIndex": 3,
            "startRatio": 0.50825,
            "narrStartRatio": 0.53225,
            "endRatio": 0.60864
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61286,
            "narrStartRatio": 0.63263,
            "endRatio": 0.73724
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74146,
            "narrStartRatio": 0.76756,
            "endRatio": 0.85528
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-hannah-prayer/michael.mp3",
        "durationSec": 145.38,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13224,
            "narrStartRatio": 0.15064,
            "endRatio": 0.23044
          },
          {
            "beatIndex": 1,
            "startRatio": 0.23422,
            "narrStartRatio": 0.25761,
            "endRatio": 0.36853
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37231,
            "narrStartRatio": 0.38762,
            "endRatio": 0.50267
          },
          {
            "beatIndex": 3,
            "startRatio": 0.50645,
            "narrStartRatio": 0.53121,
            "endRatio": 0.61118
          },
          {
            "beatIndex": 4,
            "startRatio": 0.61496,
            "narrStartRatio": 0.6356,
            "endRatio": 0.73929
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74308,
            "narrStartRatio": 0.76973,
            "endRatio": 0.85709
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-hannah-prayer/george.mp3",
        "durationSec": 138.28,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.12764,
            "narrStartRatio": 0.14826,
            "endRatio": 0.2307
          },
          {
            "beatIndex": 1,
            "startRatio": 0.23468,
            "narrStartRatio": 0.26125,
            "endRatio": 0.36865
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37263,
            "narrStartRatio": 0.38926,
            "endRatio": 0.50027
          },
          {
            "beatIndex": 3,
            "startRatio": 0.50425,
            "narrStartRatio": 0.52956,
            "endRatio": 0.60712
          },
          {
            "beatIndex": 4,
            "startRatio": 0.6111,
            "narrStartRatio": 0.6337,
            "endRatio": 0.73567
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73965,
            "narrStartRatio": 0.7693,
            "endRatio": 0.85608
          }
        ]
      }
    }
  },
  "story-abigail-peacemaker": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-abigail-peacemaker/clara.mp3",
    "durationSec": 132.8,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.14006,
        "narrStartRatio": 0.16152,
        "endRatio": 0.25659
      },
      {
        "beatIndex": 1,
        "startRatio": 0.26073,
        "narrStartRatio": 0.28106,
        "endRatio": 0.36126
      },
      {
        "beatIndex": 2,
        "startRatio": 0.3654,
        "narrStartRatio": 0.3878,
        "endRatio": 0.49699
      },
      {
        "beatIndex": 3,
        "startRatio": 0.50113,
        "narrStartRatio": 0.52447,
        "endRatio": 0.62669
      },
      {
        "beatIndex": 4,
        "startRatio": 0.63084,
        "narrStartRatio": 0.6523,
        "endRatio": 0.74379
      },
      {
        "beatIndex": 5,
        "startRatio": 0.74793,
        "narrStartRatio": 0.76431,
        "endRatio": 0.84714
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-abigail-peacemaker/clara.mp3",
        "durationSec": 132.8,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14006,
            "narrStartRatio": 0.16152,
            "endRatio": 0.25659
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26073,
            "narrStartRatio": 0.28106,
            "endRatio": 0.36126
          },
          {
            "beatIndex": 2,
            "startRatio": 0.3654,
            "narrStartRatio": 0.3878,
            "endRatio": 0.49699
          },
          {
            "beatIndex": 3,
            "startRatio": 0.50113,
            "narrStartRatio": 0.52447,
            "endRatio": 0.62669
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63084,
            "narrStartRatio": 0.6523,
            "endRatio": 0.74379
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74793,
            "narrStartRatio": 0.76431,
            "endRatio": 0.84714
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-abigail-peacemaker/michael.mp3",
        "durationSec": 146.53,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13991,
            "narrStartRatio": 0.1626,
            "endRatio": 0.25695
          },
          {
            "beatIndex": 1,
            "startRatio": 0.26071,
            "narrStartRatio": 0.28152,
            "endRatio": 0.3612
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36495,
            "narrStartRatio": 0.38765,
            "endRatio": 0.49753
          },
          {
            "beatIndex": 3,
            "startRatio": 0.50128,
            "narrStartRatio": 0.52431,
            "endRatio": 0.62805
          },
          {
            "beatIndex": 4,
            "startRatio": 0.6318,
            "narrStartRatio": 0.6545,
            "endRatio": 0.74561
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74936,
            "narrStartRatio": 0.76625,
            "endRatio": 0.8502
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-abigail-peacemaker/george.mp3",
        "durationSec": 141.53,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.1369,
            "narrStartRatio": 0.1611,
            "endRatio": 0.25561
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25949,
            "narrStartRatio": 0.28211,
            "endRatio": 0.3623
          },
          {
            "beatIndex": 2,
            "startRatio": 0.36619,
            "narrStartRatio": 0.39057,
            "endRatio": 0.49673
          },
          {
            "beatIndex": 3,
            "startRatio": 0.50062,
            "narrStartRatio": 0.52694,
            "endRatio": 0.6278
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63169,
            "narrStartRatio": 0.65677,
            "endRatio": 0.74669
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75057,
            "narrStartRatio": 0.7693,
            "endRatio": 0.85391
          }
        ]
      }
    }
  },
  "story-mary-magdalene": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-mary-magdalene/clara.mp3",
    "durationSec": 123.42,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.13308,
        "narrStartRatio": 0.15657,
        "endRatio": 0.24975
      },
      {
        "beatIndex": 1,
        "startRatio": 0.2542,
        "narrStartRatio": 0.2775,
        "endRatio": 0.37533
      },
      {
        "beatIndex": 2,
        "startRatio": 0.37979,
        "narrStartRatio": 0.39964,
        "endRatio": 0.48552
      },
      {
        "beatIndex": 3,
        "startRatio": 0.48997,
        "narrStartRatio": 0.51225,
        "endRatio": 0.61799
      },
      {
        "beatIndex": 4,
        "startRatio": 0.62244,
        "narrStartRatio": 0.64189,
        "endRatio": 0.74276
      },
      {
        "beatIndex": 5,
        "startRatio": 0.74721,
        "narrStartRatio": 0.76484,
        "endRatio": 0.85011
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-mary-magdalene/clara.mp3",
        "durationSec": 123.42,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13308,
            "narrStartRatio": 0.15657,
            "endRatio": 0.24975
          },
          {
            "beatIndex": 1,
            "startRatio": 0.2542,
            "narrStartRatio": 0.2775,
            "endRatio": 0.37533
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37979,
            "narrStartRatio": 0.39964,
            "endRatio": 0.48552
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48997,
            "narrStartRatio": 0.51225,
            "endRatio": 0.61799
          },
          {
            "beatIndex": 4,
            "startRatio": 0.62244,
            "narrStartRatio": 0.64189,
            "endRatio": 0.74276
          },
          {
            "beatIndex": 5,
            "startRatio": 0.74721,
            "narrStartRatio": 0.76484,
            "endRatio": 0.85011
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-mary-magdalene/michael.mp3",
        "durationSec": 136.1,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13446,
            "narrStartRatio": 0.15724,
            "endRatio": 0.25092
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25496,
            "narrStartRatio": 0.27976,
            "endRatio": 0.37858
          },
          {
            "beatIndex": 2,
            "startRatio": 0.38262,
            "narrStartRatio": 0.40301,
            "endRatio": 0.48935
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49339,
            "narrStartRatio": 0.51635,
            "endRatio": 0.62307
          },
          {
            "beatIndex": 4,
            "startRatio": 0.62711,
            "narrStartRatio": 0.64658,
            "endRatio": 0.74596
          },
          {
            "beatIndex": 5,
            "startRatio": 0.75,
            "narrStartRatio": 0.76855,
            "endRatio": 0.85489
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-mary-magdalene/george.mp3",
        "durationSec": 131.8,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.12993,
            "narrStartRatio": 0.15668,
            "endRatio": 0.25038
          },
          {
            "beatIndex": 1,
            "startRatio": 0.25455,
            "narrStartRatio": 0.28092,
            "endRatio": 0.37993
          },
          {
            "beatIndex": 2,
            "startRatio": 0.3841,
            "narrStartRatio": 0.40744,
            "endRatio": 0.49279
          },
          {
            "beatIndex": 3,
            "startRatio": 0.49697,
            "narrStartRatio": 0.522,
            "endRatio": 0.62766
          },
          {
            "beatIndex": 4,
            "startRatio": 0.63183,
            "narrStartRatio": 0.65156,
            "endRatio": 0.74772
          },
          {
            "beatIndex": 5,
            "startRatio": 0.7519,
            "narrStartRatio": 0.77105,
            "endRatio": 0.85622
          }
        ]
      }
    }
  },
  "story-lydia-priscilla": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-lydia-priscilla/clara.mp3",
    "durationSec": 131.9,
    "voice": "af_heart",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.14007,
        "narrStartRatio": 0.16111,
        "endRatio": 0.24545
      },
      {
        "beatIndex": 1,
        "startRatio": 0.24962,
        "narrStartRatio": 0.27066,
        "endRatio": 0.37472
      },
      {
        "beatIndex": 2,
        "startRatio": 0.37889,
        "narrStartRatio": 0.3967,
        "endRatio": 0.47669
      },
      {
        "beatIndex": 3,
        "startRatio": 0.48086,
        "narrStartRatio": 0.50758,
        "endRatio": 0.59761
      },
      {
        "beatIndex": 4,
        "startRatio": 0.60178,
        "narrStartRatio": 0.62756,
        "endRatio": 0.73086
      },
      {
        "beatIndex": 5,
        "startRatio": 0.73503,
        "narrStartRatio": 0.75663,
        "endRatio": 0.84363
      }
    ],
    "variants": {
      "clara": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-lydia-priscilla/clara.mp3",
        "durationSec": 131.9,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.14007,
            "narrStartRatio": 0.16111,
            "endRatio": 0.24545
          },
          {
            "beatIndex": 1,
            "startRatio": 0.24962,
            "narrStartRatio": 0.27066,
            "endRatio": 0.37472
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37889,
            "narrStartRatio": 0.3967,
            "endRatio": 0.47669
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48086,
            "narrStartRatio": 0.50758,
            "endRatio": 0.59761
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60178,
            "narrStartRatio": 0.62756,
            "endRatio": 0.73086
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73503,
            "narrStartRatio": 0.75663,
            "endRatio": 0.84363
          }
        ]
      },
      "michael": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-lydia-priscilla/michael.mp3",
        "durationSec": 145.5,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.1378,
            "narrStartRatio": 0.15979,
            "endRatio": 0.24588
          },
          {
            "beatIndex": 1,
            "startRatio": 0.24966,
            "narrStartRatio": 0.27096,
            "endRatio": 0.37234
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37612,
            "narrStartRatio": 0.39416,
            "endRatio": 0.47698
          },
          {
            "beatIndex": 3,
            "startRatio": 0.48076,
            "narrStartRatio": 0.50825,
            "endRatio": 0.59656
          },
          {
            "beatIndex": 4,
            "startRatio": 0.60034,
            "narrStartRatio": 0.6268,
            "endRatio": 0.7311
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73488,
            "narrStartRatio": 0.75636,
            "endRatio": 0.84467
          }
        ]
      },
      "george": {
        "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-lydia-priscilla/george.mp3",
        "durationSec": 141.72,
        "timings": [
          {
            "beatIndex": 0,
            "startRatio": 0.13142,
            "narrStartRatio": 0.15541,
            "endRatio": 0.24308
          },
          {
            "beatIndex": 1,
            "startRatio": 0.24696,
            "narrStartRatio": 0.27077,
            "endRatio": 0.37185
          },
          {
            "beatIndex": 2,
            "startRatio": 0.37573,
            "narrStartRatio": 0.39496,
            "endRatio": 0.47539
          },
          {
            "beatIndex": 3,
            "startRatio": 0.47927,
            "narrStartRatio": 0.5082,
            "endRatio": 0.59852
          },
          {
            "beatIndex": 4,
            "startRatio": 0.6024,
            "narrStartRatio": 0.63045,
            "endRatio": 0.73329
          },
          {
            "beatIndex": 5,
            "startRatio": 0.73717,
            "narrStartRatio": 0.76204,
            "endRatio": 0.85059
          }
        ]
      }
    }
  }
};
