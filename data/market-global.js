/**
 * market-global.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-global-market.mjs
 *
 * 國際行情中繼資料，供每日 dashboard 更新流程讀用，不會被 index.html 載入。
 * ok:false 代表該標的當次抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_GLOBAL = {
  "fetchedAt": "2026-12-29T18:32:37.463Z",
  "okCount": 16,
  "totalCount": 16,
  "items": {
    "sox": {
      "ok": true,
      "label": "費城半導體 SOX",
      "symbol": "%5ESOX",
      "value": {
        "close": 9825.0703,
        "prevClose": 9743.25,
        "change": 81.8203,
        "changePct": 0.84,
        "asOf": "2026-12-28",
        "prevAsOf": "2026-12-24",
        "gapDays": 4,
        "gapSuspect": true,
        "live": true,
        "latest": {
          "date": "2026-12-29",
          "close": 9640.2617,
          "prevDate": "2026-12-28",
          "prevClose": 9825.0703,
          "change": -184.8086,
          "changePct": -1.88,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-28",
          "close": 9825.0703,
          "prevDate": "2026-12-24",
          "prevClose": 9743.25,
          "change": 81.8203,
          "changePct": 0.84,
          "gapDays": 4,
          "gapSuspect": true
        },
        "quotePrice": 9640.262,
        "series": [
          {
            "date": "2026-12-21",
            "close": 10125.6201
          },
          {
            "date": "2026-12-22",
            "close": 9662.6396
          },
          {
            "date": "2026-12-23",
            "close": 9831.2695
          },
          {
            "date": "2026-12-24",
            "close": 9743.25
          },
          {
            "date": "2026-12-28",
            "close": 9825.0703
          },
          {
            "date": "2026-12-29",
            "close": 9640.2617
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
        "close": 15.43,
        "prevClose": 14.82,
        "change": 0.61,
        "changePct": 4.12,
        "asOf": "2026-12-28",
        "prevAsOf": "2026-12-24",
        "gapDays": 4,
        "gapSuspect": true,
        "live": true,
        "latest": {
          "date": "2026-12-29",
          "close": 15.79,
          "prevDate": "2026-12-28",
          "prevClose": 15.43,
          "change": 0.36,
          "changePct": 2.33,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-28",
          "close": 15.43,
          "prevDate": "2026-12-24",
          "prevClose": 14.82,
          "change": 0.61,
          "changePct": 4.12,
          "gapDays": 4,
          "gapSuspect": true
        },
        "quotePrice": 15.79,
        "series": [
          {
            "date": "2026-12-21",
            "close": 17
          },
          {
            "date": "2026-12-22",
            "close": 17.35
          },
          {
            "date": "2026-12-23",
            "close": 15.68
          },
          {
            "date": "2026-12-24",
            "close": 14.82
          },
          {
            "date": "2026-12-28",
            "close": 15.43
          },
          {
            "date": "2026-12-29",
            "close": 15.79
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
        "close": 7418.9702,
        "prevClose": 7430.9302,
        "change": -11.96,
        "changePct": -0.16,
        "asOf": "2026-12-28",
        "prevAsOf": "2026-12-24",
        "gapDays": 4,
        "gapSuspect": true,
        "live": true,
        "latest": {
          "date": "2026-12-29",
          "close": 7382.3398,
          "prevDate": "2026-12-28",
          "prevClose": 7418.9702,
          "change": -36.6304,
          "changePct": -0.49,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-28",
          "close": 7418.9702,
          "prevDate": "2026-12-24",
          "prevClose": 7430.9302,
          "change": -11.96,
          "changePct": -0.16,
          "gapDays": 4,
          "gapSuspect": true
        },
        "quotePrice": 7382.34,
        "series": [
          {
            "date": "2026-12-21",
            "close": 7349.1602
          },
          {
            "date": "2026-12-22",
            "close": 7318.0698
          },
          {
            "date": "2026-12-23",
            "close": 7378.4399
          },
          {
            "date": "2026-12-24",
            "close": 7430.9302
          },
          {
            "date": "2026-12-28",
            "close": 7418.9702
          },
          {
            "date": "2026-12-29",
            "close": 7382.3398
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
        "close": 25090.6309,
        "prevClose": 25187.1504,
        "change": -96.5195,
        "changePct": -0.38,
        "asOf": "2026-12-28",
        "prevAsOf": "2026-12-24",
        "gapDays": 4,
        "gapSuspect": true,
        "live": true,
        "latest": {
          "date": "2026-12-29",
          "close": 24916.3691,
          "prevDate": "2026-12-28",
          "prevClose": 25090.6309,
          "change": -174.2618,
          "changePct": -0.69,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-28",
          "close": 25090.6309,
          "prevDate": "2026-12-24",
          "prevClose": 25187.1504,
          "change": -96.5195,
          "changePct": -0.38,
          "gapDays": 4,
          "gapSuspect": true
        },
        "quotePrice": 24916.37,
        "series": [
          {
            "date": "2026-12-21",
            "close": 25017.2793
          },
          {
            "date": "2026-12-22",
            "close": 24745.9805
          },
          {
            "date": "2026-12-23",
            "close": 25028.9609
          },
          {
            "date": "2026-12-24",
            "close": 25187.1504
          },
          {
            "date": "2026-12-28",
            "close": 25090.6309
          },
          {
            "date": "2026-12-29",
            "close": 24916.3691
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
        "close": 50481.9219,
        "prevClose": 50539.1484,
        "change": -57.2265,
        "changePct": -0.11,
        "asOf": "2026-12-28",
        "prevAsOf": "2026-12-24",
        "gapDays": 4,
        "gapSuspect": true,
        "live": true,
        "latest": {
          "date": "2026-12-29",
          "close": 50390.1289,
          "prevDate": "2026-12-28",
          "prevClose": 50481.9219,
          "change": -91.793,
          "changePct": -0.18,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-28",
          "close": 50481.9219,
          "prevDate": "2026-12-24",
          "prevClose": 50539.1484,
          "change": -57.2265,
          "changePct": -0.11,
          "gapDays": 4,
          "gapSuspect": true
        },
        "quotePrice": 50390.13,
        "series": [
          {
            "date": "2026-12-21",
            "close": 49799.8281
          },
          {
            "date": "2026-12-22",
            "close": 49781.2305
          },
          {
            "date": "2026-12-23",
            "close": 50106.4609
          },
          {
            "date": "2026-12-24",
            "close": 50539.1484
          },
          {
            "date": "2026-12-28",
            "close": 50481.9219
          },
          {
            "date": "2026-12-29",
            "close": 50390.1289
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
        "close": 5.036,
        "prevClose": 5.028,
        "change": 0.008,
        "changePct": 0.16,
        "asOf": "2026-12-28",
        "prevAsOf": "2026-12-24",
        "gapDays": 4,
        "gapSuspect": true,
        "live": true,
        "latest": {
          "date": "2026-12-29",
          "close": 5.07,
          "prevDate": "2026-12-28",
          "prevClose": 5.036,
          "change": 0.034,
          "changePct": 0.68,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-28",
          "close": 5.036,
          "prevDate": "2026-12-24",
          "prevClose": 5.028,
          "change": 0.008,
          "changePct": 0.16,
          "gapDays": 4,
          "gapSuspect": true
        },
        "quotePrice": 5.07,
        "series": [
          {
            "date": "2026-12-21",
            "close": 5.01
          },
          {
            "date": "2026-12-22",
            "close": 5.011
          },
          {
            "date": "2026-12-23",
            "close": 5.028
          },
          {
            "date": "2026-12-24",
            "close": 5.028
          },
          {
            "date": "2026-12-28",
            "close": 5.036
          },
          {
            "date": "2026-12-29",
            "close": 5.07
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
        "close": 5.438,
        "prevClose": 5.432,
        "change": 0.006,
        "changePct": 0.11,
        "asOf": "2026-12-28",
        "prevAsOf": "2026-12-24",
        "gapDays": 4,
        "gapSuspect": true,
        "live": true,
        "latest": {
          "date": "2026-12-29",
          "close": 5.465,
          "prevDate": "2026-12-28",
          "prevClose": 5.438,
          "change": 0.027,
          "changePct": 0.5,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-28",
          "close": 5.438,
          "prevDate": "2026-12-24",
          "prevClose": 5.432,
          "change": 0.006,
          "changePct": 0.11,
          "gapDays": 4,
          "gapSuspect": true
        },
        "quotePrice": 5.465,
        "series": [
          {
            "date": "2026-12-21",
            "close": 5.399
          },
          {
            "date": "2026-12-22",
            "close": 5.41
          },
          {
            "date": "2026-12-23",
            "close": 5.426
          },
          {
            "date": "2026-12-24",
            "close": 5.432
          },
          {
            "date": "2026-12-28",
            "close": 5.438
          },
          {
            "date": "2026-12-29",
            "close": 5.465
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
        "close": 4.87,
        "prevClose": 4.862,
        "change": 0.008,
        "changePct": 0.16,
        "asOf": "2026-12-28",
        "prevAsOf": "2026-12-24",
        "gapDays": 4,
        "gapSuspect": true,
        "live": true,
        "latest": {
          "date": "2026-12-29",
          "close": 4.902,
          "prevDate": "2026-12-28",
          "prevClose": 4.87,
          "change": 0.032,
          "changePct": 0.66,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-28",
          "close": 4.87,
          "prevDate": "2026-12-24",
          "prevClose": 4.862,
          "change": 0.008,
          "changePct": 0.16,
          "gapDays": 4,
          "gapSuspect": true
        },
        "quotePrice": 4.902,
        "series": [
          {
            "date": "2026-12-21",
            "close": 4.854
          },
          {
            "date": "2026-12-22",
            "close": 4.853
          },
          {
            "date": "2026-12-23",
            "close": 4.869
          },
          {
            "date": "2026-12-24",
            "close": 4.862
          },
          {
            "date": "2026-12-28",
            "close": 4.87
          },
          {
            "date": "2026-12-29",
            "close": 4.902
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
        "close": 106.4,
        "prevClose": 106.06,
        "change": 0.34,
        "changePct": 0.32,
        "asOf": "2026-12-28",
        "prevAsOf": "2026-12-24",
        "gapDays": 4,
        "gapSuspect": true,
        "live": true,
        "latest": {
          "date": "2026-12-29",
          "close": 106.769,
          "prevDate": "2026-12-28",
          "prevClose": 106.4,
          "change": 0.369,
          "changePct": 0.35,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-28",
          "close": 106.4,
          "prevDate": "2026-12-24",
          "prevClose": 106.06,
          "change": 0.34,
          "changePct": 0.32,
          "gapDays": 4,
          "gapSuspect": true
        },
        "quotePrice": 106.769,
        "series": [
          {
            "date": "2026-12-21",
            "close": 106.16
          },
          {
            "date": "2026-12-22",
            "close": 106.11
          },
          {
            "date": "2026-12-23",
            "close": 106.37
          },
          {
            "date": "2026-12-24",
            "close": 106.06
          },
          {
            "date": "2026-12-28",
            "close": 106.4
          },
          {
            "date": "2026-12-29",
            "close": 106.769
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
        "close": 79.89,
        "prevClose": 80.93,
        "change": -1.04,
        "changePct": -1.29,
        "asOf": "2026-12-28",
        "prevAsOf": "2026-12-24",
        "gapDays": 4,
        "gapSuspect": true,
        "live": true,
        "latest": {
          "date": "2026-12-29",
          "close": 79.1,
          "prevDate": "2026-12-28",
          "prevClose": 79.89,
          "change": -0.79,
          "changePct": -0.99,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-28",
          "close": 79.89,
          "prevDate": "2026-12-24",
          "prevClose": 80.93,
          "change": -1.04,
          "changePct": -1.29,
          "gapDays": 4,
          "gapSuspect": true
        },
        "quotePrice": 79.1,
        "series": [
          {
            "date": "2026-12-21",
            "close": 81.94
          },
          {
            "date": "2026-12-22",
            "close": 84.34
          },
          {
            "date": "2026-12-23",
            "close": 81.29
          },
          {
            "date": "2026-12-24",
            "close": 80.93
          },
          {
            "date": "2026-12-28",
            "close": 79.89
          },
          {
            "date": "2026-12-29",
            "close": 79.1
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
        "close": 90.15,
        "prevClose": 90.8,
        "change": -0.65,
        "changePct": -0.72,
        "asOf": "2026-12-28",
        "prevAsOf": "2026-12-24",
        "gapDays": 4,
        "gapSuspect": true,
        "live": true,
        "latest": {
          "date": "2026-12-29",
          "close": 87.35,
          "prevDate": "2026-12-28",
          "prevClose": 90.15,
          "change": -2.8,
          "changePct": -3.11,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-28",
          "close": 90.15,
          "prevDate": "2026-12-24",
          "prevClose": 90.8,
          "change": -0.65,
          "changePct": -0.72,
          "gapDays": 4,
          "gapSuspect": true
        },
        "quotePrice": 87.35,
        "series": [
          {
            "date": "2026-12-21",
            "close": 90.61
          },
          {
            "date": "2026-12-22",
            "close": 93.9
          },
          {
            "date": "2026-12-23",
            "close": 90.65
          },
          {
            "date": "2026-12-24",
            "close": 90.8
          },
          {
            "date": "2026-12-28",
            "close": 90.15
          },
          {
            "date": "2026-12-29",
            "close": 87.35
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
        "close": 3603.1001,
        "prevClose": 3646.7,
        "change": -43.5999,
        "changePct": -1.2,
        "asOf": "2026-12-28",
        "prevAsOf": "2026-12-24",
        "gapDays": 4,
        "gapSuspect": true,
        "live": true,
        "latest": {
          "date": "2026-12-29",
          "close": 3563,
          "prevDate": "2026-12-28",
          "prevClose": 3603.1001,
          "change": -40.1001,
          "changePct": -1.11,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-28",
          "close": 3603.1001,
          "prevDate": "2026-12-24",
          "prevClose": 3646.7,
          "change": -43.5999,
          "changePct": -1.2,
          "gapDays": 4,
          "gapSuspect": true
        },
        "quotePrice": 3563,
        "series": [
          {
            "date": "2026-12-21",
            "close": 3635.8999
          },
          {
            "date": "2026-12-22",
            "close": 3607.3
          },
          {
            "date": "2026-12-23",
            "close": 3618.6001
          },
          {
            "date": "2026-12-24",
            "close": 3646.7
          },
          {
            "date": "2026-12-28",
            "close": 3603.1001
          },
          {
            "date": "2026-12-29",
            "close": 3563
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
        "close": 161.907,
        "prevClose": 161.809,
        "change": 0.098,
        "changePct": 0.06,
        "asOf": "2026-12-28",
        "prevAsOf": "2026-12-24",
        "gapDays": 4,
        "gapSuspect": true,
        "live": true,
        "latest": {
          "date": "2026-12-29",
          "close": 162.703,
          "prevDate": "2026-12-28",
          "prevClose": 161.907,
          "change": 0.796,
          "changePct": 0.49,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-28",
          "close": 161.907,
          "prevDate": "2026-12-24",
          "prevClose": 161.809,
          "change": 0.098,
          "changePct": 0.06,
          "gapDays": 4,
          "gapSuspect": true
        },
        "quotePrice": 162.703,
        "series": [
          {
            "date": "2026-12-21",
            "close": 161.691
          },
          {
            "date": "2026-12-22",
            "close": 161.692
          },
          {
            "date": "2026-12-23",
            "close": 161.609
          },
          {
            "date": "2026-12-24",
            "close": 161.809
          },
          {
            "date": "2026-12-28",
            "close": 161.907
          },
          {
            "date": "2026-12-29",
            "close": 162.703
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
        "close": 6.7052,
        "prevClose": 6.7052,
        "change": 0,
        "changePct": 0,
        "asOf": "2026-12-28",
        "prevAsOf": "2026-12-24",
        "gapDays": 4,
        "gapSuspect": true,
        "live": true,
        "latest": {
          "date": "2026-12-29",
          "close": 6.6599,
          "prevDate": "2026-12-28",
          "prevClose": 6.7052,
          "change": -0.0453,
          "changePct": -0.68,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-28",
          "close": 6.7052,
          "prevDate": "2026-12-24",
          "prevClose": 6.7052,
          "change": 0,
          "changePct": 0,
          "gapDays": 4,
          "gapSuspect": true
        },
        "quotePrice": 6.6599,
        "series": [
          {
            "date": "2026-12-21",
            "close": 6.7052
          },
          {
            "date": "2026-12-22",
            "close": 6.7052
          },
          {
            "date": "2026-12-23",
            "close": 6.7052
          },
          {
            "date": "2026-12-24",
            "close": 6.7052
          },
          {
            "date": "2026-12-28",
            "close": 6.7052
          },
          {
            "date": "2026-12-29",
            "close": 6.6599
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
        "close": 32.985,
        "prevClose": 33.0537,
        "change": -0.0687,
        "changePct": -0.21,
        "asOf": "2026-12-28",
        "prevAsOf": "2026-12-24",
        "gapDays": 4,
        "gapSuspect": true,
        "live": true,
        "latest": {
          "date": "2026-12-29",
          "close": 32.993,
          "prevDate": "2026-12-28",
          "prevClose": 32.985,
          "change": 0.008,
          "changePct": 0.02,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-28",
          "close": 32.985,
          "prevDate": "2026-12-24",
          "prevClose": 33.0537,
          "change": -0.0687,
          "changePct": -0.21,
          "gapDays": 4,
          "gapSuspect": true
        },
        "quotePrice": 32.993,
        "series": [
          {
            "date": "2026-12-21",
            "close": 33.1038
          },
          {
            "date": "2026-12-22",
            "close": 33.0157
          },
          {
            "date": "2026-12-23",
            "close": 33.0779
          },
          {
            "date": "2026-12-24",
            "close": 33.0537
          },
          {
            "date": "2026-12-28",
            "close": 32.985
          },
          {
            "date": "2026-12-29",
            "close": 32.993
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
        "close": 37870.3398,
        "prevClose": 38040.0195,
        "change": -169.6797,
        "changePct": -0.45,
        "asOf": "2026-12-28",
        "prevAsOf": "2026-12-24",
        "gapDays": 4,
        "gapSuspect": true,
        "live": false,
        "latest": {
          "date": "2026-12-28",
          "close": 37870.3398,
          "prevDate": "2026-12-24",
          "prevClose": 38040.0195,
          "change": -169.6797,
          "changePct": -0.45,
          "gapDays": 4,
          "gapSuspect": true
        },
        "settled": {
          "date": "2026-12-28",
          "close": 37870.3398,
          "prevDate": "2026-12-24",
          "prevClose": 38040.0195,
          "change": -169.6797,
          "changePct": -0.45,
          "gapDays": 4,
          "gapSuspect": true
        },
        "quotePrice": 38774.44,
        "series": [
          {
            "date": "2026-12-18",
            "close": 38437.3789
          },
          {
            "date": "2026-12-21",
            "close": 39520.6914
          },
          {
            "date": "2026-12-22",
            "close": 38667.4883
          },
          {
            "date": "2026-12-23",
            "close": 37271.1289
          },
          {
            "date": "2026-12-24",
            "close": 38040.0195
          },
          {
            "date": "2026-12-28",
            "close": 37870.3398
          }
        ],
        "currency": "TWD",
        "timezone": "Asia/Taipei",
        "source": "Yahoo Finance chart API（日線）"
      }
    }
  }
};
