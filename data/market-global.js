/**
 * market-global.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-global-market.mjs
 *
 * 國際行情中繼資料，供每日 dashboard 更新流程讀用，不會被 index.html 載入。
 * ok:false 代表該標的當次抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_GLOBAL = {
  "fetchedAt": "2026-12-10T01:18:30.674Z",
  "okCount": 16,
  "totalCount": 16,
  "items": {
    "sox": {
      "ok": true,
      "label": "費城半導體 SOX",
      "symbol": "%5ESOX",
      "value": {
        "close": 9228.1445,
        "prevClose": 8933.8203,
        "change": 294.3242,
        "changePct": 3.29,
        "asOf": "2026-12-09",
        "prevAsOf": "2026-12-08",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-09",
          "close": 9228.1445,
          "prevDate": "2026-12-08",
          "prevClose": 8933.8203,
          "change": 294.3242,
          "changePct": 3.29,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-09",
          "close": 9228.1445,
          "prevDate": "2026-12-08",
          "prevClose": 8933.8203,
          "change": 294.3242,
          "changePct": 3.29,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 9228.145,
        "series": [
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
          },
          {
            "date": "2026-12-09",
            "close": 9228.1445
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
        "close": 20.73,
        "prevClose": 21.83,
        "change": -1.1,
        "changePct": -5.04,
        "asOf": "2026-12-09",
        "prevAsOf": "2026-12-08",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-09",
          "close": 20.73,
          "prevDate": "2026-12-08",
          "prevClose": 21.83,
          "change": -1.1,
          "changePct": -5.04,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-09",
          "close": 20.73,
          "prevDate": "2026-12-08",
          "prevClose": 21.83,
          "change": -1.1,
          "changePct": -5.04,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 20.73,
        "series": [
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
          },
          {
            "date": "2026-12-09",
            "close": 20.73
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
        "close": 7258.0698,
        "prevClose": 7257.0801,
        "change": 0.9897,
        "changePct": 0.01,
        "asOf": "2026-12-09",
        "prevAsOf": "2026-12-08",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-09",
          "close": 7258.0698,
          "prevDate": "2026-12-08",
          "prevClose": 7257.0801,
          "change": 0.9897,
          "changePct": 0.01,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-09",
          "close": 7258.0698,
          "prevDate": "2026-12-08",
          "prevClose": 7257.0801,
          "change": 0.9897,
          "changePct": 0.01,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 7258.07,
        "series": [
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
          },
          {
            "date": "2026-12-09",
            "close": 7258.0698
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
        "close": 24063.3828,
        "prevClose": 24026.1094,
        "change": 37.2734,
        "changePct": 0.16,
        "asOf": "2026-12-09",
        "prevAsOf": "2026-12-08",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-09",
          "close": 24063.3828,
          "prevDate": "2026-12-08",
          "prevClose": 24026.1094,
          "change": 37.2734,
          "changePct": 0.16,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-09",
          "close": 24063.3828,
          "prevDate": "2026-12-08",
          "prevClose": 24026.1094,
          "change": 37.2734,
          "changePct": 0.16,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 24063.383,
        "series": [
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
          },
          {
            "date": "2026-12-09",
            "close": 24063.3828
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
        "close": 50735.1719,
        "prevClose": 50738.8008,
        "change": -3.6289,
        "changePct": -0.01,
        "asOf": "2026-12-09",
        "prevAsOf": "2026-12-08",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-09",
          "close": 50735.1719,
          "prevDate": "2026-12-08",
          "prevClose": 50738.8008,
          "change": -3.6289,
          "changePct": -0.01,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-09",
          "close": 50735.1719,
          "prevDate": "2026-12-08",
          "prevClose": 50738.8008,
          "change": -3.6289,
          "changePct": -0.01,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 50735.17,
        "series": [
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
          },
          {
            "date": "2026-12-09",
            "close": 50735.1719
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
        "close": 4.937,
        "prevClose": 5.004,
        "change": -0.067,
        "changePct": -1.34,
        "asOf": "2026-12-09",
        "prevAsOf": "2026-12-08",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-09",
          "close": 4.937,
          "prevDate": "2026-12-08",
          "prevClose": 5.004,
          "change": -0.067,
          "changePct": -1.34,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-09",
          "close": 4.937,
          "prevDate": "2026-12-08",
          "prevClose": 5.004,
          "change": -0.067,
          "changePct": -1.34,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 4.937,
        "series": [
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
          },
          {
            "date": "2026-12-09",
            "close": 4.937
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
        "close": 5.312,
        "prevClose": 5.367,
        "change": -0.055,
        "changePct": -1.02,
        "asOf": "2026-12-09",
        "prevAsOf": "2026-12-08",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-09",
          "close": 5.312,
          "prevDate": "2026-12-08",
          "prevClose": 5.367,
          "change": -0.055,
          "changePct": -1.02,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-09",
          "close": 5.312,
          "prevDate": "2026-12-08",
          "prevClose": 5.367,
          "change": -0.055,
          "changePct": -1.02,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 5.312,
        "series": [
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
          },
          {
            "date": "2026-12-09",
            "close": 5.312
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
        "close": 4.778,
        "prevClose": 4.848,
        "change": -0.07,
        "changePct": -1.44,
        "asOf": "2026-12-09",
        "prevAsOf": "2026-12-08",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-09",
          "close": 4.778,
          "prevDate": "2026-12-08",
          "prevClose": 4.848,
          "change": -0.07,
          "changePct": -1.44,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-09",
          "close": 4.778,
          "prevDate": "2026-12-08",
          "prevClose": 4.848,
          "change": -0.07,
          "changePct": -1.44,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 4.778,
        "series": [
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
          },
          {
            "date": "2026-12-09",
            "close": 4.778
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
          "close": 104.654,
          "prevDate": "2026-12-08",
          "prevClose": 104.74,
          "change": -0.086,
          "changePct": -0.08,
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
        "quotePrice": 104.654,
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
            "close": 104.654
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
          "close": 82.04,
          "prevDate": "2026-12-08",
          "prevClose": 82.29,
          "change": -0.25,
          "changePct": -0.3,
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
        "quotePrice": 82.04,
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
            "close": 82.04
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
          "close": 87.92,
          "prevDate": "2026-12-08",
          "prevClose": 90.75,
          "change": -2.83,
          "changePct": -3.12,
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
        "quotePrice": 87.92,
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
            "close": 87.92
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
          "close": 3828.8999,
          "prevDate": "2026-12-08",
          "prevClose": 3797.1001,
          "change": 31.7998,
          "changePct": 0.84,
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
        "quotePrice": 3828.9,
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
            "close": 3828.8999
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
        "close": 160.734,
        "prevClose": 160.332,
        "change": 0.402,
        "changePct": 0.25,
        "asOf": "2026-12-09",
        "prevAsOf": "2026-12-08",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-10",
          "close": 160.816,
          "prevDate": "2026-12-09",
          "prevClose": 160.734,
          "change": 0.082,
          "changePct": 0.05,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-09",
          "close": 160.734,
          "prevDate": "2026-12-08",
          "prevClose": 160.332,
          "change": 0.402,
          "changePct": 0.25,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 160.816,
        "series": [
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
            "close": 160.734
          },
          {
            "date": "2026-12-10",
            "close": 160.816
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
        "close": 6.6743,
        "prevClose": 6.6661,
        "change": 0.0082,
        "changePct": 0.12,
        "asOf": "2026-12-09",
        "prevAsOf": "2026-12-08",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-10",
          "close": 6.6734,
          "prevDate": "2026-12-09",
          "prevClose": 6.6743,
          "change": -0.0009,
          "changePct": -0.01,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-09",
          "close": 6.6743,
          "prevDate": "2026-12-08",
          "prevClose": 6.6661,
          "change": 0.0082,
          "changePct": 0.12,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 6.6734,
        "series": [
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
            "close": 6.6743
          },
          {
            "date": "2026-12-10",
            "close": 6.6734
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
        "close": 32.9607,
        "prevClose": 32.9648,
        "change": -0.0041,
        "changePct": -0.01,
        "asOf": "2026-12-09",
        "prevAsOf": "2026-12-08",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-10",
          "close": 32.999,
          "prevDate": "2026-12-09",
          "prevClose": 32.9607,
          "change": 0.0383,
          "changePct": 0.12,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-09",
          "close": 32.9607,
          "prevDate": "2026-12-08",
          "prevClose": 32.9648,
          "change": -0.0041,
          "changePct": -0.01,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 32.999,
        "series": [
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
            "close": 32.9607
          },
          {
            "date": "2026-12-10",
            "close": 32.999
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
        "close": 38976.8086,
        "prevClose": 38886.2813,
        "change": 90.5273,
        "changePct": 0.23,
        "asOf": "2026-12-08",
        "prevAsOf": "2026-12-07",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-08",
          "close": 38976.8086,
          "prevDate": "2026-12-07",
          "prevClose": 38886.2813,
          "change": 90.5273,
          "changePct": 0.23,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-08",
          "close": 38976.8086,
          "prevDate": "2026-12-07",
          "prevClose": 38886.2813,
          "change": 90.5273,
          "changePct": 0.23,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 38633.29,
        "series": [
          {
            "date": "2026-12-01",
            "close": 41540.0391
          },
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
          }
        ],
        "currency": "TWD",
        "timezone": "Asia/Taipei",
        "source": "Yahoo Finance chart API（日線）"
      }
    }
  }
};
