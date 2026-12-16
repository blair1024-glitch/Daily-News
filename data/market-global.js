/**
 * market-global.js — 由 GitHub Actions 自動產生，請勿手動編輯。
 * 產生器：scripts/fetch-global-market.mjs
 *
 * 國際行情中繼資料，供每日 dashboard 更新流程讀用，不會被 index.html 載入。
 * ok:false 代表該標的當次抓不到，error 說明原因——請據實標註，不要沿用舊值。
 */
window.MARKET_GLOBAL = {
  "fetchedAt": "2026-12-16T04:58:03.590Z",
  "okCount": 16,
  "totalCount": 16,
  "items": {
    "sox": {
      "ok": true,
      "label": "費城半導體 SOX",
      "symbol": "%5ESOX",
      "value": {
        "close": 8840.1865,
        "prevClose": 8886.0801,
        "change": -45.8936,
        "changePct": -0.52,
        "asOf": "2026-12-15",
        "prevAsOf": "2026-12-14",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-15",
          "close": 8840.1865,
          "prevDate": "2026-12-14",
          "prevClose": 8886.0801,
          "change": -45.8936,
          "changePct": -0.52,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-15",
          "close": 8840.1865,
          "prevDate": "2026-12-14",
          "prevClose": 8886.0801,
          "change": -45.8936,
          "changePct": -0.52,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 8840.187,
        "series": [
          {
            "date": "2026-12-08",
            "close": 8933.8203
          },
          {
            "date": "2026-12-09",
            "close": 9228.1396
          },
          {
            "date": "2026-12-10",
            "close": 8794.9502
          },
          {
            "date": "2026-12-11",
            "close": 9167.8398
          },
          {
            "date": "2026-12-14",
            "close": 8886.0801
          },
          {
            "date": "2026-12-15",
            "close": 8840.1865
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
        "close": 25.4,
        "prevClose": 24.61,
        "change": 0.79,
        "changePct": 3.21,
        "asOf": "2026-12-15",
        "prevAsOf": "2026-12-14",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-15",
          "close": 25.4,
          "prevDate": "2026-12-14",
          "prevClose": 24.61,
          "change": 0.79,
          "changePct": 3.21,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-15",
          "close": 25.4,
          "prevDate": "2026-12-14",
          "prevClose": 24.61,
          "change": 0.79,
          "changePct": 3.21,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 25.4,
        "series": [
          {
            "date": "2026-12-08",
            "close": 21.83
          },
          {
            "date": "2026-12-09",
            "close": 20.73
          },
          {
            "date": "2026-12-10",
            "close": 26.23
          },
          {
            "date": "2026-12-11",
            "close": 23.25
          },
          {
            "date": "2026-12-14",
            "close": 24.61
          },
          {
            "date": "2026-12-15",
            "close": 25.4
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
        "close": 6893.46,
        "prevClose": 6984.5801,
        "change": -91.1201,
        "changePct": -1.3,
        "asOf": "2026-12-15",
        "prevAsOf": "2026-12-14",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-15",
          "close": 6893.46,
          "prevDate": "2026-12-14",
          "prevClose": 6984.5801,
          "change": -91.1201,
          "changePct": -1.3,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-15",
          "close": 6893.46,
          "prevDate": "2026-12-14",
          "prevClose": 6984.5801,
          "change": -91.1201,
          "changePct": -1.3,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 6893.46,
        "series": [
          {
            "date": "2026-12-08",
            "close": 7257.0801
          },
          {
            "date": "2026-12-09",
            "close": 7258.0698
          },
          {
            "date": "2026-12-10",
            "close": 7046.5698
          },
          {
            "date": "2026-12-11",
            "close": 7066.1699
          },
          {
            "date": "2026-12-14",
            "close": 6984.5801
          },
          {
            "date": "2026-12-15",
            "close": 6893.46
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
        "close": 23106.4277,
        "prevClose": 23308.75,
        "change": -202.3223,
        "changePct": -0.87,
        "asOf": "2026-12-15",
        "prevAsOf": "2026-12-14",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-15",
          "close": 23106.4277,
          "prevDate": "2026-12-14",
          "prevClose": 23308.75,
          "change": -202.3223,
          "changePct": -0.87,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-15",
          "close": 23106.4277,
          "prevDate": "2026-12-14",
          "prevClose": 23308.75,
          "change": -202.3223,
          "changePct": -0.87,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 23106.428,
        "series": [
          {
            "date": "2026-12-08",
            "close": 24026.1094
          },
          {
            "date": "2026-12-09",
            "close": 24063.3809
          },
          {
            "date": "2026-12-10",
            "close": 23334.3398
          },
          {
            "date": "2026-12-11",
            "close": 23587.9609
          },
          {
            "date": "2026-12-14",
            "close": 23308.75
          },
          {
            "date": "2026-12-15",
            "close": 23106.4277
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
        "close": 47713.5117,
        "prevClose": 48499.5508,
        "change": -786.0391,
        "changePct": -1.62,
        "asOf": "2026-12-15",
        "prevAsOf": "2026-12-14",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-15",
          "close": 47713.5117,
          "prevDate": "2026-12-14",
          "prevClose": 48499.5508,
          "change": -786.0391,
          "changePct": -1.62,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-15",
          "close": 47713.5117,
          "prevDate": "2026-12-14",
          "prevClose": 48499.5508,
          "change": -786.0391,
          "changePct": -1.62,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 47713.51,
        "series": [
          {
            "date": "2026-12-08",
            "close": 50738.8008
          },
          {
            "date": "2026-12-09",
            "close": 50735.1719
          },
          {
            "date": "2026-12-10",
            "close": 49148.5898
          },
          {
            "date": "2026-12-11",
            "close": 48993.8789
          },
          {
            "date": "2026-12-14",
            "close": 48499.5508
          },
          {
            "date": "2026-12-15",
            "close": 47713.5117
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
        "close": 4.839,
        "prevClose": 4.859,
        "change": -0.02,
        "changePct": -0.41,
        "asOf": "2026-12-15",
        "prevAsOf": "2026-12-14",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-15",
          "close": 4.839,
          "prevDate": "2026-12-14",
          "prevClose": 4.859,
          "change": -0.02,
          "changePct": -0.41,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-15",
          "close": 4.839,
          "prevDate": "2026-12-14",
          "prevClose": 4.859,
          "change": -0.02,
          "changePct": -0.41,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 4.839,
        "series": [
          {
            "date": "2026-12-08",
            "close": 5.004
          },
          {
            "date": "2026-12-09",
            "close": 4.937
          },
          {
            "date": "2026-12-10",
            "close": 4.929
          },
          {
            "date": "2026-12-11",
            "close": 4.883
          },
          {
            "date": "2026-12-14",
            "close": 4.859
          },
          {
            "date": "2026-12-15",
            "close": 4.839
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
        "close": 5.243,
        "prevClose": 5.242,
        "change": 0.001,
        "changePct": 0.02,
        "asOf": "2026-12-15",
        "prevAsOf": "2026-12-14",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-15",
          "close": 5.243,
          "prevDate": "2026-12-14",
          "prevClose": 5.242,
          "change": 0.001,
          "changePct": 0.02,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-15",
          "close": 5.243,
          "prevDate": "2026-12-14",
          "prevClose": 5.242,
          "change": 0.001,
          "changePct": 0.02,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 5.243,
        "series": [
          {
            "date": "2026-12-08",
            "close": 5.367
          },
          {
            "date": "2026-12-09",
            "close": 5.312
          },
          {
            "date": "2026-12-10",
            "close": 5.303
          },
          {
            "date": "2026-12-11",
            "close": 5.267
          },
          {
            "date": "2026-12-14",
            "close": 5.242
          },
          {
            "date": "2026-12-15",
            "close": 5.243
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
        "close": 4.673,
        "prevClose": 4.705,
        "change": -0.032,
        "changePct": -0.68,
        "asOf": "2026-12-15",
        "prevAsOf": "2026-12-14",
        "gapDays": 1,
        "gapSuspect": false,
        "live": false,
        "latest": {
          "date": "2026-12-15",
          "close": 4.673,
          "prevDate": "2026-12-14",
          "prevClose": 4.705,
          "change": -0.032,
          "changePct": -0.68,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-15",
          "close": 4.673,
          "prevDate": "2026-12-14",
          "prevClose": 4.705,
          "change": -0.032,
          "changePct": -0.68,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 4.673,
        "series": [
          {
            "date": "2026-12-08",
            "close": 4.848
          },
          {
            "date": "2026-12-09",
            "close": 4.778
          },
          {
            "date": "2026-12-10",
            "close": 4.775
          },
          {
            "date": "2026-12-11",
            "close": 4.734
          },
          {
            "date": "2026-12-14",
            "close": 4.705
          },
          {
            "date": "2026-12-15",
            "close": 4.673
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
        "close": 105.92,
        "prevClose": 105.51,
        "change": 0.41,
        "changePct": 0.39,
        "asOf": "2026-12-14",
        "prevAsOf": "2026-12-11",
        "gapDays": 3,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-15",
          "close": 106.011,
          "prevDate": "2026-12-14",
          "prevClose": 105.92,
          "change": 0.091,
          "changePct": 0.09,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-14",
          "close": 105.92,
          "prevDate": "2026-12-11",
          "prevClose": 105.51,
          "change": 0.41,
          "changePct": 0.39,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 106.011,
        "series": [
          {
            "date": "2026-12-08",
            "close": 104.74
          },
          {
            "date": "2026-12-09",
            "close": 104.65
          },
          {
            "date": "2026-12-10",
            "close": 105.67
          },
          {
            "date": "2026-12-11",
            "close": 105.51
          },
          {
            "date": "2026-12-14",
            "close": 105.92
          },
          {
            "date": "2026-12-15",
            "close": 106.011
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
        "close": 77.52,
        "prevClose": 77.2,
        "change": 0.32,
        "changePct": 0.41,
        "asOf": "2026-12-14",
        "prevAsOf": "2026-12-11",
        "gapDays": 3,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-15",
          "close": 76.57,
          "prevDate": "2026-12-14",
          "prevClose": 77.52,
          "change": -0.95,
          "changePct": -1.23,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-14",
          "close": 77.52,
          "prevDate": "2026-12-11",
          "prevClose": 77.2,
          "change": 0.32,
          "changePct": 0.41,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 76.57,
        "series": [
          {
            "date": "2026-12-08",
            "close": 82.29
          },
          {
            "date": "2026-12-09",
            "close": 82.01
          },
          {
            "date": "2026-12-10",
            "close": 81.91
          },
          {
            "date": "2026-12-11",
            "close": 77.2
          },
          {
            "date": "2026-12-14",
            "close": 77.52
          },
          {
            "date": "2026-12-15",
            "close": 76.57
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
        "close": 84.78,
        "prevClose": 84.77,
        "change": 0.01,
        "changePct": 0.01,
        "asOf": "2026-12-14",
        "prevAsOf": "2026-12-11",
        "gapDays": 3,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-15",
          "close": 82.43,
          "prevDate": "2026-12-14",
          "prevClose": 84.78,
          "change": -2.35,
          "changePct": -2.77,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-14",
          "close": 84.78,
          "prevDate": "2026-12-11",
          "prevClose": 84.77,
          "change": 0.01,
          "changePct": 0.01,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 82.43,
        "series": [
          {
            "date": "2026-12-08",
            "close": 90.75
          },
          {
            "date": "2026-12-09",
            "close": 89.7
          },
          {
            "date": "2026-12-10",
            "close": 90.18
          },
          {
            "date": "2026-12-11",
            "close": 84.77
          },
          {
            "date": "2026-12-14",
            "close": 84.78
          },
          {
            "date": "2026-12-15",
            "close": 82.43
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
        "close": 3689.6001,
        "prevClose": 3743.7,
        "change": -54.0999,
        "changePct": -1.45,
        "asOf": "2026-12-14",
        "prevAsOf": "2026-12-11",
        "gapDays": 3,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-15",
          "close": 3706.1001,
          "prevDate": "2026-12-14",
          "prevClose": 3689.6001,
          "change": 16.5,
          "changePct": 0.45,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-14",
          "close": 3689.6001,
          "prevDate": "2026-12-11",
          "prevClose": 3743.7,
          "change": -54.0999,
          "changePct": -1.45,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 3706.1,
        "series": [
          {
            "date": "2026-12-08",
            "close": 3797.1001
          },
          {
            "date": "2026-12-09",
            "close": 3801.8
          },
          {
            "date": "2026-12-10",
            "close": 3745.8
          },
          {
            "date": "2026-12-11",
            "close": 3743.7
          },
          {
            "date": "2026-12-14",
            "close": 3689.6001
          },
          {
            "date": "2026-12-15",
            "close": 3706.1001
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
        "close": 161.762,
        "prevClose": 161.41,
        "change": 0.352,
        "changePct": 0.22,
        "asOf": "2026-12-15",
        "prevAsOf": "2026-12-14",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-16",
          "close": 161.989,
          "prevDate": "2026-12-15",
          "prevClose": 161.762,
          "change": 0.227,
          "changePct": 0.14,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-15",
          "close": 161.762,
          "prevDate": "2026-12-14",
          "prevClose": 161.41,
          "change": 0.352,
          "changePct": 0.22,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 161.989,
        "series": [
          {
            "date": "2026-12-09",
            "close": 160.734
          },
          {
            "date": "2026-12-10",
            "close": 161.094
          },
          {
            "date": "2026-12-11",
            "close": 161.56
          },
          {
            "date": "2026-12-14",
            "close": 161.41
          },
          {
            "date": "2026-12-15",
            "close": 161.762
          },
          {
            "date": "2026-12-16",
            "close": 161.989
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
        "close": 6.6781,
        "prevClose": 6.6781,
        "change": 0,
        "changePct": 0,
        "asOf": "2026-12-15",
        "prevAsOf": "2026-12-14",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-16",
          "close": 6.7092,
          "prevDate": "2026-12-15",
          "prevClose": 6.6781,
          "change": 0.0311,
          "changePct": 0.47,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-15",
          "close": 6.6781,
          "prevDate": "2026-12-14",
          "prevClose": 6.6781,
          "change": 0,
          "changePct": 0,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 6.7092,
        "series": [
          {
            "date": "2026-12-09",
            "close": 6.6743
          },
          {
            "date": "2026-12-10",
            "close": 6.6739
          },
          {
            "date": "2026-12-11",
            "close": 6.6781
          },
          {
            "date": "2026-12-14",
            "close": 6.6781
          },
          {
            "date": "2026-12-15",
            "close": 6.6781
          },
          {
            "date": "2026-12-16",
            "close": 6.7092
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
        "close": 33.0546,
        "prevClose": 33.0444,
        "change": 0.0102,
        "changePct": 0.03,
        "asOf": "2026-12-15",
        "prevAsOf": "2026-12-14",
        "gapDays": 1,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-16",
          "close": 33.102,
          "prevDate": "2026-12-15",
          "prevClose": 33.0546,
          "change": 0.0474,
          "changePct": 0.14,
          "gapDays": 1,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-15",
          "close": 33.0546,
          "prevDate": "2026-12-14",
          "prevClose": 33.0444,
          "change": 0.0102,
          "changePct": 0.03,
          "gapDays": 1,
          "gapSuspect": false
        },
        "quotePrice": 33.102,
        "series": [
          {
            "date": "2026-12-09",
            "close": 32.9607
          },
          {
            "date": "2026-12-10",
            "close": 32.999
          },
          {
            "date": "2026-12-11",
            "close": 33.0366
          },
          {
            "date": "2026-12-14",
            "close": 33.0444
          },
          {
            "date": "2026-12-15",
            "close": 33.0546
          },
          {
            "date": "2026-12-16",
            "close": 33.102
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
        "close": 37028.1719,
        "prevClose": 36814.3906,
        "change": 213.7813,
        "changePct": 0.58,
        "asOf": "2026-12-14",
        "prevAsOf": "2026-12-11",
        "gapDays": 3,
        "gapSuspect": false,
        "live": true,
        "latest": {
          "date": "2026-12-16",
          "close": 36840.5586,
          "prevDate": "2026-12-14",
          "prevClose": 37028.1719,
          "change": -187.6133,
          "changePct": -0.51,
          "gapDays": 2,
          "gapSuspect": false
        },
        "settled": {
          "date": "2026-12-14",
          "close": 37028.1719,
          "prevDate": "2026-12-11",
          "prevClose": 36814.3906,
          "change": 213.7813,
          "changePct": 0.58,
          "gapDays": 3,
          "gapSuspect": false
        },
        "quotePrice": 36840.56,
        "series": [
          {
            "date": "2026-12-08",
            "close": 38976.8086
          },
          {
            "date": "2026-12-09",
            "close": 38633.2891
          },
          {
            "date": "2026-12-10",
            "close": 38880.1211
          },
          {
            "date": "2026-12-11",
            "close": 36814.3906
          },
          {
            "date": "2026-12-14",
            "close": 37028.1719
          },
          {
            "date": "2026-12-16",
            "close": 36840.5586
          }
        ],
        "currency": "TWD",
        "timezone": "Asia/Taipei",
        "source": "Yahoo Finance chart API（日線）"
      }
    }
  }
};
