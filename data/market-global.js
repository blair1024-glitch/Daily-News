/**
 * market-global.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-global-market.mjs
 *
 * 國際行情中繼資料，供每日 dashboard 更新流程讀用，不會被 index.html 載入。
 * ok:false 代表該標的當次抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_GLOBAL = {
  "fetchedAt": "2026-12-03T13:07:29.969Z",
  "okCount": 16,
  "totalCount": 16,
  "items": {
    "sox": {
      "ok": true,
      "label": "費城半導體 SOX",
      "symbol": "%5ESOX",
      "value": {
        "close": 9626.7998,
        "prevClose": 9883.1904,
        "change": -256.3906,
        "changePct": -2.59,
        "asOf": "2026-12-02",
        "prevAsOf": "2026-12-01",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-02",
          "close": 9626.7998,
          "prevDate": "2026-12-01",
          "prevClose": 9883.1904,
          "change": -256.3906,
          "changePct": -2.59,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-02",
          "close": 9626.7998,
          "prevDate": "2026-12-01",
          "prevClose": 9883.1904,
          "change": -256.3906,
          "changePct": -2.59,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 9626.798,
        "series": [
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
          },
          {
            "date": "2026-12-02",
            "close": 9626.7998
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
        "close": 18.38,
        "prevClose": 19.26,
        "change": -0.88,
        "changePct": -4.57,
        "asOf": "2026-12-02",
        "prevAsOf": "2026-12-01",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-03",
          "close": 21.7,
          "prevDate": "2026-12-02",
          "prevClose": 18.38,
          "change": 3.32,
          "changePct": 18.06,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-02",
          "close": 18.38,
          "prevDate": "2026-12-01",
          "prevClose": 19.26,
          "change": -0.88,
          "changePct": -4.57,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 21.7,
        "series": [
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
            "close": 18.38
          },
          {
            "date": "2026-12-03",
            "close": 21.7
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
        "close": 7401.2598,
        "prevClose": 7404.2002,
        "change": -2.9404,
        "changePct": -0.04,
        "asOf": "2026-12-02",
        "prevAsOf": "2026-12-01",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-02",
          "close": 7401.2598,
          "prevDate": "2026-12-01",
          "prevClose": 7404.2002,
          "change": -2.9404,
          "changePct": -0.04,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-02",
          "close": 7401.2598,
          "prevDate": "2026-12-01",
          "prevClose": 7404.2002,
          "change": -2.9404,
          "changePct": -0.04,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 7401.26,
        "series": [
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
          },
          {
            "date": "2026-12-02",
            "close": 7401.2598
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
        "close": 24689.0098,
        "prevClose": 24800.0508,
        "change": -111.041,
        "changePct": -0.45,
        "asOf": "2026-12-02",
        "prevAsOf": "2026-12-01",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-02",
          "close": 24689.0098,
          "prevDate": "2026-12-01",
          "prevClose": 24800.0508,
          "change": -111.041,
          "changePct": -0.45,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-02",
          "close": 24689.0098,
          "prevDate": "2026-12-01",
          "prevClose": 24800.0508,
          "change": -111.041,
          "changePct": -0.45,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 24689.012,
        "series": [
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
          },
          {
            "date": "2026-12-02",
            "close": 24689.0098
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
        "close": 51257.3203,
        "prevClose": 50935.3281,
        "change": 321.9922,
        "changePct": 0.63,
        "asOf": "2026-12-02",
        "prevAsOf": "2026-12-01",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-02",
          "close": 51257.3203,
          "prevDate": "2026-12-01",
          "prevClose": 50935.3281,
          "change": 321.9922,
          "changePct": 0.63,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-02",
          "close": 51257.3203,
          "prevDate": "2026-12-01",
          "prevClose": 50935.3281,
          "change": 321.9922,
          "changePct": 0.63,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 51257.32,
        "series": [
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
          },
          {
            "date": "2026-12-02",
            "close": 51257.3203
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
        "close": 5.076,
        "prevClose": 5.054,
        "change": 0.022,
        "changePct": 0.44,
        "asOf": "2026-12-02",
        "prevAsOf": "2026-12-01",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-02",
          "close": 5.076,
          "prevDate": "2026-12-01",
          "prevClose": 5.054,
          "change": 0.022,
          "changePct": 0.44,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-02",
          "close": 5.076,
          "prevDate": "2026-12-01",
          "prevClose": 5.054,
          "change": 0.022,
          "changePct": 0.44,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 5.076,
        "series": [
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
          },
          {
            "date": "2026-12-02",
            "close": 5.076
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
        "close": 5.425,
        "prevClose": 5.415,
        "change": 0.01,
        "changePct": 0.18,
        "asOf": "2026-12-02",
        "prevAsOf": "2026-12-01",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-02",
          "close": 5.425,
          "prevDate": "2026-12-01",
          "prevClose": 5.415,
          "change": 0.01,
          "changePct": 0.18,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-02",
          "close": 5.425,
          "prevDate": "2026-12-01",
          "prevClose": 5.415,
          "change": 0.01,
          "changePct": 0.18,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 5.425,
        "series": [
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
          },
          {
            "date": "2026-12-02",
            "close": 5.425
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
        "close": 4.919,
        "prevClose": 4.887,
        "change": 0.032,
        "changePct": 0.65,
        "asOf": "2026-12-02",
        "prevAsOf": "2026-12-01",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-02",
          "close": 4.919,
          "prevDate": "2026-12-01",
          "prevClose": 4.887,
          "change": 0.032,
          "changePct": 0.65,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-02",
          "close": 4.919,
          "prevDate": "2026-12-01",
          "prevClose": 4.887,
          "change": 0.032,
          "changePct": 0.65,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 4.919,
        "series": [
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
          },
          {
            "date": "2026-12-02",
            "close": 4.919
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
        "close": 104.84,
        "prevClose": 104.72,
        "change": 0.12,
        "changePct": 0.11,
        "asOf": "2026-12-02",
        "prevAsOf": "2026-12-01",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-03",
          "close": 104.857,
          "prevDate": "2026-12-02",
          "prevClose": 104.84,
          "change": 0.017,
          "changePct": 0.02,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-02",
          "close": 104.84,
          "prevDate": "2026-12-01",
          "prevClose": 104.72,
          "change": 0.12,
          "changePct": 0.11,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 104.857,
        "series": [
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
            "close": 104.84
          },
          {
            "date": "2026-12-03",
            "close": 104.857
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
        "close": 86.99,
        "prevClose": 86.41,
        "change": 0.58,
        "changePct": 0.67,
        "asOf": "2026-12-02",
        "prevAsOf": "2026-12-01",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-03",
          "close": 85.37,
          "prevDate": "2026-12-02",
          "prevClose": 86.99,
          "change": -1.62,
          "changePct": -1.86,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-02",
          "close": 86.99,
          "prevDate": "2026-12-01",
          "prevClose": 86.41,
          "change": 0.58,
          "changePct": 0.67,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 85.37,
        "series": [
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
            "close": 86.99
          },
          {
            "date": "2026-12-03",
            "close": 85.37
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
        "close": 95.33,
        "prevClose": 94.79,
        "change": 0.54,
        "changePct": 0.57,
        "asOf": "2026-12-02",
        "prevAsOf": "2026-12-01",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-03",
          "close": 91.04,
          "prevDate": "2026-12-02",
          "prevClose": 95.33,
          "change": -4.29,
          "changePct": -4.5,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-02",
          "close": 95.33,
          "prevDate": "2026-12-01",
          "prevClose": 94.79,
          "change": 0.54,
          "changePct": 0.57,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 91.04,
        "series": [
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
            "close": 95.33
          },
          {
            "date": "2026-12-03",
            "close": 91.04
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
        "close": 3679.5,
        "prevClose": 3627.7,
        "change": 51.8,
        "changePct": 1.43,
        "asOf": "2026-12-02",
        "prevAsOf": "2026-12-01",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-03",
          "close": 3779.1001,
          "prevDate": "2026-12-02",
          "prevClose": 3679.5,
          "change": 99.6001,
          "changePct": 2.71,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-02",
          "close": 3679.5,
          "prevDate": "2026-12-01",
          "prevClose": 3627.7,
          "change": 51.8,
          "changePct": 1.43,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 3779.1,
        "series": [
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
            "close": 3679.5
          },
          {
            "date": "2026-12-03",
            "close": 3779.1001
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
        "close": 160.71,
        "prevClose": 159.611,
        "change": 1.099,
        "changePct": 0.69,
        "asOf": "2026-12-02",
        "prevAsOf": "2026-12-01",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-03",
          "close": 160.313,
          "prevDate": "2026-12-02",
          "prevClose": 160.71,
          "change": -0.397,
          "changePct": -0.25,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-02",
          "close": 160.71,
          "prevDate": "2026-12-01",
          "prevClose": 159.611,
          "change": 1.099,
          "changePct": 0.69,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 160.313,
        "series": [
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
            "close": 160.71
          },
          {
            "date": "2026-12-03",
            "close": 160.313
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
        "close": 6.6633,
        "prevClose": 6.664,
        "change": -0.0007,
        "changePct": -0.01,
        "asOf": "2026-12-02",
        "prevAsOf": "2026-12-01",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-03",
          "close": 6.658,
          "prevDate": "2026-12-02",
          "prevClose": 6.6633,
          "change": -0.0053,
          "changePct": -0.08,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-02",
          "close": 6.6633,
          "prevDate": "2026-12-01",
          "prevClose": 6.664,
          "change": -0.0007,
          "changePct": -0.01,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 6.658,
        "series": [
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
            "close": 6.6633
          },
          {
            "date": "2026-12-03",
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
        "close": 32.901,
        "prevClose": 32.8729,
        "change": 0.0281,
        "changePct": 0.09,
        "asOf": "2026-12-02",
        "prevAsOf": "2026-12-01",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-03",
          "close": 32.952,
          "prevDate": "2026-12-02",
          "prevClose": 32.901,
          "change": 0.051,
          "changePct": 0.16,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-02",
          "close": 32.901,
          "prevDate": "2026-12-01",
          "prevClose": 32.8729,
          "change": 0.0281,
          "changePct": 0.09,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 32.952,
        "series": [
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
            "close": 32.901
          },
          {
            "date": "2026-12-03",
            "close": 32.952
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
        "close": 42043.0898,
        "prevClose": 41252.0117,
        "change": 791.0781,
        "changePct": 1.92,
        "asOf": "2026-12-03",
        "prevAsOf": "2026-12-02",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-03",
          "close": 42043.0898,
          "prevDate": "2026-12-02",
          "prevClose": 41252.0117,
          "change": 791.0781,
          "changePct": 1.92,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-03",
          "close": 42043.0898,
          "prevDate": "2026-12-02",
          "prevClose": 41252.0117,
          "change": 791.0781,
          "changePct": 1.92,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 42043.09,
        "series": [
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
          },
          {
            "date": "2026-12-03",
            "close": 42043.0898
          }
        ],
        "currency": "TWD",
        "timezone": "Asia/Taipei",
        "source": "Yahoo Finance chart API（日線）"
      }
    }
  }
};
