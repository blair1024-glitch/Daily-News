/**
 * market-global.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-global-market.mjs
 *
 * 國際行情中繼資料，供每日 dashboard 更新流程讀用，不會被 index.html 載入。
 * ok:false 代表該標的當次抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_GLOBAL = {
  "fetchedAt": "2027-01-01T03:32:06.571Z",
  "okCount": 16,
  "totalCount": 16,
  "items": {
    "sox": {
      "ok": true,
      "label": "費城半導體 SOX",
      "symbol": "%5ESOX",
      "value": {
        "close": 9339.9209,
        "prevClose": 9491.3496,
        "change": -151.4287,
        "changePct": -1.6,
        "asOf": "2026-12-31",
        "prevAsOf": "2026-12-30",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-31",
          "close": 9339.9209,
          "prevDate": "2026-12-30",
          "prevClose": 9491.3496,
          "change": -151.4287,
          "changePct": -1.6,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-31",
          "close": 9339.9209,
          "prevDate": "2026-12-30",
          "prevClose": 9491.3496,
          "change": -151.4287,
          "changePct": -1.6,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 9339.921,
        "series": [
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
            "close": 9491.3496
          },
          {
            "date": "2026-12-31",
            "close": 9339.9209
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
        "close": 17.69,
        "prevClose": 16.82,
        "change": 0.87,
        "changePct": 5.17,
        "asOf": "2026-12-31",
        "prevAsOf": "2026-12-30",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-31",
          "close": 17.69,
          "prevDate": "2026-12-30",
          "prevClose": 16.82,
          "change": 0.87,
          "changePct": 5.17,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-31",
          "close": 17.69,
          "prevDate": "2026-12-30",
          "prevClose": 16.82,
          "change": 0.87,
          "changePct": 5.17,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 17.69,
        "series": [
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
          },
          {
            "date": "2026-12-31",
            "close": 17.69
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
        "close": 7265.6099,
        "prevClose": 7331.4399,
        "change": -65.83,
        "changePct": -0.9,
        "asOf": "2026-12-31",
        "prevAsOf": "2026-12-30",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-31",
          "close": 7265.6099,
          "prevDate": "2026-12-30",
          "prevClose": 7331.4399,
          "change": -65.83,
          "changePct": -0.9,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-31",
          "close": 7265.6099,
          "prevDate": "2026-12-30",
          "prevClose": 7331.4399,
          "change": -65.83,
          "changePct": -0.9,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 7265.61,
        "series": [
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
          },
          {
            "date": "2026-12-31",
            "close": 7265.6099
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
        "close": 24493.168,
        "prevClose": 24729.8203,
        "change": -236.6523,
        "changePct": -0.96,
        "asOf": "2026-12-31",
        "prevAsOf": "2026-12-30",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-31",
          "close": 24493.168,
          "prevDate": "2026-12-30",
          "prevClose": 24729.8203,
          "change": -236.6523,
          "changePct": -0.96,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-31",
          "close": 24493.168,
          "prevDate": "2026-12-30",
          "prevClose": 24729.8203,
          "change": -236.6523,
          "changePct": -0.96,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 24493.168,
        "series": [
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
            "close": 24729.8203
          },
          {
            "date": "2026-12-31",
            "close": 24493.168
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
        "close": 49520.7813,
        "prevClose": 49962.5117,
        "change": -441.7304,
        "changePct": -0.88,
        "asOf": "2026-12-31",
        "prevAsOf": "2026-12-30",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-31",
          "close": 49520.7813,
          "prevDate": "2026-12-30",
          "prevClose": 49962.5117,
          "change": -441.7304,
          "changePct": -0.88,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-31",
          "close": 49520.7813,
          "prevDate": "2026-12-30",
          "prevClose": 49962.5117,
          "change": -441.7304,
          "changePct": -0.88,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 49520.78,
        "series": [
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
          },
          {
            "date": "2026-12-31",
            "close": 49520.7813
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
        "close": 5.2,
        "prevClose": 5.056,
        "change": 0.144,
        "changePct": 2.85,
        "asOf": "2026-12-31",
        "prevAsOf": "2026-12-30",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-31",
          "close": 5.2,
          "prevDate": "2026-12-30",
          "prevClose": 5.056,
          "change": 0.144,
          "changePct": 2.85,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-31",
          "close": 5.2,
          "prevDate": "2026-12-30",
          "prevClose": 5.056,
          "change": 0.144,
          "changePct": 2.85,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 5.2,
        "series": [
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
          },
          {
            "date": "2026-12-31",
            "close": 5.2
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
        "close": 5.581,
        "prevClose": 5.471,
        "change": 0.11,
        "changePct": 2.01,
        "asOf": "2026-12-31",
        "prevAsOf": "2026-12-30",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-31",
          "close": 5.581,
          "prevDate": "2026-12-30",
          "prevClose": 5.471,
          "change": 0.11,
          "changePct": 2.01,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-31",
          "close": 5.581,
          "prevDate": "2026-12-30",
          "prevClose": 5.471,
          "change": 0.11,
          "changePct": 2.01,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 5.5810003,
        "series": [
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
          },
          {
            "date": "2026-12-31",
            "close": 5.581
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
        "close": 5.031,
        "prevClose": 4.87,
        "change": 0.161,
        "changePct": 3.31,
        "asOf": "2026-12-31",
        "prevAsOf": "2026-12-30",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-31",
          "close": 5.031,
          "prevDate": "2026-12-30",
          "prevClose": 4.87,
          "change": 0.161,
          "changePct": 3.31,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-31",
          "close": 5.031,
          "prevDate": "2026-12-30",
          "prevClose": 4.87,
          "change": 0.161,
          "changePct": 3.31,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 5.031,
        "series": [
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
          },
          {
            "date": "2026-12-31",
            "close": 5.031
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
        "close": 107,
        "prevClose": 106.81,
        "change": 0.19,
        "changePct": 0.18,
        "asOf": "2026-12-30",
        "prevAsOf": "2026-12-29",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-31",
          "close": 107.447,
          "prevDate": "2026-12-30",
          "prevClose": 107,
          "change": 0.447,
          "changePct": 0.42,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-30",
          "close": 107,
          "prevDate": "2026-12-29",
          "prevClose": 106.81,
          "change": 0.19,
          "changePct": 0.18,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 107.447,
        "series": [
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
            "close": 107
          },
          {
            "date": "2026-12-31",
            "close": 107.447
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
        "close": 76.36,
        "prevClose": 78.93,
        "change": -2.57,
        "changePct": -3.26,
        "asOf": "2026-12-30",
        "prevAsOf": "2026-12-29",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-31",
          "close": 80.64,
          "prevDate": "2026-12-30",
          "prevClose": 76.36,
          "change": 4.28,
          "changePct": 5.61,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-30",
          "close": 76.36,
          "prevDate": "2026-12-29",
          "prevClose": 78.93,
          "change": -2.57,
          "changePct": -3.26,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 80.64,
        "series": [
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
            "close": 76.36
          },
          {
            "date": "2026-12-31",
            "close": 80.64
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
        "close": 87.03,
        "prevClose": 89.37,
        "change": -2.34,
        "changePct": -2.62,
        "asOf": "2026-12-30",
        "prevAsOf": "2026-12-29",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-31",
          "close": 90.26,
          "prevDate": "2026-12-30",
          "prevClose": 87.03,
          "change": 3.23,
          "changePct": 3.71,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-30",
          "close": 87.03,
          "prevDate": "2026-12-29",
          "prevClose": 89.37,
          "change": -2.34,
          "changePct": -2.62,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 90.26,
        "series": [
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
            "close": 87.03
          },
          {
            "date": "2026-12-31",
            "close": 90.26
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
        "close": 3533.6001,
        "prevClose": 3564.2,
        "change": -30.5999,
        "changePct": -0.86,
        "asOf": "2026-12-30",
        "prevAsOf": "2026-12-29",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-31",
          "close": 3588.8999,
          "prevDate": "2026-12-30",
          "prevClose": 3533.6001,
          "change": 55.2998,
          "changePct": 1.56,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-30",
          "close": 3533.6001,
          "prevDate": "2026-12-29",
          "prevClose": 3564.2,
          "change": -30.5999,
          "changePct": -0.86,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 3588.9,
        "series": [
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
            "close": 3533.6001
          },
          {
            "date": "2026-12-31",
            "close": 3588.8999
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
        "close": 162.427,
        "prevClose": 162.736,
        "change": -0.309,
        "changePct": -0.19,
        "asOf": "2026-12-31",
        "prevAsOf": "2026-12-30",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2027-01-01",
          "close": 162.864,
          "prevDate": "2026-12-31",
          "prevClose": 162.427,
          "change": 0.437,
          "changePct": 0.27,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-31",
          "close": 162.427,
          "prevDate": "2026-12-30",
          "prevClose": 162.736,
          "change": -0.309,
          "changePct": -0.19,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 162.864,
        "series": [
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
            "close": 162.736
          },
          {
            "date": "2026-12-31",
            "close": 162.427
          },
          {
            "date": "2027-01-01",
            "close": 162.864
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
        "asOf": "2026-12-31",
        "prevAsOf": "2026-12-30",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2027-01-01",
          "close": 6.665,
          "prevDate": "2026-12-31",
          "prevClose": 6.7052,
          "change": -0.0402,
          "changePct": -0.6,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-31",
          "close": 6.7052,
          "prevDate": "2026-12-30",
          "prevClose": 6.7052,
          "change": 0,
          "changePct": 0,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 6.665,
        "series": [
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
            "close": 6.7052
          },
          {
            "date": "2026-12-31",
            "close": 6.7052
          },
          {
            "date": "2027-01-01",
            "close": 6.665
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
        "close": 33.006,
        "prevClose": 33.0607,
        "change": -0.0547,
        "changePct": -0.17,
        "asOf": "2026-12-30",
        "prevAsOf": "2026-12-29",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-31",
          "close": 33.0668,
          "prevDate": "2026-12-30",
          "prevClose": 33.006,
          "change": 0.0608,
          "changePct": 0.18,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-30",
          "close": 33.006,
          "prevDate": "2026-12-29",
          "prevClose": 33.0607,
          "change": -0.0547,
          "changePct": -0.17,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 33.114,
        "series": [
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
            "close": 33.006
          },
          {
            "date": "2026-12-31",
            "close": 33.0668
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
        "close": 38835.2695,
        "prevClose": 39075.9102,
        "change": -240.6407,
        "changePct": -0.62,
        "asOf": "2026-12-31",
        "prevAsOf": "2026-12-30",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-31",
          "close": 38835.2695,
          "prevDate": "2026-12-30",
          "prevClose": 39075.9102,
          "change": -240.6407,
          "changePct": -0.62,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-31",
          "close": 38835.2695,
          "prevDate": "2026-12-30",
          "prevClose": 39075.9102,
          "change": -240.6407,
          "changePct": -0.62,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 38835.27,
        "series": [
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
            "close": 39075.9102
          },
          {
            "date": "2026-12-31",
            "close": 38835.2695
          }
        ],
        "currency": "TWD",
        "timezone": "Asia/Taipei",
        "source": "Yahoo Finance chart API（日線）"
      }
    }
  }
};
