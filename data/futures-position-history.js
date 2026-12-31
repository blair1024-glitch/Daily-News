/**
 * futures-position-history.js — 三大法人臺股期貨（TX）多空未平倉歷史，
 * 由 GitHub Actions 自動產生與增補，請勿手動編輯。
 * 產生器：scripts/fetch-futures-position.mjs
 * 來源：臺灣期貨交易所「三大法人-區分各期貨契約-依日期」
 *   （futContractsDateDown，臺股期貨/TX契約；身份別=外資及陸資／投信／自營商）
 *
 * longOi / shortOi 為未沖銷契約（未平倉）口數，netOi = longOi − shortOi，
 * 正值代表三大法人該類別當天淨多單、負值代表淨空單。
 */
window.FUTURES_POSITION_HISTORY = {
  "note": "資料來源：臺灣期貨交易所「三大法人-區分各期貨契約-依日期」（臺股期貨 TX）",
  "points": [
    {
      "date8": "20260825",
      "date": "8/25",
      "foreign": {
        "longOi": 5030,
        "shortOi": 90410,
        "netOi": -85380,
        "longVol": 48591,
        "shortVol": 50471
      },
      "trust": {
        "longOi": 79638,
        "shortOi": 3329,
        "netOi": 76309,
        "longVol": 511,
        "shortVol": 10
      },
      "dealer": {
        "longOi": 5693,
        "shortOi": 3192,
        "netOi": 2501,
        "longVol": 3914,
        "shortVol": 3622
      }
    },
    {
      "date8": "20260826",
      "date": "8/26",
      "foreign": {
        "longOi": 8657,
        "shortOi": 92311,
        "netOi": -83654,
        "longVol": 49322,
        "shortVol": 47663
      },
      "trust": {
        "longOi": 81249,
        "shortOi": 3206,
        "netOi": 78043,
        "longVol": 1861,
        "shortVol": 127
      },
      "dealer": {
        "longOi": 3499,
        "shortOi": 3920,
        "netOi": -421,
        "longVol": 3156,
        "shortVol": 5822
      }
    },
    {
      "date8": "20260827",
      "date": "8/27",
      "foreign": {
        "longOi": 6963,
        "shortOi": 91799,
        "netOi": -84836,
        "longVol": 42656,
        "shortVol": 43804
      },
      "trust": {
        "longOi": 80120,
        "shortOi": 3286,
        "netOi": 76834,
        "longVol": 143,
        "shortVol": 1352
      },
      "dealer": {
        "longOi": 4142,
        "shortOi": 3766,
        "netOi": 376,
        "longVol": 4250,
        "shortVol": 3456
      }
    },
    {
      "date8": "20260828",
      "date": "8/28",
      "foreign": {
        "longOi": 8732,
        "shortOi": 92387,
        "netOi": -83655,
        "longVol": 41057,
        "shortVol": 39920
      },
      "trust": {
        "longOi": 80036,
        "shortOi": 3284,
        "netOi": 76752,
        "longVol": 39,
        "shortVol": 121
      },
      "dealer": {
        "longOi": 3992,
        "shortOi": 3335,
        "netOi": 657,
        "longVol": 3568,
        "shortVol": 3273
      }
    },
    {
      "date8": "20260831",
      "date": "8/31",
      "foreign": {
        "longOi": 8105,
        "shortOi": 91075,
        "netOi": -82970,
        "longVol": 52523,
        "shortVol": 51811
      },
      "trust": {
        "longOi": 79165,
        "shortOi": 3287,
        "netOi": 75878,
        "longVol": 18,
        "shortVol": 892
      },
      "dealer": {
        "longOi": 4825,
        "shortOi": 3216,
        "netOi": 1609,
        "longVol": 4485,
        "shortVol": 3512
      }
    },
    {
      "date8": "20260901",
      "date": "9/1",
      "foreign": {
        "longOi": 9797,
        "shortOi": 88503,
        "netOi": -78706,
        "longVol": 48596,
        "shortVol": 44345
      },
      "trust": {
        "longOi": 79188,
        "shortOi": 3161,
        "netOi": 76027,
        "longVol": 488,
        "shortVol": 339
      },
      "dealer": {
        "longOi": 3092,
        "shortOi": 4082,
        "netOi": -990,
        "longVol": 4757,
        "shortVol": 7162
      }
    },
    {
      "date8": "20260902",
      "date": "9/2",
      "foreign": {
        "longOi": 6686,
        "shortOi": 92015,
        "netOi": -85329,
        "longVol": 45798,
        "shortVol": 50837
      },
      "trust": {
        "longOi": 78292,
        "shortOi": 3230,
        "netOi": 75062,
        "longVol": 72,
        "shortVol": 1037
      },
      "dealer": {
        "longOi": 4543,
        "shortOi": 3434,
        "netOi": 1109,
        "longVol": 6296,
        "shortVol": 4076
      }
    },
    {
      "date8": "20260903",
      "date": "9/3",
      "foreign": {
        "longOi": 7604,
        "shortOi": 89179,
        "netOi": -81575,
        "longVol": 49814,
        "shortVol": 46110
      },
      "trust": {
        "longOi": 77604,
        "shortOi": 3215,
        "netOi": 74389,
        "longVol": 20,
        "shortVol": 693
      },
      "dealer": {
        "longOi": 4590,
        "shortOi": 3456,
        "netOi": 1134,
        "longVol": 3855,
        "shortVol": 3759
      }
    },
    {
      "date8": "20260904",
      "date": "9/4",
      "foreign": {
        "longOi": 8153,
        "shortOi": 90542,
        "netOi": -82389,
        "longVol": 49464,
        "shortVol": 50344
      },
      "trust": {
        "longOi": 79274,
        "shortOi": 3100,
        "netOi": 76174,
        "longVol": 1823,
        "shortVol": 38
      },
      "dealer": {
        "longOi": 3338,
        "shortOi": 4035,
        "netOi": -697,
        "longVol": 2970,
        "shortVol": 4826
      }
    },
    {
      "date8": "20260907",
      "date": "9/7",
      "foreign": {
        "longOi": 10793,
        "shortOi": 90192,
        "netOi": -79399,
        "longVol": 44188,
        "shortVol": 42844
      },
      "trust": {
        "longOi": 78538,
        "shortOi": 3092,
        "netOi": 75446,
        "longVol": 354,
        "shortVol": 1082
      },
      "dealer": {
        "longOi": 2735,
        "shortOi": 4780,
        "netOi": -2045,
        "longVol": 4688,
        "shortVol": 6034
      }
    },
    {
      "date8": "20260908",
      "date": "9/8",
      "foreign": {
        "longOi": 10316,
        "shortOi": 92578,
        "netOi": -82262,
        "longVol": 30614,
        "shortVol": 33385
      },
      "trust": {
        "longOi": 77729,
        "shortOi": 3131,
        "netOi": 74598,
        "longVol": 1668,
        "shortVol": 2516
      },
      "dealer": {
        "longOi": 3608,
        "shortOi": 3788,
        "netOi": -180,
        "longVol": 4821,
        "shortVol": 3029
      }
    },
    {
      "date8": "20260909",
      "date": "9/9",
      "foreign": {
        "longOi": 10526,
        "shortOi": 91592,
        "netOi": -81066,
        "longVol": 47975,
        "shortVol": 46811
      },
      "trust": {
        "longOi": 77969,
        "shortOi": 3150,
        "netOi": 74819,
        "longVol": 2582,
        "shortVol": 2361
      },
      "dealer": {
        "longOi": 3336,
        "shortOi": 3712,
        "netOi": -376,
        "longVol": 4523,
        "shortVol": 4707
      }
    },
    {
      "date8": "20260910",
      "date": "9/10",
      "foreign": {
        "longOi": 8264,
        "shortOi": 92182,
        "netOi": -83918,
        "longVol": 46008,
        "shortVol": 48057
      },
      "trust": {
        "longOi": 77635,
        "shortOi": 3152,
        "netOi": 74483,
        "longVol": 2243,
        "shortVol": 2579
      },
      "dealer": {
        "longOi": 5007,
        "shortOi": 3628,
        "netOi": 1379,
        "longVol": 5462,
        "shortVol": 3819
      }
    },
    {
      "date8": "20260911",
      "date": "9/11",
      "foreign": {
        "longOi": 8242,
        "shortOi": 93309,
        "netOi": -85067,
        "longVol": 56372,
        "shortVol": 56740
      },
      "trust": {
        "longOi": 77818,
        "shortOi": 3131,
        "netOi": 74687,
        "longVol": 6092,
        "shortVol": 5888
      },
      "dealer": {
        "longOi": 6359,
        "shortOi": 3557,
        "netOi": 2802,
        "longVol": 7854,
        "shortVol": 6474
      }
    },
    {
      "date8": "20260914",
      "date": "9/14",
      "foreign": {
        "longOi": 9490,
        "shortOi": 92148,
        "netOi": -82658,
        "longVol": 93734,
        "shortVol": 91421
      },
      "trust": {
        "longOi": 77583,
        "shortOi": 3135,
        "netOi": 74448,
        "longVol": 37807,
        "shortVol": 38046
      },
      "dealer": {
        "longOi": 5427,
        "shortOi": 3467,
        "netOi": 1960,
        "longVol": 9841,
        "shortVol": 10690
      }
    },
    {
      "date8": "20260915",
      "date": "9/15",
      "foreign": {
        "longOi": 10863,
        "shortOi": 94086,
        "netOi": -83223,
        "longVol": 83679,
        "shortVol": 84272
      },
      "trust": {
        "longOi": 75600,
        "shortOi": 3183,
        "netOi": 72417,
        "longVol": 29367,
        "shortVol": 31398
      },
      "dealer": {
        "longOi": 4944,
        "shortOi": 3365,
        "netOi": 1579,
        "longVol": 7163,
        "shortVol": 7528
      }
    },
    {
      "date8": "20260916",
      "date": "9/16",
      "foreign": {
        "longOi": 7805,
        "shortOi": 84156,
        "netOi": -76351,
        "longVol": 53295,
        "shortVol": 50697
      },
      "trust": {
        "longOi": 76175,
        "shortOi": 3129,
        "netOi": 73046,
        "longVol": 1560,
        "shortVol": 931
      },
      "dealer": {
        "longOi": 2842,
        "shortOi": 3017,
        "netOi": -175,
        "longVol": 6716,
        "shortVol": 7506
      }
    },
    {
      "date8": "20260917",
      "date": "9/17",
      "foreign": {
        "longOi": 8161,
        "shortOi": 86835,
        "netOi": -78674,
        "longVol": 46240,
        "shortVol": 48514
      },
      "trust": {
        "longOi": 77058,
        "shortOi": 3032,
        "netOi": 74026,
        "longVol": 1030,
        "shortVol": 50
      },
      "dealer": {
        "longOi": 3092,
        "shortOi": 3779,
        "netOi": -687,
        "longVol": 3695,
        "shortVol": 4139
      }
    },
    {
      "date8": "20260918",
      "date": "9/18",
      "foreign": {
        "longOi": 10323,
        "shortOi": 86433,
        "netOi": -76110,
        "longVol": 39435,
        "shortVol": 36914
      },
      "trust": {
        "longOi": 78053,
        "shortOi": 2943,
        "netOi": 75110,
        "longVol": 1187,
        "shortVol": 103
      },
      "dealer": {
        "longOi": 2183,
        "shortOi": 5375,
        "netOi": -3192,
        "longVol": 3420,
        "shortVol": 5857
      }
    },
    {
      "date8": "20260921",
      "date": "9/21",
      "foreign": {
        "longOi": 10318,
        "shortOi": 84399,
        "netOi": -74081,
        "longVol": 33783,
        "shortVol": 31749
      },
      "trust": {
        "longOi": 76936,
        "shortOi": 2917,
        "netOi": 74019,
        "longVol": 112,
        "shortVol": 1203
      },
      "dealer": {
        "longOi": 2199,
        "shortOi": 5553,
        "netOi": -3354,
        "longVol": 3731,
        "shortVol": 3869
      }
    },
    {
      "date8": "20260922",
      "date": "9/22",
      "foreign": {
        "longOi": 10740,
        "shortOi": 86308,
        "netOi": -75568,
        "longVol": 33568,
        "shortVol": 35050
      },
      "trust": {
        "longOi": 76891,
        "shortOi": 2914,
        "netOi": 73977,
        "longVol": 75,
        "shortVol": 117
      },
      "dealer": {
        "longOi": 2314,
        "shortOi": 5772,
        "netOi": -3458,
        "longVol": 3128,
        "shortVol": 3234
      }
    },
    {
      "date8": "20260923",
      "date": "9/23",
      "foreign": {
        "longOi": 10855,
        "shortOi": 86939,
        "netOi": -76084,
        "longVol": 36860,
        "shortVol": 37378
      },
      "trust": {
        "longOi": 76472,
        "shortOi": 2913,
        "netOi": 73559,
        "longVol": 15,
        "shortVol": 433
      },
      "dealer": {
        "longOi": 2381,
        "shortOi": 5437,
        "netOi": -3056,
        "longVol": 3676,
        "shortVol": 3235
      }
    },
    {
      "date8": "20260924",
      "date": "9/24",
      "foreign": {
        "longOi": 9675,
        "shortOi": 86706,
        "netOi": -77031,
        "longVol": 36223,
        "shortVol": 37132
      },
      "trust": {
        "longOi": 75780,
        "shortOi": 2916,
        "netOi": 72864,
        "longVol": 125,
        "shortVol": 820
      },
      "dealer": {
        "longOi": 3312,
        "shortOi": 4832,
        "netOi": -1520,
        "longVol": 4020,
        "shortVol": 2570
      }
    },
    {
      "date8": "20260929",
      "date": "9/29",
      "foreign": {
        "longOi": 8788,
        "shortOi": 87817,
        "netOi": -79029,
        "longVol": 42631,
        "shortVol": 43640
      },
      "trust": {
        "longOi": 75767,
        "shortOi": 2955,
        "netOi": 72812,
        "longVol": 68,
        "shortVol": 120
      },
      "dealer": {
        "longOi": 3465,
        "shortOi": 3953,
        "netOi": -488,
        "longVol": 4255,
        "shortVol": 3274
      }
    },
    {
      "date8": "20260930",
      "date": "9/30",
      "foreign": {
        "longOi": 12351,
        "shortOi": 90502,
        "netOi": -78151,
        "longVol": 42583,
        "shortVol": 41737
      },
      "trust": {
        "longOi": 76739,
        "shortOi": 2900,
        "netOi": 73839,
        "longVol": 1036,
        "shortVol": 9
      },
      "dealer": {
        "longOi": 3182,
        "shortOi": 4252,
        "netOi": -1070,
        "longVol": 3841,
        "shortVol": 4377
      }
    },
    {
      "date8": "20261001",
      "date": "10/1",
      "foreign": {
        "longOi": 12373,
        "shortOi": 91927,
        "netOi": -79554,
        "longVol": 35309,
        "shortVol": 36698
      },
      "trust": {
        "longOi": 77476,
        "shortOi": 2861,
        "netOi": 74615,
        "longVol": 798,
        "shortVol": 22
      },
      "dealer": {
        "longOi": 3251,
        "shortOi": 4691,
        "netOi": -1440,
        "longVol": 3020,
        "shortVol": 3375
      }
    },
    {
      "date8": "20261002",
      "date": "10/2",
      "foreign": {
        "longOi": 11893,
        "shortOi": 92197,
        "netOi": -80304,
        "longVol": 39654,
        "shortVol": 40456
      },
      "trust": {
        "longOi": 77530,
        "shortOi": 2861,
        "netOi": 74669,
        "longVol": 111,
        "shortVol": 57
      },
      "dealer": {
        "longOi": 3340,
        "shortOi": 4346,
        "netOi": -1006,
        "longVol": 3841,
        "shortVol": 3413
      }
    },
    {
      "date8": "20261005",
      "date": "10/5",
      "foreign": {
        "longOi": 14760,
        "shortOi": 91764,
        "netOi": -77004,
        "longVol": 43262,
        "shortVol": 39967
      },
      "trust": {
        "longOi": 77893,
        "shortOi": 2749,
        "netOi": 75144,
        "longVol": 579,
        "shortVol": 104
      },
      "dealer": {
        "longOi": 2810,
        "shortOi": 4965,
        "netOi": -2155,
        "longVol": 4841,
        "shortVol": 5844
      }
    },
    {
      "date8": "20261006",
      "date": "10/6",
      "foreign": {
        "longOi": 12968,
        "shortOi": 92485,
        "netOi": -79517,
        "longVol": 28633,
        "shortVol": 31112
      },
      "trust": {
        "longOi": 78956,
        "shortOi": 2748,
        "netOi": 76208,
        "longVol": 1099,
        "shortVol": 35
      },
      "dealer": {
        "longOi": 3067,
        "shortOi": 4951,
        "netOi": -1884,
        "longVol": 3339,
        "shortVol": 3096
      }
    },
    {
      "date8": "20261007",
      "date": "10/7",
      "foreign": {
        "longOi": 13545,
        "shortOi": 92646,
        "netOi": -79101,
        "longVol": 27005,
        "shortVol": 26597
      },
      "trust": {
        "longOi": 79016,
        "shortOi": 2748,
        "netOi": 76268,
        "longVol": 150,
        "shortVol": 90
      },
      "dealer": {
        "longOi": 2833,
        "shortOi": 5086,
        "netOi": -2253,
        "longVol": 2684,
        "shortVol": 3099
      }
    },
    {
      "date8": "20261008",
      "date": "10/8",
      "foreign": {
        "longOi": 11389,
        "shortOi": 94583,
        "netOi": -83194,
        "longVol": 34332,
        "shortVol": 38380
      },
      "trust": {
        "longOi": 79091,
        "shortOi": 2752,
        "netOi": 76339,
        "longVol": 350,
        "shortVol": 279
      },
      "dealer": {
        "longOi": 3930,
        "shortOi": 4464,
        "netOi": -534,
        "longVol": 4907,
        "shortVol": 3088
      }
    },
    {
      "date8": "20261012",
      "date": "10/12",
      "foreign": {
        "longOi": 11899,
        "shortOi": 94705,
        "netOi": -82806,
        "longVol": 47775,
        "shortVol": 47132
      },
      "trust": {
        "longOi": 79560,
        "shortOi": 2712,
        "netOi": 76848,
        "longVol": 2063,
        "shortVol": 1554
      },
      "dealer": {
        "longOi": 4783,
        "shortOi": 4636,
        "netOi": 147,
        "longVol": 5473,
        "shortVol": 4806
      }
    },
    {
      "date8": "20261013",
      "date": "10/13",
      "foreign": {
        "longOi": 10640,
        "shortOi": 97879,
        "netOi": -87239,
        "longVol": 43511,
        "shortVol": 47878
      },
      "trust": {
        "longOi": 80555,
        "shortOi": 2717,
        "netOi": 77838,
        "longVol": 1192,
        "shortVol": 202
      },
      "dealer": {
        "longOi": 5311,
        "shortOi": 3820,
        "netOi": 1491,
        "longVol": 9429,
        "shortVol": 8235
      }
    },
    {
      "date8": "20261014",
      "date": "10/14",
      "foreign": {
        "longOi": 11352,
        "shortOi": 98166,
        "netOi": -86814,
        "longVol": 39351,
        "shortVol": 38613
      },
      "trust": {
        "longOi": 81091,
        "shortOi": 2674,
        "netOi": 78417,
        "longVol": 1339,
        "shortVol": 760
      },
      "dealer": {
        "longOi": 6449,
        "shortOi": 4135,
        "netOi": 2314,
        "longVol": 5972,
        "shortVol": 5076
      }
    },
    {
      "date8": "20261015",
      "date": "10/15",
      "foreign": {
        "longOi": 9171,
        "shortOi": 106753,
        "netOi": -97582,
        "longVol": 67510,
        "shortVol": 77347
      },
      "trust": {
        "longOi": 81728,
        "shortOi": 2799,
        "netOi": 78929,
        "longVol": 2783,
        "shortVol": 2271
      },
      "dealer": {
        "longOi": 10619,
        "shortOi": 3725,
        "netOi": 6894,
        "longVol": 16318,
        "shortVol": 11820
      }
    },
    {
      "date8": "20261016",
      "date": "10/16",
      "foreign": {
        "longOi": 9812,
        "shortOi": 103487,
        "netOi": -93675,
        "longVol": 67924,
        "shortVol": 64083
      },
      "trust": {
        "longOi": 85208,
        "shortOi": 2744,
        "netOi": 82464,
        "longVol": 9852,
        "shortVol": 6317
      },
      "dealer": {
        "longOi": 7760,
        "shortOi": 4563,
        "netOi": 3197,
        "longVol": 7101,
        "shortVol": 10778
      }
    },
    {
      "date8": "20261019",
      "date": "10/19",
      "foreign": {
        "longOi": 11962,
        "shortOi": 103107,
        "netOi": -91145,
        "longVol": 101671,
        "shortVol": 99130
      },
      "trust": {
        "longOi": 86878,
        "shortOi": 2778,
        "netOi": 84100,
        "longVol": 42112,
        "shortVol": 40536
      },
      "dealer": {
        "longOi": 7200,
        "shortOi": 4371,
        "netOi": 2829,
        "longVol": 12961,
        "shortVol": 13158
      }
    },
    {
      "date8": "20261020",
      "date": "10/20",
      "foreign": {
        "longOi": 11524,
        "shortOi": 101272,
        "netOi": -89748,
        "longVol": 95138,
        "shortVol": 93688
      },
      "trust": {
        "longOi": 87171,
        "shortOi": 2782,
        "netOi": 84389,
        "longVol": 35516,
        "shortVol": 35227
      },
      "dealer": {
        "longOi": 7105,
        "shortOi": 4405,
        "netOi": 2700,
        "longVol": 10196,
        "shortVol": 8675
      }
    },
    {
      "date8": "20261021",
      "date": "10/21",
      "foreign": {
        "longOi": 9410,
        "shortOi": 95482,
        "netOi": -86072,
        "longVol": 54619,
        "shortVol": 53557
      },
      "trust": {
        "longOi": 86485,
        "shortOi": 2707,
        "netOi": 83778,
        "longVol": 1737,
        "shortVol": 271
      },
      "dealer": {
        "longOi": 5149,
        "shortOi": 3433,
        "netOi": 1716,
        "longVol": 8699,
        "shortVol": 11005
      }
    },
    {
      "date8": "20261022",
      "date": "10/22",
      "foreign": {
        "longOi": 8126,
        "shortOi": 95423,
        "netOi": -87297,
        "longVol": 50162,
        "shortVol": 51383
      },
      "trust": {
        "longOi": 86375,
        "shortOi": 2774,
        "netOi": 83601,
        "longVol": 568,
        "shortVol": 745
      },
      "dealer": {
        "longOi": 6399,
        "shortOi": 3139,
        "netOi": 3260,
        "longVol": 5489,
        "shortVol": 3924
      }
    },
    {
      "date8": "20261027",
      "date": "10/27",
      "foreign": {
        "longOi": 9755,
        "shortOi": 95798,
        "netOi": -86043,
        "longVol": 59401,
        "shortVol": 58180
      },
      "trust": {
        "longOi": 87803,
        "shortOi": 2751,
        "netOi": 85052,
        "longVol": 1554,
        "shortVol": 103
      },
      "dealer": {
        "longOi": 5615,
        "shortOi": 4161,
        "netOi": 1454,
        "longVol": 5810,
        "shortVol": 7604
      }
    },
    {
      "date8": "20261028",
      "date": "10/28",
      "foreign": {
        "longOi": 10510,
        "shortOi": 95427,
        "netOi": -84917,
        "longVol": 40386,
        "shortVol": 39336
      },
      "trust": {
        "longOi": 89821,
        "shortOi": 2642,
        "netOi": 87179,
        "longVol": 2144,
        "shortVol": 17
      },
      "dealer": {
        "longOi": 4719,
        "shortOi": 4236,
        "netOi": 483,
        "longVol": 4002,
        "shortVol": 4966
      }
    },
    {
      "date8": "20261029",
      "date": "10/29",
      "foreign": {
        "longOi": 8362,
        "shortOi": 97884,
        "netOi": -89522,
        "longVol": 48741,
        "shortVol": 53346
      },
      "trust": {
        "longOi": 89920,
        "shortOi": 2702,
        "netOi": 87218,
        "longVol": 578,
        "shortVol": 539
      },
      "dealer": {
        "longOi": 5606,
        "shortOi": 4095,
        "netOi": 1511,
        "longVol": 5353,
        "shortVol": 4361
      }
    },
    {
      "date8": "20261030",
      "date": "10/30",
      "foreign": {
        "longOi": 6528,
        "shortOi": 98769,
        "netOi": -92241,
        "longVol": 61741,
        "shortVol": 63521
      },
      "trust": {
        "longOi": 92025,
        "shortOi": 2814,
        "netOi": 89211,
        "longVol": 2233,
        "shortVol": 240
      },
      "dealer": {
        "longOi": 6106,
        "shortOi": 4370,
        "netOi": 1736,
        "longVol": 10424,
        "shortVol": 10319
      }
    },
    {
      "date8": "20261102",
      "date": "11/2",
      "foreign": {
        "longOi": 8952,
        "shortOi": 98331,
        "netOi": -89379,
        "longVol": 57787,
        "shortVol": 54986
      },
      "trust": {
        "longOi": 91953,
        "shortOi": 2814,
        "netOi": 89139,
        "longVol": 121,
        "shortVol": 193
      },
      "dealer": {
        "longOi": 5640,
        "shortOi": 4333,
        "netOi": 1307,
        "longVol": 4663,
        "shortVol": 5120
      }
    },
    {
      "date8": "20261103",
      "date": "11/3",
      "foreign": {
        "longOi": 10506,
        "shortOi": 102318,
        "netOi": -91812,
        "longVol": 68904,
        "shortVol": 71286
      },
      "trust": {
        "longOi": 89985,
        "shortOi": 2987,
        "netOi": 86998,
        "longVol": 82,
        "shortVol": 2223
      },
      "dealer": {
        "longOi": 7540,
        "shortOi": 3564,
        "netOi": 3976,
        "longVol": 9523,
        "shortVol": 6898
      }
    },
    {
      "date8": "20261104",
      "date": "11/4",
      "foreign": {
        "longOi": 11103,
        "shortOi": 104750,
        "netOi": -93647,
        "longVol": 93663,
        "shortVol": 95523
      },
      "trust": {
        "longOi": 92491,
        "shortOi": 2991,
        "netOi": 89500,
        "longVol": 2514,
        "shortVol": 12
      },
      "dealer": {
        "longOi": 6858,
        "shortOi": 3897,
        "netOi": 2961,
        "longVol": 12388,
        "shortVol": 13379
      }
    },
    {
      "date8": "20261105",
      "date": "11/5",
      "foreign": {
        "longOi": 13388,
        "shortOi": 109039,
        "netOi": -95651,
        "longVol": 98413,
        "shortVol": 101388
      },
      "trust": {
        "longOi": 93279,
        "shortOi": 2996,
        "netOi": 90283,
        "longVol": 1088,
        "shortVol": 305
      },
      "dealer": {
        "longOi": 6279,
        "shortOi": 3949,
        "netOi": 2330,
        "longVol": 9911,
        "shortVol": 10561
      }
    },
    {
      "date8": "20261106",
      "date": "11/6",
      "foreign": {
        "longOi": 15873,
        "shortOi": 115803,
        "netOi": -99930,
        "longVol": 140566,
        "shortVol": 144876
      },
      "trust": {
        "longOi": 94158,
        "shortOi": 3721,
        "netOi": 90437,
        "longVol": 1275,
        "shortVol": 1121
      },
      "dealer": {
        "longOi": 6022,
        "shortOi": 4342,
        "netOi": 1680,
        "longVol": 18917,
        "shortVol": 19792
      }
    },
    {
      "date8": "20261109",
      "date": "11/9",
      "foreign": {
        "longOi": 11571,
        "shortOi": 113342,
        "netOi": -101771,
        "longVol": 99731,
        "shortVol": 102516
      },
      "trust": {
        "longOi": 98979,
        "shortOi": 3428,
        "netOi": 95551,
        "longVol": 5134,
        "shortVol": 20
      },
      "dealer": {
        "longOi": 5813,
        "shortOi": 4787,
        "netOi": 1026,
        "longVol": 7672,
        "shortVol": 8368
      }
    },
    {
      "date8": "20261110",
      "date": "11/10",
      "foreign": {
        "longOi": 9875,
        "shortOi": 113348,
        "netOi": -103473,
        "longVol": 86285,
        "shortVol": 88046
      },
      "trust": {
        "longOi": 101353,
        "shortOi": 2834,
        "netOi": 98519,
        "longVol": 2986,
        "shortVol": 20
      },
      "dealer": {
        "longOi": 4909,
        "shortOi": 4824,
        "netOi": 85,
        "longVol": 6096,
        "shortVol": 7092
      }
    },
    {
      "date8": "20261111",
      "date": "11/11",
      "foreign": {
        "longOi": 8086,
        "shortOi": 112357,
        "netOi": -104271,
        "longVol": 80899,
        "shortVol": 81678
      },
      "trust": {
        "longOi": 104791,
        "shortOi": 2921,
        "netOi": 101870,
        "longVol": 4978,
        "shortVol": 1627
      },
      "dealer": {
        "longOi": 4728,
        "shortOi": 4695,
        "netOi": 33,
        "longVol": 6716,
        "shortVol": 6808
      }
    },
    {
      "date8": "20261112",
      "date": "11/12",
      "foreign": {
        "longOi": 7218,
        "shortOi": 106791,
        "netOi": -99573,
        "longVol": 84418,
        "shortVol": 79685
      },
      "trust": {
        "longOi": 102096,
        "shortOi": 3195,
        "netOi": 98901,
        "longVol": 2499,
        "shortVol": 5468
      },
      "dealer": {
        "longOi": 4034,
        "shortOi": 4221,
        "netOi": -187,
        "longVol": 5159,
        "shortVol": 5373
      }
    },
    {
      "date8": "20261113",
      "date": "11/13",
      "foreign": {
        "longOi": 6186,
        "shortOi": 107056,
        "netOi": -100870,
        "longVol": 104183,
        "shortVol": 105480
      },
      "trust": {
        "longOi": 103019,
        "shortOi": 3096,
        "netOi": 99923,
        "longVol": 9181,
        "shortVol": 8159
      },
      "dealer": {
        "longOi": 3733,
        "shortOi": 6504,
        "netOi": -2771,
        "longVol": 8904,
        "shortVol": 11427
      }
    },
    {
      "date8": "20261116",
      "date": "11/16",
      "foreign": {
        "longOi": 12030,
        "shortOi": 108817,
        "netOi": -96787,
        "longVol": 162613,
        "shortVol": 157435
      },
      "trust": {
        "longOi": 95851,
        "shortOi": 3445,
        "netOi": 92406,
        "longVol": 51979,
        "shortVol": 59496
      },
      "dealer": {
        "longOi": 5573,
        "shortOi": 4414,
        "netOi": 1159,
        "longVol": 15054,
        "shortVol": 11048
      }
    },
    {
      "date8": "20261117",
      "date": "11/17",
      "foreign": {
        "longOi": 17052,
        "shortOi": 114948,
        "netOi": -97896,
        "longVol": 153931,
        "shortVol": 155075
      },
      "trust": {
        "longOi": 94566,
        "shortOi": 3340,
        "netOi": 91226,
        "longVol": 33611,
        "shortVol": 34791
      },
      "dealer": {
        "longOi": 5052,
        "shortOi": 5488,
        "netOi": -436,
        "longVol": 15358,
        "shortVol": 17178
      }
    },
    {
      "date8": "20261118",
      "date": "11/18",
      "foreign": {
        "longOi": 9922,
        "shortOi": 109360,
        "netOi": -99438,
        "longVol": 93106,
        "shortVol": 95726
      },
      "trust": {
        "longOi": 96839,
        "shortOi": 3266,
        "netOi": 93573,
        "longVol": 2599,
        "shortVol": 252
      },
      "dealer": {
        "longOi": 3306,
        "shortOi": 4763,
        "netOi": -1457,
        "longVol": 12215,
        "shortVol": 14701
      }
    },
    {
      "date8": "20261119",
      "date": "11/19",
      "foreign": {
        "longOi": 12664,
        "shortOi": 111883,
        "netOi": -99219,
        "longVol": 108065,
        "shortVol": 106627
      },
      "trust": {
        "longOi": 95246,
        "shortOi": 3455,
        "netOi": 91791,
        "longVol": 8,
        "shortVol": 1790
      },
      "dealer": {
        "longOi": 3102,
        "shortOi": 4557,
        "netOi": -1455,
        "longVol": 8895,
        "shortVol": 8911
      }
    },
    {
      "date8": "20261120",
      "date": "11/20",
      "foreign": {
        "longOi": 16303,
        "shortOi": 114166,
        "netOi": -97863,
        "longVol": 118873,
        "shortVol": 117563
      },
      "trust": {
        "longOi": 91618,
        "shortOi": 4019,
        "netOi": 87599,
        "longVol": 60,
        "shortVol": 4252
      },
      "dealer": {
        "longOi": 4128,
        "shortOi": 3846,
        "netOi": 282,
        "longVol": 11645,
        "shortVol": 9922
      }
    },
    {
      "date8": "20261123",
      "date": "11/23",
      "foreign": {
        "longOi": 14599,
        "shortOi": 118031,
        "netOi": -103432,
        "longVol": 135560,
        "shortVol": 141139
      },
      "trust": {
        "longOi": 97312,
        "shortOi": 3747,
        "netOi": 93565,
        "longVol": 5983,
        "shortVol": 17
      },
      "dealer": {
        "longOi": 4472,
        "shortOi": 3154,
        "netOi": 1318,
        "longVol": 9555,
        "shortVol": 8487
      }
    },
    {
      "date8": "20261124",
      "date": "11/24",
      "foreign": {
        "longOi": 12852,
        "shortOi": 116034,
        "netOi": -103182,
        "longVol": 68962,
        "shortVol": 69654
      },
      "trust": {
        "longOi": 101301,
        "shortOi": 3287,
        "netOi": 98014,
        "longVol": 4449,
        "shortVol": 0
      },
      "dealer": {
        "longOi": 4666,
        "shortOi": 4899,
        "netOi": -233,
        "longVol": 4552,
        "shortVol": 5766
      }
    },
    {
      "date8": "20261125",
      "date": "11/25",
      "foreign": {
        "longOi": 11439,
        "shortOi": 117148,
        "netOi": -105709,
        "longVol": 140910,
        "shortVol": 143418
      },
      "trust": {
        "longOi": 104614,
        "shortOi": 3696,
        "netOi": 100918,
        "longVol": 3457,
        "shortVol": 553
      },
      "dealer": {
        "longOi": 3247,
        "shortOi": 3898,
        "netOi": -651,
        "longVol": 12398,
        "shortVol": 12674
      }
    },
    {
      "date8": "20261126",
      "date": "11/26",
      "foreign": {
        "longOi": 9083,
        "shortOi": 115358,
        "netOi": -106275,
        "longVol": 103678,
        "shortVol": 104261
      },
      "trust": {
        "longOi": 108341,
        "shortOi": 3421,
        "netOi": 104920,
        "longVol": 4492,
        "shortVol": 490
      },
      "dealer": {
        "longOi": 2322,
        "shortOi": 4732,
        "netOi": -2410,
        "longVol": 4271,
        "shortVol": 5821
      }
    },
    {
      "date8": "20261127",
      "date": "11/27",
      "foreign": {
        "longOi": 7862,
        "shortOi": 115365,
        "netOi": -107503,
        "longVol": 53803,
        "shortVol": 53882
      },
      "trust": {
        "longOi": 107671,
        "shortOi": 3316,
        "netOi": 104355,
        "longVol": 159,
        "shortVol": 724
      },
      "dealer": {
        "longOi": 2076,
        "shortOi": 5642,
        "netOi": -3566,
        "longVol": 2896,
        "shortVol": 4043
      }
    },
    {
      "date8": "20261130",
      "date": "11/30",
      "foreign": {
        "longOi": 8387,
        "shortOi": 118370,
        "netOi": -109983,
        "longVol": 68310,
        "shortVol": 70764
      },
      "trust": {
        "longOi": 109232,
        "shortOi": 3072,
        "netOi": 106160,
        "longVol": 2280,
        "shortVol": 475
      },
      "dealer": {
        "longOi": 2262,
        "shortOi": 6209,
        "netOi": -3947,
        "longVol": 5424,
        "shortVol": 5810
      }
    },
    {
      "date8": "20261201",
      "date": "12/1",
      "foreign": {
        "longOi": 8143,
        "shortOi": 118727,
        "netOi": -110584,
        "longVol": 61910,
        "shortVol": 62478
      },
      "trust": {
        "longOi": 109296,
        "shortOi": 2985,
        "netOi": 106311,
        "longVol": 720,
        "shortVol": 569
      },
      "dealer": {
        "longOi": 2393,
        "shortOi": 6282,
        "netOi": -3889,
        "longVol": 4086,
        "shortVol": 3983
      }
    },
    {
      "date8": "20261202",
      "date": "12/2",
      "foreign": {
        "longOi": 7260,
        "shortOi": 115335,
        "netOi": -108075,
        "longVol": 68234,
        "shortVol": 65731
      },
      "trust": {
        "longOi": 107519,
        "shortOi": 3070,
        "netOi": 104449,
        "longVol": 311,
        "shortVol": 2173
      },
      "dealer": {
        "longOi": 2110,
        "shortOi": 6251,
        "netOi": -4141,
        "longVol": 4582,
        "shortVol": 4622
      }
    },
    {
      "date8": "20261203",
      "date": "12/3",
      "foreign": {
        "longOi": 7650,
        "shortOi": 114338,
        "netOi": -106688,
        "longVol": 55598,
        "shortVol": 55105
      },
      "trust": {
        "longOi": 108536,
        "shortOi": 3000,
        "netOi": 105536,
        "longVol": 1090,
        "shortVol": 3
      },
      "dealer": {
        "longOi": 2402,
        "shortOi": 6382,
        "netOi": -3980,
        "longVol": 3786,
        "shortVol": 3570
      }
    },
    {
      "date8": "20261204",
      "date": "12/4",
      "foreign": {
        "longOi": 7311,
        "shortOi": 110897,
        "netOi": -103586,
        "longVol": 77527,
        "shortVol": 74411
      },
      "trust": {
        "longOi": 104730,
        "shortOi": 3207,
        "netOi": 101523,
        "longVol": 104,
        "shortVol": 4117
      },
      "dealer": {
        "longOi": 3431,
        "shortOi": 5397,
        "netOi": -1966,
        "longVol": 5854,
        "shortVol": 3738
      }
    },
    {
      "date8": "20261207",
      "date": "12/7",
      "foreign": {
        "longOi": 9745,
        "shortOi": 106723,
        "netOi": -96978,
        "longVol": 84175,
        "shortVol": 77544
      },
      "trust": {
        "longOi": 100570,
        "shortOi": 3534,
        "netOi": 97036,
        "longVol": 334,
        "shortVol": 4821
      },
      "dealer": {
        "longOi": 3216,
        "shortOi": 5136,
        "netOi": -1920,
        "longVol": 5046,
        "shortVol": 4891
      }
    },
    {
      "date8": "20261208",
      "date": "12/8",
      "foreign": {
        "longOi": 10551,
        "shortOi": 107636,
        "netOi": -97085,
        "longVol": 61918,
        "shortVol": 62007
      },
      "trust": {
        "longOi": 100515,
        "shortOi": 3534,
        "netOi": 96981,
        "longVol": 270,
        "shortVol": 325
      },
      "dealer": {
        "longOi": 2969,
        "shortOi": 4759,
        "netOi": -1790,
        "longVol": 3240,
        "shortVol": 3087
      }
    },
    {
      "date8": "20261209",
      "date": "12/9",
      "foreign": {
        "longOi": 10842,
        "shortOi": 108305,
        "netOi": -97463,
        "longVol": 58678,
        "shortVol": 59046
      },
      "trust": {
        "longOi": 100508,
        "shortOi": 3620,
        "netOi": 96888,
        "longVol": 2976,
        "shortVol": 3069
      },
      "dealer": {
        "longOi": 3073,
        "shortOi": 4766,
        "netOi": -1693,
        "longVol": 4077,
        "shortVol": 3938
      }
    },
    {
      "date8": "20261210",
      "date": "12/10",
      "foreign": {
        "longOi": 9739,
        "shortOi": 109740,
        "netOi": -100001,
        "longVol": 68993,
        "shortVol": 71533
      },
      "trust": {
        "longOi": 102704,
        "shortOi": 3523,
        "netOi": 99181,
        "longVol": 4760,
        "shortVol": 2467
      },
      "dealer": {
        "longOi": 2577,
        "shortOi": 4864,
        "netOi": -2287,
        "longVol": 3703,
        "shortVol": 4250
      }
    },
    {
      "date8": "20261211",
      "date": "12/11",
      "foreign": {
        "longOi": 11818,
        "shortOi": 108471,
        "netOi": -96653,
        "longVol": 100156,
        "shortVol": 96770
      },
      "trust": {
        "longOi": 98674,
        "shortOi": 3939,
        "netOi": 94735,
        "longVol": 9581,
        "shortVol": 14027
      },
      "dealer": {
        "longOi": 4045,
        "shortOi": 3649,
        "netOi": 396,
        "longVol": 10379,
        "shortVol": 7766
      }
    },
    {
      "date8": "20261214",
      "date": "12/14",
      "foreign": {
        "longOi": 13603,
        "shortOi": 105535,
        "netOi": -91932,
        "longVol": 130666,
        "shortVol": 127215
      },
      "trust": {
        "longOi": 100965,
        "shortOi": 3890,
        "netOi": 97075,
        "longVol": 48264,
        "shortVol": 45924
      },
      "dealer": {
        "longOi": 2269,
        "shortOi": 4504,
        "netOi": -2235,
        "longVol": 5932,
        "shortVol": 8540
      }
    },
    {
      "date8": "20261215",
      "date": "12/15",
      "foreign": {
        "longOi": 13557,
        "shortOi": 106986,
        "netOi": -93429,
        "longVol": 105845,
        "shortVol": 107312
      },
      "trust": {
        "longOi": 96366,
        "shortOi": 4101,
        "netOi": 92265,
        "longVol": 38614,
        "shortVol": 43424
      },
      "dealer": {
        "longOi": 4261,
        "shortOi": 3886,
        "netOi": 375,
        "longVol": 9087,
        "shortVol": 6539
      }
    },
    {
      "date8": "20261216",
      "date": "12/16",
      "foreign": {
        "longOi": 6211,
        "shortOi": 105782,
        "netOi": -99571,
        "longVol": 79785,
        "shortVol": 88257
      },
      "trust": {
        "longOi": 98642,
        "shortOi": 3816,
        "netOi": 94826,
        "longVol": 4389,
        "shortVol": 1828
      },
      "dealer": {
        "longOi": 3123,
        "shortOi": 3003,
        "netOi": 120,
        "longVol": 10923,
        "shortVol": 11174
      }
    },
    {
      "date8": "20261217",
      "date": "12/17",
      "foreign": {
        "longOi": 4781,
        "shortOi": 106716,
        "netOi": -101935,
        "longVol": 60966,
        "shortVol": 63375
      },
      "trust": {
        "longOi": 103167,
        "shortOi": 3391,
        "netOi": 99776,
        "longVol": 5162,
        "shortVol": 212
      },
      "dealer": {
        "longOi": 2129,
        "shortOi": 3284,
        "netOi": -1155,
        "longVol": 2941,
        "shortVol": 4184
      }
    },
    {
      "date8": "20261218",
      "date": "12/18",
      "foreign": {
        "longOi": 3820,
        "shortOi": 108451,
        "netOi": -104631,
        "longVol": 65593,
        "shortVol": 68476
      },
      "trust": {
        "longOi": 103940,
        "shortOi": 3391,
        "netOi": 100549,
        "longVol": 1058,
        "shortVol": 285
      },
      "dealer": {
        "longOi": 1688,
        "shortOi": 3859,
        "netOi": -2171,
        "longVol": 4480,
        "shortVol": 5501
      }
    },
    {
      "date8": "20261221",
      "date": "12/21",
      "foreign": {
        "longOi": 3546,
        "shortOi": 111034,
        "netOi": -107488,
        "longVol": 51813,
        "shortVol": 54432
      },
      "trust": {
        "longOi": 105674,
        "shortOi": 3288,
        "netOi": 102386,
        "longVol": 1936,
        "shortVol": 99
      },
      "dealer": {
        "longOi": 1334,
        "shortOi": 4614,
        "netOi": -3280,
        "longVol": 2896,
        "shortVol": 3994
      }
    },
    {
      "date8": "20261222",
      "date": "12/22",
      "foreign": {
        "longOi": 3849,
        "shortOi": 109015,
        "netOi": -105166,
        "longVol": 46494,
        "shortVol": 44121
      },
      "trust": {
        "longOi": 103623,
        "shortOi": 3369,
        "netOi": 100254,
        "longVol": 474,
        "shortVol": 2606
      },
      "dealer": {
        "longOi": 1326,
        "shortOi": 4603,
        "netOi": -3277,
        "longVol": 2323,
        "shortVol": 2310
      }
    },
    {
      "date8": "20261223",
      "date": "12/23",
      "foreign": {
        "longOi": 6379,
        "shortOi": 104982,
        "netOi": -98603,
        "longVol": 64460,
        "shortVol": 57522
      },
      "trust": {
        "longOi": 100258,
        "shortOi": 3893,
        "netOi": 96365,
        "longVol": 380,
        "shortVol": 4269
      },
      "dealer": {
        "longOi": 2354,
        "shortOi": 4437,
        "netOi": -2083,
        "longVol": 6110,
        "shortVol": 4785
      }
    },
    {
      "date8": "20261224",
      "date": "12/24",
      "foreign": {
        "longOi": 6071,
        "shortOi": 105555,
        "netOi": -99484,
        "longVol": 50158,
        "shortVol": 51625
      },
      "trust": {
        "longOi": 102353,
        "shortOi": 3736,
        "netOi": 98617,
        "longVol": 2283,
        "shortVol": 31
      },
      "dealer": {
        "longOi": 1749,
        "shortOi": 4420,
        "netOi": -2671,
        "longVol": 1875,
        "shortVol": 2521
      }
    },
    {
      "date8": "20261228",
      "date": "12/28",
      "foreign": {
        "longOi": 6590,
        "shortOi": 105222,
        "netOi": -98632,
        "longVol": 46839,
        "shortVol": 46123
      },
      "trust": {
        "longOi": 102145,
        "shortOi": 3828,
        "netOi": 98317,
        "longVol": 379,
        "shortVol": 679
      },
      "dealer": {
        "longOi": 1675,
        "shortOi": 5015,
        "netOi": -3340,
        "longVol": 2678,
        "shortVol": 3345
      }
    },
    {
      "date8": "20261229",
      "date": "12/29",
      "foreign": {
        "longOi": 5134,
        "shortOi": 107128,
        "netOi": -101994,
        "longVol": 46413,
        "shortVol": 49895
      },
      "trust": {
        "longOi": 104900,
        "shortOi": 3589,
        "netOi": 101311,
        "longVol": 3167,
        "shortVol": 173
      },
      "dealer": {
        "longOi": 1467,
        "shortOi": 5831,
        "netOi": -4364,
        "longVol": 2076,
        "shortVol": 3073
      }
    },
    {
      "date8": "20261230",
      "date": "12/30",
      "foreign": {
        "longOi": 4192,
        "shortOi": 108744,
        "netOi": -104552,
        "longVol": 38632,
        "shortVol": 41023
      },
      "trust": {
        "longOi": 104239,
        "shortOi": 3568,
        "netOi": 100671,
        "longVol": 388,
        "shortVol": 1028
      },
      "dealer": {
        "longOi": 1715,
        "shortOi": 5131,
        "netOi": -3416,
        "longVol": 3061,
        "shortVol": 2067
      }
    },
    {
      "date8": "20261231",
      "date": "12/31",
      "foreign": {
        "longOi": 5063,
        "shortOi": 107973,
        "netOi": -102910,
        "longVol": 39618,
        "shortVol": 38071
      },
      "trust": {
        "longOi": 103910,
        "shortOi": 3593,
        "netOi": 100317,
        "longVol": 450,
        "shortVol": 804
      },
      "dealer": {
        "longOi": 1495,
        "shortOi": 5069,
        "netOi": -3574,
        "longVol": 3103,
        "shortVol": 3261
      }
    }
  ]
};
