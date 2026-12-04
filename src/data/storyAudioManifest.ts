export interface StoryAudioTiming {
  beatIndex: number;
  startRatio: number;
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
    "durationSec": 369.96,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.0518,
        "endRatio": 0.2063
      },
      {
        "beatIndex": 1,
        "startRatio": 0.2063,
        "endRatio": 0.3464
      },
      {
        "beatIndex": 2,
        "startRatio": 0.3464,
        "endRatio": 0.4728
      },
      {
        "beatIndex": 3,
        "startRatio": 0.4728,
        "endRatio": 0.6066
      },
      {
        "beatIndex": 4,
        "startRatio": 0.6066,
        "endRatio": 0.7419
      },
      {
        "beatIndex": 5,
        "startRatio": 0.7419,
        "endRatio": 0.8847
      }
    ]
  },
  "story-david-goliath": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-david-goliath.mp3",
    "durationSec": 352.3,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.0507,
        "endRatio": 0.1955
      },
      {
        "beatIndex": 1,
        "startRatio": 0.1955,
        "endRatio": 0.3394
      },
      {
        "beatIndex": 2,
        "startRatio": 0.3394,
        "endRatio": 0.4988
      },
      {
        "beatIndex": 3,
        "startRatio": 0.4988,
        "endRatio": 0.6271
      },
      {
        "beatIndex": 4,
        "startRatio": 0.6271,
        "endRatio": 0.7787
      },
      {
        "beatIndex": 5,
        "startRatio": 0.7787,
        "endRatio": 0.8895
      }
    ]
  },
  "story-daniel-lions": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-daniel-lions.mp3",
    "durationSec": 337.2,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.0564,
        "endRatio": 0.1852
      },
      {
        "beatIndex": 1,
        "startRatio": 0.1852,
        "endRatio": 0.3237
      },
      {
        "beatIndex": 2,
        "startRatio": 0.3237,
        "endRatio": 0.4881
      },
      {
        "beatIndex": 3,
        "startRatio": 0.4881,
        "endRatio": 0.6163
      },
      {
        "beatIndex": 4,
        "startRatio": 0.6163,
        "endRatio": 0.7518
      },
      {
        "beatIndex": 5,
        "startRatio": 0.7518,
        "endRatio": 0.879
      }
    ]
  },
  "story-good-samaritan": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-good-samaritan.mp3",
    "durationSec": 305.64,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.0571,
        "endRatio": 0.2142
      },
      {
        "beatIndex": 1,
        "startRatio": 0.2142,
        "endRatio": 0.33
      },
      {
        "beatIndex": 2,
        "startRatio": 0.33,
        "endRatio": 0.4654
      },
      {
        "beatIndex": 3,
        "startRatio": 0.4654,
        "endRatio": 0.6108
      },
      {
        "beatIndex": 4,
        "startRatio": 0.6108,
        "endRatio": 0.7244
      },
      {
        "beatIndex": 5,
        "startRatio": 0.7244,
        "endRatio": 0.879
      }
    ]
  },
  "story-prodigal-son": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-prodigal-son.mp3",
    "durationSec": 319.55,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.0544,
        "endRatio": 0.2063
      },
      {
        "beatIndex": 1,
        "startRatio": 0.2063,
        "endRatio": 0.3308
      },
      {
        "beatIndex": 2,
        "startRatio": 0.3308,
        "endRatio": 0.4974
      },
      {
        "beatIndex": 3,
        "startRatio": 0.4974,
        "endRatio": 0.6265
      },
      {
        "beatIndex": 4,
        "startRatio": 0.6265,
        "endRatio": 0.7496
      },
      {
        "beatIndex": 5,
        "startRatio": 0.7496,
        "endRatio": 0.8731
      }
    ]
  },
  "story-red-sea": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-red-sea.mp3",
    "durationSec": 320.66,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.06,
        "endRatio": 0.1832
      },
      {
        "beatIndex": 1,
        "startRatio": 0.1832,
        "endRatio": 0.3327
      },
      {
        "beatIndex": 2,
        "startRatio": 0.3327,
        "endRatio": 0.4992
      },
      {
        "beatIndex": 3,
        "startRatio": 0.4992,
        "endRatio": 0.6182
      },
      {
        "beatIndex": 4,
        "startRatio": 0.6182,
        "endRatio": 0.7574
      },
      {
        "beatIndex": 5,
        "startRatio": 0.7574,
        "endRatio": 0.8838
      }
    ]
  },
  "story-jonah-fish": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-jonah-fish.mp3",
    "durationSec": 317.13,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.0618,
        "endRatio": 0.1964
      },
      {
        "beatIndex": 1,
        "startRatio": 0.1964,
        "endRatio": 0.352
      },
      {
        "beatIndex": 2,
        "startRatio": 0.352,
        "endRatio": 0.4789
      },
      {
        "beatIndex": 3,
        "startRatio": 0.4789,
        "endRatio": 0.6011
      },
      {
        "beatIndex": 4,
        "startRatio": 0.6011,
        "endRatio": 0.7296
      },
      {
        "beatIndex": 5,
        "startRatio": 0.7296,
        "endRatio": 0.8789
      }
    ]
  },
  "story-queen-esther": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-queen-esther.mp3",
    "durationSec": 306.68,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.0623,
        "endRatio": 0.2294
      },
      {
        "beatIndex": 1,
        "startRatio": 0.2294,
        "endRatio": 0.3787
      },
      {
        "beatIndex": 2,
        "startRatio": 0.3787,
        "endRatio": 0.4802
      },
      {
        "beatIndex": 3,
        "startRatio": 0.4802,
        "endRatio": 0.6118
      },
      {
        "beatIndex": 4,
        "startRatio": 0.6118,
        "endRatio": 0.7593
      },
      {
        "beatIndex": 5,
        "startRatio": 0.7593,
        "endRatio": 0.8764
      }
    ]
  },
  "story-feeding-5000": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-feeding-5000.mp3",
    "durationSec": 284.96,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.0699,
        "endRatio": 0.2373
      },
      {
        "beatIndex": 1,
        "startRatio": 0.2373,
        "endRatio": 0.3886
      },
      {
        "beatIndex": 2,
        "startRatio": 0.3886,
        "endRatio": 0.5117
      },
      {
        "beatIndex": 3,
        "startRatio": 0.5117,
        "endRatio": 0.6401
      },
      {
        "beatIndex": 4,
        "startRatio": 0.6401,
        "endRatio": 0.7523
      },
      {
        "beatIndex": 5,
        "startRatio": 0.7523,
        "endRatio": 0.8639
      }
    ]
  },
  "story-parable-sower": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-parable-sower.mp3",
    "durationSec": 287.4,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.0682,
        "endRatio": 0.2123
      },
      {
        "beatIndex": 1,
        "startRatio": 0.2123,
        "endRatio": 0.3262
      },
      {
        "beatIndex": 2,
        "startRatio": 0.3262,
        "endRatio": 0.452
      },
      {
        "beatIndex": 3,
        "startRatio": 0.452,
        "endRatio": 0.5932
      },
      {
        "beatIndex": 4,
        "startRatio": 0.5932,
        "endRatio": 0.7265
      },
      {
        "beatIndex": 5,
        "startRatio": 0.7265,
        "endRatio": 0.8652
      }
    ]
  },
  "story-joseph-coat": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-joseph-coat.mp3",
    "durationSec": 330.64,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.0588,
        "endRatio": 0.2047
      },
      {
        "beatIndex": 1,
        "startRatio": 0.2047,
        "endRatio": 0.3376
      },
      {
        "beatIndex": 2,
        "startRatio": 0.3376,
        "endRatio": 0.4834
      },
      {
        "beatIndex": 3,
        "startRatio": 0.4834,
        "endRatio": 0.6034
      },
      {
        "beatIndex": 4,
        "startRatio": 0.6034,
        "endRatio": 0.7401
      },
      {
        "beatIndex": 5,
        "startRatio": 0.7401,
        "endRatio": 0.8835
      }
    ]
  },
  "story-ruth-naomi": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-ruth-naomi.mp3",
    "durationSec": 303.68,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.0624,
        "endRatio": 0.2272
      },
      {
        "beatIndex": 1,
        "startRatio": 0.2272,
        "endRatio": 0.3533
      },
      {
        "beatIndex": 2,
        "startRatio": 0.3533,
        "endRatio": 0.4945
      },
      {
        "beatIndex": 3,
        "startRatio": 0.4945,
        "endRatio": 0.6378
      },
      {
        "beatIndex": 4,
        "startRatio": 0.6378,
        "endRatio": 0.7507
      },
      {
        "beatIndex": 5,
        "startRatio": 0.7507,
        "endRatio": 0.8842
      }
    ]
  },
  "story-walks-water": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-walks-water.mp3",
    "durationSec": 300.31,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.0661,
        "endRatio": 0.2156
      },
      {
        "beatIndex": 1,
        "startRatio": 0.2156,
        "endRatio": 0.3581
      },
      {
        "beatIndex": 2,
        "startRatio": 0.3581,
        "endRatio": 0.5093
      },
      {
        "beatIndex": 3,
        "startRatio": 0.5093,
        "endRatio": 0.6289
      },
      {
        "beatIndex": 4,
        "startRatio": 0.6289,
        "endRatio": 0.7517
      },
      {
        "beatIndex": 5,
        "startRatio": 0.7517,
        "endRatio": 0.8626
      }
    ]
  },
  "story-lost-sheep": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-lost-sheep.mp3",
    "durationSec": 267.41,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.0713,
        "endRatio": 0.223
      },
      {
        "beatIndex": 1,
        "startRatio": 0.223,
        "endRatio": 0.3577
      },
      {
        "beatIndex": 2,
        "startRatio": 0.3577,
        "endRatio": 0.5026
      },
      {
        "beatIndex": 3,
        "startRatio": 0.5026,
        "endRatio": 0.6233
      },
      {
        "beatIndex": 4,
        "startRatio": 0.6233,
        "endRatio": 0.7318
      },
      {
        "beatIndex": 5,
        "startRatio": 0.7318,
        "endRatio": 0.8632
      }
    ]
  },
  "story-first-christmas": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-first-christmas.mp3",
    "durationSec": 296.86,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.0717,
        "endRatio": 0.2204
      },
      {
        "beatIndex": 1,
        "startRatio": 0.2204,
        "endRatio": 0.3524
      },
      {
        "beatIndex": 2,
        "startRatio": 0.3524,
        "endRatio": 0.4936
      },
      {
        "beatIndex": 3,
        "startRatio": 0.4936,
        "endRatio": 0.6203
      },
      {
        "beatIndex": 4,
        "startRatio": 0.6203,
        "endRatio": 0.7352
      },
      {
        "beatIndex": 5,
        "startRatio": 0.7352,
        "endRatio": 0.8669
      }
    ]
  },
  "story-fiery-furnace": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-fiery-furnace.mp3",
    "durationSec": 259.62,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.0822,
        "endRatio": 0.2193
      },
      {
        "beatIndex": 1,
        "startRatio": 0.2193,
        "endRatio": 0.3557
      },
      {
        "beatIndex": 2,
        "startRatio": 0.3557,
        "endRatio": 0.4944
      },
      {
        "beatIndex": 3,
        "startRatio": 0.4944,
        "endRatio": 0.6
      },
      {
        "beatIndex": 4,
        "startRatio": 0.6,
        "endRatio": 0.7364
      },
      {
        "beatIndex": 5,
        "startRatio": 0.7364,
        "endRatio": 0.8585
      }
    ]
  },
  "story-zacchaeus": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-zacchaeus.mp3",
    "durationSec": 229.2,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.0902,
        "endRatio": 0.2323
      },
      {
        "beatIndex": 1,
        "startRatio": 0.2323,
        "endRatio": 0.3554
      },
      {
        "beatIndex": 2,
        "startRatio": 0.3554,
        "endRatio": 0.4896
      },
      {
        "beatIndex": 3,
        "startRatio": 0.4896,
        "endRatio": 0.6072
      },
      {
        "beatIndex": 4,
        "startRatio": 0.6072,
        "endRatio": 0.7321
      },
      {
        "beatIndex": 5,
        "startRatio": 0.7321,
        "endRatio": 0.8433
      }
    ]
  },
  "story-paul-silas": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-paul-silas.mp3",
    "durationSec": 225.6,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.0896,
        "endRatio": 0.2361
      },
      {
        "beatIndex": 1,
        "startRatio": 0.2361,
        "endRatio": 0.3678
      },
      {
        "beatIndex": 2,
        "startRatio": 0.3678,
        "endRatio": 0.4856
      },
      {
        "beatIndex": 3,
        "startRatio": 0.4856,
        "endRatio": 0.6176
      },
      {
        "beatIndex": 4,
        "startRatio": 0.6176,
        "endRatio": 0.7331
      },
      {
        "beatIndex": 5,
        "startRatio": 0.7331,
        "endRatio": 0.8566
      }
    ]
  },
  "story-wedding-cana": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-wedding-cana.mp3",
    "durationSec": 214.95,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.0983,
        "endRatio": 0.2273
      },
      {
        "beatIndex": 1,
        "startRatio": 0.2273,
        "endRatio": 0.3536
      },
      {
        "beatIndex": 2,
        "startRatio": 0.3536,
        "endRatio": 0.4617
      },
      {
        "beatIndex": 3,
        "startRatio": 0.4617,
        "endRatio": 0.5904
      },
      {
        "beatIndex": 4,
        "startRatio": 0.5904,
        "endRatio": 0.7004
      },
      {
        "beatIndex": 5,
        "startRatio": 0.7004,
        "endRatio": 0.8333
      }
    ]
  },
  "story-jericho-walls": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-jericho-walls.mp3",
    "durationSec": 229.57,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.1023,
        "endRatio": 0.2189
      },
      {
        "beatIndex": 1,
        "startRatio": 0.2189,
        "endRatio": 0.3382
      },
      {
        "beatIndex": 2,
        "startRatio": 0.3382,
        "endRatio": 0.4819
      },
      {
        "beatIndex": 3,
        "startRatio": 0.4819,
        "endRatio": 0.6004
      },
      {
        "beatIndex": 4,
        "startRatio": 0.6004,
        "endRatio": 0.7355
      },
      {
        "beatIndex": 5,
        "startRatio": 0.7355,
        "endRatio": 0.8501
      }
    ]
  },
  "story-solomon-wisdom": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-solomon-wisdom.mp3",
    "durationSec": 210.26,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.0835,
        "endRatio": 0.2085
      },
      {
        "beatIndex": 1,
        "startRatio": 0.2085,
        "endRatio": 0.3652
      },
      {
        "beatIndex": 2,
        "startRatio": 0.3652,
        "endRatio": 0.4908
      },
      {
        "beatIndex": 3,
        "startRatio": 0.4908,
        "endRatio": 0.629
      },
      {
        "beatIndex": 4,
        "startRatio": 0.629,
        "endRatio": 0.7264
      },
      {
        "beatIndex": 5,
        "startRatio": 0.7264,
        "endRatio": 0.8543
      }
    ]
  },
  "story-elijah-carmel": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-elijah-carmel.mp3",
    "durationSec": 189.48,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.0902,
        "endRatio": 0.2183
      },
      {
        "beatIndex": 1,
        "startRatio": 0.2183,
        "endRatio": 0.3427
      },
      {
        "beatIndex": 2,
        "startRatio": 0.3427,
        "endRatio": 0.4725
      },
      {
        "beatIndex": 3,
        "startRatio": 0.4725,
        "endRatio": 0.5956
      },
      {
        "beatIndex": 4,
        "startRatio": 0.5956,
        "endRatio": 0.7186
      },
      {
        "beatIndex": 5,
        "startRatio": 0.7186,
        "endRatio": 0.8402
      }
    ]
  },
  "story-abraham-stars": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-abraham-stars.mp3",
    "durationSec": 202.39,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.0878,
        "endRatio": 0.2361
      },
      {
        "beatIndex": 1,
        "startRatio": 0.2361,
        "endRatio": 0.3622
      },
      {
        "beatIndex": 2,
        "startRatio": 0.3622,
        "endRatio": 0.4888
      },
      {
        "beatIndex": 3,
        "startRatio": 0.4888,
        "endRatio": 0.5997
      },
      {
        "beatIndex": 4,
        "startRatio": 0.5997,
        "endRatio": 0.732
      },
      {
        "beatIndex": 5,
        "startRatio": 0.732,
        "endRatio": 0.8405
      }
    ]
  },
  "story-road-emmaus": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-road-emmaus.mp3",
    "durationSec": 177.12,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.0922,
        "endRatio": 0.2313
      },
      {
        "beatIndex": 1,
        "startRatio": 0.2313,
        "endRatio": 0.3581
      },
      {
        "beatIndex": 2,
        "startRatio": 0.3581,
        "endRatio": 0.4807
      },
      {
        "beatIndex": 3,
        "startRatio": 0.4807,
        "endRatio": 0.5977
      },
      {
        "beatIndex": 4,
        "startRatio": 0.5977,
        "endRatio": 0.706
      },
      {
        "beatIndex": 5,
        "startRatio": 0.706,
        "endRatio": 0.8256
      }
    ]
  },
  "story-creation-eden": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-creation-eden.mp3",
    "durationSec": 168.65,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.1222,
        "endRatio": 0.2494
      },
      {
        "beatIndex": 1,
        "startRatio": 0.2494,
        "endRatio": 0.369
      },
      {
        "beatIndex": 2,
        "startRatio": 0.369,
        "endRatio": 0.4822
      },
      {
        "beatIndex": 3,
        "startRatio": 0.4822,
        "endRatio": 0.6045
      },
      {
        "beatIndex": 4,
        "startRatio": 0.6045,
        "endRatio": 0.7371
      },
      {
        "beatIndex": 5,
        "startRatio": 0.7371,
        "endRatio": 0.8607
      }
    ]
  },
  "story-burning-bush": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-burning-bush.mp3",
    "durationSec": 155.56,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.1177,
        "endRatio": 0.2382
      },
      {
        "beatIndex": 1,
        "startRatio": 0.2382,
        "endRatio": 0.3554
      },
      {
        "beatIndex": 2,
        "startRatio": 0.3554,
        "endRatio": 0.4783
      },
      {
        "beatIndex": 3,
        "startRatio": 0.4783,
        "endRatio": 0.5974
      },
      {
        "beatIndex": 4,
        "startRatio": 0.5974,
        "endRatio": 0.7319
      },
      {
        "beatIndex": 5,
        "startRatio": 0.7319,
        "endRatio": 0.8482
      }
    ]
  },
  "story-empty-tomb": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-empty-tomb.mp3",
    "durationSec": 147.17,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.1133,
        "endRatio": 0.2603
      },
      {
        "beatIndex": 1,
        "startRatio": 0.2603,
        "endRatio": 0.3822
      },
      {
        "beatIndex": 2,
        "startRatio": 0.3822,
        "endRatio": 0.514
      },
      {
        "beatIndex": 3,
        "startRatio": 0.514,
        "endRatio": 0.6302
      },
      {
        "beatIndex": 4,
        "startRatio": 0.6302,
        "endRatio": 0.762
      },
      {
        "beatIndex": 5,
        "startRatio": 0.762,
        "endRatio": 0.8687
      }
    ]
  },
  "story-pentecost": {
    "url": "https://pub-b521244d963e491aa70558f42bce419f.r2.dev/stories/story-pentecost.mp3",
    "durationSec": 133.25,
    "timings": [
      {
        "beatIndex": 0,
        "startRatio": 0.1403,
        "endRatio": 0.253
      },
      {
        "beatIndex": 1,
        "startRatio": 0.253,
        "endRatio": 0.3548
      },
      {
        "beatIndex": 2,
        "startRatio": 0.3548,
        "endRatio": 0.4521
      },
      {
        "beatIndex": 3,
        "startRatio": 0.4521,
        "endRatio": 0.549
      },
      {
        "beatIndex": 4,
        "startRatio": 0.549,
        "endRatio": 0.6738
      },
      {
        "beatIndex": 5,
        "startRatio": 0.6738,
        "endRatio": 0.8141
      }
    ]
  }
};
