/**
 * market-global.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-global-market.mjs
 *
 * 國際行情中繼資料，供每日 dashboard 更新流程讀用，不會被 index.html 載入。
 * ok:false 代表該標的當次抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_GLOBAL = {
  "fetchedAt": "2026-12-25T02:54:18.843Z",
  "okCount": 16,
  "totalCount": 16,
  "items": {
    "sox": {
      "ok": true,
      "label": "費城半導體 SOX",
      "symbol": "%5ESOX",
      "value": {
        "close": 9743.2529,
        "prevClose": 9831.2695,
        "change": -88.0166,
        "changePct": -0.9,
        "asOf": "2026-12-24",
        "prevAsOf": "2026-12-23",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-24",
          "close": 9743.2529,
          "prevDate": "2026-12-23",
          "prevClose": 9831.2695,
          "change": -88.0166,
          "changePct": -0.9,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-24",
          "close": 9743.2529,
          "prevDate": "2026-12-23",
          "prevClose": 9831.2695,
          "change": -88.0166,
          "changePct": -0.9,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 9743.253,
        "series": [
          {
            "date": "2026-12-17",
            "close": 10180.0303
          },
          {
            "date": "2026-12-18",
            "close": 10194.4102
          },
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
            "close": 9743.2529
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
        "close": 14.82,
        "prevClose": 15.68,
        "change": -0.86,
        "changePct": -5.48,
        "asOf": "2026-12-24",
        "prevAsOf": "2026-12-23",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-24",
          "close": 14.82,
          "prevDate": "2026-12-23",
          "prevClose": 15.68,
          "change": -0.86,
          "changePct": -5.48,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-24",
          "close": 14.82,
          "prevDate": "2026-12-23",
          "prevClose": 15.68,
          "change": -0.86,
          "changePct": -5.48,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 14.82,
        "series": [
          {
            "date": "2026-12-17",
            "close": 20.38
          },
          {
            "date": "2026-12-18",
            "close": 17.39
          },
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
        "close": 7430.9302,
        "prevClose": 7378.4399,
        "change": 52.4903,
        "changePct": 0.71,
        "asOf": "2026-12-24",
        "prevAsOf": "2026-12-23",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-24",
          "close": 7430.9302,
          "prevDate": "2026-12-23",
          "prevClose": 7378.4399,
          "change": 52.4903,
          "changePct": 0.71,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-24",
          "close": 7430.9302,
          "prevDate": "2026-12-23",
          "prevClose": 7378.4399,
          "change": 52.4903,
          "changePct": 0.71,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 7430.93,
        "series": [
          {
            "date": "2026-12-17",
            "close": 7196.6001
          },
          {
            "date": "2026-12-18",
            "close": 7301.3301
          },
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
        "close": 25187.1504,
        "prevClose": 25028.9609,
        "change": 158.1895,
        "changePct": 0.63,
        "asOf": "2026-12-24",
        "prevAsOf": "2026-12-23",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-24",
          "close": 25187.1504,
          "prevDate": "2026-12-23",
          "prevClose": 25028.9609,
          "change": 158.1895,
          "changePct": 0.63,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-24",
          "close": 25187.1504,
          "prevDate": "2026-12-23",
          "prevClose": 25028.9609,
          "change": 158.1895,
          "changePct": 0.63,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 25187.15,
        "series": [
          {
            "date": "2026-12-17",
            "close": 24420.1797
          },
          {
            "date": "2026-12-18",
            "close": 24888.1797
          },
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
        "close": 50539.1484,
        "prevClose": 50106.4609,
        "change": 432.6875,
        "changePct": 0.86,
        "asOf": "2026-12-24",
        "prevAsOf": "2026-12-23",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-24",
          "close": 50539.1484,
          "prevDate": "2026-12-23",
          "prevClose": 50106.4609,
          "change": 432.6875,
          "changePct": 0.86,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-24",
          "close": 50539.1484,
          "prevDate": "2026-12-23",
          "prevClose": 50106.4609,
          "change": 432.6875,
          "changePct": 0.86,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 50539.15,
        "series": [
          {
            "date": "2026-12-17",
            "close": 48973.7891
          },
          {
            "date": "2026-12-18",
            "close": 49574.6289
          },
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
        "close": 5.028,
        "prevClose": 5.028,
        "change": 0,
        "changePct": 0,
        "asOf": "2026-12-24",
        "prevAsOf": "2026-12-23",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-24",
          "close": 5.028,
          "prevDate": "2026-12-23",
          "prevClose": 5.028,
          "change": 0,
          "changePct": 0,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-24",
          "close": 5.028,
          "prevDate": "2026-12-23",
          "prevClose": 5.028,
          "change": 0,
          "changePct": 0,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 5.028,
        "series": [
          {
            "date": "2026-12-17",
            "close": 4.971
          },
          {
            "date": "2026-12-18",
            "close": 4.979
          },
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
        "close": 5.432,
        "prevClose": 5.426,
        "change": 0.006,
        "changePct": 0.11,
        "asOf": "2026-12-24",
        "prevAsOf": "2026-12-23",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-24",
          "close": 5.432,
          "prevDate": "2026-12-23",
          "prevClose": 5.426,
          "change": 0.006,
          "changePct": 0.11,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-24",
          "close": 5.432,
          "prevDate": "2026-12-23",
          "prevClose": 5.426,
          "change": 0.006,
          "changePct": 0.11,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 5.432,
        "series": [
          {
            "date": "2026-12-17",
            "close": 5.364
          },
          {
            "date": "2026-12-18",
            "close": 5.372
          },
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
        "close": 4.862,
        "prevClose": 4.869,
        "change": -0.007,
        "changePct": -0.14,
        "asOf": "2026-12-24",
        "prevAsOf": "2026-12-23",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-24",
          "close": 4.862,
          "prevDate": "2026-12-23",
          "prevClose": 4.869,
          "change": -0.007,
          "changePct": -0.14,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-24",
          "close": 4.862,
          "prevDate": "2026-12-23",
          "prevClose": 4.869,
          "change": -0.007,
          "changePct": -0.14,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 4.862,
        "series": [
          {
            "date": "2026-12-17",
            "close": 4.805
          },
          {
            "date": "2026-12-18",
            "close": 4.818
          },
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
        "close": 106.37,
        "prevClose": 106.11,
        "change": 0.26,
        "changePct": 0.25,
        "asOf": "2026-12-23",
        "prevAsOf": "2026-12-22",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-24",
          "close": 106.064,
          "prevDate": "2026-12-23",
          "prevClose": 106.37,
          "change": -0.306,
          "changePct": -0.29,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-23",
          "close": 106.37,
          "prevDate": "2026-12-22",
          "prevClose": 106.11,
          "change": 0.26,
          "changePct": 0.25,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 106.064,
        "series": [
          {
            "date": "2026-12-17",
            "close": 106.05
          },
          {
            "date": "2026-12-18",
            "close": 106.29
          },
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
            "close": 106.064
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
        "close": 81.29,
        "prevClose": 84.34,
        "change": -3.05,
        "changePct": -3.62,
        "asOf": "2026-12-23",
        "prevAsOf": "2026-12-22",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-24",
          "close": 80.93,
          "prevDate": "2026-12-23",
          "prevClose": 81.29,
          "change": -0.36,
          "changePct": -0.44,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-23",
          "close": 81.29,
          "prevDate": "2026-12-22",
          "prevClose": 84.34,
          "change": -3.05,
          "changePct": -3.62,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 80.93,
        "series": [
          {
            "date": "2026-12-17",
            "close": 81.51
          },
          {
            "date": "2026-12-18",
            "close": 81.25
          },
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
        "close": 90.65,
        "prevClose": 93.9,
        "change": -3.25,
        "changePct": -3.46,
        "asOf": "2026-12-23",
        "prevAsOf": "2026-12-22",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-24",
          "close": 88.22,
          "prevDate": "2026-12-23",
          "prevClose": 90.65,
          "change": -2.43,
          "changePct": -2.68,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-23",
          "close": 90.65,
          "prevDate": "2026-12-22",
          "prevClose": 93.9,
          "change": -3.25,
          "changePct": -3.46,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 88.22,
        "series": [
          {
            "date": "2026-12-17",
            "close": 89.66
          },
          {
            "date": "2026-12-18",
            "close": 90.02
          },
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
            "close": 88.22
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
        "close": 3618.6001,
        "prevClose": 3607.3,
        "change": 11.3001,
        "changePct": 0.31,
        "asOf": "2026-12-23",
        "prevAsOf": "2026-12-22",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-24",
          "close": 3646.7,
          "prevDate": "2026-12-23",
          "prevClose": 3618.6001,
          "change": 28.0999,
          "changePct": 0.78,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-23",
          "close": 3618.6001,
          "prevDate": "2026-12-22",
          "prevClose": 3607.3,
          "change": 11.3001,
          "changePct": 0.31,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 3646.7,
        "series": [
          {
            "date": "2026-12-17",
            "close": 3734.6001
          },
          {
            "date": "2026-12-18",
            "close": 3677.8999
          },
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
        "close": 161.809,
        "prevClose": 161.609,
        "change": 0.2,
        "changePct": 0.12,
        "asOf": "2026-12-24",
        "prevAsOf": "2026-12-23",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-25",
          "close": 161.878,
          "prevDate": "2026-12-24",
          "prevClose": 161.809,
          "change": 0.069,
          "changePct": 0.04,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-24",
          "close": 161.809,
          "prevDate": "2026-12-23",
          "prevClose": 161.609,
          "change": 0.2,
          "changePct": 0.12,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 161.878,
        "series": [
          {
            "date": "2026-12-18",
            "close": 161.496
          },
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
            "date": "2026-12-25",
            "close": 161.878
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
        "asOf": "2026-12-24",
        "prevAsOf": "2026-12-23",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-25",
          "close": 6.6812,
          "prevDate": "2026-12-24",
          "prevClose": 6.7052,
          "change": -0.024,
          "changePct": -0.36,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-24",
          "close": 6.7052,
          "prevDate": "2026-12-23",
          "prevClose": 6.7052,
          "change": 0,
          "changePct": 0,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 6.6812,
        "series": [
          {
            "date": "2026-12-18",
            "close": 6.7052
          },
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
            "date": "2026-12-25",
            "close": 6.6812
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
        "close": 33.0537,
        "prevClose": 33.0779,
        "change": -0.0242,
        "changePct": -0.07,
        "asOf": "2026-12-24",
        "prevAsOf": "2026-12-23",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-25",
          "close": 32.983,
          "prevDate": "2026-12-24",
          "prevClose": 33.0537,
          "change": -0.0707,
          "changePct": -0.21,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-24",
          "close": 33.0537,
          "prevDate": "2026-12-23",
          "prevClose": 33.0779,
          "change": -0.0242,
          "changePct": -0.07,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 32.983,
        "series": [
          {
            "date": "2026-12-18",
            "close": 33.0989
          },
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
            "date": "2026-12-25",
            "close": 32.983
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
        "close": 38040.0195,
        "prevClose": 37271.1289,
        "change": 768.8906,
        "changePct": 2.06,
        "asOf": "2026-12-24",
        "prevAsOf": "2026-12-23",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-24",
          "close": 38040.0195,
          "prevDate": "2026-12-23",
          "prevClose": 37271.1289,
          "change": 768.8906,
          "changePct": 2.06,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-24",
          "close": 38040.0195,
          "prevDate": "2026-12-23",
          "prevClose": 37271.1289,
          "change": 768.8906,
          "changePct": 2.06,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 38040.02,
        "series": [
          {
            "date": "2026-12-17",
            "close": 38267.2305
          },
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
          }
        ],
        "currency": "TWD",
        "timezone": "Asia/Taipei",
        "source": "Yahoo Finance chart API（日線）"
      }
    }
  }
};
