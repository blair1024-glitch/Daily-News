/**
 * market-global.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-global-market.mjs
 *
 * 國際行情中繼資料，供每日 dashboard 更新流程讀用，不會被 index.html 載入。
 * ok:false 代表該標的當次抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_GLOBAL = {
  "fetchedAt": "2026-12-30T23:34:50.336Z",
  "okCount": 16,
  "totalCount": 16,
  "items": {
    "sox": {
      "ok": true,
      "label": "費城半導體 SOX",
      "symbol": "%5ESOX",
      "value": {
        "close": 9491.3506,
        "prevClose": 9634.7998,
        "change": -143.4492,
        "changePct": -1.49,
        "asOf": "2026-12-30",
        "prevAsOf": "2026-12-29",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-30",
          "close": 9491.3506,
          "prevDate": "2026-12-29",
          "prevClose": 9634.7998,
          "change": -143.4492,
          "changePct": -1.49,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-30",
          "close": 9491.3506,
          "prevDate": "2026-12-29",
          "prevClose": 9634.7998,
          "change": -143.4492,
          "changePct": -1.49,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 9491.351,
        "series": [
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
            "close": 9634.7998
          },
          {
            "date": "2026-12-30",
            "close": 9491.3506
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
        "close": 16.82,
        "prevClose": 15.55,
        "change": 1.27,
        "changePct": 8.17,
        "asOf": "2026-12-30",
        "prevAsOf": "2026-12-29",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-30",
          "close": 16.82,
          "prevDate": "2026-12-29",
          "prevClose": 15.55,
          "change": 1.27,
          "changePct": 8.17,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-30",
          "close": 16.82,
          "prevDate": "2026-12-29",
          "prevClose": 15.55,
          "change": 1.27,
          "changePct": 8.17,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 16.82,
        "series": [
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
          },
          {
            "date": "2026-12-30",
            "close": 16.82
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
        "close": 7331.4399,
        "prevClose": 7393.3999,
        "change": -61.96,
        "changePct": -0.84,
        "asOf": "2026-12-30",
        "prevAsOf": "2026-12-29",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-30",
          "close": 7331.4399,
          "prevDate": "2026-12-29",
          "prevClose": 7393.3999,
          "change": -61.96,
          "changePct": -0.84,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-30",
          "close": 7331.4399,
          "prevDate": "2026-12-29",
          "prevClose": 7393.3999,
          "change": -61.96,
          "changePct": -0.84,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 7331.44,
        "series": [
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
          },
          {
            "date": "2026-12-30",
            "close": 7331.4399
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
        "close": 24729.8184,
        "prevClose": 24936.3301,
        "change": -206.5117,
        "changePct": -0.83,
        "asOf": "2026-12-30",
        "prevAsOf": "2026-12-29",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-30",
          "close": 24729.8184,
          "prevDate": "2026-12-29",
          "prevClose": 24936.3301,
          "change": -206.5117,
          "changePct": -0.83,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-30",
          "close": 24729.8184,
          "prevDate": "2026-12-29",
          "prevClose": 24936.3301,
          "change": -206.5117,
          "changePct": -0.83,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 24729.818,
        "series": [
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
            "close": 24936.3301
          },
          {
            "date": "2026-12-30",
            "close": 24729.8184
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
        "close": 49962.5117,
        "prevClose": 50455.9414,
        "change": -493.4297,
        "changePct": -0.98,
        "asOf": "2026-12-30",
        "prevAsOf": "2026-12-29",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-30",
          "close": 49962.5117,
          "prevDate": "2026-12-29",
          "prevClose": 50455.9414,
          "change": -493.4297,
          "changePct": -0.98,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-30",
          "close": 49962.5117,
          "prevDate": "2026-12-29",
          "prevClose": 50455.9414,
          "change": -493.4297,
          "changePct": -0.98,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 49962.51,
        "series": [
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
          },
          {
            "date": "2026-12-30",
            "close": 49962.5117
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
        "close": 5.056,
        "prevClose": 5.064,
        "change": -0.008,
        "changePct": -0.16,
        "asOf": "2026-12-30",
        "prevAsOf": "2026-12-29",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-30",
          "close": 5.056,
          "prevDate": "2026-12-29",
          "prevClose": 5.064,
          "change": -0.008,
          "changePct": -0.16,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-30",
          "close": 5.056,
          "prevDate": "2026-12-29",
          "prevClose": 5.064,
          "change": -0.008,
          "changePct": -0.16,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 5.056,
        "series": [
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
          },
          {
            "date": "2026-12-30",
            "close": 5.056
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
        "close": 5.471,
        "prevClose": 5.46,
        "change": 0.011,
        "changePct": 0.2,
        "asOf": "2026-12-30",
        "prevAsOf": "2026-12-29",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-30",
          "close": 5.471,
          "prevDate": "2026-12-29",
          "prevClose": 5.46,
          "change": 0.011,
          "changePct": 0.2,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-30",
          "close": 5.471,
          "prevDate": "2026-12-29",
          "prevClose": 5.46,
          "change": 0.011,
          "changePct": 0.2,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 5.471,
        "series": [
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
          },
          {
            "date": "2026-12-30",
            "close": 5.471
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
        "prevClose": 4.896,
        "change": -0.026,
        "changePct": -0.53,
        "asOf": "2026-12-30",
        "prevAsOf": "2026-12-29",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-30",
          "close": 4.87,
          "prevDate": "2026-12-29",
          "prevClose": 4.896,
          "change": -0.026,
          "changePct": -0.53,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-30",
          "close": 4.87,
          "prevDate": "2026-12-29",
          "prevClose": 4.896,
          "change": -0.026,
          "changePct": -0.53,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 4.87,
        "series": [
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
          },
          {
            "date": "2026-12-30",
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
        "close": 106.81,
        "prevClose": 106.4,
        "change": 0.41,
        "changePct": 0.39,
        "asOf": "2026-12-29",
        "prevAsOf": "2026-12-28",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-30",
          "close": 106.981,
          "prevDate": "2026-12-29",
          "prevClose": 106.81,
          "change": 0.171,
          "changePct": 0.16,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-29",
          "close": 106.81,
          "prevDate": "2026-12-28",
          "prevClose": 106.4,
          "change": 0.41,
          "changePct": 0.39,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 106.981,
        "series": [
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
            "close": 106.81
          },
          {
            "date": "2026-12-30",
            "close": 106.981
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
        "close": 78.93,
        "prevClose": 79.89,
        "change": -0.96,
        "changePct": -1.2,
        "asOf": "2026-12-29",
        "prevAsOf": "2026-12-28",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-30",
          "close": 77.42,
          "prevDate": "2026-12-29",
          "prevClose": 78.93,
          "change": -1.51,
          "changePct": -1.91,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-29",
          "close": 78.93,
          "prevDate": "2026-12-28",
          "prevClose": 79.89,
          "change": -0.96,
          "changePct": -1.2,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 77.42,
        "series": [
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
            "close": 78.93
          },
          {
            "date": "2026-12-30",
            "close": 77.42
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
        "close": 89.37,
        "prevClose": 90.15,
        "change": -0.78,
        "changePct": -0.87,
        "asOf": "2026-12-29",
        "prevAsOf": "2026-12-28",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-30",
          "close": 85.46,
          "prevDate": "2026-12-29",
          "prevClose": 89.37,
          "change": -3.91,
          "changePct": -4.38,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-29",
          "close": 89.37,
          "prevDate": "2026-12-28",
          "prevClose": 90.15,
          "change": -0.78,
          "changePct": -0.87,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 85.46,
        "series": [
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
            "close": 89.37
          },
          {
            "date": "2026-12-30",
            "close": 85.46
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
        "close": 3564.2,
        "prevClose": 3603.1001,
        "change": -38.9001,
        "changePct": -1.08,
        "asOf": "2026-12-29",
        "prevAsOf": "2026-12-28",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-30",
          "close": 3534.5,
          "prevDate": "2026-12-29",
          "prevClose": 3564.2,
          "change": -29.7,
          "changePct": -0.83,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-29",
          "close": 3564.2,
          "prevDate": "2026-12-28",
          "prevClose": 3603.1001,
          "change": -38.9001,
          "changePct": -1.08,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 3534.5,
        "series": [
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
            "close": 3564.2
          },
          {
            "date": "2026-12-30",
            "close": 3534.5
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
          "close": 162.393,
          "prevDate": "2026-12-29",
          "prevClose": 162.583,
          "change": -0.19,
          "changePct": -0.12,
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
        "quotePrice": 162.393,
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
            "close": 162.393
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
          "close": 6.6532,
          "prevDate": "2026-12-29",
          "prevClose": 6.7052,
          "change": -0.052,
          "changePct": -0.78,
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
        "quotePrice": 6.6532,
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
            "close": 6.6532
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
          "close": 33.065,
          "prevDate": "2026-12-29",
          "prevClose": 33.0607,
          "change": 0.0043,
          "changePct": 0.01,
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
        "quotePrice": 33.065,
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
            "close": 33.065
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
        "live": false,
        "latest": {
          "date": "2026-12-29",
          "close": 38774.4414,
          "prevDate": "2026-12-28",
          "prevClose": 37870.3398,
          "change": 904.1016,
          "changePct": 2.39,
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
        "quotePrice": 39075.91,
        "series": [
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
          },
          {
            "date": "2026-12-29",
            "close": 38774.4414
          }
        ],
        "currency": "TWD",
        "timezone": "Asia/Taipei",
        "source": "Yahoo Finance chart API（日線）"
      }
    }
  }
};
