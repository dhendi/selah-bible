export interface StoryAudioTiming {
  beatIndex: number;
  startRatio: number;
  narrStartRatio: number;
  endRatio: number;
}

export interface StoryAudioEntry {
  url: string;
  durationSec: number;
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
  }
};
