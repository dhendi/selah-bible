export interface StoryAudioTiming {
  beatIndex: number;
  startRatio: number;
  narrStartRatio: number;
  endRatio: number;
}

export interface StoryAudioEntry {
  url: string;
  durationSec: number;
  voice?: string;
  timings: StoryAudioTiming[];
}

export const STORY_AUDIO_BASE_URL = 'https://pub-b521244d963e491aa70558f42bce419f.r2.dev';

export const STORY_AUDIO_MANIFEST: Record<string, StoryAudioEntry> = {
  "story-noah-flood": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-noah-flood.mp3",
    "durationSec": 428.91,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.0616,
        "narrStartRatio": 0.06491,
        "endRatio": 0.21422
      },
      {
        "beatIndex": 1,
        "startRatio": 0.2155,
        "narrStartRatio": 0.2189,
        "endRatio": 0.35331
      },
      {
        "beatIndex": 2,
        "startRatio": 0.3546,
        "narrStartRatio": 0.36322,
        "endRatio": 0.48614
      },
      {
        "beatIndex": 3,
        "startRatio": 0.48742,
        "narrStartRatio": 0.49521,
        "endRatio": 0.62153
      },
      {
        "beatIndex": 4,
        "startRatio": 0.62281,
        "narrStartRatio": 0.63041,
        "endRatio": 0.74419
      },
      {
        "beatIndex": 5,
        "startRatio": 0.74547,
        "narrStartRatio": 0.75055,
        "endRatio": 0.87874
      }
    ]
  },
  "story-david-goliath": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-david-goliath.mp3",
    "durationSec": 418.71,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.05343,
        "narrStartRatio": 0.0636,
        "endRatio": 0.19579
      },
      {
        "beatIndex": 1,
        "startRatio": 0.19711,
        "narrStartRatio": 0.20537,
        "endRatio": 0.34265
      },
      {
        "beatIndex": 2,
        "startRatio": 0.34396,
        "narrStartRatio": 0.35089,
        "endRatio": 0.49445
      },
      {
        "beatIndex": 3,
        "startRatio": 0.49576,
        "narrStartRatio": 0.50441,
        "endRatio": 0.61947
      },
      {
        "beatIndex": 4,
        "startRatio": 0.62079,
        "narrStartRatio": 0.62872,
        "endRatio": 0.76382
      },
      {
        "beatIndex": 5,
        "startRatio": 0.76514,
        "narrStartRatio": 0.76986,
        "endRatio": 0.88371
      }
    ]
  },
  "story-daniel-lions": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-daniel-lions.mp3",
    "durationSec": 399.09,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.07131,
        "narrStartRatio": 0.08154,
        "endRatio": 0.20028
      },
      {
        "beatIndex": 1,
        "startRatio": 0.20166,
        "narrStartRatio": 0.20562,
        "endRatio": 0.34371
      },
      {
        "beatIndex": 2,
        "startRatio": 0.34509,
        "narrStartRatio": 0.35105,
        "endRatio": 0.49768
      },
      {
        "beatIndex": 3,
        "startRatio": 0.49906,
        "narrStartRatio": 0.50948,
        "endRatio": 0.62527
      },
      {
        "beatIndex": 4,
        "startRatio": 0.62665,
        "narrStartRatio": 0.63472,
        "endRatio": 0.75392
      },
      {
        "beatIndex": 5,
        "startRatio": 0.75529,
        "narrStartRatio": 0.76702,
        "endRatio": 0.88323
      }
    ]
  },
  "story-good-samaritan": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-good-samaritan.mp3",
    "durationSec": 355.34,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.06245,
        "narrStartRatio": 0.07173,
        "endRatio": 0.21337
      },
      {
        "beatIndex": 1,
        "startRatio": 0.21492,
        "narrStartRatio": 0.22286,
        "endRatio": 0.32034
      },
      {
        "beatIndex": 2,
        "startRatio": 0.32189,
        "narrStartRatio": 0.33112,
        "endRatio": 0.45252
      },
      {
        "beatIndex": 3,
        "startRatio": 0.45407,
        "narrStartRatio": 0.46443,
        "endRatio": 0.59976
      },
      {
        "beatIndex": 4,
        "startRatio": 0.60131,
        "narrStartRatio": 0.6093,
        "endRatio": 0.7109
      },
      {
        "beatIndex": 5,
        "startRatio": 0.71244,
        "narrStartRatio": 0.72252,
        "endRatio": 0.86756
      }
    ]
  },
  "story-prodigal-son": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-prodigal-son.mp3",
    "durationSec": 384.38,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.06083,
        "narrStartRatio": 0.06957,
        "endRatio": 0.20084
      },
      {
        "beatIndex": 1,
        "startRatio": 0.20227,
        "narrStartRatio": 0.21289,
        "endRatio": 0.33454
      },
      {
        "beatIndex": 2,
        "startRatio": 0.33597,
        "narrStartRatio": 0.34341,
        "endRatio": 0.48936
      },
      {
        "beatIndex": 3,
        "startRatio": 0.49079,
        "narrStartRatio": 0.49558,
        "endRatio": 0.61902
      },
      {
        "beatIndex": 4,
        "startRatio": 0.62045,
        "narrStartRatio": 0.62737,
        "endRatio": 0.74158
      },
      {
        "beatIndex": 5,
        "startRatio": 0.74301,
        "narrStartRatio": 0.74692,
        "endRatio": 0.86693
      }
    ]
  },
  "story-red-sea": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-red-sea.mp3",
    "durationSec": 377.97,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.06508,
        "narrStartRatio": 0.0736,
        "endRatio": 0.18689
      },
      {
        "beatIndex": 1,
        "startRatio": 0.18835,
        "narrStartRatio": 0.19406,
        "endRatio": 0.33156
      },
      {
        "beatIndex": 2,
        "startRatio": 0.33302,
        "narrStartRatio": 0.34148,
        "endRatio": 0.49655
      },
      {
        "beatIndex": 3,
        "startRatio": 0.498,
        "narrStartRatio": 0.50552,
        "endRatio": 0.62087
      },
      {
        "beatIndex": 4,
        "startRatio": 0.62232,
        "narrStartRatio": 0.62957,
        "endRatio": 0.7545
      },
      {
        "beatIndex": 5,
        "startRatio": 0.75596,
        "narrStartRatio": 0.76273,
        "endRatio": 0.88496
      }
    ]
  },
  "story-jonah-fish": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-jonah-fish.mp3",
    "durationSec": 386.98,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.06602,
        "narrStartRatio": 0.07393,
        "endRatio": 0.18838
      },
      {
        "beatIndex": 1,
        "startRatio": 0.1898,
        "narrStartRatio": 0.19973,
        "endRatio": 0.3403
      },
      {
        "beatIndex": 2,
        "startRatio": 0.34172,
        "narrStartRatio": 0.35211,
        "endRatio": 0.47667
      },
      {
        "beatIndex": 3,
        "startRatio": 0.47809,
        "narrStartRatio": 0.48248,
        "endRatio": 0.61556
      },
      {
        "beatIndex": 4,
        "startRatio": 0.61698,
        "narrStartRatio": 0.62112,
        "endRatio": 0.74182
      },
      {
        "beatIndex": 5,
        "startRatio": 0.74324,
        "narrStartRatio": 0.75218,
        "endRatio": 0.88516
      }
    ]
  },
  "story-queen-esther": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-queen-esther.mp3",
    "durationSec": 375.34,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.07343,
        "narrStartRatio": 0.07928,
        "endRatio": 0.22875
      },
      {
        "beatIndex": 1,
        "startRatio": 0.22875,
        "narrStartRatio": 0.23344,
        "endRatio": 0.38227
      },
      {
        "beatIndex": 2,
        "startRatio": 0.38227,
        "narrStartRatio": 0.39223,
        "endRatio": 0.48537
      },
      {
        "beatIndex": 3,
        "startRatio": 0.48537,
        "narrStartRatio": 0.49305,
        "endRatio": 0.61731
      },
      {
        "beatIndex": 4,
        "startRatio": 0.61731,
        "narrStartRatio": 0.62173,
        "endRatio": 0.75878
      },
      {
        "beatIndex": 5,
        "startRatio": 0.75878,
        "narrStartRatio": 0.76656,
        "endRatio": 0.8767
      }
    ]
  },
  "story-feeding-5000": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-feeding-5000.mp3",
    "durationSec": 276.09,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.07548,
        "narrStartRatio": 0.08932,
        "endRatio": 0.2526
      },
      {
        "beatIndex": 1,
        "startRatio": 0.2526,
        "narrStartRatio": 0.26115,
        "endRatio": 0.38712
      },
      {
        "beatIndex": 2,
        "startRatio": 0.38712,
        "narrStartRatio": 0.39907,
        "endRatio": 0.50896
      },
      {
        "beatIndex": 3,
        "startRatio": 0.50896,
        "narrStartRatio": 0.52186,
        "endRatio": 0.63219
      },
      {
        "beatIndex": 4,
        "startRatio": 0.63219,
        "narrStartRatio": 0.64312,
        "endRatio": 0.74439
      },
      {
        "beatIndex": 5,
        "startRatio": 0.74439,
        "narrStartRatio": 0.7557,
        "endRatio": 0.89876
      }
    ]
  },
  "story-parable-sower": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-parable-sower.mp3",
    "durationSec": 343.21,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.05,
        "narrStartRatio": 0.06614,
        "endRatio": 0.20885
      },
      {
        "beatIndex": 1,
        "startRatio": 0.20885,
        "narrStartRatio": 0.22266,
        "endRatio": 0.33047
      },
      {
        "beatIndex": 2,
        "startRatio": 0.33047,
        "narrStartRatio": 0.33844,
        "endRatio": 0.4515
      },
      {
        "beatIndex": 3,
        "startRatio": 0.4515,
        "narrStartRatio": 0.4617,
        "endRatio": 0.57003
      },
      {
        "beatIndex": 4,
        "startRatio": 0.57003,
        "narrStartRatio": 0.58384,
        "endRatio": 0.7163
      },
      {
        "beatIndex": 5,
        "startRatio": 0.7163,
        "narrStartRatio": 0.73267,
        "endRatio": 0.86664
      }
    ]
  },
  "story-joseph-coat": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-joseph-coat.mp3",
    "durationSec": 351.68,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.06921,
        "narrStartRatio": 0.08007,
        "endRatio": 0.22128
      },
      {
        "beatIndex": 1,
        "startRatio": 0.22128,
        "narrStartRatio": 0.22849,
        "endRatio": 0.33565
      },
      {
        "beatIndex": 2,
        "startRatio": 0.33565,
        "narrStartRatio": 0.34526,
        "endRatio": 0.47913
      },
      {
        "beatIndex": 3,
        "startRatio": 0.47913,
        "narrStartRatio": 0.48828,
        "endRatio": 0.58758
      },
      {
        "beatIndex": 4,
        "startRatio": 0.58758,
        "narrStartRatio": 0.59674,
        "endRatio": 0.72566
      },
      {
        "beatIndex": 5,
        "startRatio": 0.72566,
        "narrStartRatio": 0.73476,
        "endRatio": 0.87153
      }
    ]
  },
  "story-ruth-naomi": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-ruth-naomi.mp3",
    "durationSec": 377.08,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.06672,
        "narrStartRatio": 0.07213,
        "endRatio": 0.23555
      },
      {
        "beatIndex": 1,
        "startRatio": 0.23555,
        "narrStartRatio": 0.2444,
        "endRatio": 0.3577
      },
      {
        "beatIndex": 2,
        "startRatio": 0.3577,
        "narrStartRatio": 0.36289,
        "endRatio": 0.49554
      },
      {
        "beatIndex": 3,
        "startRatio": 0.49554,
        "narrStartRatio": 0.50615,
        "endRatio": 0.62835
      },
      {
        "beatIndex": 4,
        "startRatio": 0.62835,
        "narrStartRatio": 0.63843,
        "endRatio": 0.73841
      },
      {
        "beatIndex": 5,
        "startRatio": 0.73841,
        "narrStartRatio": 0.74562,
        "endRatio": 0.87589
      }
    ]
  },
  "story-walks-water": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-walks-water.mp3",
    "durationSec": 348.85,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.07516,
        "narrStartRatio": 0.08525,
        "endRatio": 0.21574
      },
      {
        "beatIndex": 1,
        "startRatio": 0.21574,
        "narrStartRatio": 0.22778,
        "endRatio": 0.3617
      },
      {
        "beatIndex": 2,
        "startRatio": 0.3617,
        "narrStartRatio": 0.36996,
        "endRatio": 0.5177
      },
      {
        "beatIndex": 3,
        "startRatio": 0.5177,
        "narrStartRatio": 0.5253,
        "endRatio": 0.62869
      },
      {
        "beatIndex": 4,
        "startRatio": 0.62869,
        "narrStartRatio": 0.63913,
        "endRatio": 0.74083
      },
      {
        "beatIndex": 5,
        "startRatio": 0.74083,
        "narrStartRatio": 0.74605,
        "endRatio": 0.87275
      }
    ]
  },
  "story-lost-sheep": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-lost-sheep.mp3",
    "durationSec": 276.03,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.07354,
        "narrStartRatio": 0.08832,
        "endRatio": 0.22969
      },
      {
        "beatIndex": 1,
        "startRatio": 0.22969,
        "narrStartRatio": 0.24287,
        "endRatio": 0.38003
      },
      {
        "beatIndex": 2,
        "startRatio": 0.38003,
        "narrStartRatio": 0.38844,
        "endRatio": 0.51277
      },
      {
        "beatIndex": 3,
        "startRatio": 0.51277,
        "narrStartRatio": 0.52364,
        "endRatio": 0.64058
      },
      {
        "beatIndex": 4,
        "startRatio": 0.64058,
        "narrStartRatio": 0.64986,
        "endRatio": 0.72652
      },
      {
        "beatIndex": 5,
        "startRatio": 0.72652,
        "narrStartRatio": 0.73224,
        "endRatio": 0.84121
      }
    ]
  },
  "story-first-christmas": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-first-christmas.mp3",
    "durationSec": 302.8,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.0819,
        "narrStartRatio": 0.09227,
        "endRatio": 0.23336
      },
      {
        "beatIndex": 1,
        "startRatio": 0.23336,
        "narrStartRatio": 0.24769,
        "endRatio": 0.3675
      },
      {
        "beatIndex": 2,
        "startRatio": 0.3675,
        "narrStartRatio": 0.37952,
        "endRatio": 0.5037
      },
      {
        "beatIndex": 3,
        "startRatio": 0.5037,
        "narrStartRatio": 0.51301,
        "endRatio": 0.60971
      },
      {
        "beatIndex": 4,
        "startRatio": 0.60971,
        "narrStartRatio": 0.61886,
        "endRatio": 0.7389
      },
      {
        "beatIndex": 5,
        "startRatio": 0.7389,
        "narrStartRatio": 0.74575,
        "endRatio": 0.85271
      }
    ]
  },
  "story-fiery-furnace": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-fiery-furnace.mp3",
    "durationSec": 288.33,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.08872,
        "narrStartRatio": 0.10259,
        "endRatio": 0.22405
      },
      {
        "beatIndex": 1,
        "startRatio": 0.22405,
        "narrStartRatio": 0.23633,
        "endRatio": 0.36479
      },
      {
        "beatIndex": 2,
        "startRatio": 0.36479,
        "narrStartRatio": 0.37485,
        "endRatio": 0.50713
      },
      {
        "beatIndex": 3,
        "startRatio": 0.50713,
        "narrStartRatio": 0.51491,
        "endRatio": 0.60278
      },
      {
        "beatIndex": 4,
        "startRatio": 0.60278,
        "narrStartRatio": 0.61554,
        "endRatio": 0.7284
      },
      {
        "beatIndex": 5,
        "startRatio": 0.7284,
        "narrStartRatio": 0.7386,
        "endRatio": 0.8407
      }
    ]
  },
  "story-zacchaeus": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-zacchaeus.mp3",
    "durationSec": 209.79,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.09562,
        "narrStartRatio": 0.10763,
        "endRatio": 0.23566
      },
      {
        "beatIndex": 1,
        "startRatio": 0.23566,
        "narrStartRatio": 0.24653,
        "endRatio": 0.3473
      },
      {
        "beatIndex": 2,
        "startRatio": 0.3473,
        "narrStartRatio": 0.35864,
        "endRatio": 0.48239
      },
      {
        "beatIndex": 3,
        "startRatio": 0.48239,
        "narrStartRatio": 0.48997,
        "endRatio": 0.58859
      },
      {
        "beatIndex": 4,
        "startRatio": 0.58859,
        "narrStartRatio": 0.60346,
        "endRatio": 0.72377
      },
      {
        "beatIndex": 5,
        "startRatio": 0.72377,
        "narrStartRatio": 0.73483,
        "endRatio": 0.83169
      }
    ]
  },
  "story-paul-silas": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-paul-silas.mp3",
    "durationSec": 235.31,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.0895,
        "narrStartRatio": 0.10267,
        "endRatio": 0.24597
      },
      {
        "beatIndex": 1,
        "startRatio": 0.24597,
        "narrStartRatio": 0.26297,
        "endRatio": 0.38307
      },
      {
        "beatIndex": 2,
        "startRatio": 0.38307,
        "narrStartRatio": 0.39582,
        "endRatio": 0.50155
      },
      {
        "beatIndex": 3,
        "startRatio": 0.50155,
        "narrStartRatio": 0.51651,
        "endRatio": 0.62097
      },
      {
        "beatIndex": 4,
        "startRatio": 0.62097,
        "narrStartRatio": 0.63482,
        "endRatio": 0.73724
      },
      {
        "beatIndex": 5,
        "startRatio": 0.73724,
        "narrStartRatio": 0.75237,
        "endRatio": 0.85309
      }
    ]
  },
  "story-wedding-cana": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-wedding-cana.mp3",
    "durationSec": 195.36,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.11763,
        "narrStartRatio": 0.1285,
        "endRatio": 0.22604
      },
      {
        "beatIndex": 1,
        "startRatio": 0.22604,
        "narrStartRatio": 0.24212,
        "endRatio": 0.3536
      },
      {
        "beatIndex": 2,
        "startRatio": 0.3536,
        "narrStartRatio": 0.36886,
        "endRatio": 0.45598
      },
      {
        "beatIndex": 3,
        "startRatio": 0.45598,
        "narrStartRatio": 0.46806,
        "endRatio": 0.62766
      },
      {
        "beatIndex": 4,
        "startRatio": 0.62766,
        "narrStartRatio": 0.63207,
        "endRatio": 0.69032
      },
      {
        "beatIndex": 5,
        "startRatio": 0.69032,
        "narrStartRatio": 0.7114,
        "endRatio": 0.82627
      }
    ]
  },
  "story-jericho-walls": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-jericho-walls.mp3",
    "durationSec": 251.69,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.10537,
        "narrStartRatio": 0.11776,
        "endRatio": 0.22011
      },
      {
        "beatIndex": 1,
        "startRatio": 0.22011,
        "narrStartRatio": 0.23243,
        "endRatio": 0.32953
      },
      {
        "beatIndex": 2,
        "startRatio": 0.32953,
        "narrStartRatio": 0.3428,
        "endRatio": 0.4732
      },
      {
        "beatIndex": 3,
        "startRatio": 0.4732,
        "narrStartRatio": 0.47956,
        "endRatio": 0.60511
      },
      {
        "beatIndex": 4,
        "startRatio": 0.60511,
        "narrStartRatio": 0.61512,
        "endRatio": 0.72859
      },
      {
        "beatIndex": 5,
        "startRatio": 0.72859,
        "narrStartRatio": 0.74282,
        "endRatio": 0.84151
      }
    ]
  },
  "story-solomon-wisdom": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-solomon-wisdom.mp3",
    "durationSec": 219.15,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.08971,
        "narrStartRatio": 0.1034,
        "endRatio": 0.21547
      },
      {
        "beatIndex": 1,
        "startRatio": 0.21547,
        "narrStartRatio": 0.22669,
        "endRatio": 0.33238
      },
      {
        "beatIndex": 2,
        "startRatio": 0.33238,
        "narrStartRatio": 0.34415,
        "endRatio": 0.49665
      },
      {
        "beatIndex": 3,
        "startRatio": 0.49665,
        "narrStartRatio": 0.50906,
        "endRatio": 0.62633
      },
      {
        "beatIndex": 4,
        "startRatio": 0.62633,
        "narrStartRatio": 0.63582,
        "endRatio": 0.71467
      },
      {
        "beatIndex": 5,
        "startRatio": 0.71467,
        "narrStartRatio": 0.72827,
        "endRatio": 0.84043
      }
    ]
  },
  "story-elijah-carmel": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-elijah-carmel.mp3",
    "durationSec": 194.82,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.08983,
        "narrStartRatio": 0.10594,
        "endRatio": 0.21394
      },
      {
        "beatIndex": 1,
        "startRatio": 0.21394,
        "narrStartRatio": 0.23067,
        "endRatio": 0.34545
      },
      {
        "beatIndex": 2,
        "startRatio": 0.34545,
        "narrStartRatio": 0.36177,
        "endRatio": 0.47213
      },
      {
        "beatIndex": 3,
        "startRatio": 0.47213,
        "narrStartRatio": 0.49184,
        "endRatio": 0.57489
      },
      {
        "beatIndex": 4,
        "startRatio": 0.57489,
        "narrStartRatio": 0.58865,
        "endRatio": 0.70619
      },
      {
        "beatIndex": 5,
        "startRatio": 0.70619,
        "narrStartRatio": 0.72118,
        "endRatio": 0.83133
      }
    ]
  },
  "story-abraham-stars": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-abraham-stars.mp3",
    "durationSec": 234.18,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.10735,
        "narrStartRatio": 0.12358,
        "endRatio": 0.244
      },
      {
        "beatIndex": 1,
        "startRatio": 0.244,
        "narrStartRatio": 0.25638,
        "endRatio": 0.34666
      },
      {
        "beatIndex": 2,
        "startRatio": 0.34666,
        "narrStartRatio": 0.3593,
        "endRatio": 0.4675
      },
      {
        "beatIndex": 3,
        "startRatio": 0.4675,
        "narrStartRatio": 0.4816,
        "endRatio": 0.63806
      },
      {
        "beatIndex": 4,
        "startRatio": 0.63806,
        "narrStartRatio": 0.64643,
        "endRatio": 0.72261
      },
      {
        "beatIndex": 5,
        "startRatio": 0.72261,
        "narrStartRatio": 0.7297,
        "endRatio": 0.83534
      }
    ]
  },
  "story-road-emmaus": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-road-emmaus.mp3",
    "durationSec": 193.11,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.10264,
        "narrStartRatio": 0.11952,
        "endRatio": 0.2323
      },
      {
        "beatIndex": 1,
        "startRatio": 0.2323,
        "narrStartRatio": 0.24908,
        "endRatio": 0.33297
      },
      {
        "beatIndex": 2,
        "startRatio": 0.33297,
        "narrStartRatio": 0.34433,
        "endRatio": 0.44006
      },
      {
        "beatIndex": 3,
        "startRatio": 0.44006,
        "narrStartRatio": 0.45477,
        "endRatio": 0.58412
      },
      {
        "beatIndex": 4,
        "startRatio": 0.58412,
        "narrStartRatio": 0.5979,
        "endRatio": 0.749
      },
      {
        "beatIndex": 5,
        "startRatio": 0.749,
        "narrStartRatio": 0.75599,
        "endRatio": 0.8098
      }
    ]
  },
  "story-creation-eden": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-creation-eden.mp3",
    "durationSec": 215.67,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.12983,
        "narrStartRatio": 0.14337,
        "endRatio": 0.25966
      },
      {
        "beatIndex": 1,
        "startRatio": 0.26221,
        "narrStartRatio": 0.27148,
        "endRatio": 0.38271
      },
      {
        "beatIndex": 2,
        "startRatio": 0.38526,
        "narrStartRatio": 0.40094,
        "endRatio": 0.48908
      },
      {
        "beatIndex": 3,
        "startRatio": 0.49163,
        "narrStartRatio": 0.51083,
        "endRatio": 0.6171
      },
      {
        "beatIndex": 4,
        "startRatio": 0.61965,
        "narrStartRatio": 0.63644,
        "endRatio": 0.74656
      },
      {
        "beatIndex": 5,
        "startRatio": 0.74911,
        "narrStartRatio": 0.75773,
        "endRatio": 0.86665
      }
    ]
  },
  "story-burning-bush": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-burning-bush.mp3",
    "durationSec": 167.6,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.11826,
        "narrStartRatio": 0.13604,
        "endRatio": 0.22936
      },
      {
        "beatIndex": 1,
        "startRatio": 0.22936,
        "narrStartRatio": 0.25191,
        "endRatio": 0.34356
      },
      {
        "beatIndex": 2,
        "startRatio": 0.34356,
        "narrStartRatio": 0.35501,
        "endRatio": 0.46432
      },
      {
        "beatIndex": 3,
        "startRatio": 0.46432,
        "narrStartRatio": 0.47888,
        "endRatio": 0.58866
      },
      {
        "beatIndex": 4,
        "startRatio": 0.58866,
        "narrStartRatio": 0.60442,
        "endRatio": 0.70895
      },
      {
        "beatIndex": 5,
        "startRatio": 0.70895,
        "narrStartRatio": 0.72566,
        "endRatio": 0.82208
      }
    ]
  },
  "story-mount-sinai": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-mount-sinai.mp3",
    "durationSec": 181.8,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.12255,
        "narrStartRatio": 0.13707,
        "endRatio": 0.25512
      },
      {
        "beatIndex": 1,
        "startRatio": 0.25512,
        "narrStartRatio": 0.26568,
        "endRatio": 0.36557
      },
      {
        "beatIndex": 2,
        "startRatio": 0.36557,
        "narrStartRatio": 0.38086,
        "endRatio": 0.49318
      },
      {
        "beatIndex": 3,
        "startRatio": 0.49318,
        "narrStartRatio": 0.50847,
        "endRatio": 0.60627
      },
      {
        "beatIndex": 4,
        "startRatio": 0.60627,
        "narrStartRatio": 0.61848,
        "endRatio": 0.77767
      },
      {
        "beatIndex": 5,
        "startRatio": 0.77767,
        "narrStartRatio": 0.78388,
        "endRatio": 0.82827
      }
    ]
  },
  "story-lazarus-raised": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-lazarus-raised.mp3",
    "durationSec": 195.64,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.11981,
        "narrStartRatio": 0.13382,
        "endRatio": 0.25567
      },
      {
        "beatIndex": 1,
        "startRatio": 0.25567,
        "narrStartRatio": 0.27643,
        "endRatio": 0.38714
      },
      {
        "beatIndex": 2,
        "startRatio": 0.38714,
        "narrStartRatio": 0.39215,
        "endRatio": 0.51114
      },
      {
        "beatIndex": 3,
        "startRatio": 0.51114,
        "narrStartRatio": 0.52484,
        "endRatio": 0.62676
      },
      {
        "beatIndex": 4,
        "startRatio": 0.62676,
        "narrStartRatio": 0.63709,
        "endRatio": 0.79207
      },
      {
        "beatIndex": 5,
        "startRatio": 0.79207,
        "narrStartRatio": 0.80067,
        "endRatio": 0.86312
      }
    ]
  },
  "story-sermon-mount": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-sermon-mount.mp3",
    "durationSec": 159.28,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.13498,
        "narrStartRatio": 0.15244,
        "endRatio": 0.26369
      },
      {
        "beatIndex": 1,
        "startRatio": 0.26369,
        "narrStartRatio": 0.28692,
        "endRatio": 0.3728
      },
      {
        "beatIndex": 2,
        "startRatio": 0.3728,
        "narrStartRatio": 0.38297,
        "endRatio": 0.46509
      },
      {
        "beatIndex": 3,
        "startRatio": 0.46509,
        "narrStartRatio": 0.48405,
        "endRatio": 0.5992
      },
      {
        "beatIndex": 4,
        "startRatio": 0.5992,
        "narrStartRatio": 0.61652,
        "endRatio": 0.77838
      },
      {
        "beatIndex": 5,
        "startRatio": 0.77838,
        "narrStartRatio": 0.78582,
        "endRatio": 0.85133
      }
    ]
  },
  "story-empty-tomb": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-empty-tomb.mp3",
    "durationSec": 161.96,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.13547,
        "narrStartRatio": 0.14131,
        "endRatio": 0.2371
      },
      {
        "beatIndex": 1,
        "startRatio": 0.2371,
        "narrStartRatio": 0.24849,
        "endRatio": 0.35107
      },
      {
        "beatIndex": 2,
        "startRatio": 0.35107,
        "narrStartRatio": 0.36602,
        "endRatio": 0.55755
      },
      {
        "beatIndex": 3,
        "startRatio": 0.55755,
        "narrStartRatio": 0.57002,
        "endRatio": 0.6493
      },
      {
        "beatIndex": 4,
        "startRatio": 0.6493,
        "narrStartRatio": 0.66202,
        "endRatio": 0.7024
      },
      {
        "beatIndex": 5,
        "startRatio": 0.7024,
        "narrStartRatio": 0.72833,
        "endRatio": 0.90491
      }
    ]
  },
  "story-pentecost": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-pentecost.mp3",
    "durationSec": 115.88,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.14291,
        "narrStartRatio": 0.16448,
        "endRatio": 0.26234
      },
      {
        "beatIndex": 1,
        "startRatio": 0.26234,
        "narrStartRatio": 0.27977,
        "endRatio": 0.3552
      },
      {
        "beatIndex": 2,
        "startRatio": 0.3552,
        "narrStartRatio": 0.37176,
        "endRatio": 0.45444
      },
      {
        "beatIndex": 3,
        "startRatio": 0.45444,
        "narrStartRatio": 0.47532,
        "endRatio": 0.54833
      },
      {
        "beatIndex": 4,
        "startRatio": 0.54833,
        "narrStartRatio": 0.56662,
        "endRatio": 0.66431
      },
      {
        "beatIndex": 5,
        "startRatio": 0.66431,
        "narrStartRatio": 0.6921,
        "endRatio": 0.7941
      }
    ]
  },
  "story-baptism-temptation": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-baptism-temptation.mp3",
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
  "story-calling-disciples": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-calling-disciples.mp3",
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
  "story-calms-storm": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-calms-storm.mp3",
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
  "story-transfiguration": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-transfiguration.mp3",
    "durationSec": 136.5,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.11941,
        "narrStartRatio": 0.13718,
        "endRatio": 0.21832
      },
      {
        "beatIndex": 1,
        "startRatio": 0.22234,
        "narrStartRatio": 0.23956,
        "endRatio": 0.33516
      },
      {
        "beatIndex": 2,
        "startRatio": 0.33919,
        "narrStartRatio": 0.35934,
        "endRatio": 0.46319
      },
      {
        "beatIndex": 3,
        "startRatio": 0.46722,
        "narrStartRatio": 0.48626,
        "endRatio": 0.58663
      },
      {
        "beatIndex": 4,
        "startRatio": 0.59066,
        "narrStartRatio": 0.61758,
        "endRatio": 0.71795
      },
      {
        "beatIndex": 5,
        "startRatio": 0.72198,
        "narrStartRatio": 0.74249,
        "endRatio": 0.84451
      }
    ]
  },
  "story-palm-sunday": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-palm-sunday.mp3",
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
  "story-last-supper": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-last-supper.mp3",
    "durationSec": 126.38,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.13551,
        "narrStartRatio": 0.15589,
        "endRatio": 0.24688
      },
      {
        "beatIndex": 1,
        "startRatio": 0.25124,
        "narrStartRatio": 0.27062,
        "endRatio": 0.3723
      },
      {
        "beatIndex": 2,
        "startRatio": 0.37666,
        "narrStartRatio": 0.40356,
        "endRatio": 0.49021
      },
      {
        "beatIndex": 3,
        "startRatio": 0.49456,
        "narrStartRatio": 0.52127,
        "endRatio": 0.60811
      },
      {
        "beatIndex": 4,
        "startRatio": 0.61246,
        "narrStartRatio": 0.63363,
        "endRatio": 0.73037
      },
      {
        "beatIndex": 5,
        "startRatio": 0.73472,
        "narrStartRatio": 0.75628,
        "endRatio": 0.83699
      }
    ]
  },
  "story-gethsemane": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-gethsemane.mp3",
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
  "story-the-cross": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-the-cross.mp3",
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
  "story-ascension": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-ascension.mp3",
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
  "story-temptation-wilderness": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-temptation-wilderness.mp3",
    "durationSec": 150.32,
    "voice": "am_fenrir",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.12074,
        "narrStartRatio": 0.1402,
        "endRatio": 0.25511
      },
      {
        "beatIndex": 1,
        "startRatio": 0.25877,
        "narrStartRatio": 0.2759,
        "endRatio": 0.40063
      },
      {
        "beatIndex": 2,
        "startRatio": 0.40429,
        "narrStartRatio": 0.41959,
        "endRatio": 0.53783
      },
      {
        "beatIndex": 3,
        "startRatio": 0.54149,
        "narrStartRatio": 0.55729,
        "endRatio": 0.63812
      },
      {
        "beatIndex": 4,
        "startRatio": 0.64178,
        "narrStartRatio": 0.65658,
        "endRatio": 0.75802
      },
      {
        "beatIndex": 5,
        "startRatio": 0.76168,
        "narrStartRatio": 0.77898,
        "endRatio": 0.85881
      }
    ]
  },
  "story-nicodemus": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-nicodemus.mp3",
    "durationSec": 156.1,
    "voice": "bm_george",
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
  "story-woman-well": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-woman-well.mp3",
    "durationSec": 128.88,
    "voice": "af_bella",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.13113,
        "narrStartRatio": 0.14976,
        "endRatio": 0.23046
      },
      {
        "beatIndex": 1,
        "startRatio": 0.23472,
        "narrStartRatio": 0.25335,
        "endRatio": 0.34956
      },
      {
        "beatIndex": 2,
        "startRatio": 0.35383,
        "narrStartRatio": 0.3742,
        "endRatio": 0.47798
      },
      {
        "beatIndex": 3,
        "startRatio": 0.48225,
        "narrStartRatio": 0.50902,
        "endRatio": 0.59728
      },
      {
        "beatIndex": 4,
        "startRatio": 0.60155,
        "narrStartRatio": 0.62444,
        "endRatio": 0.72376
      },
      {
        "beatIndex": 5,
        "startRatio": 0.72803,
        "narrStartRatio": 0.75112,
        "endRatio": 0.84074
      }
    ]
  },
  "story-paralytic-roof": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-paralytic-roof.mp3",
    "durationSec": 133.55,
    "voice": "am_michael",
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
  "story-jairus-daughter": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-jairus-daughter.mp3",
    "durationSec": 129.93,
    "voice": "af_bella",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.13046,
        "narrStartRatio": 0.15086,
        "endRatio": 0.24476
      },
      {
        "beatIndex": 1,
        "startRatio": 0.24899,
        "narrStartRatio": 0.26939,
        "endRatio": 0.37098
      },
      {
        "beatIndex": 2,
        "startRatio": 0.37522,
        "narrStartRatio": 0.40023,
        "endRatio": 0.47604
      },
      {
        "beatIndex": 3,
        "startRatio": 0.48028,
        "narrStartRatio": 0.50529,
        "endRatio": 0.60343
      },
      {
        "beatIndex": 4,
        "startRatio": 0.60766,
        "narrStartRatio": 0.63152,
        "endRatio": 0.72907
      },
      {
        "beatIndex": 5,
        "startRatio": 0.73331,
        "narrStartRatio": 0.75794,
        "endRatio": 0.84433
      }
    ]
  },
  "story-centurion-faith": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-centurion-faith.mp3",
    "durationSec": 126.4,
    "voice": "bm_george",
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
  "story-clears-temple": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-clears-temple.mp3",
    "durationSec": 124.9,
    "voice": "am_fenrir",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.14432,
        "narrStartRatio": 0.16353,
        "endRatio": 0.26021
      },
      {
        "beatIndex": 1,
        "startRatio": 0.26461,
        "narrStartRatio": 0.28203,
        "endRatio": 0.36769
      },
      {
        "beatIndex": 2,
        "startRatio": 0.3721,
        "narrStartRatio": 0.39552,
        "endRatio": 0.49079
      },
      {
        "beatIndex": 3,
        "startRatio": 0.4952,
        "narrStartRatio": 0.51601,
        "endRatio": 0.59448
      },
      {
        "beatIndex": 4,
        "startRatio": 0.59888,
        "narrStartRatio": 0.6191,
        "endRatio": 0.7476
      },
      {
        "beatIndex": 5,
        "startRatio": 0.752,
        "narrStartRatio": 0.77042,
        "endRatio": 0.84327
      }
    ]
  },
  "story-mary-martha": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-mary-martha.mp3",
    "durationSec": 106.67,
    "voice": "bf_emma",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.14975,
        "narrStartRatio": 0.17319,
        "endRatio": 0.25826
      },
      {
        "beatIndex": 1,
        "startRatio": 0.26342,
        "narrStartRatio": 0.28943,
        "endRatio": 0.36278
      },
      {
        "beatIndex": 2,
        "startRatio": 0.36794,
        "narrStartRatio": 0.39958,
        "endRatio": 0.47738
      },
      {
        "beatIndex": 3,
        "startRatio": 0.48254,
        "narrStartRatio": 0.50551,
        "endRatio": 0.58519
      },
      {
        "beatIndex": 4,
        "startRatio": 0.59034,
        "narrStartRatio": 0.61331,
        "endRatio": 0.71596
      },
      {
        "beatIndex": 5,
        "startRatio": 0.72112,
        "narrStartRatio": 0.74689,
        "endRatio": 0.84322
      }
    ]
  },
  "story-ten-lepers": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-ten-lepers.mp3",
    "durationSec": 125.5,
    "voice": "af_bella",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.14582,
        "narrStartRatio": 0.16534,
        "endRatio": 0.26514
      },
      {
        "beatIndex": 1,
        "startRatio": 0.26952,
        "narrStartRatio": 0.29562,
        "endRatio": 0.35936
      },
      {
        "beatIndex": 2,
        "startRatio": 0.36375,
        "narrStartRatio": 0.38287,
        "endRatio": 0.48705
      },
      {
        "beatIndex": 3,
        "startRatio": 0.49143,
        "narrStartRatio": 0.51375,
        "endRatio": 0.60837
      },
      {
        "beatIndex": 4,
        "startRatio": 0.61275,
        "narrStartRatio": 0.63167,
        "endRatio": 0.74283
      },
      {
        "beatIndex": 5,
        "startRatio": 0.74721,
        "narrStartRatio": 0.77769,
        "endRatio": 0.84462
      }
    ]
  },
  "story-blind-bartimaeus": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-blind-bartimaeus.mp3",
    "durationSec": 125.45,
    "voice": "am_michael",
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
  "story-peter-restored": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-peter-restored.mp3",
    "durationSec": 145.0,
    "voice": "am_michael",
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
  "story-doubting-thomas": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-doubting-thomas.mp3",
    "durationSec": 130.32,
    "voice": "bm_george",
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
  "story-saul-damascus": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-saul-damascus.mp3",
    "durationSec": 131.72,
    "voice": "am_fenrir",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.12944,
        "narrStartRatio": 0.14747,
        "endRatio": 0.25963
      },
      {
        "beatIndex": 1,
        "startRatio": 0.26381,
        "narrStartRatio": 0.28146,
        "endRatio": 0.37294
      },
      {
        "beatIndex": 2,
        "startRatio": 0.37711,
        "narrStartRatio": 0.40084,
        "endRatio": 0.48434
      },
      {
        "beatIndex": 3,
        "startRatio": 0.48852,
        "narrStartRatio": 0.50769,
        "endRatio": 0.60827
      },
      {
        "beatIndex": 4,
        "startRatio": 0.61245,
        "narrStartRatio": 0.63541,
        "endRatio": 0.75517
      },
      {
        "beatIndex": 5,
        "startRatio": 0.75935,
        "narrStartRatio": 0.77833,
        "endRatio": 0.86999
      }
    ]
  },
  "story-philip-ethiopian": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-philip-ethiopian.mp3",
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
  "story-stephen-faith": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-stephen-faith.mp3",
    "durationSec": 142.18,
    "voice": "bm_george",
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
  "story-peter-cornelius": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-peter-cornelius.mp3",
    "durationSec": 156.1,
    "voice": "am_michael",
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
  "story-peter-prison-escape": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-peter-prison-escape.mp3",
    "durationSec": 143.88,
    "voice": "am_michael",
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
  "story-paul-shipwreck": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-paul-shipwreck.mp3",
    "durationSec": 136.88,
    "voice": "am_fenrir",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.13352,
        "narrStartRatio": 0.15105,
        "endRatio": 0.25096
      },
      {
        "beatIndex": 1,
        "startRatio": 0.25498,
        "narrStartRatio": 0.27014,
        "endRatio": 0.37973
      },
      {
        "beatIndex": 2,
        "startRatio": 0.38374,
        "narrStartRatio": 0.40146,
        "endRatio": 0.50447
      },
      {
        "beatIndex": 3,
        "startRatio": 0.50849,
        "narrStartRatio": 0.53224,
        "endRatio": 0.63489
      },
      {
        "beatIndex": 4,
        "startRatio": 0.6389,
        "narrStartRatio": 0.65699,
        "endRatio": 0.75324
      },
      {
        "beatIndex": 5,
        "startRatio": 0.75726,
        "narrStartRatio": 0.77826,
        "endRatio": 0.86648
      }
    ]
  },
  "story-new-jerusalem": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-new-jerusalem.mp3",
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
  "story-jacob-ladder": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-jacob-ladder.mp3",
    "durationSec": 131.12,
    "voice": "am_fenrir",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.12755,
        "narrStartRatio": 0.1449,
        "endRatio": 0.2551
      },
      {
        "beatIndex": 1,
        "startRatio": 0.25929,
        "narrStartRatio": 0.27588,
        "endRatio": 0.38742
      },
      {
        "beatIndex": 2,
        "startRatio": 0.39161,
        "narrStartRatio": 0.41239,
        "endRatio": 0.49952
      },
      {
        "beatIndex": 3,
        "startRatio": 0.50372,
        "narrStartRatio": 0.52145,
        "endRatio": 0.61068
      },
      {
        "beatIndex": 4,
        "startRatio": 0.61487,
        "narrStartRatio": 0.63298,
        "endRatio": 0.72221
      },
      {
        "beatIndex": 5,
        "startRatio": 0.72641,
        "narrStartRatio": 0.74776,
        "endRatio": 0.84938
      }
    ]
  },
  "story-baby-moses": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-baby-moses.mp3",
    "durationSec": 139.05,
    "voice": "af_bella",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.14707,
        "narrStartRatio": 0.16631,
        "endRatio": 0.27436
      },
      {
        "beatIndex": 1,
        "startRatio": 0.27832,
        "narrStartRatio": 0.29863,
        "endRatio": 0.37666
      },
      {
        "beatIndex": 2,
        "startRatio": 0.38062,
        "narrStartRatio": 0.40273,
        "endRatio": 0.4662
      },
      {
        "beatIndex": 3,
        "startRatio": 0.47015,
        "narrStartRatio": 0.49173,
        "endRatio": 0.59619
      },
      {
        "beatIndex": 4,
        "startRatio": 0.60014,
        "narrStartRatio": 0.61866,
        "endRatio": 0.72024
      },
      {
        "beatIndex": 5,
        "startRatio": 0.7242,
        "narrStartRatio": 0.74146,
        "endRatio": 0.84646
      }
    ]
  },
  "story-gideon-300": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-gideon-300.mp3",
    "durationSec": 135.35,
    "voice": "am_fenrir",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.13761,
        "narrStartRatio": 0.15903,
        "endRatio": 0.25194
      },
      {
        "beatIndex": 1,
        "startRatio": 0.256,
        "narrStartRatio": 0.27909,
        "endRatio": 0.40229
      },
      {
        "beatIndex": 2,
        "startRatio": 0.40635,
        "narrStartRatio": 0.4276,
        "endRatio": 0.52752
      },
      {
        "beatIndex": 3,
        "startRatio": 0.53158,
        "narrStartRatio": 0.55042,
        "endRatio": 0.62911
      },
      {
        "beatIndex": 4,
        "startRatio": 0.63317,
        "narrStartRatio": 0.65848,
        "endRatio": 0.7536
      },
      {
        "beatIndex": 5,
        "startRatio": 0.75767,
        "narrStartRatio": 0.77669,
        "endRatio": 0.86332
      }
    ]
  },
  "story-samuel-voice": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-samuel-voice.mp3",
    "durationSec": 133.6,
    "voice": "af_bella",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.14222,
        "narrStartRatio": 0.1628,
        "endRatio": 0.24794
      },
      {
        "beatIndex": 1,
        "startRatio": 0.25206,
        "narrStartRatio": 0.27433,
        "endRatio": 0.38885
      },
      {
        "beatIndex": 2,
        "startRatio": 0.39296,
        "narrStartRatio": 0.41355,
        "endRatio": 0.51141
      },
      {
        "beatIndex": 3,
        "startRatio": 0.51553,
        "narrStartRatio": 0.54435,
        "endRatio": 0.62182
      },
      {
        "beatIndex": 4,
        "startRatio": 0.62594,
        "narrStartRatio": 0.64615,
        "endRatio": 0.74794
      },
      {
        "beatIndex": 5,
        "startRatio": 0.75206,
        "narrStartRatio": 0.77601,
        "endRatio": 0.8546
      }
    ]
  },
  "story-naaman-jordan": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-naaman-jordan.mp3",
    "durationSec": 132.9,
    "voice": "bf_emma",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.12886,
        "narrStartRatio": 0.1535,
        "endRatio": 0.24191
      },
      {
        "beatIndex": 1,
        "startRatio": 0.24605,
        "narrStartRatio": 0.26712,
        "endRatio": 0.34782
      },
      {
        "beatIndex": 2,
        "startRatio": 0.35196,
        "narrStartRatio": 0.37622,
        "endRatio": 0.48495
      },
      {
        "beatIndex": 3,
        "startRatio": 0.48909,
        "narrStartRatio": 0.51129,
        "endRatio": 0.62698
      },
      {
        "beatIndex": 4,
        "startRatio": 0.63111,
        "narrStartRatio": 0.65011,
        "endRatio": 0.74153
      },
      {
        "beatIndex": 5,
        "startRatio": 0.74567,
        "narrStartRatio": 0.77558,
        "endRatio": 0.85609
      }
    ]
  },
  "story-nehemiah-walls": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-nehemiah-walls.mp3",
    "durationSec": 140.93,
    "voice": "bm_george",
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
  "story-job-faith": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-job-faith.mp3",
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
  "story-parable-talents": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-parable-talents.mp3",
    "durationSec": 138.28,
    "voice": "bm_george",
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
  "story-mustard-pearl": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-mustard-pearl.mp3",
    "durationSec": 126.33,
    "voice": "af_bella",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.15575,
        "narrStartRatio": 0.17772,
        "endRatio": 0.27924
      },
      {
        "beatIndex": 1,
        "startRatio": 0.28359,
        "narrStartRatio": 0.30734,
        "endRatio": 0.41421
      },
      {
        "beatIndex": 2,
        "startRatio": 0.41856,
        "narrStartRatio": 0.43875,
        "endRatio": 0.51593
      },
      {
        "beatIndex": 3,
        "startRatio": 0.52028,
        "narrStartRatio": 0.54562,
        "endRatio": 0.63408
      },
      {
        "beatIndex": 4,
        "startRatio": 0.63843,
        "narrStartRatio": 0.65981,
        "endRatio": 0.74391
      },
      {
        "beatIndex": 5,
        "startRatio": 0.74827,
        "narrStartRatio": 0.77024,
        "endRatio": 0.84009
      }
    ]
  },
  "story-unforgiving-servant": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-unforgiving-servant.mp3",
    "durationSec": 132.55,
    "voice": "bm_george",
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
  "story-pharisee-tax-collector": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-pharisee-tax-collector.mp3",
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
  "story-ten-bridesmaids": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-ten-bridesmaids.mp3",
    "durationSec": 113.5,
    "voice": "bf_emma",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.13877,
        "narrStartRatio": 0.16762,
        "endRatio": 0.24581
      },
      {
        "beatIndex": 1,
        "startRatio": 0.25066,
        "narrStartRatio": 0.27687,
        "endRatio": 0.37621
      },
      {
        "beatIndex": 2,
        "startRatio": 0.38106,
        "narrStartRatio": 0.40793,
        "endRatio": 0.48392
      },
      {
        "beatIndex": 3,
        "startRatio": 0.48877,
        "narrStartRatio": 0.51828,
        "endRatio": 0.58943
      },
      {
        "beatIndex": 4,
        "startRatio": 0.59427,
        "narrStartRatio": 0.62291,
        "endRatio": 0.70661
      },
      {
        "beatIndex": 5,
        "startRatio": 0.71145,
        "narrStartRatio": 0.73943,
        "endRatio": 0.83414
      }
    ]
  },
  "story-workers-vineyard": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-workers-vineyard.mp3",
    "durationSec": 134.07,
    "voice": "bm_george",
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
  "story-rich-fool": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-rich-fool.mp3",
    "durationSec": 123.75,
    "voice": "am_michael",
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
  "story-lost-coin": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-lost-coin.mp3",
    "durationSec": 112.7,
    "voice": "af_bella",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.15683,
        "narrStartRatio": 0.18146,
        "endRatio": 0.26575
      },
      {
        "beatIndex": 1,
        "startRatio": 0.27063,
        "narrStartRatio": 0.29414,
        "endRatio": 0.37267
      },
      {
        "beatIndex": 2,
        "startRatio": 0.37755,
        "narrStartRatio": 0.40306,
        "endRatio": 0.50333
      },
      {
        "beatIndex": 3,
        "startRatio": 0.50821,
        "narrStartRatio": 0.52862,
        "endRatio": 0.6067
      },
      {
        "beatIndex": 4,
        "startRatio": 0.61158,
        "narrStartRatio": 0.63199,
        "endRatio": 0.71983
      },
      {
        "beatIndex": 5,
        "startRatio": 0.72471,
        "narrStartRatio": 0.75,
        "endRatio": 0.83629
      }
    ]
  },
  "story-persistent-widow": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-persistent-widow.mp3",
    "durationSec": 110.22,
    "voice": "bf_emma",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.14017,
        "narrStartRatio": 0.16648,
        "endRatio": 0.24631
      },
      {
        "beatIndex": 1,
        "startRatio": 0.2513,
        "narrStartRatio": 0.27489,
        "endRatio": 0.36993
      },
      {
        "beatIndex": 2,
        "startRatio": 0.37491,
        "narrStartRatio": 0.401,
        "endRatio": 0.49286
      },
      {
        "beatIndex": 3,
        "startRatio": 0.49785,
        "narrStartRatio": 0.51917,
        "endRatio": 0.61511
      },
      {
        "beatIndex": 4,
        "startRatio": 0.6201,
        "narrStartRatio": 0.6455,
        "endRatio": 0.7149
      },
      {
        "beatIndex": 5,
        "startRatio": 0.71989,
        "narrStartRatio": 0.74892,
        "endRatio": 0.84441
      }
    ]
  },
  "story-wise-foolish-builders": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-wise-foolish-builders.mp3",
    "durationSec": 131.5,
    "voice": "am_michael",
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
  "story-wheat-weeds": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-wheat-weeds.mp3",
    "durationSec": 116.17,
    "voice": "af_bella",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.14138,
        "narrStartRatio": 0.16419,
        "endRatio": 0.25974
      },
      {
        "beatIndex": 1,
        "startRatio": 0.26447,
        "narrStartRatio": 0.28535,
        "endRatio": 0.36045
      },
      {
        "beatIndex": 2,
        "startRatio": 0.36518,
        "narrStartRatio": 0.38627,
        "endRatio": 0.48311
      },
      {
        "beatIndex": 3,
        "startRatio": 0.48784,
        "narrStartRatio": 0.5156,
        "endRatio": 0.59953
      },
      {
        "beatIndex": 4,
        "startRatio": 0.60426,
        "narrStartRatio": 0.63116,
        "endRatio": 0.71121
      },
      {
        "beatIndex": 5,
        "startRatio": 0.71595,
        "narrStartRatio": 0.73617,
        "endRatio": 0.83753
      }
    ]
  },
  "story-great-banquet": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-great-banquet.mp3",
    "durationSec": 114.12,
    "voice": "bf_emma",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.14217,
        "narrStartRatio": 0.16714,
        "endRatio": 0.25476
      },
      {
        "beatIndex": 1,
        "startRatio": 0.25958,
        "narrStartRatio": 0.28609,
        "endRatio": 0.37021
      },
      {
        "beatIndex": 2,
        "startRatio": 0.37503,
        "narrStartRatio": 0.3989,
        "endRatio": 0.4988
      },
      {
        "beatIndex": 3,
        "startRatio": 0.50361,
        "narrStartRatio": 0.53363,
        "endRatio": 0.62607
      },
      {
        "beatIndex": 4,
        "startRatio": 0.63089,
        "narrStartRatio": 0.65082,
        "endRatio": 0.74107
      },
      {
        "beatIndex": 5,
        "startRatio": 0.74589,
        "narrStartRatio": 0.76933,
        "endRatio": 0.8506
      }
    ]
  },
  "story-rich-man-lazarus": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-rich-man-lazarus.mp3",
    "durationSec": 129.82,
    "voice": "bm_george",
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
  "story-shrewd-wedding-seats": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-shrewd-wedding-seats.mp3",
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
  "story-two-sons": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-two-sons.mp3",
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
  "story-barren-fig-tree": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-barren-fig-tree.mp3",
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
  "story-andrew-introducer": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-andrew-introducer.mp3",
    "durationSec": 140.57,
    "voice": "am_michael",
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
  "story-james-john-thunder": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-james-john-thunder.mp3",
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
  "story-matthew-table": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-matthew-table.mp3",
    "durationSec": 137.03,
    "voice": "am_michael",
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
  "story-philip-nathanael": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-philip-nathanael.mp3",
    "durationSec": 119.15,
    "voice": "af_bella",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.15799,
        "narrStartRatio": 0.18674,
        "endRatio": 0.27004
      },
      {
        "beatIndex": 1,
        "startRatio": 0.27465,
        "narrStartRatio": 0.30193,
        "endRatio": 0.3953
      },
      {
        "beatIndex": 2,
        "startRatio": 0.39992,
        "narrStartRatio": 0.41691,
        "endRatio": 0.48447
      },
      {
        "beatIndex": 3,
        "startRatio": 0.48909,
        "narrStartRatio": 0.51217,
        "endRatio": 0.59757
      },
      {
        "beatIndex": 4,
        "startRatio": 0.60218,
        "narrStartRatio": 0.62568,
        "endRatio": 0.74003
      },
      {
        "beatIndex": 5,
        "startRatio": 0.74465,
        "narrStartRatio": 0.76983,
        "endRatio": 0.83949
      }
    ]
  },
  "story-simon-zealot-judas": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-simon-zealot-judas.mp3",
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
  "story-barnabas-encourager": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-barnabas-encourager.mp3",
    "durationSec": 141.62,
    "voice": "am_michael",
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
  "story-tower-babel": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-tower-babel.mp3",
    "durationSec": 124.45,
    "voice": "am_fenrir",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.14042,
        "narrStartRatio": 0.16312,
        "endRatio": 0.2505
      },
      {
        "beatIndex": 1,
        "startRatio": 0.25492,
        "narrStartRatio": 0.27642,
        "endRatio": 0.36882
      },
      {
        "beatIndex": 2,
        "startRatio": 0.37324,
        "narrStartRatio": 0.39152,
        "endRatio": 0.4556
      },
      {
        "beatIndex": 3,
        "startRatio": 0.46002,
        "narrStartRatio": 0.47931,
        "endRatio": 0.5685
      },
      {
        "beatIndex": 4,
        "startRatio": 0.57292,
        "narrStartRatio": 0.59622,
        "endRatio": 0.70731
      },
      {
        "beatIndex": 5,
        "startRatio": 0.71173,
        "narrStartRatio": 0.72981,
        "endRatio": 0.84271
      }
    ]
  },
  "story-samson-strength": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-samson-strength.mp3",
    "durationSec": 132.4,
    "voice": "am_fenrir",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.14898,
        "narrStartRatio": 0.1656,
        "endRatio": 0.25831
      },
      {
        "beatIndex": 1,
        "startRatio": 0.26246,
        "narrStartRatio": 0.28323,
        "endRatio": 0.35253
      },
      {
        "beatIndex": 2,
        "startRatio": 0.35668,
        "narrStartRatio": 0.37727,
        "endRatio": 0.46922
      },
      {
        "beatIndex": 3,
        "startRatio": 0.47338,
        "narrStartRatio": 0.49452,
        "endRatio": 0.59309
      },
      {
        "beatIndex": 4,
        "startRatio": 0.59724,
        "narrStartRatio": 0.61594,
        "endRatio": 0.72205
      },
      {
        "beatIndex": 5,
        "startRatio": 0.72621,
        "narrStartRatio": 0.74358,
        "endRatio": 0.84705
      }
    ]
  },
  "story-david-jonathan": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-david-jonathan.mp3",
    "durationSec": 145.03,
    "voice": "am_michael",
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
  "story-elisha-widow-oil": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-elisha-widow-oil.mp3",
    "durationSec": 127.62,
    "voice": "bf_emma",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.1475,
        "narrStartRatio": 0.17218,
        "endRatio": 0.27816
      },
      {
        "beatIndex": 1,
        "startRatio": 0.28247,
        "narrStartRatio": 0.3093,
        "endRatio": 0.4
      },
      {
        "beatIndex": 2,
        "startRatio": 0.40431,
        "narrStartRatio": 0.42821,
        "endRatio": 0.51773
      },
      {
        "beatIndex": 3,
        "startRatio": 0.52204,
        "narrStartRatio": 0.5428,
        "endRatio": 0.63781
      },
      {
        "beatIndex": 4,
        "startRatio": 0.64212,
        "narrStartRatio": 0.66856,
        "endRatio": 0.76768
      },
      {
        "beatIndex": 5,
        "startRatio": 0.77199,
        "narrStartRatio": 0.79589,
        "endRatio": 0.87855
      }
    ]
  },
  "story-king-josiah-scroll": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-king-josiah-scroll.mp3",
    "durationSec": 135.43,
    "voice": "bm_george",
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
  "story-shadrach-prayer-hezekiah": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-shadrach-prayer-hezekiah.mp3",
    "durationSec": 144.55,
    "voice": "am_michael",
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
  "story-sarah-laughter": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-sarah-laughter.mp3",
    "durationSec": 122.38,
    "voice": "bf_emma",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.13647,
        "narrStartRatio": 0.16486,
        "endRatio": 0.26823
      },
      {
        "beatIndex": 1,
        "startRatio": 0.27273,
        "narrStartRatio": 0.29356,
        "endRatio": 0.39019
      },
      {
        "beatIndex": 2,
        "startRatio": 0.39469,
        "narrStartRatio": 0.42288,
        "endRatio": 0.52993
      },
      {
        "beatIndex": 3,
        "startRatio": 0.53442,
        "narrStartRatio": 0.56037,
        "endRatio": 0.63922
      },
      {
        "beatIndex": 4,
        "startRatio": 0.64372,
        "narrStartRatio": 0.66864,
        "endRatio": 0.74729
      },
      {
        "beatIndex": 5,
        "startRatio": 0.75179,
        "narrStartRatio": 0.77487,
        "endRatio": 0.86394
      }
    ]
  },
  "story-deborah-courage": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-deborah-courage.mp3",
    "durationSec": 120.03,
    "voice": "bf_emma",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.13351,
        "narrStartRatio": 0.15851,
        "endRatio": 0.25932
      },
      {
        "beatIndex": 1,
        "startRatio": 0.2639,
        "narrStartRatio": 0.28765,
        "endRatio": 0.40492
      },
      {
        "beatIndex": 2,
        "startRatio": 0.4095,
        "narrStartRatio": 0.43408,
        "endRatio": 0.52677
      },
      {
        "beatIndex": 3,
        "startRatio": 0.53135,
        "narrStartRatio": 0.55384,
        "endRatio": 0.62404
      },
      {
        "beatIndex": 4,
        "startRatio": 0.62862,
        "narrStartRatio": 0.65361,
        "endRatio": 0.77192
      },
      {
        "beatIndex": 5,
        "startRatio": 0.7765,
        "narrStartRatio": 0.80629,
        "endRatio": 0.88607
      }
    ]
  },
  "story-hannah-prayer": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-hannah-prayer.mp3",
    "durationSec": 137.12,
    "voice": "af_bella",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.13127,
        "narrStartRatio": 0.14986,
        "endRatio": 0.23026
      },
      {
        "beatIndex": 1,
        "startRatio": 0.23428,
        "narrStartRatio": 0.25798,
        "endRatio": 0.36591
      },
      {
        "beatIndex": 2,
        "startRatio": 0.36992,
        "narrStartRatio": 0.38578,
        "endRatio": 0.50264
      },
      {
        "beatIndex": 3,
        "startRatio": 0.50665,
        "narrStartRatio": 0.53181,
        "endRatio": 0.61076
      },
      {
        "beatIndex": 4,
        "startRatio": 0.61477,
        "narrStartRatio": 0.63482,
        "endRatio": 0.74002
      },
      {
        "beatIndex": 5,
        "startRatio": 0.74403,
        "narrStartRatio": 0.77174,
        "endRatio": 0.85889
      }
    ]
  },
  "story-abigail-peacemaker": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-abigail-peacemaker.mp3",
    "durationSec": 127.17,
    "voice": "bf_emma",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.13682,
        "narrStartRatio": 0.16198,
        "endRatio": 0.25595
      },
      {
        "beatIndex": 1,
        "startRatio": 0.26027,
        "narrStartRatio": 0.28425,
        "endRatio": 0.36426
      },
      {
        "beatIndex": 2,
        "startRatio": 0.36859,
        "narrStartRatio": 0.39493,
        "endRatio": 0.50069
      },
      {
        "beatIndex": 3,
        "startRatio": 0.50501,
        "narrStartRatio": 0.53116,
        "endRatio": 0.6324
      },
      {
        "beatIndex": 4,
        "startRatio": 0.63672,
        "narrStartRatio": 0.66228,
        "endRatio": 0.75074
      },
      {
        "beatIndex": 5,
        "startRatio": 0.75506,
        "narrStartRatio": 0.77492,
        "endRatio": 0.85414
      }
    ]
  },
  "story-mary-magdalene": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-mary-magdalene.mp3",
    "durationSec": 119.08,
    "voice": "bf_emma",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.1287,
        "narrStartRatio": 0.15557,
        "endRatio": 0.24879
      },
      {
        "beatIndex": 1,
        "startRatio": 0.25341,
        "narrStartRatio": 0.28029,
        "endRatio": 0.37539
      },
      {
        "beatIndex": 2,
        "startRatio": 0.38001,
        "narrStartRatio": 0.40374,
        "endRatio": 0.48898
      },
      {
        "beatIndex": 3,
        "startRatio": 0.4936,
        "narrStartRatio": 0.51963,
        "endRatio": 0.62398
      },
      {
        "beatIndex": 4,
        "startRatio": 0.6286,
        "narrStartRatio": 0.64938,
        "endRatio": 0.74638
      },
      {
        "beatIndex": 5,
        "startRatio": 0.751,
        "narrStartRatio": 0.77178,
        "endRatio": 0.85786
      }
    ]
  },
  "story-lydia-priscilla": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-lydia-priscilla.mp3",
    "durationSec": 125.7,
    "voice": "bf_emma",
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.13405,
        "narrStartRatio": 0.15851,
        "endRatio": 0.24244
      },
      {
        "beatIndex": 1,
        "startRatio": 0.24682,
        "narrStartRatio": 0.27208,
        "endRatio": 0.37609
      },
      {
        "beatIndex": 2,
        "startRatio": 0.38047,
        "narrStartRatio": 0.40155,
        "endRatio": 0.4821
      },
      {
        "beatIndex": 3,
        "startRatio": 0.48648,
        "narrStartRatio": 0.51531,
        "endRatio": 0.60322
      },
      {
        "beatIndex": 4,
        "startRatio": 0.6076,
        "narrStartRatio": 0.63624,
        "endRatio": 0.73687
      },
      {
        "beatIndex": 5,
        "startRatio": 0.74125,
        "narrStartRatio": 0.76691,
        "endRatio": 0.85481
      }
    ]
  }
};
