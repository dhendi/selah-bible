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
  "story-nicodemus": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-nicodemus.mp3",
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
  "story-woman-well": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-woman-well.mp3",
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
  "story-paralytic-roof": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-paralytic-roof.mp3",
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
  "story-jairus-daughter": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-jairus-daughter.mp3",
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
  "story-centurion-faith": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-centurion-faith.mp3",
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
  "story-clears-temple": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-clears-temple.mp3",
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
  "story-mary-martha": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-mary-martha.mp3",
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
  "story-ten-lepers": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-ten-lepers.mp3",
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
  "story-blind-bartimaeus": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-blind-bartimaeus.mp3",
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
  "story-peter-restored": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-peter-restored.mp3",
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
  "story-doubting-thomas": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-doubting-thomas.mp3",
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
  "story-saul-damascus": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-saul-damascus.mp3",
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
  "story-peter-cornelius": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-peter-cornelius.mp3",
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
  "story-peter-prison-escape": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-peter-prison-escape.mp3",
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
  "story-paul-shipwreck": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-paul-shipwreck.mp3",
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
  "story-baby-moses": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-baby-moses.mp3",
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
  "story-gideon-300": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-gideon-300.mp3",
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
  "story-samuel-voice": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-samuel-voice.mp3",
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
  "story-naaman-jordan": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-naaman-jordan.mp3",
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
  "story-nehemiah-walls": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-nehemiah-walls.mp3",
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
  "story-mustard-pearl": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-mustard-pearl.mp3",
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
  "story-unforgiving-servant": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-unforgiving-servant.mp3",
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
  "story-workers-vineyard": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-workers-vineyard.mp3",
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
  "story-rich-fool": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-rich-fool.mp3",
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
  "story-lost-coin": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-lost-coin.mp3",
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
  "story-persistent-widow": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-persistent-widow.mp3",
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
  "story-wise-foolish-builders": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-wise-foolish-builders.mp3",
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
  "story-wheat-weeds": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-wheat-weeds.mp3",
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
  "story-great-banquet": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-great-banquet.mp3",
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
  "story-rich-man-lazarus": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-rich-man-lazarus.mp3",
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
  "story-philip-nathanael": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-philip-nathanael.mp3",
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
  "story-tower-babel": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-tower-babel.mp3",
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
  "story-samson-strength": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-samson-strength.mp3",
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
  "story-david-jonathan": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-david-jonathan.mp3",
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
  "story-elisha-widow-oil": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-elisha-widow-oil.mp3",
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
  "story-king-josiah-scroll": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-king-josiah-scroll.mp3",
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
  "story-shadrach-prayer-hezekiah": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-shadrach-prayer-hezekiah.mp3",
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
  "story-sarah-laughter": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-sarah-laughter.mp3",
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
  "story-deborah-courage": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-deborah-courage.mp3",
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
  "story-hannah-prayer": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-hannah-prayer.mp3",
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
  "story-abigail-peacemaker": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-abigail-peacemaker.mp3",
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
  "story-mary-magdalene": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-mary-magdalene.mp3",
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
  "story-lydia-priscilla": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-lydia-priscilla.mp3",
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
  }
};
