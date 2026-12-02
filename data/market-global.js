/**
 * market-global.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-global-market.mjs
 *
 * 國際行情中繼資料，供每日 dashboard 更新流程讀用，不會被 index.html 載入。
 * ok:false 代表該標的當次抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_GLOBAL = {
  "fetchedAt": "2026-12-02T18:00:25.264Z",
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
        "live": true,
        "latest": {
          "date": "2026-12-02",
          "close": 9730.501,
          "prevDate": "2026-12-01",
          "prevClose": 9883.1904,
          "change": -152.6894,
          "changePct": -1.54,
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
        "quotePrice": 9730.501,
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
            "close": 9730.501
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
          "close": 18.36,
          "prevDate": "2026-12-01",
          "prevClose": 19.26,
          "change": -0.9,
          "changePct": -4.67,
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
        "quotePrice": 18.36,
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
            "close": 18.36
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
        "live": true,
        "latest": {
          "date": "2026-12-02",
          "close": 7418.5601,
          "prevDate": "2026-12-01",
          "prevClose": 7404.2002,
          "change": 14.3599,
          "changePct": 0.19,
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
        "quotePrice": 7418.56,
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
            "close": 7418.5601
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
        "live": true,
        "latest": {
          "date": "2026-12-02",
          "close": 24732.5664,
          "prevDate": "2026-12-01",
          "prevClose": 24800.0508,
          "change": -67.4844,
          "changePct": -0.27,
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
        "quotePrice": 24732.566,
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
            "close": 24732.5664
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
        "live": true,
        "latest": {
          "date": "2026-12-02",
          "close": 51334.8281,
          "prevDate": "2026-12-01",
          "prevClose": 50935.3281,
          "change": 399.5,
          "changePct": 0.78,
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
        "quotePrice": 51334.83,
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
            "close": 51334.8281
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
        "live": true,
        "latest": {
          "date": "2026-12-02",
          "close": 5.07,
          "prevDate": "2026-12-01",
          "prevClose": 5.054,
          "change": 0.016,
          "changePct": 0.32,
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
        "quotePrice": 5.07,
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
            "close": 5.07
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
        "live": true,
        "latest": {
          "date": "2026-12-02",
          "close": 5.423,
          "prevDate": "2026-12-01",
          "prevClose": 5.415,
          "change": 0.008,
          "changePct": 0.15,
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
        "quotePrice": 5.423,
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
            "close": 5.423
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
        "live": true,
        "latest": {
          "date": "2026-12-02",
          "close": 4.912,
          "prevDate": "2026-12-01",
          "prevClose": 4.887,
          "change": 0.025,
          "changePct": 0.51,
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
        "quotePrice": 4.912,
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
            "close": 4.912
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
          "close": 104.821,
          "prevDate": "2026-12-01",
          "prevClose": 104.72,
          "change": 0.101,
          "changePct": 0.1,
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
        "quotePrice": 104.821,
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
            "close": 104.821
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
          "close": 86.88,
          "prevDate": "2026-12-01",
          "prevClose": 86.41,
          "change": 0.47,
          "changePct": 0.54,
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
        "quotePrice": 86.88,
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
            "close": 86.88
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
          "close": 92.57,
          "prevDate": "2026-12-01",
          "prevClose": 94.79,
          "change": -2.22,
          "changePct": -2.34,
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
        "quotePrice": 92.57,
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
            "close": 92.57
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
          "close": 3675.3,
          "prevDate": "2026-12-01",
          "prevClose": 3627.7,
          "change": 47.6,
          "changePct": 1.31,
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
        "quotePrice": 3675.3,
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
            "close": 3675.3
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
          "close": 160.851,
          "prevDate": "2026-12-01",
          "prevClose": 159.611,
          "change": 1.24,
          "changePct": 0.78,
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
        "quotePrice": 160.851,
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
            "close": 160.851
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
          "close": 6.6496,
          "prevDate": "2026-12-01",
          "prevClose": 6.664,
          "change": -0.0144,
          "changePct": -0.22,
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
        "quotePrice": 6.6496,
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
            "close": 6.6496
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
          "close": 32.961,
          "prevDate": "2026-12-01",
          "prevClose": 32.8729,
          "change": 0.0881,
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
        "quotePrice": 32.961,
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
            "close": 32.961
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
        "quotePrice": 41252.01,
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
