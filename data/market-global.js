/**
 * market-global.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-global-market.mjs
 *
 * 國際行情中繼資料，供每日 dashboard 更新流程讀用，不會被 index.html 載入。
 * ok:false 代表該標的當次抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_GLOBAL = {
  "fetchedAt": "2026-12-30T03:15:51.388Z",
  "okCount": 16,
  "totalCount": 16,
  "items": {
    "sox": {
      "ok": true,
      "label": "費城半導體 SOX",
      "symbol": "%5ESOX",
      "value": {
        "close": 9634.7969,
        "prevClose": 9825.0703,
        "change": -190.2734,
        "changePct": -1.94,
        "asOf": "2026-12-29",
        "prevAsOf": "2026-12-28",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-29",
          "close": 9634.7969,
          "prevDate": "2026-12-28",
          "prevClose": 9825.0703,
          "change": -190.2734,
          "changePct": -1.94,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-29",
          "close": 9634.7969,
          "prevDate": "2026-12-28",
          "prevClose": 9825.0703,
          "change": -190.2734,
          "changePct": -1.94,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 9634.797,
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
            "close": 9634.7969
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
        "close": 15.55,
        "prevClose": 15.43,
        "change": 0.12,
        "changePct": 0.78,
        "asOf": "2026-12-29",
        "prevAsOf": "2026-12-28",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-29",
          "close": 15.55,
          "prevDate": "2026-12-28",
          "prevClose": 15.43,
          "change": 0.12,
          "changePct": 0.78,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-29",
          "close": 15.55,
          "prevDate": "2026-12-28",
          "prevClose": 15.43,
          "change": 0.12,
          "changePct": 0.78,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 15.55,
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
            "close": 15.55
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
        "close": 7393.3999,
        "prevClose": 7418.9702,
        "change": -25.5703,
        "changePct": -0.34,
        "asOf": "2026-12-29",
        "prevAsOf": "2026-12-28",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-29",
          "close": 7393.3999,
          "prevDate": "2026-12-28",
          "prevClose": 7418.9702,
          "change": -25.5703,
          "changePct": -0.34,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-29",
          "close": 7393.3999,
          "prevDate": "2026-12-28",
          "prevClose": 7418.9702,
          "change": -25.5703,
          "changePct": -0.34,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 7393.4,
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
            "close": 7393.3999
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
        "close": 24936.332,
        "prevClose": 25090.6309,
        "change": -154.2989,
        "changePct": -0.61,
        "asOf": "2026-12-29",
        "prevAsOf": "2026-12-28",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-29",
          "close": 24936.332,
          "prevDate": "2026-12-28",
          "prevClose": 25090.6309,
          "change": -154.2989,
          "changePct": -0.61,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-29",
          "close": 24936.332,
          "prevDate": "2026-12-28",
          "prevClose": 25090.6309,
          "change": -154.2989,
          "changePct": -0.61,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 24936.332,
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
            "close": 24936.332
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
        "close": 50455.9414,
        "prevClose": 50481.9219,
        "change": -25.9805,
        "changePct": -0.05,
        "asOf": "2026-12-29",
        "prevAsOf": "2026-12-28",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-29",
          "close": 50455.9414,
          "prevDate": "2026-12-28",
          "prevClose": 50481.9219,
          "change": -25.9805,
          "changePct": -0.05,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-29",
          "close": 50455.9414,
          "prevDate": "2026-12-28",
          "prevClose": 50481.9219,
          "change": -25.9805,
          "changePct": -0.05,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 50455.94,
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
            "close": 50455.9414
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
        "close": 5.064,
        "prevClose": 5.036,
        "change": 0.028,
        "changePct": 0.56,
        "asOf": "2026-12-29",
        "prevAsOf": "2026-12-28",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-29",
          "close": 5.064,
          "prevDate": "2026-12-28",
          "prevClose": 5.036,
          "change": 0.028,
          "changePct": 0.56,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-29",
          "close": 5.064,
          "prevDate": "2026-12-28",
          "prevClose": 5.036,
          "change": 0.028,
          "changePct": 0.56,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 5.064,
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
            "close": 5.064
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
        "close": 5.46,
        "prevClose": 5.438,
        "change": 0.022,
        "changePct": 0.4,
        "asOf": "2026-12-29",
        "prevAsOf": "2026-12-28",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-29",
          "close": 5.46,
          "prevDate": "2026-12-28",
          "prevClose": 5.438,
          "change": 0.022,
          "changePct": 0.4,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-29",
          "close": 5.46,
          "prevDate": "2026-12-28",
          "prevClose": 5.438,
          "change": 0.022,
          "changePct": 0.4,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 5.46,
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
            "close": 5.46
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
        "close": 4.896,
        "prevClose": 4.87,
        "change": 0.026,
        "changePct": 0.53,
        "asOf": "2026-12-29",
        "prevAsOf": "2026-12-28",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-29",
          "close": 4.896,
          "prevDate": "2026-12-28",
          "prevClose": 4.87,
          "change": 0.026,
          "changePct": 0.53,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-29",
          "close": 4.896,
          "prevDate": "2026-12-28",
          "prevClose": 4.87,
          "change": 0.026,
          "changePct": 0.53,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 4.896,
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
            "close": 4.896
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
          "close": 106.809,
          "prevDate": "2026-12-28",
          "prevClose": 106.4,
          "change": 0.409,
          "changePct": 0.38,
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
        "quotePrice": 106.809,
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
            "close": 106.809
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
          "close": 78.64,
          "prevDate": "2026-12-28",
          "prevClose": 79.89,
          "change": -1.25,
          "changePct": -1.56,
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
        "quotePrice": 78.64,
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
            "close": 78.64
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
          "close": 86.77,
          "prevDate": "2026-12-28",
          "prevClose": 90.15,
          "change": -3.38,
          "changePct": -3.75,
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
        "quotePrice": 86.77,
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
            "close": 86.77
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
          "close": 3563.8999,
          "prevDate": "2026-12-28",
          "prevClose": 3603.1001,
          "change": -39.2002,
          "changePct": -1.09,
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
        "quotePrice": 3563.9,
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
            "close": 3563.8999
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
        "close": 162.583,
        "prevClose": 161.907,
        "change": 0.676,
        "changePct": 0.42,
        "asOf": "2026-12-29",
        "prevAsOf": "2026-12-28",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-30",
          "close": 162.774,
          "prevDate": "2026-12-29",
          "prevClose": 162.583,
          "change": 0.191,
          "changePct": 0.12,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-29",
          "close": 162.583,
          "prevDate": "2026-12-28",
          "prevClose": 161.907,
          "change": 0.676,
          "changePct": 0.42,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 162.774,
        "series": [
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
            "close": 162.583
          },
          {
            "date": "2026-12-30",
            "close": 162.774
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
        "asOf": "2026-12-29",
        "prevAsOf": "2026-12-28",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-30",
          "close": 6.6634,
          "prevDate": "2026-12-29",
          "prevClose": 6.7052,
          "change": -0.0418,
          "changePct": -0.62,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-29",
          "close": 6.7052,
          "prevDate": "2026-12-28",
          "prevClose": 6.7052,
          "change": 0,
          "changePct": 0,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 6.6634,
        "series": [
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
            "close": 6.7052
          },
          {
            "date": "2026-12-30",
            "close": 6.6634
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
        "close": 33.0607,
        "prevClose": 32.985,
        "change": 0.0757,
        "changePct": 0.23,
        "asOf": "2026-12-29",
        "prevAsOf": "2026-12-28",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-30",
          "close": 33.036,
          "prevDate": "2026-12-29",
          "prevClose": 33.0607,
          "change": -0.0247,
          "changePct": -0.07,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-29",
          "close": 33.0607,
          "prevDate": "2026-12-28",
          "prevClose": 32.985,
          "change": 0.0757,
          "changePct": 0.23,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 33.036,
        "series": [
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
            "close": 33.0607
          },
          {
            "date": "2026-12-30",
            "close": 33.036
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
        "close": 38774.4414,
        "prevClose": 37870.3398,
        "change": 904.1016,
        "changePct": 2.39,
        "asOf": "2026-12-29",
        "prevAsOf": "2026-12-28",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-30",
          "close": 38639.4414,
          "prevDate": "2026-12-29",
          "prevClose": 38774.4414,
          "change": -135,
          "changePct": -0.35,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-29",
          "close": 38774.4414,
          "prevDate": "2026-12-28",
          "prevClose": 37870.3398,
          "change": 904.1016,
          "changePct": 2.39,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 38639.44,
        "series": [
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
          },
          {
            "date": "2026-12-29",
            "close": 38774.4414
          },
          {
            "date": "2026-12-30",
            "close": 38639.4414
          }
        ],
        "currency": "TWD",
        "timezone": "Asia/Taipei",
        "source": "Yahoo Finance chart API（日線）"
      }
    }
  }
};
