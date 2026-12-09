/**
 * market-global.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-global-market.mjs
 *
 * 國際行情中繼資料，供每日 dashboard 更新流程讀用，不會被 index.html 載入。
 * ok:false 代表該標的當次抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_GLOBAL = {
  "fetchedAt": "2026-12-09T07:29:38.277Z",
  "okCount": 16,
  "totalCount": 16,
  "items": {
    "sox": {
      "ok": true,
      "label": "費城半導體 SOX",
      "symbol": "%5ESOX",
      "value": {
        "close": 8933.8203,
        "prevClose": 8991.8496,
        "change": -58.0293,
        "changePct": -0.65,
        "asOf": "2026-12-08",
        "prevAsOf": "2026-12-07",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-08",
          "close": 8933.8203,
          "prevDate": "2026-12-07",
          "prevClose": 8991.8496,
          "change": -58.0293,
          "changePct": -0.65,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-08",
          "close": 8933.8203,
          "prevDate": "2026-12-07",
          "prevClose": 8991.8496,
          "change": -58.0293,
          "changePct": -0.65,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 8933.823,
        "series": [
          {
            "date": "2026-12-01",
            "close": 9883.1904
          },
          {
            "date": "2026-12-02",
            "close": 9626.7998
          },
          {
            "date": "2026-12-03",
            "close": 10002.29
          },
          {
            "date": "2026-12-04",
            "close": 9362.4805
          },
          {
            "date": "2026-12-07",
            "close": 8991.8496
          },
          {
            "date": "2026-12-08",
            "close": 8933.8203
          }
        ],
        "currency": "USD",
        "timezone": "America/New_York",
        "source": "Yahoo Finance chart API（日線）"
      }
    },
    "vix": {
      "ok": true,
      "label": "VIX",
      "symbol": "%5EVIX",
      "value": {
        "close": 21.83,
        "prevClose": 23.26,
        "change": -1.43,
        "changePct": -6.15,
        "asOf": "2026-12-08",
        "prevAsOf": "2026-12-07",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-08",
          "close": 21.83,
          "prevDate": "2026-12-07",
          "prevClose": 23.26,
          "change": -1.43,
          "changePct": -6.15,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-08",
          "close": 21.83,
          "prevDate": "2026-12-07",
          "prevClose": 23.26,
          "change": -1.43,
          "changePct": -6.15,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 21.83,
        "series": [
          {
            "date": "2026-12-01",
            "close": 19.26
          },
          {
            "date": "2026-12-02",
            "close": 18.38
          },
          {
            "date": "2026-12-03",
            "close": 18.46
          },
          {
            "date": "2026-12-04",
            "close": 21.67
          },
          {
            "date": "2026-12-07",
            "close": 23.26
          },
          {
            "date": "2026-12-08",
            "close": 21.83
          }
        ],
        "currency": "USD",
        "timezone": "America/Chicago",
        "source": "Yahoo Finance chart API（日線）"
      }
    },
    "spx": {
      "ok": true,
      "label": "S&P 500",
      "symbol": "%5EGSPC",
      "value": {
        "close": 7257.0801,
        "prevClose": 7222.54,
        "change": 34.5401,
        "changePct": 0.48,
        "asOf": "2026-12-08",
        "prevAsOf": "2026-12-07",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-08",
          "close": 7257.0801,
          "prevDate": "2026-12-07",
          "prevClose": 7222.54,
          "change": 34.5401,
          "changePct": 0.48,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-08",
          "close": 7257.0801,
          "prevDate": "2026-12-07",
          "prevClose": 7222.54,
          "change": 34.5401,
          "changePct": 0.48,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 7257.08,
        "series": [
          {
            "date": "2026-12-01",
            "close": 7404.2002
          },
          {
            "date": "2026-12-02",
            "close": 7401.2598
          },
          {
            "date": "2026-12-03",
            "close": 7405.98
          },
          {
            "date": "2026-12-04",
            "close": 7297.0698
          },
          {
            "date": "2026-12-07",
            "close": 7222.54
          },
          {
            "date": "2026-12-08",
            "close": 7257.0801
          }
        ],
        "currency": "USD",
        "timezone": "America/New_York",
        "source": "Yahoo Finance chart API（日線）"
      }
    },
    "ndx": {
      "ok": true,
      "label": "Nasdaq 綜合",
      "symbol": "%5EIXIC",
      "value": {
        "close": 24026.1094,
        "prevClose": 23826.0391,
        "change": 200.0703,
        "changePct": 0.84,
        "asOf": "2026-12-08",
        "prevAsOf": "2026-12-07",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-08",
          "close": 24026.1094,
          "prevDate": "2026-12-07",
          "prevClose": 23826.0391,
          "change": 200.0703,
          "changePct": 0.84,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-08",
          "close": 24026.1094,
          "prevDate": "2026-12-07",
          "prevClose": 23826.0391,
          "change": 200.0703,
          "changePct": 0.84,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 24026.105,
        "series": [
          {
            "date": "2026-12-01",
            "close": 24800.0508
          },
          {
            "date": "2026-12-02",
            "close": 24689.0098
          },
          {
            "date": "2026-12-03",
            "close": 24773.0195
          },
          {
            "date": "2026-12-04",
            "close": 24186.7793
          },
          {
            "date": "2026-12-07",
            "close": 23826.0391
          },
          {
            "date": "2026-12-08",
            "close": 24026.1094
          }
        ],
        "currency": "USD",
        "timezone": "America/New_York",
        "source": "Yahoo Finance chart API（日線）"
      }
    },
    "dji": {
      "ok": true,
      "label": "Dow Jones",
      "symbol": "%5EDJI",
      "value": {
        "close": 50738.8008,
        "prevClose": 50420.6094,
        "change": 318.1914,
        "changePct": 0.63,
        "asOf": "2026-12-08",
        "prevAsOf": "2026-12-07",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-08",
          "close": 50738.8008,
          "prevDate": "2026-12-07",
          "prevClose": 50420.6094,
          "change": 318.1914,
          "changePct": 0.63,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-08",
          "close": 50738.8008,
          "prevDate": "2026-12-07",
          "prevClose": 50420.6094,
          "change": 318.1914,
          "changePct": 0.63,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 50738.8,
        "series": [
          {
            "date": "2026-12-01",
            "close": 50935.3281
          },
          {
            "date": "2026-12-02",
            "close": 51257.3203
          },
          {
            "date": "2026-12-03",
            "close": 51156.8711
          },
          {
            "date": "2026-12-04",
            "close": 50760.7891
          },
          {
            "date": "2026-12-07",
            "close": 50420.6094
          },
          {
            "date": "2026-12-08",
            "close": 50738.8008
          }
        ],
        "currency": "USD",
        "timezone": "America/New_York",
        "source": "Yahoo Finance chart API（日線）"
      }
    },
    "us10y": {
      "ok": true,
      "label": "US 10Y 殖利率",
      "symbol": "%5ETNX",
      "value": {
        "close": 5.004,
        "prevClose": 5.004,
        "change": 0,
        "changePct": 0,
        "asOf": "2026-12-08",
        "prevAsOf": "2026-12-07",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-08",
          "close": 5.004,
          "prevDate": "2026-12-07",
          "prevClose": 5.004,
          "change": 0,
          "changePct": 0,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-08",
          "close": 5.004,
          "prevDate": "2026-12-07",
          "prevClose": 5.004,
          "change": 0,
          "changePct": 0,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 5.004,
        "series": [
          {
            "date": "2026-12-01",
            "close": 5.054
          },
          {
            "date": "2026-12-02",
            "close": 5.076
          },
          {
            "date": "2026-12-03",
            "close": 5.076
          },
          {
            "date": "2026-12-04",
            "close": 5.022
          },
          {
            "date": "2026-12-07",
            "close": 5.004
          },
          {
            "date": "2026-12-08",
            "close": 5.004
          }
        ],
        "currency": "USD",
        "timezone": "America/Chicago",
        "source": "Yahoo Finance chart API（日線）"
      }
    },
    "us30y": {
      "ok": true,
      "label": "US 30Y 殖利率",
      "symbol": "%5ETYX",
      "value": {
        "close": 5.367,
        "prevClose": 5.366,
        "change": 0.001,
        "changePct": 0.02,
        "asOf": "2026-12-08",
        "prevAsOf": "2026-12-07",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-08",
          "close": 5.367,
          "prevDate": "2026-12-07",
          "prevClose": 5.366,
          "change": 0.001,
          "changePct": 0.02,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-08",
          "close": 5.367,
          "prevDate": "2026-12-07",
          "prevClose": 5.366,
          "change": 0.001,
          "changePct": 0.02,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 5.367,
        "series": [
          {
            "date": "2026-12-01",
            "close": 5.415
          },
          {
            "date": "2026-12-02",
            "close": 5.425
          },
          {
            "date": "2026-12-03",
            "close": 5.418
          },
          {
            "date": "2026-12-04",
            "close": 5.378
          },
          {
            "date": "2026-12-07",
            "close": 5.366
          },
          {
            "date": "2026-12-08",
            "close": 5.367
          }
        ],
        "currency": "USD",
        "timezone": "America/Chicago",
        "source": "Yahoo Finance chart API（日線）"
      }
    },
    "us5y": {
      "ok": true,
      "label": "US 5Y 殖利率",
      "symbol": "%5EFVX",
      "value": {
        "close": 4.848,
        "prevClose": 4.837,
        "change": 0.011,
        "changePct": 0.23,
        "asOf": "2026-12-08",
        "prevAsOf": "2026-12-07",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-08",
          "close": 4.848,
          "prevDate": "2026-12-07",
          "prevClose": 4.837,
          "change": 0.011,
          "changePct": 0.23,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-08",
          "close": 4.848,
          "prevDate": "2026-12-07",
          "prevClose": 4.837,
          "change": 0.011,
          "changePct": 0.23,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 4.848,
        "series": [
          {
            "date": "2026-12-01",
            "close": 4.887
          },
          {
            "date": "2026-12-02",
            "close": 4.919
          },
          {
            "date": "2026-12-03",
            "close": 4.923
          },
          {
            "date": "2026-12-04",
            "close": 4.859
          },
          {
            "date": "2026-12-07",
            "close": 4.837
          },
          {
            "date": "2026-12-08",
            "close": 4.848
          }
        ],
        "currency": "USD",
        "timezone": "America/Chicago",
        "source": "Yahoo Finance chart API（日線）"
      }
    },
    "dxy": {
      "ok": true,
      "label": "DXY 美元指數",
      "symbol": "DX-Y.NYB",
      "value": {
        "close": 104.74,
        "prevClose": 104.64,
        "change": 0.1,
        "changePct": 0.1,
        "asOf": "2026-12-08",
        "prevAsOf": "2026-12-07",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-09",
          "close": 104.822,
          "prevDate": "2026-12-08",
          "prevClose": 104.74,
          "change": 0.082,
          "changePct": 0.08,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-08",
          "close": 104.74,
          "prevDate": "2026-12-07",
          "prevClose": 104.64,
          "change": 0.1,
          "changePct": 0.1,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 104.822,
        "series": [
          {
            "date": "2026-12-02",
            "close": 104.84
          },
          {
            "date": "2026-12-03",
            "close": 105.04
          },
          {
            "date": "2026-12-04",
            "close": 104.9
          },
          {
            "date": "2026-12-07",
            "close": 104.64
          },
          {
            "date": "2026-12-08",
            "close": 104.74
          },
          {
            "date": "2026-12-09",
            "close": 104.822
          }
        ],
        "currency": "USD",
        "timezone": "America/New_York",
        "source": "Yahoo Finance chart API（日線）"
      }
    },
    "wti": {
      "ok": true,
      "label": "WTI 原油",
      "symbol": "CL%3DF",
      "value": {
        "close": 82.29,
        "prevClose": 81.59,
        "change": 0.7,
        "changePct": 0.86,
        "asOf": "2026-12-08",
        "prevAsOf": "2026-12-07",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-09",
          "close": 82.47,
          "prevDate": "2026-12-08",
          "prevClose": 82.29,
          "change": 0.18,
          "changePct": 0.22,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-08",
          "close": 82.29,
          "prevDate": "2026-12-07",
          "prevClose": 81.59,
          "change": 0.7,
          "changePct": 0.86,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 82.47,
        "series": [
          {
            "date": "2026-12-02",
            "close": 86.99
          },
          {
            "date": "2026-12-03",
            "close": 84.36
          },
          {
            "date": "2026-12-04",
            "close": 83.15
          },
          {
            "date": "2026-12-07",
            "close": 81.59
          },
          {
            "date": "2026-12-08",
            "close": 82.29
          },
          {
            "date": "2026-12-09",
            "close": 82.47
          }
        ],
        "currency": "USD",
        "timezone": "America/New_York",
        "source": "Yahoo Finance chart API（日線）"
      }
    },
    "brent": {
      "ok": true,
      "label": "Brent 原油",
      "symbol": "BZ%3DF",
      "value": {
        "close": 90.75,
        "prevClose": 89.89,
        "change": 0.86,
        "changePct": 0.96,
        "asOf": "2026-12-08",
        "prevAsOf": "2026-12-07",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-09",
          "close": 88.47,
          "prevDate": "2026-12-08",
          "prevClose": 90.75,
          "change": -2.28,
          "changePct": -2.51,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-08",
          "close": 90.75,
          "prevDate": "2026-12-07",
          "prevClose": 89.89,
          "change": 0.86,
          "changePct": 0.96,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 88.47,
        "series": [
          {
            "date": "2026-12-02",
            "close": 95.33
          },
          {
            "date": "2026-12-03",
            "close": 92.94
          },
          {
            "date": "2026-12-04",
            "close": 91.63
          },
          {
            "date": "2026-12-07",
            "close": 89.89
          },
          {
            "date": "2026-12-08",
            "close": 90.75
          },
          {
            "date": "2026-12-09",
            "close": 88.47
          }
        ],
        "currency": "USD",
        "timezone": "America/New_York",
        "source": "Yahoo Finance chart API（日線）"
      }
    },
    "gold": {
      "ok": true,
      "label": "黃金",
      "symbol": "GC%3DF",
      "value": {
        "close": 3797.1001,
        "prevClose": 3784.8,
        "change": 12.3001,
        "changePct": 0.32,
        "asOf": "2026-12-08",
        "prevAsOf": "2026-12-07",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-09",
          "close": 3781.7,
          "prevDate": "2026-12-08",
          "prevClose": 3797.1001,
          "change": -15.4001,
          "changePct": -0.41,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-08",
          "close": 3797.1001,
          "prevDate": "2026-12-07",
          "prevClose": 3784.8,
          "change": 12.3001,
          "changePct": 0.32,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 3781.7,
        "series": [
          {
            "date": "2026-12-02",
            "close": 3679.5
          },
          {
            "date": "2026-12-03",
            "close": 3770.8999
          },
          {
            "date": "2026-12-04",
            "close": 3783.3
          },
          {
            "date": "2026-12-07",
            "close": 3784.8
          },
          {
            "date": "2026-12-08",
            "close": 3797.1001
          },
          {
            "date": "2026-12-09",
            "close": 3781.7
          }
        ],
        "currency": "USD",
        "timezone": "America/New_York",
        "source": "Yahoo Finance chart API（日線）"
      }
    },
    "usdjpy": {
      "ok": true,
      "label": "USD/JPY",
      "symbol": "JPY%3DX",
      "value": {
        "close": 160.332,
        "prevClose": 160.74,
        "change": -0.408,
        "changePct": -0.25,
        "asOf": "2026-12-08",
        "prevAsOf": "2026-12-07",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-09",
          "close": 161.318,
          "prevDate": "2026-12-08",
          "prevClose": 160.332,
          "change": 0.986,
          "changePct": 0.61,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-08",
          "close": 160.332,
          "prevDate": "2026-12-07",
          "prevClose": 160.74,
          "change": -0.408,
          "changePct": -0.25,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 161.318,
        "series": [
          {
            "date": "2026-12-02",
            "close": 160.71
          },
          {
            "date": "2026-12-03",
            "close": 160.578
          },
          {
            "date": "2026-12-04",
            "close": 160.935
          },
          {
            "date": "2026-12-07",
            "close": 160.74
          },
          {
            "date": "2026-12-08",
            "close": 160.332
          },
          {
            "date": "2026-12-09",
            "close": 161.318
          }
        ],
        "currency": "JPY",
        "timezone": "Europe/London",
        "source": "Yahoo Finance chart API（日線）"
      }
    },
    "usdcny": {
      "ok": true,
      "label": "USD/CNY",
      "symbol": "CNY%3DX",
      "value": {
        "close": 6.6661,
        "prevClose": 6.6701,
        "change": -0.004,
        "changePct": -0.06,
        "asOf": "2026-12-08",
        "prevAsOf": "2026-12-07",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-09",
          "close": 6.6756,
          "prevDate": "2026-12-08",
          "prevClose": 6.6661,
          "change": 0.0095,
          "changePct": 0.14,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-08",
          "close": 6.6661,
          "prevDate": "2026-12-07",
          "prevClose": 6.6701,
          "change": -0.004,
          "changePct": -0.06,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 6.6756,
        "series": [
          {
            "date": "2026-12-02",
            "close": 6.6633
          },
          {
            "date": "2026-12-03",
            "close": 6.6606
          },
          {
            "date": "2026-12-04",
            "close": 6.66
          },
          {
            "date": "2026-12-07",
            "close": 6.6701
          },
          {
            "date": "2026-12-08",
            "close": 6.6661
          },
          {
            "date": "2026-12-09",
            "close": 6.6756
          }
        ],
        "currency": "CNY",
        "timezone": "Europe/London",
        "source": "Yahoo Finance chart API（日線）"
      }
    },
    "usdtwd": {
      "ok": true,
      "label": "USD/TWD",
      "symbol": "TWD%3DX",
      "value": {
        "close": 32.9648,
        "prevClose": 33.0398,
        "change": -0.075,
        "changePct": -0.23,
        "asOf": "2026-12-08",
        "prevAsOf": "2026-12-07",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-09",
          "close": 33.018,
          "prevDate": "2026-12-08",
          "prevClose": 32.9648,
          "change": 0.0532,
          "changePct": 0.16,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-08",
          "close": 32.9648,
          "prevDate": "2026-12-07",
          "prevClose": 33.0398,
          "change": -0.075,
          "changePct": -0.23,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 33.018,
        "series": [
          {
            "date": "2026-12-02",
            "close": 32.901
          },
          {
            "date": "2026-12-03",
            "close": 32.9627
          },
          {
            "date": "2026-12-04",
            "close": 32.918
          },
          {
            "date": "2026-12-07",
            "close": 33.0398
          },
          {
            "date": "2026-12-08",
            "close": 32.9648
          },
          {
            "date": "2026-12-09",
            "close": 33.018
          }
        ],
        "currency": "TWD",
        "timezone": "Europe/London",
        "source": "Yahoo Finance chart API（日線）"
      }
    },
    "taiex": {
      "ok": true,
      "label": "TAIEX（交叉驗證）",
      "symbol": "%5ETWII",
      "value": {
        "close": 38633.2891,
        "prevClose": 38976.8086,
        "change": -343.5195,
        "changePct": -0.88,
        "asOf": "2026-12-09",
        "prevAsOf": "2026-12-08",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-09",
          "close": 38633.2891,
          "prevDate": "2026-12-08",
          "prevClose": 38976.8086,
          "change": -343.5195,
          "changePct": -0.88,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-09",
          "close": 38633.2891,
          "prevDate": "2026-12-08",
          "prevClose": 38976.8086,
          "change": -343.5195,
          "changePct": -0.88,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 38633.29,
        "series": [
          {
            "date": "2026-12-02",
            "close": 41252.0117
          },
          {
            "date": "2026-12-03",
            "close": 42043.0898
          },
          {
            "date": "2026-12-04",
            "close": 40963.4609
          },
          {
            "date": "2026-12-07",
            "close": 38886.2813
          },
          {
            "date": "2026-12-08",
            "close": 38976.8086
          },
          {
            "date": "2026-12-09",
            "close": 38633.2891
          }
        ],
        "currency": "TWD",
        "timezone": "Asia/Taipei",
        "source": "Yahoo Finance chart API（日線）"
      }
    }
  }
};
