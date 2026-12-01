/**
 * market-global.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-global-market.mjs
 *
 * 國際行情中繼資料，供每日 dashboard 更新流程讀用，不會被 index.html 載入。
 * ok:false 代表該標的當次抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_GLOBAL = {
  "fetchedAt": "2026-12-01T11:32:19.672Z",
  "okCount": 16,
  "totalCount": 16,
  "items": {
    "sox": {
      "ok": true,
      "label": "費城半導體 SOX",
      "symbol": "%5ESOX",
      "value": {
        "close": 9438.71,
        "prevClose": 9186.71,
        "change": 252,
        "changePct": 2.74,
        "asOf": "2026-11-30",
        "prevAsOf": "2026-11-27",
        "gapDays": 3,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-11-30",
          "close": 9438.71,
          "prevDate": "2026-11-27",
          "prevClose": 9186.71,
          "change": 252,
          "changePct": 2.74,
          "gapDays": 3,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-11-30",
          "close": 9438.71,
          "prevDate": "2026-11-27",
          "prevClose": 9186.71,
          "change": 252,
          "changePct": 2.74,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 9438.709,
        "series": [
          {
            "date": "2026-11-20",
            "close": 8408.5898
          },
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
        "close": 21.96,
        "prevClose": 23.81,
        "change": -1.85,
        "changePct": -7.77,
        "asOf": "2026-11-30",
        "prevAsOf": "2026-11-27",
        "gapDays": 3,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-01",
          "close": 20.46,
          "prevDate": "2026-11-30",
          "prevClose": 21.96,
          "change": -1.5,
          "changePct": -6.83,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-11-30",
          "close": 21.96,
          "prevDate": "2026-11-27",
          "prevClose": 23.81,
          "change": -1.85,
          "changePct": -7.77,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 20.46,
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
            "close": 20.46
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
        "close": 7344.73,
        "prevClose": 7297.4902,
        "change": 47.2398,
        "changePct": 0.65,
        "asOf": "2026-11-30",
        "prevAsOf": "2026-11-27",
        "gapDays": 3,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-11-30",
          "close": 7344.73,
          "prevDate": "2026-11-27",
          "prevClose": 7297.4902,
          "change": 47.2398,
          "changePct": 0.65,
          "gapDays": 3,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-11-30",
          "close": 7344.73,
          "prevDate": "2026-11-27",
          "prevClose": 7297.4902,
          "change": 47.2398,
          "changePct": 0.65,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 7344.73,
        "series": [
          {
            "date": "2026-11-20",
            "close": 6910.3901
          },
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
        "close": 24479.2109,
        "prevClose": 24129.5,
        "change": 349.7109,
        "changePct": 1.45,
        "asOf": "2026-11-30",
        "prevAsOf": "2026-11-27",
        "gapDays": 3,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-11-30",
          "close": 24479.2109,
          "prevDate": "2026-11-27",
          "prevClose": 24129.5,
          "change": 349.7109,
          "changePct": 1.45,
          "gapDays": 3,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-11-30",
          "close": 24479.2109,
          "prevDate": "2026-11-27",
          "prevClose": 24129.5,
          "change": 349.7109,
          "changePct": 1.45,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 24479.207,
        "series": [
          {
            "date": "2026-11-20",
            "close": 22617.7305
          },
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
        "close": 50823.7305,
        "prevClose": 50774.9414,
        "change": 48.7891,
        "changePct": 0.1,
        "asOf": "2026-11-30",
        "prevAsOf": "2026-11-27",
        "gapDays": 3,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-11-30",
          "close": 50823.7305,
          "prevDate": "2026-11-27",
          "prevClose": 50774.9414,
          "change": 48.7891,
          "changePct": 0.1,
          "gapDays": 3,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-11-30",
          "close": 50823.7305,
          "prevDate": "2026-11-27",
          "prevClose": 50774.9414,
          "change": 48.7891,
          "changePct": 0.1,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 50823.73,
        "series": [
          {
            "date": "2026-11-20",
            "close": 48147.3281
          },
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
        "close": 4.923,
        "prevClose": 4.936,
        "change": -0.013,
        "changePct": -0.26,
        "asOf": "2026-11-30",
        "prevAsOf": "2026-11-27",
        "gapDays": 3,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-11-30",
          "close": 4.923,
          "prevDate": "2026-11-27",
          "prevClose": 4.936,
          "change": -0.013,
          "changePct": -0.26,
          "gapDays": 3,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-11-30",
          "close": 4.923,
          "prevDate": "2026-11-27",
          "prevClose": 4.936,
          "change": -0.013,
          "changePct": -0.26,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 4.923,
        "series": [
          {
            "date": "2026-11-20",
            "close": 4.912
          },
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
        "close": 5.301,
        "prevClose": 5.325,
        "change": -0.024,
        "changePct": -0.45,
        "asOf": "2026-11-30",
        "prevAsOf": "2026-11-27",
        "gapDays": 3,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-11-30",
          "close": 5.301,
          "prevDate": "2026-11-27",
          "prevClose": 5.325,
          "change": -0.024,
          "changePct": -0.45,
          "gapDays": 3,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-11-30",
          "close": 5.301,
          "prevDate": "2026-11-27",
          "prevClose": 5.325,
          "change": -0.024,
          "changePct": -0.45,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 5.301,
        "series": [
          {
            "date": "2026-11-20",
            "close": 5.303
          },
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
        "close": 4.756,
        "prevClose": 4.746,
        "change": 0.01,
        "changePct": 0.21,
        "asOf": "2026-11-30",
        "prevAsOf": "2026-11-27",
        "gapDays": 3,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-11-30",
          "close": 4.756,
          "prevDate": "2026-11-27",
          "prevClose": 4.746,
          "change": 0.01,
          "changePct": 0.21,
          "gapDays": 3,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-11-30",
          "close": 4.756,
          "prevDate": "2026-11-27",
          "prevClose": 4.746,
          "change": 0.01,
          "changePct": 0.21,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 4.756,
        "series": [
          {
            "date": "2026-11-20",
            "close": 4.701
          },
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
          "close": 104.197,
          "prevDate": "2026-11-30",
          "prevClose": 104.39,
          "change": -0.193,
          "changePct": -0.18,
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
        "quotePrice": 104.197,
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
            "close": 104.197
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
          "close": 83.49,
          "prevDate": "2026-11-30",
          "prevClose": 82.4,
          "change": 1.09,
          "changePct": 1.32,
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
        "quotePrice": 83.49,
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
            "close": 83.49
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
          "close": 89.4,
          "prevDate": "2026-11-30",
          "prevClose": 95.66,
          "change": -6.26,
          "changePct": -6.54,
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
        "quotePrice": 89.4,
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
            "close": 89.4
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
          "close": 3689.8,
          "prevDate": "2026-11-30",
          "prevClose": 3665.8,
          "change": 24,
          "changePct": 0.65,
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
        "quotePrice": 3689.8,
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
            "close": 3689.8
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
          "close": 159.815,
          "prevDate": "2026-11-30",
          "prevClose": 159.561,
          "change": 0.254,
          "changePct": 0.16,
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
        "quotePrice": 159.815,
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
            "close": 159.815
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
          "close": 6.6629,
          "prevDate": "2026-11-30",
          "prevClose": 6.664,
          "change": -0.0011,
          "changePct": -0.02,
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
        "quotePrice": 6.6629,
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
            "close": 6.6629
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
          "close": 32.896,
          "prevDate": "2026-11-30",
          "prevClose": 32.9871,
          "change": -0.0911,
          "changePct": -0.28,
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
        "quotePrice": 32.896,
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
            "close": 32.896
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
        "close": 41540.0391,
        "prevClose": 41119.5508,
        "change": 420.4883,
        "changePct": 1.02,
        "asOf": "2026-12-01",
        "prevAsOf": "2026-11-30",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-01",
          "close": 41540.0391,
          "prevDate": "2026-11-30",
          "prevClose": 41119.5508,
          "change": 420.4883,
          "changePct": 1.02,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-01",
          "close": 41540.0391,
          "prevDate": "2026-11-30",
          "prevClose": 41119.5508,
          "change": 420.4883,
          "changePct": 1.02,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 41540.04,
        "series": [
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
          },
          {
            "date": "2026-12-01",
            "close": 41540.0391
          }
        ],
        "currency": "TWD",
        "timezone": "Asia/Taipei",
        "source": "Yahoo Finance chart API（日線）"
      }
    }
  }
};
