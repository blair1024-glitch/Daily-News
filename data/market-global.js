/**
 * market-global.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-global-market.mjs
 *
 * 國際行情中繼資料，供每日 dashboard 更新流程讀用，不會被 index.html 載入。
 * ok:false 代表該標的當次抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_GLOBAL = {
  "fetchedAt": "2026-12-23T03:09:27.982Z",
  "okCount": 16,
  "totalCount": 16,
  "items": {
    "sox": {
      "ok": true,
      "label": "費城半導體 SOX",
      "symbol": "%5ESOX",
      "value": {
        "close": 9662.6348,
        "prevClose": 10125.6201,
        "change": -462.9853,
        "changePct": -4.57,
        "asOf": "2026-12-22",
        "prevAsOf": "2026-12-21",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-22",
          "close": 9662.6348,
          "prevDate": "2026-12-21",
          "prevClose": 10125.6201,
          "change": -462.9853,
          "changePct": -4.57,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-22",
          "close": 9662.6348,
          "prevDate": "2026-12-21",
          "prevClose": 10125.6201,
          "change": -462.9853,
          "changePct": -4.57,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 9662.635,
        "series": [
          {
            "date": "2026-12-15",
            "close": 8840.1904
          },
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
            "close": 9662.6348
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
        "close": 17.35,
        "prevClose": 17,
        "change": 0.35,
        "changePct": 2.06,
        "asOf": "2026-12-22",
        "prevAsOf": "2026-12-21",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-22",
          "close": 17.35,
          "prevDate": "2026-12-21",
          "prevClose": 17,
          "change": 0.35,
          "changePct": 2.06,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-22",
          "close": 17.35,
          "prevDate": "2026-12-21",
          "prevClose": 17,
          "change": 0.35,
          "changePct": 2.06,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 17.35,
        "series": [
          {
            "date": "2026-12-15",
            "close": 25.4
          },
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
        "close": 7318.0698,
        "prevClose": 7349.1602,
        "change": -31.0904,
        "changePct": -0.42,
        "asOf": "2026-12-22",
        "prevAsOf": "2026-12-21",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-22",
          "close": 7318.0698,
          "prevDate": "2026-12-21",
          "prevClose": 7349.1602,
          "change": -31.0904,
          "changePct": -0.42,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-22",
          "close": 7318.0698,
          "prevDate": "2026-12-21",
          "prevClose": 7349.1602,
          "change": -31.0904,
          "changePct": -0.42,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 7318.07,
        "series": [
          {
            "date": "2026-12-15",
            "close": 6893.46
          },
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
        "close": 24745.9805,
        "prevClose": 25017.2793,
        "change": -271.2988,
        "changePct": -1.08,
        "asOf": "2026-12-22",
        "prevAsOf": "2026-12-21",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-22",
          "close": 24745.9805,
          "prevDate": "2026-12-21",
          "prevClose": 25017.2793,
          "change": -271.2988,
          "changePct": -1.08,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-22",
          "close": 24745.9805,
          "prevDate": "2026-12-21",
          "prevClose": 25017.2793,
          "change": -271.2988,
          "changePct": -1.08,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 24745.98,
        "series": [
          {
            "date": "2026-12-15",
            "close": 23106.4297
          },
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
        "close": 49781.2305,
        "prevClose": 49799.8281,
        "change": -18.5976,
        "changePct": -0.04,
        "asOf": "2026-12-22",
        "prevAsOf": "2026-12-21",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-22",
          "close": 49781.2305,
          "prevDate": "2026-12-21",
          "prevClose": 49799.8281,
          "change": -18.5976,
          "changePct": -0.04,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-22",
          "close": 49781.2305,
          "prevDate": "2026-12-21",
          "prevClose": 49799.8281,
          "change": -18.5976,
          "changePct": -0.04,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 49781.23,
        "series": [
          {
            "date": "2026-12-15",
            "close": 47713.5117
          },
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
        "close": 5.011,
        "prevClose": 5.01,
        "change": 0.001,
        "changePct": 0.02,
        "asOf": "2026-12-22",
        "prevAsOf": "2026-12-21",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-22",
          "close": 5.011,
          "prevDate": "2026-12-21",
          "prevClose": 5.01,
          "change": 0.001,
          "changePct": 0.02,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-22",
          "close": 5.011,
          "prevDate": "2026-12-21",
          "prevClose": 5.01,
          "change": 0.001,
          "changePct": 0.02,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 5.011,
        "series": [
          {
            "date": "2026-12-15",
            "close": 4.839
          },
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
        "close": 5.41,
        "prevClose": 5.399,
        "change": 0.011,
        "changePct": 0.2,
        "asOf": "2026-12-22",
        "prevAsOf": "2026-12-21",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-22",
          "close": 5.41,
          "prevDate": "2026-12-21",
          "prevClose": 5.399,
          "change": 0.011,
          "changePct": 0.2,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-22",
          "close": 5.41,
          "prevDate": "2026-12-21",
          "prevClose": 5.399,
          "change": 0.011,
          "changePct": 0.2,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 5.41,
        "series": [
          {
            "date": "2026-12-15",
            "close": 5.243
          },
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
        "close": 4.853,
        "prevClose": 4.854,
        "change": -0.001,
        "changePct": -0.02,
        "asOf": "2026-12-22",
        "prevAsOf": "2026-12-21",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-22",
          "close": 4.853,
          "prevDate": "2026-12-21",
          "prevClose": 4.854,
          "change": -0.001,
          "changePct": -0.02,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-22",
          "close": 4.853,
          "prevDate": "2026-12-21",
          "prevClose": 4.854,
          "change": -0.001,
          "changePct": -0.02,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 4.853,
        "series": [
          {
            "date": "2026-12-15",
            "close": 4.673
          },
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
        "close": 106.16,
        "prevClose": 106.29,
        "change": -0.13,
        "changePct": -0.12,
        "asOf": "2026-12-21",
        "prevAsOf": "2026-12-18",
        "gapDays": 3,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-22",
          "close": 106.202,
          "prevDate": "2026-12-21",
          "prevClose": 106.16,
          "change": 0.042,
          "changePct": 0.04,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-21",
          "close": 106.16,
          "prevDate": "2026-12-18",
          "prevClose": 106.29,
          "change": -0.13,
          "changePct": -0.12,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 106.202,
        "series": [
          {
            "date": "2026-12-15",
            "close": 105.72
          },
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
            "close": 106.202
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
        "close": 81.94,
        "prevClose": 81.25,
        "change": 0.69,
        "changePct": 0.85,
        "asOf": "2026-12-21",
        "prevAsOf": "2026-12-18",
        "gapDays": 3,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-22",
          "close": 84.1,
          "prevDate": "2026-12-21",
          "prevClose": 81.94,
          "change": 2.16,
          "changePct": 2.64,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-21",
          "close": 81.94,
          "prevDate": "2026-12-18",
          "prevClose": 81.25,
          "change": 0.69,
          "changePct": 0.85,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 84.1,
        "series": [
          {
            "date": "2026-12-15",
            "close": 76.08
          },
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
            "close": 84.1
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
        "close": 90.61,
        "prevClose": 90.02,
        "change": 0.59,
        "changePct": 0.66,
        "asOf": "2026-12-21",
        "prevAsOf": "2026-12-18",
        "gapDays": 3,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-22",
          "close": 90.92,
          "prevDate": "2026-12-21",
          "prevClose": 90.61,
          "change": 0.31,
          "changePct": 0.34,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-21",
          "close": 90.61,
          "prevDate": "2026-12-18",
          "prevClose": 90.02,
          "change": 0.59,
          "changePct": 0.66,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 90.92,
        "series": [
          {
            "date": "2026-12-15",
            "close": 83.17
          },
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
            "close": 90.92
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
        "close": 3635.8999,
        "prevClose": 3677.8999,
        "change": -42,
        "changePct": -1.14,
        "asOf": "2026-12-21",
        "prevAsOf": "2026-12-18",
        "gapDays": 3,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-22",
          "close": 3620.8,
          "prevDate": "2026-12-21",
          "prevClose": 3635.8999,
          "change": -15.0999,
          "changePct": -0.42,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-21",
          "close": 3635.8999,
          "prevDate": "2026-12-18",
          "prevClose": 3677.8999,
          "change": -42,
          "changePct": -1.14,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 3620.8,
        "series": [
          {
            "date": "2026-12-15",
            "close": 3738.1001
          },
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
            "close": 3620.8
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
        "close": 161.692,
        "prevClose": 161.691,
        "change": 0.001,
        "changePct": 0,
        "asOf": "2026-12-22",
        "prevAsOf": "2026-12-21",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-23",
          "close": 161.634,
          "prevDate": "2026-12-22",
          "prevClose": 161.692,
          "change": -0.058,
          "changePct": -0.04,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-22",
          "close": 161.692,
          "prevDate": "2026-12-21",
          "prevClose": 161.691,
          "change": 0.001,
          "changePct": 0,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 161.634,
        "series": [
          {
            "date": "2026-12-16",
            "close": 161.793
          },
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
            "close": 161.634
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
        "asOf": "2026-12-22",
        "prevAsOf": "2026-12-21",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-23",
          "close": 6.7048,
          "prevDate": "2026-12-22",
          "prevClose": 6.7052,
          "change": -0.0004,
          "changePct": -0.01,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-22",
          "close": 6.7052,
          "prevDate": "2026-12-21",
          "prevClose": 6.7052,
          "change": 0,
          "changePct": 0,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 6.7048,
        "series": [
          {
            "date": "2026-12-16",
            "close": 6.7004
          },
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
            "close": 6.7048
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
        "close": 33.0157,
        "prevClose": 33.1038,
        "change": -0.0881,
        "changePct": -0.27,
        "asOf": "2026-12-22",
        "prevAsOf": "2026-12-21",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-23",
          "close": 33.105,
          "prevDate": "2026-12-22",
          "prevClose": 33.0157,
          "change": 0.0893,
          "changePct": 0.27,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-22",
          "close": 33.0157,
          "prevDate": "2026-12-21",
          "prevClose": 33.1038,
          "change": -0.0881,
          "changePct": -0.27,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 33.105,
        "series": [
          {
            "date": "2026-12-16",
            "close": 33.1039
          },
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
            "close": 33.105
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
        "close": 39520.6914,
        "prevClose": 38437.3789,
        "change": 1083.3125,
        "changePct": 2.82,
        "asOf": "2026-12-21",
        "prevAsOf": "2026-12-18",
        "gapDays": 3,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-23",
          "close": 37656.3398,
          "prevDate": "2026-12-21",
          "prevClose": 39520.6914,
          "change": -1864.3516,
          "changePct": -4.72,
          "gapDays": 2,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-21",
          "close": 39520.6914,
          "prevDate": "2026-12-18",
          "prevClose": 38437.3789,
          "change": 1083.3125,
          "changePct": 2.82,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 37656.34,
        "series": [
          {
            "date": "2026-12-15",
            "close": 36102.0586
          },
          {
            "date": "2026-12-16",
            "close": 36866.5195
          },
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
            "date": "2026-12-23",
            "close": 37656.3398
          }
        ],
        "currency": "TWD",
        "timezone": "Asia/Taipei",
        "source": "Yahoo Finance chart API（日線）"
      }
    }
  }
};
