/**
 * market-global.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-global-market.mjs
 *
 * 國際行情中繼資料，供每日 dashboard 更新流程讀用，不會被 index.html 載入。
 * ok:false 代表該標的當次抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_GLOBAL = {
  "fetchedAt": "2026-12-24T03:01:31.464Z",
  "okCount": 16,
  "totalCount": 16,
  "items": {
    "sox": {
      "ok": true,
      "label": "費城半導體 SOX",
      "symbol": "%5ESOX",
      "value": {
        "close": 9831.2646,
        "prevClose": 9662.6396,
        "change": 168.625,
        "changePct": 1.75,
        "asOf": "2026-12-23",
        "prevAsOf": "2026-12-22",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-23",
          "close": 9831.2646,
          "prevDate": "2026-12-22",
          "prevClose": 9662.6396,
          "change": 168.625,
          "changePct": 1.75,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-23",
          "close": 9831.2646,
          "prevDate": "2026-12-22",
          "prevClose": 9662.6396,
          "change": 168.625,
          "changePct": 1.75,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 9831.265,
        "series": [
          {
            "date": "2026-12-16",
            "close": 9369.9297
          },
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
            "close": 9831.2646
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
        "close": 15.68,
        "prevClose": 17.35,
        "change": -1.67,
        "changePct": -9.63,
        "asOf": "2026-12-23",
        "prevAsOf": "2026-12-22",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-23",
          "close": 15.68,
          "prevDate": "2026-12-22",
          "prevClose": 17.35,
          "change": -1.67,
          "changePct": -9.63,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-23",
          "close": 15.68,
          "prevDate": "2026-12-22",
          "prevClose": 17.35,
          "change": -1.67,
          "changePct": -9.63,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 15.68,
        "series": [
          {
            "date": "2026-12-16",
            "close": 23.77
          },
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
        "close": 7378.4399,
        "prevClose": 7318.0698,
        "change": 60.3701,
        "changePct": 0.82,
        "asOf": "2026-12-23",
        "prevAsOf": "2026-12-22",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-23",
          "close": 7378.4399,
          "prevDate": "2026-12-22",
          "prevClose": 7318.0698,
          "change": 60.3701,
          "changePct": 0.82,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-23",
          "close": 7378.4399,
          "prevDate": "2026-12-22",
          "prevClose": 7318.0698,
          "change": 60.3701,
          "changePct": 0.82,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 7378.44,
        "series": [
          {
            "date": "2026-12-16",
            "close": 6974.0801
          },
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
        "close": 25028.9629,
        "prevClose": 24745.9805,
        "change": 282.9824,
        "changePct": 1.14,
        "asOf": "2026-12-23",
        "prevAsOf": "2026-12-22",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-23",
          "close": 25028.9629,
          "prevDate": "2026-12-22",
          "prevClose": 24745.9805,
          "change": 282.9824,
          "changePct": 1.14,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-23",
          "close": 25028.9629,
          "prevDate": "2026-12-22",
          "prevClose": 24745.9805,
          "change": 282.9824,
          "changePct": 1.14,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 25028.963,
        "series": [
          {
            "date": "2026-12-16",
            "close": 23448.5
          },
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
            "close": 25028.9629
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
        "close": 50106.4609,
        "prevClose": 49781.2305,
        "change": 325.2304,
        "changePct": 0.65,
        "asOf": "2026-12-23",
        "prevAsOf": "2026-12-22",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-23",
          "close": 50106.4609,
          "prevDate": "2026-12-22",
          "prevClose": 49781.2305,
          "change": 325.2304,
          "changePct": 0.65,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-23",
          "close": 50106.4609,
          "prevDate": "2026-12-22",
          "prevClose": 49781.2305,
          "change": 325.2304,
          "changePct": 0.65,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 50106.46,
        "series": [
          {
            "date": "2026-12-16",
            "close": 47916.4219
          },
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
        "prevClose": 5.011,
        "change": 0.017,
        "changePct": 0.34,
        "asOf": "2026-12-23",
        "prevAsOf": "2026-12-22",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-23",
          "close": 5.028,
          "prevDate": "2026-12-22",
          "prevClose": 5.011,
          "change": 0.017,
          "changePct": 0.34,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-23",
          "close": 5.028,
          "prevDate": "2026-12-22",
          "prevClose": 5.011,
          "change": 0.017,
          "changePct": 0.34,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 5.028,
        "series": [
          {
            "date": "2026-12-16",
            "close": 4.895
          },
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
        "close": 5.426,
        "prevClose": 5.41,
        "change": 0.016,
        "changePct": 0.3,
        "asOf": "2026-12-23",
        "prevAsOf": "2026-12-22",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-23",
          "close": 5.426,
          "prevDate": "2026-12-22",
          "prevClose": 5.41,
          "change": 0.016,
          "changePct": 0.3,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-23",
          "close": 5.426,
          "prevDate": "2026-12-22",
          "prevClose": 5.41,
          "change": 0.016,
          "changePct": 0.3,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 5.426,
        "series": [
          {
            "date": "2026-12-16",
            "close": 5.298
          },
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
        "close": 4.869,
        "prevClose": 4.853,
        "change": 0.016,
        "changePct": 0.33,
        "asOf": "2026-12-23",
        "prevAsOf": "2026-12-22",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-23",
          "close": 4.869,
          "prevDate": "2026-12-22",
          "prevClose": 4.853,
          "change": 0.016,
          "changePct": 0.33,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-23",
          "close": 4.869,
          "prevDate": "2026-12-22",
          "prevClose": 4.853,
          "change": 0.016,
          "changePct": 0.33,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 4.869,
        "series": [
          {
            "date": "2026-12-16",
            "close": 4.725
          },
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
        "close": 106.11,
        "prevClose": 106.16,
        "change": -0.05,
        "changePct": -0.05,
        "asOf": "2026-12-22",
        "prevAsOf": "2026-12-21",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-23",
          "close": 106.23,
          "prevDate": "2026-12-22",
          "prevClose": 106.11,
          "change": 0.12,
          "changePct": 0.11,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-22",
          "close": 106.11,
          "prevDate": "2026-12-21",
          "prevClose": 106.16,
          "change": -0.05,
          "changePct": -0.05,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 106.23,
        "series": [
          {
            "date": "2026-12-16",
            "close": 106.62
          },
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
            "close": 106.23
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
        "close": 84.34,
        "prevClose": 81.94,
        "change": 2.4,
        "changePct": 2.93,
        "asOf": "2026-12-22",
        "prevAsOf": "2026-12-21",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-23",
          "close": 81.1,
          "prevDate": "2026-12-22",
          "prevClose": 84.34,
          "change": -3.24,
          "changePct": -3.84,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-22",
          "close": 84.34,
          "prevDate": "2026-12-21",
          "prevClose": 81.94,
          "change": 2.4,
          "changePct": 2.93,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 81.1,
        "series": [
          {
            "date": "2026-12-16",
            "close": 78.34
          },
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
            "close": 81.1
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
        "close": 93.9,
        "prevClose": 90.61,
        "change": 3.29,
        "changePct": 3.63,
        "asOf": "2026-12-22",
        "prevAsOf": "2026-12-21",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-23",
          "close": 88.15,
          "prevDate": "2026-12-22",
          "prevClose": 93.9,
          "change": -5.75,
          "changePct": -6.12,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-22",
          "close": 93.9,
          "prevDate": "2026-12-21",
          "prevClose": 90.61,
          "change": 3.29,
          "changePct": 3.63,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 88.15,
        "series": [
          {
            "date": "2026-12-16",
            "close": 86.18
          },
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
            "close": 88.15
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
        "close": 3607.3,
        "prevClose": 3635.8999,
        "change": -28.5999,
        "changePct": -0.79,
        "asOf": "2026-12-22",
        "prevAsOf": "2026-12-21",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-23",
          "close": 3648.8999,
          "prevDate": "2026-12-22",
          "prevClose": 3607.3,
          "change": 41.5999,
          "changePct": 1.15,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-22",
          "close": 3607.3,
          "prevDate": "2026-12-21",
          "prevClose": 3635.8999,
          "change": -28.5999,
          "changePct": -0.79,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 3648.9,
        "series": [
          {
            "date": "2026-12-16",
            "close": 3638.8
          },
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
            "close": 3648.8999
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
        "close": 161.609,
        "prevClose": 161.692,
        "change": -0.083,
        "changePct": -0.05,
        "asOf": "2026-12-23",
        "prevAsOf": "2026-12-22",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-24",
          "close": 161.762,
          "prevDate": "2026-12-23",
          "prevClose": 161.609,
          "change": 0.153,
          "changePct": 0.09,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-23",
          "close": 161.609,
          "prevDate": "2026-12-22",
          "prevClose": 161.692,
          "change": -0.083,
          "changePct": -0.05,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 161.762,
        "series": [
          {
            "date": "2026-12-17",
            "close": 162.144
          },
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
            "close": 161.762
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
        "asOf": "2026-12-23",
        "prevAsOf": "2026-12-22",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-24",
          "close": 6.6866,
          "prevDate": "2026-12-23",
          "prevClose": 6.7052,
          "change": -0.0186,
          "changePct": -0.28,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-23",
          "close": 6.7052,
          "prevDate": "2026-12-22",
          "prevClose": 6.7052,
          "change": 0,
          "changePct": 0,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 6.6866,
        "series": [
          {
            "date": "2026-12-17",
            "close": 6.711
          },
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
            "close": 6.6866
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
        "close": 33.0779,
        "prevClose": 33.0157,
        "change": 0.0622,
        "changePct": 0.19,
        "asOf": "2026-12-23",
        "prevAsOf": "2026-12-22",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-24",
          "close": 33.064,
          "prevDate": "2026-12-23",
          "prevClose": 33.0779,
          "change": -0.0139,
          "changePct": -0.04,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-23",
          "close": 33.0779,
          "prevDate": "2026-12-22",
          "prevClose": 33.0157,
          "change": 0.0622,
          "changePct": 0.19,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 33.064,
        "series": [
          {
            "date": "2026-12-17",
            "close": 33.067
          },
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
            "close": 33.064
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
        "close": 37271.1289,
        "prevClose": 38667.4883,
        "change": -1396.3594,
        "changePct": -3.61,
        "asOf": "2026-12-23",
        "prevAsOf": "2026-12-22",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-24",
          "close": 37985.0313,
          "prevDate": "2026-12-23",
          "prevClose": 37271.1289,
          "change": 713.9024,
          "changePct": 1.92,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-23",
          "close": 37271.1289,
          "prevDate": "2026-12-22",
          "prevClose": 38667.4883,
          "change": -1396.3594,
          "changePct": -3.61,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 37985.03,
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
            "close": 37985.0313
          }
        ],
        "currency": "TWD",
        "timezone": "Asia/Taipei",
        "source": "Yahoo Finance chart API（日線）"
      }
    }
  }
};
