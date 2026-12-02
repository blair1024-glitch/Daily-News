/**
 * market-global.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-global-market.mjs
 *
 * 國際行情中繼資料，供每日 dashboard 更新流程讀用，不會被 index.html 載入。
 * ok:false 代表該標的當次抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_GLOBAL = {
  "fetchedAt": "2026-12-02T08:30:54.713Z",
  "okCount": 16,
  "totalCount": 16,
  "items": {
    "sox": {
      "ok": true,
      "label": "費城半導體 SOX",
      "symbol": "%5ESOX",
      "value": {
        "close": 9883.1904,
        "prevClose": 9438.71,
        "change": 444.4804,
        "changePct": 4.71,
        "asOf": "2026-12-01",
        "prevAsOf": "2026-11-30",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-01",
          "close": 9883.1904,
          "prevDate": "2026-11-30",
          "prevClose": 9438.71,
          "change": 444.4804,
          "changePct": 4.71,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-01",
          "close": 9883.1904,
          "prevDate": "2026-11-30",
          "prevClose": 9438.71,
          "change": 444.4804,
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
            "close": 9883.1904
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
        "live": true,
        "latest": {
          "date": "2026-12-02",
          "close": 19.83,
          "prevDate": "2026-12-01",
          "prevClose": 19.26,
          "change": 0.57,
          "changePct": 2.96,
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
        "quotePrice": 19.83,
        "series": [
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
          },
          {
            "date": "2026-12-02",
            "close": 19.83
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
        "close": 24800.0508,
        "prevClose": 24479.2109,
        "change": 320.8399,
        "changePct": 1.31,
        "asOf": "2026-12-01",
        "prevAsOf": "2026-11-30",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-01",
          "close": 24800.0508,
          "prevDate": "2026-11-30",
          "prevClose": 24479.2109,
          "change": 320.8399,
          "changePct": 1.31,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-01",
          "close": 24800.0508,
          "prevDate": "2026-11-30",
          "prevClose": 24479.2109,
          "change": 320.8399,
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
            "close": 24800.0508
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
        "quotePrice": 50935.3,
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
        "close": 104.72,
        "prevClose": 104.39,
        "change": 0.33,
        "changePct": 0.32,
        "asOf": "2026-12-01",
        "prevAsOf": "2026-11-30",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-02",
          "close": 104.731,
          "prevDate": "2026-12-01",
          "prevClose": 104.72,
          "change": 0.011,
          "changePct": 0.01,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-01",
          "close": 104.72,
          "prevDate": "2026-11-30",
          "prevClose": 104.39,
          "change": 0.33,
          "changePct": 0.32,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 104.731,
        "series": [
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
            "close": 104.72
          },
          {
            "date": "2026-12-02",
            "close": 104.731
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
        "close": 86.41,
        "prevClose": 82.4,
        "change": 4.01,
        "changePct": 4.87,
        "asOf": "2026-12-01",
        "prevAsOf": "2026-11-30",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-02",
          "close": 87.77,
          "prevDate": "2026-12-01",
          "prevClose": 86.41,
          "change": 1.36,
          "changePct": 1.57,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-01",
          "close": 86.41,
          "prevDate": "2026-11-30",
          "prevClose": 82.4,
          "change": 4.01,
          "changePct": 4.87,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 87.77,
        "series": [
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
            "close": 86.41
          },
          {
            "date": "2026-12-02",
            "close": 87.77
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
        "close": 94.79,
        "prevClose": 95.66,
        "change": -0.87,
        "changePct": -0.91,
        "asOf": "2026-12-01",
        "prevAsOf": "2026-11-30",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-02",
          "close": 93.33,
          "prevDate": "2026-12-01",
          "prevClose": 94.79,
          "change": -1.46,
          "changePct": -1.54,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-01",
          "close": 94.79,
          "prevDate": "2026-11-30",
          "prevClose": 95.66,
          "change": -0.87,
          "changePct": -0.91,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 93.33,
        "series": [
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
            "close": 94.79
          },
          {
            "date": "2026-12-02",
            "close": 93.33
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
        "close": 3627.7,
        "prevClose": 3665.8,
        "change": -38.1,
        "changePct": -1.04,
        "asOf": "2026-12-01",
        "prevAsOf": "2026-11-30",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-02",
          "close": 3642.7,
          "prevDate": "2026-12-01",
          "prevClose": 3627.7,
          "change": 15,
          "changePct": 0.41,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-01",
          "close": 3627.7,
          "prevDate": "2026-11-30",
          "prevClose": 3665.8,
          "change": -38.1,
          "changePct": -1.04,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 3642.7,
        "series": [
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
            "close": 3627.7
          },
          {
            "date": "2026-12-02",
            "close": 3642.7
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
        "close": 159.611,
        "prevClose": 159.561,
        "change": 0.05,
        "changePct": 0.03,
        "asOf": "2026-12-01",
        "prevAsOf": "2026-11-30",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-02",
          "close": 160.971,
          "prevDate": "2026-12-01",
          "prevClose": 159.611,
          "change": 1.36,
          "changePct": 0.85,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-01",
          "close": 159.611,
          "prevDate": "2026-11-30",
          "prevClose": 159.561,
          "change": 0.05,
          "changePct": 0.03,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 160.971,
        "series": [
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
            "close": 159.611
          },
          {
            "date": "2026-12-02",
            "close": 160.971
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
        "asOf": "2026-12-01",
        "prevAsOf": "2026-11-30",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-02",
          "close": 6.658,
          "prevDate": "2026-12-01",
          "prevClose": 6.664,
          "change": -0.006,
          "changePct": -0.09,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-01",
          "close": 6.664,
          "prevDate": "2026-11-30",
          "prevClose": 6.664,
          "change": 0,
          "changePct": 0,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 6.658,
        "series": [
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
            "close": 6.664
          },
          {
            "date": "2026-12-02",
            "close": 6.658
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
        "close": 32.8729,
        "prevClose": 32.9871,
        "change": -0.1142,
        "changePct": -0.35,
        "asOf": "2026-12-01",
        "prevAsOf": "2026-11-30",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-02",
          "close": 32.962,
          "prevDate": "2026-12-01",
          "prevClose": 32.8729,
          "change": 0.0891,
          "changePct": 0.27,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-01",
          "close": 32.8729,
          "prevDate": "2026-11-30",
          "prevClose": 32.9871,
          "change": -0.1142,
          "changePct": -0.35,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 32.962,
        "series": [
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
            "close": 32.8729
          },
          {
            "date": "2026-12-02",
            "close": 32.962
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
        "close": 41252.0117,
        "prevClose": 41540.0391,
        "change": -288.0274,
        "changePct": -0.69,
        "asOf": "2026-12-02",
        "prevAsOf": "2026-12-01",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-02",
          "close": 41252.0117,
          "prevDate": "2026-12-01",
          "prevClose": 41540.0391,
          "change": -288.0274,
          "changePct": -0.69,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-02",
          "close": 41252.0117,
          "prevDate": "2026-12-01",
          "prevClose": 41540.0391,
          "change": -288.0274,
          "changePct": -0.69,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 41252.01,
        "series": [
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
          },
          {
            "date": "2026-12-02",
            "close": 41252.0117
          }
        ],
        "currency": "TWD",
        "timezone": "Asia/Taipei",
        "source": "Yahoo Finance chart API（日線）"
      }
    }
  }
};
