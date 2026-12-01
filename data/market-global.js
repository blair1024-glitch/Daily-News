/**
 * market-global.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-global-market.mjs
 *
 * 國際行情中繼資料，供每日 dashboard 更新流程讀用，不會被 index.html 載入。
 * ok:false 代表該標的當次抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_GLOBAL = {
  "fetchedAt": "2026-12-01T23:40:36.599Z",
  "okCount": 16,
  "totalCount": 16,
  "items": {
    "sox": {
      "ok": true,
      "label": "費城半導體 SOX",
      "symbol": "%5ESOX",
      "value": {
        "close": 9883.1855,
        "prevClose": 9438.71,
        "change": 444.4755,
        "changePct": 4.71,
        "asOf": "2026-12-01",
        "prevAsOf": "2026-11-30",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-01",
          "close": 9883.1855,
          "prevDate": "2026-11-30",
          "prevClose": 9438.71,
          "change": 444.4755,
          "changePct": 4.71,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-01",
          "close": 9883.1855,
          "prevDate": "2026-11-30",
          "prevClose": 9438.71,
          "change": 444.4755,
          "changePct": 4.71,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 9883.186,
        "series": [
          {
            "date": "2026-11-23",
            "close": 9588.0498
          },
          {
            "date": "2026-11-24",
            "close": 8832.5
          },
          {
            "date": "2026-11-25",
            "close": 8774.8604
          },
          {
            "date": "2026-11-27",
            "close": 9186.71
          },
          {
            "date": "2026-11-30",
            "close": 9438.71
          },
          {
            "date": "2026-12-01",
            "close": 9883.1855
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
        "close": 19.26,
        "prevClose": 21.96,
        "change": -2.7,
        "changePct": -12.3,
        "asOf": "2026-12-01",
        "prevAsOf": "2026-11-30",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-01",
          "close": 19.26,
          "prevDate": "2026-11-30",
          "prevClose": 21.96,
          "change": -2.7,
          "changePct": -12.3,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-01",
          "close": 19.26,
          "prevDate": "2026-11-30",
          "prevClose": 21.96,
          "change": -2.7,
          "changePct": -12.3,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 19.26,
        "series": [
          {
            "date": "2026-11-24",
            "close": 26.36
          },
          {
            "date": "2026-11-25",
            "close": 28.29
          },
          {
            "date": "2026-11-26",
            "close": 26.8
          },
          {
            "date": "2026-11-27",
            "close": 23.81
          },
          {
            "date": "2026-11-30",
            "close": 21.96
          },
          {
            "date": "2026-12-01",
            "close": 19.26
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
        "close": 7404.2002,
        "prevClose": 7344.73,
        "change": 59.4702,
        "changePct": 0.81,
        "asOf": "2026-12-01",
        "prevAsOf": "2026-11-30",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-01",
          "close": 7404.2002,
          "prevDate": "2026-11-30",
          "prevClose": 7344.73,
          "change": 59.4702,
          "changePct": 0.81,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-01",
          "close": 7404.2002,
          "prevDate": "2026-11-30",
          "prevClose": 7344.73,
          "change": 59.4702,
          "changePct": 0.81,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 7404.2,
        "series": [
          {
            "date": "2026-11-23",
            "close": 7237.1699
          },
          {
            "date": "2026-11-24",
            "close": 7201.0898
          },
          {
            "date": "2026-11-25",
            "close": 7182.7798
          },
          {
            "date": "2026-11-27",
            "close": 7297.4902
          },
          {
            "date": "2026-11-30",
            "close": 7344.73
          },
          {
            "date": "2026-12-01",
            "close": 7404.2002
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
        "close": 24800.0469,
        "prevClose": 24479.2109,
        "change": 320.836,
        "changePct": 1.31,
        "asOf": "2026-12-01",
        "prevAsOf": "2026-11-30",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-01",
          "close": 24800.0469,
          "prevDate": "2026-11-30",
          "prevClose": 24479.2109,
          "change": 320.836,
          "changePct": 1.31,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-01",
          "close": 24800.0469,
          "prevDate": "2026-11-30",
          "prevClose": 24479.2109,
          "change": 320.836,
          "changePct": 1.31,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 24800.047,
        "series": [
          {
            "date": "2026-11-23",
            "close": 24089.5605
          },
          {
            "date": "2026-11-24",
            "close": 23733.5391
          },
          {
            "date": "2026-11-25",
            "close": 23585.8008
          },
          {
            "date": "2026-11-27",
            "close": 24129.5
          },
          {
            "date": "2026-11-30",
            "close": 24479.2109
          },
          {
            "date": "2026-12-01",
            "close": 24800.0469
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
        "close": 50935.3281,
        "prevClose": 50823.7305,
        "change": 111.5976,
        "changePct": 0.22,
        "asOf": "2026-12-01",
        "prevAsOf": "2026-11-30",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-01",
          "close": 50935.3281,
          "prevDate": "2026-11-30",
          "prevClose": 50823.7305,
          "change": 111.5976,
          "changePct": 0.22,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-01",
          "close": 50935.3281,
          "prevDate": "2026-11-30",
          "prevClose": 50823.7305,
          "change": 111.5976,
          "changePct": 0.22,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 50935.33,
        "series": [
          {
            "date": "2026-11-23",
            "close": 49595.3086
          },
          {
            "date": "2026-11-24",
            "close": 50018.6992
          },
          {
            "date": "2026-11-25",
            "close": 50182.9492
          },
          {
            "date": "2026-11-27",
            "close": 50774.9414
          },
          {
            "date": "2026-11-30",
            "close": 50823.7305
          },
          {
            "date": "2026-12-01",
            "close": 50935.3281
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
        "close": 5.054,
        "prevClose": 4.923,
        "change": 0.131,
        "changePct": 2.66,
        "asOf": "2026-12-01",
        "prevAsOf": "2026-11-30",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-01",
          "close": 5.054,
          "prevDate": "2026-11-30",
          "prevClose": 4.923,
          "change": 0.131,
          "changePct": 2.66,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-01",
          "close": 5.054,
          "prevDate": "2026-11-30",
          "prevClose": 4.923,
          "change": 0.131,
          "changePct": 2.66,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 5.054,
        "series": [
          {
            "date": "2026-11-23",
            "close": 4.918
          },
          {
            "date": "2026-11-24",
            "close": 4.904
          },
          {
            "date": "2026-11-25",
            "close": 4.848
          },
          {
            "date": "2026-11-27",
            "close": 4.936
          },
          {
            "date": "2026-11-30",
            "close": 4.923
          },
          {
            "date": "2026-12-01",
            "close": 5.054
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
        "close": 5.415,
        "prevClose": 5.301,
        "change": 0.114,
        "changePct": 2.15,
        "asOf": "2026-12-01",
        "prevAsOf": "2026-11-30",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-01",
          "close": 5.415,
          "prevDate": "2026-11-30",
          "prevClose": 5.301,
          "change": 0.114,
          "changePct": 2.15,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-01",
          "close": 5.415,
          "prevDate": "2026-11-30",
          "prevClose": 5.301,
          "change": 0.114,
          "changePct": 2.15,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 5.415,
        "series": [
          {
            "date": "2026-11-23",
            "close": 5.294
          },
          {
            "date": "2026-11-24",
            "close": 5.292
          },
          {
            "date": "2026-11-25",
            "close": 5.235
          },
          {
            "date": "2026-11-27",
            "close": 5.325
          },
          {
            "date": "2026-11-30",
            "close": 5.301
          },
          {
            "date": "2026-12-01",
            "close": 5.415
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
        "close": 4.887,
        "prevClose": 4.756,
        "change": 0.131,
        "changePct": 2.75,
        "asOf": "2026-12-01",
        "prevAsOf": "2026-11-30",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-01",
          "close": 4.887,
          "prevDate": "2026-11-30",
          "prevClose": 4.756,
          "change": 0.131,
          "changePct": 2.75,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-01",
          "close": 4.887,
          "prevDate": "2026-11-30",
          "prevClose": 4.756,
          "change": 0.131,
          "changePct": 2.75,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 4.887,
        "series": [
          {
            "date": "2026-11-23",
            "close": 4.728
          },
          {
            "date": "2026-11-24",
            "close": 4.712
          },
          {
            "date": "2026-11-25",
            "close": 4.66
          },
          {
            "date": "2026-11-27",
            "close": 4.746
          },
          {
            "date": "2026-11-30",
            "close": 4.756
          },
          {
            "date": "2026-12-01",
            "close": 4.887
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
        "close": 104.39,
        "prevClose": 104.01,
        "change": 0.38,
        "changePct": 0.37,
        "asOf": "2026-11-30",
        "prevAsOf": "2026-11-27",
        "gapDays": 3,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-01",
          "close": 104.729,
          "prevDate": "2026-11-30",
          "prevClose": 104.39,
          "change": 0.339,
          "changePct": 0.32,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-11-30",
          "close": 104.39,
          "prevDate": "2026-11-27",
          "prevClose": 104.01,
          "change": 0.38,
          "changePct": 0.37,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 104.729,
        "series": [
          {
            "date": "2026-11-23",
            "close": 104.32
          },
          {
            "date": "2026-11-24",
            "close": 103.81
          },
          {
            "date": "2026-11-25",
            "close": 103.67
          },
          {
            "date": "2026-11-27",
            "close": 104.01
          },
          {
            "date": "2026-11-30",
            "close": 104.39
          },
          {
            "date": "2026-12-01",
            "close": 104.729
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
        "close": 82.4,
        "prevClose": 83.08,
        "change": -0.68,
        "changePct": -0.82,
        "asOf": "2026-11-30",
        "prevAsOf": "2026-11-27",
        "gapDays": 3,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-01",
          "close": 86.14,
          "prevDate": "2026-11-30",
          "prevClose": 82.4,
          "change": 3.74,
          "changePct": 4.54,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-11-30",
          "close": 82.4,
          "prevDate": "2026-11-27",
          "prevClose": 83.08,
          "change": -0.68,
          "changePct": -0.82,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 86.14,
        "series": [
          {
            "date": "2026-11-23",
            "close": 80.17
          },
          {
            "date": "2026-11-24",
            "close": 82.05
          },
          {
            "date": "2026-11-25",
            "close": 83.68
          },
          {
            "date": "2026-11-27",
            "close": 83.08
          },
          {
            "date": "2026-11-30",
            "close": 82.4
          },
          {
            "date": "2026-12-01",
            "close": 86.14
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
        "close": 95.66,
        "prevClose": 95.44,
        "change": 0.22,
        "changePct": 0.23,
        "asOf": "2026-11-30",
        "prevAsOf": "2026-11-27",
        "gapDays": 3,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-01",
          "close": 91.82,
          "prevDate": "2026-11-30",
          "prevClose": 95.66,
          "change": -3.84,
          "changePct": -4.01,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-11-30",
          "close": 95.66,
          "prevDate": "2026-11-27",
          "prevClose": 95.44,
          "change": 0.22,
          "changePct": 0.23,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 91.82,
        "series": [
          {
            "date": "2026-11-23",
            "close": 89.37
          },
          {
            "date": "2026-11-24",
            "close": 91.4
          },
          {
            "date": "2026-11-25",
            "close": 94.61
          },
          {
            "date": "2026-11-27",
            "close": 95.44
          },
          {
            "date": "2026-11-30",
            "close": 95.66
          },
          {
            "date": "2026-12-01",
            "close": 91.82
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
        "close": 3665.8,
        "prevClose": 3639.6001,
        "change": 26.1999,
        "changePct": 0.72,
        "asOf": "2026-11-30",
        "prevAsOf": "2026-11-27",
        "gapDays": 3,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-01",
          "close": 3625.8,
          "prevDate": "2026-11-30",
          "prevClose": 3665.8,
          "change": -40,
          "changePct": -1.09,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-11-30",
          "close": 3665.8,
          "prevDate": "2026-11-27",
          "prevClose": 3639.6001,
          "change": 26.1999,
          "changePct": 0.72,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 3625.8,
        "series": [
          {
            "date": "2026-11-23",
            "close": 3651.3999
          },
          {
            "date": "2026-11-24",
            "close": 3561.8999
          },
          {
            "date": "2026-11-25",
            "close": 3535.8
          },
          {
            "date": "2026-11-27",
            "close": 3639.6001
          },
          {
            "date": "2026-11-30",
            "close": 3665.8
          },
          {
            "date": "2026-12-01",
            "close": 3625.8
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
        "close": 159.561,
        "prevClose": 159.281,
        "change": 0.28,
        "changePct": 0.18,
        "asOf": "2026-11-30",
        "prevAsOf": "2026-11-27",
        "gapDays": 3,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-01",
          "close": 160.74,
          "prevDate": "2026-11-30",
          "prevClose": 159.561,
          "change": 1.179,
          "changePct": 0.74,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-11-30",
          "close": 159.561,
          "prevDate": "2026-11-27",
          "prevClose": 159.281,
          "change": 0.28,
          "changePct": 0.18,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 160.74,
        "series": [
          {
            "date": "2026-11-24",
            "close": 159.009
          },
          {
            "date": "2026-11-25",
            "close": 159.262
          },
          {
            "date": "2026-11-26",
            "close": 159.215
          },
          {
            "date": "2026-11-27",
            "close": 159.281
          },
          {
            "date": "2026-11-30",
            "close": 159.561
          },
          {
            "date": "2026-12-01",
            "close": 160.74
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
        "close": 6.664,
        "prevClose": 6.664,
        "change": 0,
        "changePct": 0,
        "asOf": "2026-11-30",
        "prevAsOf": "2026-11-27",
        "gapDays": 3,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-01",
          "close": 6.6528,
          "prevDate": "2026-11-30",
          "prevClose": 6.664,
          "change": -0.0112,
          "changePct": -0.17,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-11-30",
          "close": 6.664,
          "prevDate": "2026-11-27",
          "prevClose": 6.664,
          "change": 0,
          "changePct": 0,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 6.6528,
        "series": [
          {
            "date": "2026-11-24",
            "close": 6.6643
          },
          {
            "date": "2026-11-25",
            "close": 6.664
          },
          {
            "date": "2026-11-26",
            "close": 6.664
          },
          {
            "date": "2026-11-27",
            "close": 6.664
          },
          {
            "date": "2026-11-30",
            "close": 6.664
          },
          {
            "date": "2026-12-01",
            "close": 6.6528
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
        "close": 32.9871,
        "prevClose": 32.9179,
        "change": 0.0692,
        "changePct": 0.21,
        "asOf": "2026-11-30",
        "prevAsOf": "2026-11-27",
        "gapDays": 3,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-01",
          "close": 32.9,
          "prevDate": "2026-11-30",
          "prevClose": 32.9871,
          "change": -0.0871,
          "changePct": -0.26,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-11-30",
          "close": 32.9871,
          "prevDate": "2026-11-27",
          "prevClose": 32.9179,
          "change": 0.0692,
          "changePct": 0.21,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 32.9,
        "series": [
          {
            "date": "2026-11-24",
            "close": 32.8485
          },
          {
            "date": "2026-11-25",
            "close": 32.921
          },
          {
            "date": "2026-11-26",
            "close": 33.189
          },
          {
            "date": "2026-11-27",
            "close": 32.9179
          },
          {
            "date": "2026-11-30",
            "close": 32.9871
          },
          {
            "date": "2026-12-01",
            "close": 32.9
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
        "close": 41119.5508,
        "prevClose": 39308.0781,
        "change": 1811.4727,
        "changePct": 4.61,
        "asOf": "2026-11-30",
        "prevAsOf": "2026-11-27",
        "gapDays": 3,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-11-30",
          "close": 41119.5508,
          "prevDate": "2026-11-27",
          "prevClose": 39308.0781,
          "change": 1811.4727,
          "changePct": 4.61,
          "gapDays": 3,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-11-30",
          "close": 41119.5508,
          "prevDate": "2026-11-27",
          "prevClose": 39308.0781,
          "change": 1811.4727,
          "changePct": 4.61,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 41540.04,
        "series": [
          {
            "date": "2026-11-23",
            "close": 36811.8906
          },
          {
            "date": "2026-11-24",
            "close": 40122.3516
          },
          {
            "date": "2026-11-25",
            "close": 38195.4297
          },
          {
            "date": "2026-11-26",
            "close": 39151.8086
          },
          {
            "date": "2026-11-27",
            "close": 39308.0781
          },
          {
            "date": "2026-11-30",
            "close": 41119.5508
          }
        ],
        "currency": "TWD",
        "timezone": "Asia/Taipei",
        "source": "Yahoo Finance chart API（日線）"
      }
    }
  }
};
