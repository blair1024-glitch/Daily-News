/**
 * market-global.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-global-market.mjs
 *
 * 國際行情中繼資料，供每日 dashboard 更新流程讀用，不會被 index.html 載入。
 * ok:false 代表該標的當次抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_GLOBAL = {
  "fetchedAt": "2026-12-28T21:23:21.749Z",
  "okCount": 16,
  "totalCount": 16,
  "items": {
    "sox": {
      "ok": true,
      "label": "費城半導體 SOX",
      "symbol": "%5ESOX",
      "value": {
        "close": 9825.0742,
        "prevClose": 9743.25,
        "change": 81.8242,
        "changePct": 0.84,
        "asOf": "2026-12-28",
        "prevAsOf": "2026-12-24",
        "gapDays": 4,
        "gapSuspect": true,
        "live": false,
        "latest": {
          "date": "2026-12-28",
          "close": 9825.0742,
          "prevDate": "2026-12-24",
          "prevClose": 9743.25,
          "change": 81.8242,
          "changePct": 0.84,
          "gapDays": 4,
          "gapSuspect": true
        },
        "settled": {
          "date": "2026-12-28",
          "close": 9825.0742,
          "prevDate": "2026-12-24",
          "prevClose": 9743.25,
          "change": 81.8242,
          "changePct": 0.84,
          "gapDays": 4,
          "gapSuspect": true
        },
        "quotePrice": 9825.074,
        "series": [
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
            "close": 9743.25
          },
          {
            "date": "2026-12-28",
            "close": 9825.0742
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
        "close": 15.49,
        "prevClose": 14.82,
        "change": 0.67,
        "changePct": 4.52,
        "asOf": "2026-12-28",
        "prevAsOf": "2026-12-24",
        "gapDays": 4,
        "gapSuspect": true,
        "live": false,
        "latest": {
          "date": "2026-12-28",
          "close": 15.49,
          "prevDate": "2026-12-24",
          "prevClose": 14.82,
          "change": 0.67,
          "changePct": 4.52,
          "gapDays": 4,
          "gapSuspect": true
        },
        "settled": {
          "date": "2026-12-28",
          "close": 15.49,
          "prevDate": "2026-12-24",
          "prevClose": 14.82,
          "change": 0.67,
          "changePct": 4.52,
          "gapDays": 4,
          "gapSuspect": true
        },
        "quotePrice": 15.49,
        "series": [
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
          },
          {
            "date": "2026-12-28",
            "close": 15.49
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
        "live": false,
        "latest": {
          "date": "2026-12-28",
          "close": 7418.9702,
          "prevDate": "2026-12-24",
          "prevClose": 7430.9302,
          "change": -11.96,
          "changePct": -0.16,
          "gapDays": 4,
          "gapSuspect": true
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
        "quotePrice": 7418.97,
        "series": [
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
          },
          {
            "date": "2026-12-28",
            "close": 7418.9702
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
        "live": false,
        "latest": {
          "date": "2026-12-28",
          "close": 25090.6309,
          "prevDate": "2026-12-24",
          "prevClose": 25187.1504,
          "change": -96.5195,
          "changePct": -0.38,
          "gapDays": 4,
          "gapSuspect": true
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
        "quotePrice": 25090.63,
        "series": [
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
          },
          {
            "date": "2026-12-28",
            "close": 25090.6309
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
        "live": false,
        "latest": {
          "date": "2026-12-28",
          "close": 50481.9219,
          "prevDate": "2026-12-24",
          "prevClose": 50539.1484,
          "change": -57.2265,
          "changePct": -0.11,
          "gapDays": 4,
          "gapSuspect": true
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
        "quotePrice": 50481.92,
        "series": [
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
          },
          {
            "date": "2026-12-28",
            "close": 50481.9219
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
        "live": false,
        "latest": {
          "date": "2026-12-28",
          "close": 5.036,
          "prevDate": "2026-12-24",
          "prevClose": 5.028,
          "change": 0.008,
          "changePct": 0.16,
          "gapDays": 4,
          "gapSuspect": true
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
        "quotePrice": 5.036,
        "series": [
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
          },
          {
            "date": "2026-12-28",
            "close": 5.036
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
        "live": false,
        "latest": {
          "date": "2026-12-28",
          "close": 5.438,
          "prevDate": "2026-12-24",
          "prevClose": 5.432,
          "change": 0.006,
          "changePct": 0.11,
          "gapDays": 4,
          "gapSuspect": true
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
        "quotePrice": 5.438,
        "series": [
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
          },
          {
            "date": "2026-12-28",
            "close": 5.438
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
        "live": false,
        "latest": {
          "date": "2026-12-28",
          "close": 4.87,
          "prevDate": "2026-12-24",
          "prevClose": 4.862,
          "change": 0.008,
          "changePct": 0.16,
          "gapDays": 4,
          "gapSuspect": true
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
        "quotePrice": 4.87,
        "series": [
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
          },
          {
            "date": "2026-12-28",
            "close": 4.87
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
        "close": 106.06,
        "prevClose": 106.37,
        "change": -0.31,
        "changePct": -0.29,
        "asOf": "2026-12-24",
        "prevAsOf": "2026-12-23",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-28",
          "close": 106.44,
          "prevDate": "2026-12-24",
          "prevClose": 106.06,
          "change": 0.38,
          "changePct": 0.36,
          "gapDays": 4,
          "gapSuspect": true
        },
        "settled": {
          "date": "2026-12-24",
          "close": 106.06,
          "prevDate": "2026-12-23",
          "prevClose": 106.37,
          "change": -0.31,
          "changePct": -0.29,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 106.44,
        "series": [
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
            "close": 106.06
          },
          {
            "date": "2026-12-28",
            "close": 106.44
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
        "close": 80.93,
        "prevClose": 81.29,
        "change": -0.36,
        "changePct": -0.44,
        "asOf": "2026-12-24",
        "prevAsOf": "2026-12-23",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-28",
          "close": 80.21,
          "prevDate": "2026-12-24",
          "prevClose": 80.93,
          "change": -0.72,
          "changePct": -0.89,
          "gapDays": 4,
          "gapSuspect": true
        },
        "settled": {
          "date": "2026-12-24",
          "close": 80.93,
          "prevDate": "2026-12-23",
          "prevClose": 81.29,
          "change": -0.36,
          "changePct": -0.44,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 80.21,
        "series": [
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
          },
          {
            "date": "2026-12-28",
            "close": 80.21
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
        "close": 90.8,
        "prevClose": 90.65,
        "change": 0.15,
        "changePct": 0.17,
        "asOf": "2026-12-24",
        "prevAsOf": "2026-12-23",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-28",
          "close": 88.15,
          "prevDate": "2026-12-24",
          "prevClose": 90.8,
          "change": -2.65,
          "changePct": -2.92,
          "gapDays": 4,
          "gapSuspect": true
        },
        "settled": {
          "date": "2026-12-24",
          "close": 90.8,
          "prevDate": "2026-12-23",
          "prevClose": 90.65,
          "change": 0.15,
          "changePct": 0.17,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 88.15,
        "series": [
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
            "close": 90.8
          },
          {
            "date": "2026-12-28",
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
        "close": 3646.7,
        "prevClose": 3618.6001,
        "change": 28.0999,
        "changePct": 0.78,
        "asOf": "2026-12-24",
        "prevAsOf": "2026-12-23",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-28",
          "close": 3607.7,
          "prevDate": "2026-12-24",
          "prevClose": 3646.7,
          "change": -39,
          "changePct": -1.07,
          "gapDays": 4,
          "gapSuspect": true
        },
        "settled": {
          "date": "2026-12-24",
          "close": 3646.7,
          "prevDate": "2026-12-23",
          "prevClose": 3618.6001,
          "change": 28.0999,
          "changePct": 0.78,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 3607.7,
        "series": [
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
          },
          {
            "date": "2026-12-28",
            "close": 3607.7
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
          "date": "2026-12-28",
          "close": 162.718,
          "prevDate": "2026-12-24",
          "prevClose": 161.809,
          "change": 0.909,
          "changePct": 0.56,
          "gapDays": 4,
          "gapSuspect": true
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
        "quotePrice": 162.718,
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
            "date": "2026-12-28",
            "close": 162.718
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
          "date": "2026-12-28",
          "close": 6.6815,
          "prevDate": "2026-12-24",
          "prevClose": 6.7052,
          "change": -0.0237,
          "changePct": -0.35,
          "gapDays": 4,
          "gapSuspect": true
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
        "quotePrice": 6.6815,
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
            "date": "2026-12-28",
            "close": 6.6815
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
          "date": "2026-12-28",
          "close": 33.058,
          "prevDate": "2026-12-24",
          "prevClose": 33.0537,
          "change": 0.0043,
          "changePct": 0.01,
          "gapDays": 4,
          "gapSuspect": true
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
        "quotePrice": 33.058,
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
            "date": "2026-12-28",
            "close": 33.058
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
        "quotePrice": 37870.34,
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
